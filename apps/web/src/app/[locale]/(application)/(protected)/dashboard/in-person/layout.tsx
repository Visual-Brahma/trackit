import { LayoutProps } from "@/types";
import { TypographyH2, TypographyP } from "@repo/ui/typography";
import { Separator } from "@repo/ui/separator";
import { buttonVariants } from "@repo/ui/button";
import { Link } from "@/i18n/navigation";
import { PlusIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";

export default async function InPersonAttendanceLayout({
  children,
}: LayoutProps) {
  const t = await getTranslations("InPerson");

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <TypographyH2>{t("layoutTitle")}</TypographyH2>
          <TypographyP className="my-4">{t("layoutDescription")}</TypographyP>
        </div>
        <Link href="/dashboard/in-person/new" className={buttonVariants()}>
          <PlusIcon className="sm:mr-2 h-5 w-5" />
          <span className="hidden sm:inline">{t("createLink")}</span>
        </Link>
      </div>
      <Separator />

      <div className="p-2">{children}</div>
    </div>
  );
}
