import { Table, TableBody, TableCell, TableRow } from "@repo/ui/table";
import { getFormatter, getTranslations } from "next-intl/server";
import type { AttendanceReportInfoProps } from "./types";

export type { AttendanceReportInfoProps };

export const AttendanceReportInfo = async ({
  meetcode,
  date,
  startTimestamp,
  endTimestamp,
  duration,
  participantsCount,
}: AttendanceReportInfoProps) => {
  const t = await getTranslations("Reports");
  const format = await getFormatter();

  return (
    <div className="max-w-sm mt-6">
      <Table>
        <TableBody>
          <TableRow>
            <TableCell className="font-medium">{t("infoMeetcode")}</TableCell>
            <TableCell>{meetcode}</TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-medium">{t("infoDate")}</TableCell>
            <TableCell>
              {format.dateTime(date, {
                day: "2-digit",
                month: "short",
                year: "numeric",
              })}
            </TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-medium">{t("infoStartTime")}</TableCell>
            <TableCell>
              {format.dateTime(startTimestamp, {
                hour: "numeric",
                minute: "numeric",
              })}
            </TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-medium">{t("infoEndTime")}</TableCell>
            <TableCell>
              {format.dateTime(endTimestamp, {
                hour: "numeric",
                minute: "numeric",
              })}
            </TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-medium">{t("infoDuration")}</TableCell>
            <TableCell>{duration}</TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-medium">{t("infoParticipants")}</TableCell>
            <TableCell>{participantsCount}</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  );
};
