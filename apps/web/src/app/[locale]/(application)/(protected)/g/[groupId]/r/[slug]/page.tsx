import { TypographyH2, TypographyP } from "@repo/ui/typography";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@repo/ui/tabs";
import { AttendanceReportInfo } from "@/components/dashboard/reports/info";
import AttendanceReportShareView from "@/components/dashboard/reports/share";
import {
  AttendanceReportParticipant,
  AttendanceReportParticipantsTable,
} from "@/components/dashboard/reports/report-table";
import { getServerSession } from "next-auth";
import { dbClient } from "@/lib/db/db_client";
import { notFound } from "next/navigation";
import {
  extractMeetCodeFromLink,
  formatTime,
  getDurationParts,
} from "@/lib/utils/format";
import { MeetingPlatform } from "@/types/database.types";
import { AttendanceReportSettingsView } from "@/components/dashboard/reports/settings";
import { UnAuthenticatedUserError } from "@/components/errors/unauthenticated";
import {
  getFormatter,
  getLocale,
  getTimeZone,
  getTranslations,
} from "next-intl/server";

const AttendanceReportViewPage = async ({
  params,
}: {
  params: { groupId: string; slug: string };
}) => {
  const session = await getServerSession();
  const email = session?.user?.email;

  if (!email) {
    return <UnAuthenticatedUserError />;
  }

  const t = await getTranslations("Reports");
  const units = await getTranslations("Common.units");
  const format = await getFormatter();
  const locale = await getLocale();
  const timeZone = await getTimeZone();

  const isOwnerOrAdmin = await dbClient
    .selectFrom("AttendanceReport")
    .innerJoin("Meeting", "Meeting.id", "AttendanceReport.meetingId")
    .innerJoin("GroupMember", "GroupMember.groupId", "Meeting.groupId")
    .innerJoin("User", "User.id", "GroupMember.userId")
    .select("AttendanceReport.id")
    .where((eb) =>
      eb.and([
        eb("AttendanceReport.slug", "=", params.slug),
        eb("User.email", "=", email),
        eb("Meeting.groupId", "=", params.groupId),
        eb.or([
          eb("GroupMember.role", "=", "ADMIN"),
          eb("GroupMember.role", "=", "OWNER"),
        ]),
      ]),
    )
    .executeTakeFirst();

  const report = await dbClient
    .selectFrom("AttendanceReport")
    .innerJoin("Meeting", "AttendanceReport.meetingId", "Meeting.id")
    .selectAll()
    .select(({ fn }) =>
      fn<number>("jsonb_array_length", ["membersPresence"]).as(
        "participantsCount",
      ),
    )
    .where((eb) =>
      eb.and([
        eb("Meeting.groupId", "=", params.groupId),
        eb("AttendanceReport.slug", "=", params.slug),
        eb.or([
          eb("AttendanceReport.isPublic", "=", true),
          eb("sharedWith", "@>", [[email]]),
          eb(
            "Meeting.groupId",
            "in",
            eb
              .selectFrom("GroupMember")
              .select("GroupMember.groupId")
              .where(
                "GroupMember.userId",
                "=",
                eb
                  .selectFrom("User")
                  .select("User.id")
                  .where("User.email", "=", email),
              ),
          ),
        ]),
      ]),
    )
    .executeTakeFirst();

  if (!report) {
    notFound();
  }

  const { parts, seconds: durationInSeconds } = getDurationParts(
    report.startTime!,
    report.endTime!,
  );
  const meetingDuration =
    parts.length > 0
      ? format.list(
          parts.map(({ unit, value }) => units(unit, { count: value })),
          { type: "unit" },
        )
      : "-";

  const attendanceReportData: AttendanceReportParticipant[] = (
    report.membersPresence as {
      name: string;
      joinTime: string;
      leaveTime: string;
      avatarUrl?: string;
      attendedDuration: number;
    }[]
  ).map((participant, idx) => ({
    id: participant.name + idx,
    name: participant.name,
    joinTime: formatTime(participant.joinTime, locale, timeZone),
    exitTime: formatTime(participant.leaveTime, locale, timeZone),
    attendancePercentage: report.slug.startsWith("mac_")
      ? Math.min(participant.attendedDuration, 100)
      : Math.min(
          parseFloat(
            ((participant.attendedDuration / durationInSeconds) * 100).toFixed(
              2,
            ),
          ),
          100,
        ), // In v1 we used to store attendance percentage in db, but in v2 we calculate it on the fly
    avatar: participant.avatarUrl,
  }));

  const attendanceReport = {
    isPublic: report.isPublic,
    info: {
      meetcode:
        report.meetPlatform === MeetingPlatform.GOOGLE_MEET
          ? extractMeetCodeFromLink(report.meetLink ?? "")
          : report.meetLink ?? "-",
      date: report.date,
      startTimestamp: report.startTime!,
      endTimestamp: report.endTime!,
      duration: meetingDuration,
      participantsCount: report.participantsCount,
    },
    data: attendanceReportData,
    people: (report.sharedWith || ([] as { email: string }[])).map((email) => ({
      email,
    })),
  };

  return (
    <div>
      <TypographyH2>{t("reportTitle")}</TypographyH2>
      <TypographyP className="my-4">{t("reportDescription")}</TypographyP>

      <Tabs defaultValue="report" className="my-6">
        <TabsList>
          <TabsTrigger value="report">{t("tabReport")}</TabsTrigger>
          {isOwnerOrAdmin && (
            <TabsTrigger value="share">{t("tabShare")}</TabsTrigger>
          )}
          <TabsTrigger value="info">{t("tabInfo")}</TabsTrigger>
          {isOwnerOrAdmin && (
            <TabsTrigger value="settings">{t("tabSettings")}</TabsTrigger>
          )}
        </TabsList>
        <TabsContent value="report">
          <AttendanceReportParticipantsTable data={attendanceReport.data} />
        </TabsContent>
        {isOwnerOrAdmin && (
          <TabsContent value="share">
            <AttendanceReportShareView
              groupId={params.groupId}
              slug={params.slug}
              downloadData={attendanceReportData}
              people={attendanceReport.people}
              isPublic={attendanceReport.isPublic}
              reportInfo={attendanceReport.info}
            />
          </TabsContent>
        )}
        <TabsContent value="info">
          <AttendanceReportInfo {...attendanceReport.info} />
        </TabsContent>
        {isOwnerOrAdmin && (
          <TabsContent value="settings">
            <AttendanceReportSettingsView
              groupId={params.groupId}
              slug={params.slug}
            />
          </TabsContent>
        )}
      </Tabs>
    </div>
  );
};

export default AttendanceReportViewPage;
