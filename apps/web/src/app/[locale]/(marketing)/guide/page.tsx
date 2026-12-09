import { TypographyH2, TypographyP } from "@repo/ui/typography";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";

const UserGuide = async ({ params }: { params: { locale: Locale } }) => {
  const t = await getTranslations({
    locale: params.locale,
    namespace: "Marketing.Guide",
  });

  return (
    <div className="flex-col mx-5 min-h-screen mt-5 sm:mt-0 max-w-screen-xl items-center justify-between xl:mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-2xl p-12 w-full py-16 mt-16">
        <div>
          <div className="rounded-2xl bg-gradient-to-r from-[#5170FF] to-[#FFA3FF] p-4 border-none outline-none w-full">
            <div className="relative pb-[56.25%]">
              <iframe
                src="https://www.youtube.com/embed/t4gRNWJg1NU"
                title={t("howToVideoTitle")}
                allowFullScreen
                className="absolute t-0 l-0 w-full h-full rounded-2xl"
              ></iframe>
            </div>
          </div>
        </div>
        <div className="mt-4">
          <h1
            className={
              "text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-left mb-8 max-w-screen-md"
            }
          >
            {t("howToTitle")}
          </h1>
          <p
            className={
              "text-lg sm:text-xl md:text-2xl text-muted-foreground mb-12 text-left max-w-screen-md whitespace-pre-line"
            }
          >
            {t("steps")}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-2xl p-12 w-full py-16">
        <div className="text-left">
          <TypographyH2>{t("fixErrorsTitle")}</TypographyH2>
          <TypographyP>{t("fixErrorsDescription")}</TypographyP>
        </div>
        <div className="rounded-2xl bg-gradient-to-r from-[#5170FF] to-[#FFA3FF] p-4 border-none outline-none">
          <div className="relative pb-[56.25%]">
            <iframe
              src="https://www.youtube.com/embed/nCtUS-FPOxA"
              title={t("fixErrorsVideoTitle")}
              allowFullScreen
              className="absolute t-0 l-0 w-full h-full rounded-2xl"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserGuide;
