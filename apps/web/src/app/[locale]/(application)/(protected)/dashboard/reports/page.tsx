import { TypographyH2, TypographyP } from "@repo/ui/typography";
import {
  AttendanceReportItem,
  AttendanceReportsTable,
} from "@/components/dashboard/reports/table";
import { dbClient } from "@/lib/db/db_client";
import { getServerSession } from "next-auth";
import {
  extractMeetCodeFromLink,
  getDurationParts,
} from "@/lib/utils/format";
import { MeetingPlatform } from "@/types/database.types";
import { UnAuthenticatedUserError } from "@/components/errors/unauthenticated";
import { getFormatter, getTranslations } from "next-intl/server";

const ReportsPage = async () => {
  const session = await getServerSession();
  const email = session?.user?.email;

  if (!email) {
    return <UnAuthenticatedUserError />;
  }

  const t = await getTranslations("Reports");
  const units = await getTranslations("Common.units");
  const format = await getFormatter();

  const attendanceReports = await dbClient
    .selectFrom("AttendanceReport")
    .innerJoin("Meeting", "AttendanceReport.meetingId", "Meeting.id")
    .select((eb) => [
      "AttendanceReport.id",
      "AttendanceReport.slug",
      "Meeting.date",
      "Meeting.startTime",
      "Meeting.endTime",
      "Meeting.meetLink",
      "Meeting.groupId",
      "Meeting.isOnline",
      "Meeting.meetPlatform",
      "Meeting.name",
      eb
        .fn<number>("jsonb_array_length", ["membersPresence"])
        .as("participantsCount"),
    ])
    .where("Meeting.groupId", "in", (eb) =>
      eb
        .selectFrom("GroupMember")
        .select("GroupMember.groupId")
        .where("GroupMember.userId", "=", (eb) =>
          eb
            .selectFrom("User")
            .select("User.id")
            .where("User.email", "=", email),
        ),
    )
    .execute();

  const data: AttendanceReportItem[] = attendanceReports.map((report) => {
    const durationParts =
      report.startTime && report.endTime
        ? getDurationParts(report.startTime, report.endTime).parts.map(
            ({ unit, value }) => units(unit, { count: value }),
          )
        : [];

    return {
      id: report.id,
      meetCode:
        report.meetPlatform === MeetingPlatform.GOOGLE_MEET
          ? extractMeetCodeFromLink(report.meetLink ?? "")
          : report.meetLink ?? "-",
      date: report.date,
      participantsCount: report.participantsCount,
      duration:
        durationParts.length > 0
          ? format.list(durationParts, { type: "unit" })
          : "-",
      groupId: report.groupId,
      slug: report.slug,
    };
  });

  data.sort((a, b) => {
    return b.date.getTime() - a.date.getTime();
  });

  return (
    <div>
      <TypographyH2>{t("title")}</TypographyH2>
      <TypographyP className="my-4">{t("description")}</TypographyP>

      <div className="mt-6">
        <AttendanceReportsTable data={data} />
      </div>
    </div>
  );
};

export default ReportsPage;
