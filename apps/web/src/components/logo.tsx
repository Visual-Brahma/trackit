"use client";

import { cn } from "@repo/ui/utils";
import Image from "next/image";
import { useTranslations } from "next-intl";

export default function Logo({ className }: { className?: string }) {
  const t = useTranslations("Logo");

  return (
    <Image
      alt={t("alt")}
      className={cn(className, "p-2 rounded-sm bg-transparent")}
      height={50}
      src="/logo.svg"
      style={{ color: "transparent" }}
      title={t("title")}
      width={50}
    />
  );
}
