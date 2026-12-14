import { TypographyH2, TypographyP } from "@repo/ui/typography";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";

const PrivacyPolicy = async ({ params }: { params: { locale: Locale } }) => {
  const t = await getTranslations({
    locale: params.locale,
    namespace: "Marketing.Privacy",
  });

  return (
    <div className="flex mx-5 pt-16 min-h-screen max-w-screen-xl items-center justify-between xl:mx-auto">
      <div className="mt-4 text-start">
        <h1
          className={
            "text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-left mb-8 max-w-screen-md"
          }
        >
          {t("title")}
        </h1>
        <p
          className={
            "text-lg sm:text-xl md:text-2xl text-muted-foreground mb-12 text-left"
          }
        >
          {t("intro")}
        </p>
        <TypographyH2>{t("inPersonTitle")}</TypographyH2>
        <TypographyP className="text-lg sm:text-xl md:text-2xl text-muted-foreground mb-12 text-left">
          {t("inPersonCamera")}
        </TypographyP>
        <TypographyP className="text-lg sm:text-xl md:text-2xl text-muted-foreground mb-12 text-left font-bold">
          {t("inPersonEmail")}
        </TypographyP>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
