const CHECKPOINT_INTERVAL_MS = 15000;
const END_GRACE_PERIOD_TICKS = 15;
const TRACKING_INTERVAL_MS = 1000;

const attendanceCore = globalThis.TrackitAttendanceCore;
const meetCode = window.location.pathname.substring(1);
const draftKey = attendanceCore.createDraftKey(meetCode);

let attendanceData = new Map();
let meetActionButtons;
let startTime;
let meetDuration = 0;
let tracking;
let engine;
let lastCheckpointTime = 0;
let missingControlsTicks = 0;
let stopped = false;

function getParticipantName(participantNode) {
    const nameNode = participantNode.querySelector(".zWGUib");
    const name = nameNode?.textContent?.trim();
    return name ? name.toUpperCase() : "UNKNOWN PARTICIPANT";
}

function getParticipantAvatar(participantNode) {
    return participantNode.querySelector("img.KjWwNd")?.src || "";
}

function getMeetingParticipants() {
    return Array.from(
        document.querySelectorAll('.m3Uzve.RJRKn [role="listitem"][data-participant-id]')
    );
}

function updateStatus(message, color) {
    statusText.textContent = `Trackit: ${message}`;
    statusText.style.color = color;
}

function attachStatus() {
    if (statusText.isConnected) {
        return;
    }

    const statusContainer = document.getElementsByClassName("Qp8KI")[0];
    if (statusContainer) {
        statusContainer.appendChild(statusText);
    }
}

function checkpointAttendance(force = false) {
    if (!startTime || stopped) {
        return;
    }

    const now = new Date();
    if (!force && now.getTime() - lastCheckpointTime < CHECKPOINT_INTERVAL_MS) {
        return;
    }

    const draft = attendanceCore.serializeDraft(
        {
            meetCode,
            startTime,
            meetDuration,
            participants: attendanceData,
        },
        now
    );

    chrome.storage.local.set({ [draftKey]: draft }, function () {
        if (chrome.runtime.lastError) {
            console.error("Trackit could not save the attendance checkpoint.", chrome.runtime.lastError);
            updateStatus("save failed", "#dc2626");
            return;
        }

        lastCheckpointTime = now.getTime();
        updateStatus("tracking · saved", "#15803d");
    });
}

function recordParticipants(participantNodes) {
    const now = new Date();

    if (!startTime) {
        startTime = now;
    }

    participantNodes.forEach((participantNode) => {
        const participantId = participantNode.getAttribute("data-participant-id") || "";
        const avatarUrl = getParticipantAvatar(participantNode);
        const name = getParticipantName(participantNode);
        const participantKey = attendanceCore.getParticipantKey(
            participantId,
            avatarUrl,
            name
        );

        const existingParticipant = attendanceData.get(participantKey);
        if (existingParticipant) {
            existingParticipant.attendedDuration += 1;
            existingParticipant.lastAttendedTimeStamp = now;
            existingParticipant.name = name;
            existingParticipant.avatarUrl = avatarUrl || existingParticipant.avatarUrl;
        } else {
            attendanceData.set(participantKey, {
                participantId,
                avatarUrl,
                name,
                joinTime: now,
                attendedDuration: 1,
                lastAttendedTimeStamp: now,
            });
        }
    });

    meetDuration += 1;
    missingControlsTicks = 0;
    checkpointAttendance();
}

function tryOpenParticipantsPanel() {
    meetActionButtons = document.querySelectorAll(".NtU4hc, .XSfT7e");

    try {
        if (meetActionButtons.length === 0) {
            throw new Error("Meeting controls not found.");
        }

        meetActionButtons[0].click();
        missingControlsTicks = 0;
    } catch (error) {
        missingControlsTicks += 1;

        if (startTime && missingControlsTicks >= END_GRACE_PERIOD_TICKS) {
            stop();
        }
    }
}

function trackAttendance() {
    const currentParticipants = getMeetingParticipants();

    if (currentParticipants.length > 0) {
        recordParticipants(currentParticipants);
    } else {
        tryOpenParticipantsPanel();
    }
}

