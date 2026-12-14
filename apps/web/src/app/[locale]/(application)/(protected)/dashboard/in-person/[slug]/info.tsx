"use client";
import { Table, TableBody, TableCell, TableRow } from "@repo/ui/table";
import StopAcceptingResponsesForm from "./end-link-form";
import CopyAttendanceLink from "./copy-link";
import DownloadInPersonEventAttendance from "./download";
import { Link } from "@/i18n/navigation";
import { buttonVariants } from "@repo/ui/button";
import { useFormatter, useTranslations } from "next-intl";

export default function InPersonEventInfo({
  event,
  downloadData,
}: {
  event: {
    slug: string;
    id: number;
    name: string;
    venue: string | null;
    allowedEmailDomains: string[];
    date: Date;
    startTime: Date;
    endTime: Date | null;
    attendeesCount: number;
  };
  downloadData: {
    image: string | null;
    name: string | null;
    email: string;
    checkInTime: Date | null;
  }[];
}) {
  const t = useTranslations("InPerson.info");
  const common = useTranslations("Common");
  const format = useFormatter();

  return (
    <div className="max-w-lg mt-6">
      <Table>
        <TableBody>
          <TableRow>
            <TableCell className="font-medium">{t("name")}</TableCell>
            <TableCell>{event.name}</TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-medium">{t("date")}</TableCell>
            <TableCell>
              {format.dateTime(event.date, {
                day: "2-digit",
                month: "short",
                year: "numeric",
              })}
            </TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-medium">{t("startTime")}</TableCell>
            <TableCell>
              {format.dateTime(event.startTime, {
                hour: "numeric",
                minute: "numeric",
              })}
            </TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-medium">{t("endTime")}</TableCell>
            <TableCell>
              {event.endTime === null ? (
                <StopAcceptingResponsesForm id={event.id} />
              ) : (
                format.dateTime(event.endTime, {
                  hour: "numeric",
                  minute: "numeric",
                })
              )}
            </TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-medium">{t("venue")}</TableCell>
            <TableCell>{event.venue ?? "-"}</TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-medium">{t("attendees")}</TableCell>
            <TableCell>{event.attendeesCount}</TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-medium">{t("allowedDomains")}</TableCell>
            <TableCell>
              {event.allowedEmailDomains.length > 0
                ? event.allowedEmailDomains.join(", ")
                : common("all")}
            </TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-medium">{t("shareLink")}</TableCell>
            <TableCell>
              <CopyAttendanceLink slug={event.slug} />
            </TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-medium">{t("scanQr")}</TableCell>
            <TableCell>
              <Link
                href="/dashboard/in-person/scan"
                className={buttonVariants()}
              >
                {t("scan")}
              </Link>
            </TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-medium">{t("downloadReport")}</TableCell>
            <TableCell>
              <DownloadInPersonEventAttendance
                downloadData={downloadData}
                info={event}
              />
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  );
}
