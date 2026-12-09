import Image from "next/image";
import ExtensionChooser from "@/components/extension-chooser";
import AnimatedGradientText from "@repo/ui/animated-gradient-text";
import { ChevronRight } from "lucide-react";
import { cn } from "@repo/ui/utils";
import { Link } from "@/i18n/navigation";
import { getTranslations } from "next-intl/server";

const Home = async () => {
  const t = await getTranslations("Marketing.Home");

  const features = [
    {
      id: 1,
      title: t("features.automaticTitle"),
      description: t("features.automaticDescription"),
    },
    {
      id: 2,
      title: t("features.secureTitle"),
      description: t("features.secureDescription"),
    },
    {
      id: 3,
      title: t("features.inPersonTitle"),
      description: t("features.inPersonDescription"),
    },
    {
      id: 4,
      title: t("features.reportTitle"),
      description: t("features.reportDescription"),
    },
    {
      id: 5,
      title: t("features.historyTitle"),
      description: t("features.historyDescription"),
    },
    {
      id: 6,
      title: t("features.controlTitle"),
      description: t("features.controlDescription"),
    },
  ];

  return (
    <div className="snap-y">
      <div
        className={
          "flex flex-col items-center justify-center pt-16 min-h-screen snap-always snap-center"
        }
      >
        <Link href="/in-person">
          <AnimatedGradientText>
            🎉 <hr className="mx-2 h-4 w-[1px] shrink-0 bg-gray-300" />{" "}
            <span
              className={cn(
                `inline animate-gradient bg-gradient-to-r from-[#ffaa40] via-[#9c40ff] to-[#ffaa40] bg-[length:var(--bg-size)_100%] bg-clip-text text-transparent`,
              )}
            >
              {t("badge")}
            </span>
            <ChevronRight className="ml-1 size-3 transition-transform duration-300 ease-in-out group-hover:translate-x-0.5" />
          </AnimatedGradientText>
        </Link>
        <h1
          className={
            "text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-center mb-8 max-w-screen-md"
          }
        >
          {t("title")}
        </h1>
        <p
          className={
            "text-lg sm:text-xl md:text-2xl text-muted-foreground text-center mb-4 max-w-screen-sm"
          }
        >
          {t("subtitle")}
        </p>
        <p
          className={
            "text-lg sm:text-xl md:text-2xl text-muted-foreground text-center mb-12 max-w-screen-sm"
          }
        >
          {t("subtitleSecondary")}
        </p>
        <ExtensionChooser />
      </div>

      <div className="flex items-center justify-center min-h-screen snap-always snap-center">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 p-8 sm:p-24">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-lg border-border border-2 drop-shadow-2xl hover:drop-shadow-lg"
            >
              <div className="p-8">
                <h5 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-left mb-8 max-w-screen-md">
                  {feature.title}
                </h5>
                <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground mb-12 text-left max-w-screen-md">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="min-h-screen">
        <div className="flex items-center justify-center">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-2xl p-12 py-16 w-full">
            <div className="mt-4">
              <h1
                className={
                  "text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-left mb-8 max-w-screen-md"
                }
              >
                {t("automaticSectionTitle")}
              </h1>
              <p
                className={
                  "text-lg sm:text-xl md:text-2xl text-gray-500 dark:text-gray-400 mb-12 text-left max-w-screen-md"
                }
              >
                {t("automaticSectionDescription")}
              </p>
            </div>
            <div className="rounded-2xl bg-gradient-to-t from-red-700 to-red-900 p-4 border-none outline-none sm:p-8">
              <Image
                src={"/_static/chrome_ext.png"}
                alt={t("chromeAlt")}
                width={1920}
                height={1080}
                sizes="100vw"
                className="w-full h-full rounded-2xl"
              />
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-2xl p-12 w-full py-16">
            <div className="rounded-2xl bg-gradient-to-t from-red-700 to-red-900 p-4 border-none outline-none sm:p-8">
              <Image
                src={"/_static/att_report.png"}
                alt={t("reportAlt")}
                width={1894}
                height={1020}
                className="w-full h-full rounded-2xl"
              />
            </div>
            <div className="mt-4">
              <h1
                className={
                  "text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-left mb-8 max-w-screen-md"
                }
              >
                {t("reportSectionTitle")}
              </h1>
              <p
                className={
                  "text-lg sm:text-xl md:text-2xl text-muted-foreground mb-12 text-left max-w-screen-md"
                }
              >
                {t("reportSectionDescription")}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div
        className={
          "flex flex-col items-center justify-center p-2 min-h-screen snap-always snap-center"
        }
      >
        <h1
          className={
            "text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-center mb-8 max-w-screen-md"
          }
        >
          {t("ctaTitle")}
        </h1>
        <p
          className={
            "text-lg sm:text-xl md:text-2xl text-muted-foreground text-center mb-12 max-w-screen-sm"
          }
        >
          {t("ctaDescription")}
        </p>
        <ExtensionChooser />
      </div>
    </div>
  );
};

export default Home;
