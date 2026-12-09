import { TypographyP } from "@repo/ui/typography";
import { getTranslations } from "next-intl/server";

export const UnAuthenticatedUserError = async () => {
  const t = await getTranslations("Errors");

  return (
    <div>
      <TypographyP className="text-red-200">{t("unauthenticated")}</TypographyP>
    </div>
  );
};
