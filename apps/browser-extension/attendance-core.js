(function (root, factory) {
    const api = factory();

    if (typeof module === "object" && module.exports) {
        module.exports = api;
    }

    root.TrackitAttendanceCore = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
    const DRAFT_VERSION = 2;

    function asDate(value) {
        if (value instanceof Date) {
            return value;
        }

        const parsed = new Date(value);
        return Number.isNaN(parsed.getTime()) ? null : parsed;
    }

    function formatTime(value) {
        const date = asDate(value);
        if (!date) {
            return "0:0:0";
        }

        return `${date.getHours()}:${date.getMinutes()}:${date.getSeconds()}`;
    }

    function formatDate(value) {
        const date = asDate(value);
        if (!date) {
            return "";
        }

        return `${date.getDate()}/${date.getMonth() + 1}/${date.getFullYear()}`;
    }

    function isSameLocalDay(first, second) {
        const firstDate = asDate(first);
        const secondDate = asDate(second);

        return Boolean(
            firstDate &&
            secondDate &&
            firstDate.getFullYear() === secondDate.getFullYear() &&
            firstDate.getMonth() === secondDate.getMonth() &&
            firstDate.getDate() === secondDate.getDate()
        );
    }

    function getParticipantKey(participantId, avatarUrl, name) {
        if (participantId) {
            return `participant:${participantId}`;
        }

        if (avatarUrl) {
            return `avatar:${avatarUrl}`;
        }

        return `name:${String(name || "unknown").trim().toUpperCase()}`;
    }

    function createDraftKey(meetCode) {
        return `trackit_attendance_draft_${meetCode}`;
    }

    function createReportKey(meetCode, endedAt) {
        const date = asDate(endedAt) || new Date();
        return `meet_attendance_report_${meetCode}_${date.getTime()}`;
    }

    function isCompletedReportKey(key) {
        return typeof key === "string" && key.startsWith("meet_attendance_report_");
    }

    function serializeDraft(state, updatedAt) {
        const savedAt = asDate(updatedAt) || new Date();

        return {
            version: DRAFT_VERSION,
            meetCode: state.meetCode,
            startTime: asDate(state.startTime)?.toISOString(),
            updatedAt: savedAt.toISOString(),
            meetDuration: state.meetDuration,
            participants: Array.from(state.participants.entries()).map(([key, participant]) => [
                key,
                {
                    ...participant,
                    joinTime: asDate(participant.joinTime)?.toISOString(),
                    lastAttendedTimeStamp: asDate(participant.lastAttendedTimeStamp)?.toISOString(),
                },
            ]),
        };
    }

    function restoreDraft(draft) {
        if (!draft || draft.version !== DRAFT_VERSION || !draft.meetCode) {
            return null;
        }

        const startTime = asDate(draft.startTime);
        const updatedAt = asDate(draft.updatedAt);
        if (!startTime || !updatedAt || !Array.isArray(draft.participants)) {
            return null;
        }

        const participants = new Map(
            draft.participants.map(([key, participant]) => [
                key,
                {
                    ...participant,
                    joinTime: asDate(participant.joinTime) || startTime,
                    lastAttendedTimeStamp:
                        asDate(participant.lastAttendedTimeStamp) || updatedAt,
                },
            ])
        );

        return {
            meetCode: draft.meetCode,
            startTime,
            updatedAt,
            meetDuration: Number(draft.meetDuration) || 0,
            participants,
        };
    }

    function buildFinalReport(state, endedAt) {
        const stopTime = asDate(endedAt) || new Date();
        const startTime = asDate(state.startTime) || stopTime;

        return {
            meetCode: state.meetCode,
            date: formatDate(startTime),
            startTime: formatTime(startTime),
            stopTime: formatTime(stopTime),
            participants: Array.from(state.participants.values()).map((participant) => ({
                participantId: participant.participantId,
                avatarUrl: participant.avatarUrl || "",
                name: participant.name || "UNKNOWN PARTICIPANT",
                joinTime: formatTime(participant.joinTime),
                leaveTime: formatTime(participant.lastAttendedTimeStamp || stopTime),
                attendedDuration: Number(participant.attendedDuration) || 0,
            })),
        };
    }

    return {
        DRAFT_VERSION,
        buildFinalReport,
        createDraftKey,
        createReportKey,
        formatDate,
        formatTime,
        getParticipantKey,
        isCompletedReportKey,
        isSameLocalDay,
        restoreDraft,
        serializeDraft,
    };
});
