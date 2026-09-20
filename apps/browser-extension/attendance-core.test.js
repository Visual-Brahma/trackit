const test = require("node:test");
const assert = require("node:assert/strict");

const attendanceCore = require("./attendance-core.js");

test("participant IDs take precedence over mutable avatars and names", () => {
    assert.equal(
        attendanceCore.getParticipantKey("meet-user-1", "avatar-a", "Alice"),
        "participant:meet-user-1"
    );
    assert.equal(
        attendanceCore.getParticipantKey("", "avatar-a", "Alice"),
        "avatar:avatar-a"
    );
    assert.equal(attendanceCore.getParticipantKey("", "", "Alice"), "name:ALICE");
});

test("only completed reports are eligible for website transfer", () => {
    assert.equal(
        attendanceCore.isCompletedReportKey("meet_attendance_report_abc-defg-hij_123"),
        true
    );
    assert.equal(
        attendanceCore.isCompletedReportKey("trackit_attendance_draft_abc-defg-hij"),
        false
    );
    assert.equal(attendanceCore.isCompletedReportKey("unrelated-setting"), false);
});

test("drafts round-trip dates and participant maps", () => {
    const startTime = new Date(2026, 8, 20, 10, 0, 0);
    const lastSeen = new Date(2026, 8, 20, 10, 5, 0);
    const participants = new Map([
        [
            "participant:1",
            {
                participantId: "1",
                avatarUrl: "avatar",
                name: "ALICE",
                joinTime: startTime,
                attendedDuration: 300,
                lastAttendedTimeStamp: lastSeen,
            },
        ],
    ]);

    const serialized = attendanceCore.serializeDraft(
        { meetCode: "abc-defg-hij", startTime, meetDuration: 300, participants },
        lastSeen
    );
    const restored = attendanceCore.restoreDraft(serialized);

    assert.equal(restored.meetCode, "abc-defg-hij");
    assert.equal(restored.startTime.getTime(), startTime.getTime());
    assert.equal(restored.updatedAt.getTime(), lastSeen.getTime());
    assert.equal(restored.participants.get("participant:1").joinTime.getTime(), startTime.getTime());
    assert.equal(
        restored.participants.get("participant:1").lastAttendedTimeStamp.getTime(),
        lastSeen.getTime()
    );
});

test("final reports retain the existing website upload format", () => {
    const startTime = new Date(2026, 8, 20, 10, 0, 1);
    const stopTime = new Date(2026, 8, 20, 10, 5, 2);
    const participants = new Map([
        [
            "participant:1",
            {
                participantId: "1",
                avatarUrl: "avatar",
                name: "ALICE",
                joinTime: startTime,
                attendedDuration: 300,
                lastAttendedTimeStamp: stopTime,
            },
        ],
    ]);

    const report = attendanceCore.buildFinalReport(
        { meetCode: "abc-defg-hij", startTime, participants },
        stopTime
    );

    assert.equal(report.meetCode, "abc-defg-hij");
    assert.equal(report.date, "20/9/2026");
    assert.equal(report.startTime, "10:0:1");
    assert.equal(report.stopTime, "10:5:2");
    assert.deepEqual(report.participants[0], {
        participantId: "1",
        avatarUrl: "avatar",
        name: "ALICE",
        joinTime: "10:0:1",
        leaveTime: "10:5:2",
        attendedDuration: 300,
    });
});

test("draft freshness compares local calendar days", () => {
    assert.equal(
        attendanceCore.isSameLocalDay(
            new Date(2026, 8, 20, 0, 0, 1),
            new Date(2026, 8, 20, 23, 59, 59)
        ),
        true
    );
    assert.equal(
        attendanceCore.isSameLocalDay(
            new Date(2026, 8, 20, 23, 59, 59),
            new Date(2026, 8, 21, 0, 0, 1)
        ),
        false
    );
});
