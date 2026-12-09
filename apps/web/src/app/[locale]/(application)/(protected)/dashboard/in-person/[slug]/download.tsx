"use client";

import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import csvDownload from "json-to-csv-export";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@repo/ui/dropdown";
import { Button } from "@repo/ui/button";
import { useFormatter, useTranslations } from "next-intl";

export default function DownloadInPersonEventAttendance({
  downloadData,
  info,
}: {
  downloadData: {
    image: string | null;
    name: string | null;
    email: string;
    checkInTime: Date | null;
  }[];
  info: {
    slug: string;
    name: string;
    venue: string | null;
    allowedEmailDomains: string[];
    date: Date;
    startTime: Date;
    endTime: Date | null;
    attendeesCount: number;
  };
}) {
  const t = useTranslations("InPerson.download");
  const common = useTranslations("Common");
  const format = useFormatter();

  const formatCheckIn = (date: Date | null) =>
    date
      ? format.dateTime(date, { hour: "numeric", minute: "numeric" })
      : common("notCheckedIn");

  const downloadCsv = () => {
    csvDownload({
      filename: `trackit-report-${info.slug}.csv`,
      delimiter: ",",
      headers: [
        "\uFEFF" + t("participantName"),
        t("email"),
        t("checkInTime"),
      ],
      data: downloadData.map((row) => [
        row.name,
        row.email,
        formatCheckIn(row.checkInTime),
      ]),
    });
  };

  const downloadPdf = () => {
    const doc = new jsPDF({
      orientation: "portrait",
      unit: "pt",
      format: "A4",
    });

    doc.setFontSize(15);

    const headers = [[t("participantName"), t("email"), t("checkInTime")]];

    const data = downloadData.map((row) => [
      row.name,
      row.email,
      formatCheckIn(row.checkInTime),
    ]);

    doc.text(t("title"), 40, 40);
    autoTable(doc, {
      startY: 50,
      body: [
        [t("name"), info.name],
        [t("venue"), info.venue],
        [
          t("date"),
          format.dateTime(info.date, {
            day: "2-digit",
            month: "short",
            year: "numeric",
          }),
        ],
        [
          t("startTime"),
          format.dateTime(info.startTime, {
            hour: "numeric",
            minute: "numeric",
          }),
        ],
        [
          t("endTime"),
          info.endTime
            ? format.dateTime(info.endTime, {
                hour: "numeric",
                minute: "numeric",
              })
            : "",
        ],
        [t("participants"), info.attendeesCount],
        [t("allowedEmailDomains"), info.allowedEmailDomains.join(", ")],
      ],
    });
    autoTable(doc, {
      head: headers,
      body: data,
    });
    doc.save(`trackit-report-${info.slug}.pdf`);
  };
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button> {common("download")} </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={downloadCsv}>
          {common("csv")}
        </DropdownMenuItem>
        <DropdownMenuItem onClick={downloadPdf}>
          {common("pdf")}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
