"use client";
import { TypographyH2, TypographyP } from "@repo/ui/typography";
import { useState, useEffect } from "react";
import { LoadingCircle } from "@repo/ui/icons";
import { buttonVariants } from "@repo/ui/button";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";

const SaveAttendanceReportPage = () => {
  const [localStorageReportsCount, setLocalStorageReportsCount] = useState(0);
  const t = useTranslations("SaveReport");

  useEffect(() => {
    const countLocalStorageReports = setInterval(() => {
      let reportsCount = 0;
      const query = RegExp("meet_attendance_report_");

      for (const item in window.localStorage) {
        if (window.localStorage.hasOwnProperty(item)) {
          if (item.match(query) || (!query && typeof item === "string")) {
            reportsCount++;
          }
        }
      }

      setLocalStorageReportsCount(reportsCount);
    }, 1000);

    return () => clearInterval(countLocalStorageReports);
  }, []);
  return (
    <div className="flex flex-col items-center justify-center gap-4 p-2 min-h-screen">
      {localStorageReportsCount > 0 ? (
        <>
          <TypographyH2>{t("generating")}</TypographyH2>
          <TypographyP>{t("wait")}</TypographyP>
          <TypographyP>
            {t("reportsInLocalStorage", { count: localStorageReportsCount })}
          </TypographyP>
          <LoadingCircle />
        </>
      ) : (
        <>
          <TypographyH2>{t("allCaughtUp")}</TypographyH2>
          <TypographyP>{t("noReports")}</TypographyP>
          <TypographyP>{t("refresh")}</TypographyP>
          <Link href="/" className={buttonVariants()}>
            {t("goToDashboard")}
          </Link>
        </>
      )}
    </div>
  );
};
export default SaveAttendanceReportPage;
