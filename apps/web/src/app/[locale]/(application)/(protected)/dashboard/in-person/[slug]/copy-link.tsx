"use client";
import { Button } from "@repo/ui/button";
import { toast } from "@repo/ui/sonner";
import { useLocale, useTranslations } from "next-intl";
import { routing } from "@/i18n/routing";

export default function CopyAttendanceLink({ slug }: { slug: string }) {
  const t = useTranslations("Common");
  const locale = useLocale();

  return (
    <Button
      onClick={async () => {
        const prefix = locale !== routing.defaultLocale ? `/${locale}` : "";
        await navigator.clipboard.writeText(
          `${window.location.origin}${prefix}/in-person/${slug}`,
        );
        toast.success(t("linkCopied"));
      }}
    >
      {t("share")}
    </Button>
  );
}