function start() {
    if (tracking || stopped) {
        return;
    }

    updateStatus("tracking", "#15803d");
    tracking = setInterval(trackAttendance, TRACKING_INTERVAL_MS);
    trackAttendance();
}

function archiveDraft(draft, callback) {
    const report = attendanceCore.buildFinalReport(draft, draft.updatedAt);
    const reportKey = attendanceCore.createReportKey(draft.meetCode, draft.updatedAt);

    chrome.storage.local.set({ [reportKey]: report }, function () {
        if (chrome.runtime.lastError) {
            console.error("Trackit could not archive the previous attendance session.");
            callback(false);
            return;
        }

        chrome.storage.local.remove(draftKey, function () {
            callback(true);
        });
    });
}

function restoreAttendance(callback) {
    chrome.storage.local.get(draftKey, function (items) {
        const draft = attendanceCore.restoreDraft(items[draftKey]);
        if (!draft) {
            if (items[draftKey]) {
                chrome.storage.local.remove(draftKey, callback);
            } else {
                callback();
            }
            return;
        }

        const isToday = attendanceCore.isSameLocalDay(draft.startTime, new Date());
        const shouldResume =
            isToday &&
            window.confirm(
                "Trackit found attendance from an interrupted session for this meeting. Continue tracking it?"
            );

        if (shouldResume) {
            attendanceData = draft.participants;
            startTime = draft.startTime;
            meetDuration = draft.meetDuration;
            lastCheckpointTime = draft.updatedAt.getTime();
            updateStatus("recovered · tracking", "#15803d");
            callback();
            return;
        }

        archiveDraft(draft, function (archived) {
            if (!archived) {
                attendanceData = draft.participants;
                startTime = draft.startTime;
                meetDuration = draft.meetDuration;
                lastCheckpointTime = draft.updatedAt.getTime();
                updateStatus("recovered · archive failed", "#b45309");
            }

            callback();
        });
    });
}

function stop() {
    if (stopped) {
        return;
    }

    stopped = true;
    clearInterval(tracking);
    clearInterval(engine);
    document.removeEventListener("visibilitychange", handleVisibilityChange);
    window.removeEventListener("pagehide", handlePageHide);

    if (!startTime || attendanceData.size === 0) {
        chrome.storage.local.remove(draftKey);
        updateStatus("stopped · no attendance found", "#b45309");
        return;
    }

    const stopTime = new Date();
    const attendanceDetails = attendanceCore.buildFinalReport(
        {
            meetCode,
            startTime,
            meetDuration,
            participants: attendanceData,
        },
        stopTime
    );
    const reportKey = attendanceCore.createReportKey(meetCode, stopTime);

    updateStatus("saving final report", "#2563eb");
    chrome.storage.local.set({ [reportKey]: attendanceDetails }, function () {
        if (chrome.runtime.lastError) {
            updateStatus("final save failed · draft retained", "#dc2626");
            console.error("Trackit could not save the final attendance report.", chrome.runtime.lastError);
            return;
        }

        chrome.storage.local.remove(draftKey, function () {
            updateStatus("report saved", "#15803d");
            window.open("https://trackit.visualbrahma.tech/save-report");
        });
    });
}

function handleVisibilityChange() {
    if (document.visibilityState === "hidden") {
        checkpointAttendance(true);
    }
}

function handlePageHide() {
    checkpointAttendance(true);
}

const statusText = document.createElement("button");
statusText.id = "trackit-status";
statusText.textContent = "Trackit: starting";
statusText.style.fontWeight = "bold";
statusText.style.padding = "4px 8px";
statusText.style.border = "none";
statusText.style.outline = "none";
statusText.style.background = "transparent";
statusText.style.cursor = "default";

function startEngine() {
    attachStatus();
    meetActionButtons = document.querySelectorAll(".NtU4hc, .XSfT7e");

    if (meetActionButtons.length > 0 || getMeetingParticipants().length > 0) {
        start();
        clearInterval(engine);
    }
}

globalThis.STOP = stop;
document.addEventListener("visibilitychange", handleVisibilityChange);
window.addEventListener("pagehide", handlePageHide);

restoreAttendance(function () {
    engine = setInterval(startEngine, TRACKING_INTERVAL_MS);
    startEngine();
});
