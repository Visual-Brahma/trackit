"use client";

import { saveAttendanceReport } from "@/lib/api/reports/upload";
import { toast } from "@repo/ui/sonner";
import { usePathname, useRouter } from "@/i18n/navigation";
import { useEffect } from "react";
import { useTranslations } from "next-intl";

export const UploadAttendanceReport = () => {
  const path = usePathname();
  const router = useRouter();
  const t = useTranslations("Common");

  useEffect(() => {
    setTimeout(() => {
      const reports = [];
      const query = RegExp("meet_attendance_report_");

      for (const item in window.localStorage) {
        if (window.localStorage.hasOwnProperty(item)) {
          if (item.match(query) || (!query && typeof item === "string")) {
            const value = JSON.parse(window.localStorage.getItem(item)!);
            for (let i = 0; i < (value["participants"] as any[]).length; i++) {
              delete (value["participants"] as any[])[i]["attendance"];
              delete (value["participants"] as any[])[i][
                "lastAttendedTimeStamp"
              ];
            }
            reports.push({
              key: item,
              data: value,
            });
          }
        }
      }

      reports.forEach(async (report) => {
        const response = await saveAttendanceReport(report.data);
        if (response) {
          window.localStorage.removeItem(report.key);

          if (path.startsWith("/save-report")) {
            const href = `/g/${response.groupId}/r/${response.slug}`;
            toast.success(t("reportSaved"), {
              action: {
                label: t("view"),
                onClick: () => router.push(href),
              },
            });
            router.push(href);
          }
        }
      });
    }, 100);
  }, []);

  return <></>;
};
