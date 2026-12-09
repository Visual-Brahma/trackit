import AnimatedGradientText from "@repo/ui/animated-gradient-text";
import { buttonVariants } from "@repo/ui/button";
import { cn } from "@repo/ui/utils";
import { ChevronRight } from "lucide-react";
import { Metadata } from "next";
import { Link } from "@/i18n/navigation";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";

export async function generateMetadata({
  params: { locale },
}: {
  params: { locale: Locale };
}): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "Marketing.InPerson" });

  return {
    title: t("title"),
    description: t("description"),
    keywords: t.raw("keywords") as string[],
  };
}

export default async function InPersonEventsPage({
  params: { locale },
}: {
  params: { locale: Locale };
}) {
  const t = await getTranslations({
    locale,
    namespace: "Marketing.InPerson",
  });

  const features = [
    {
      id: 1,
      title: t("features.checkInTitle"),
      description: t("features.checkInDescription"),
    },
    {
      id: 2,
      title: t("features.secureTitle"),
      description: t("features.secureDescription"),
    },
    {
      id: 3,
      title: t("features.domainsTitle"),
      description: t("features.domainsDescription"),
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
          "flex flex-col items-center justify-center p-2 min-h-screen snap-always snap-center"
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
          {t("heading")}
        </h1>
        <p
          className={
            "text-lg sm:text-xl md:text-2xl text-muted-foreground text-center mb-12 max-w-screen-sm"
          }
        >
          {t("subtitle")}
        </p>
        <Link href="/dashboard/in-person" className={buttonVariants()}>
          {t("createEvent")}
        </Link>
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
        <Link href="/dashboard/in-person" className={buttonVariants()}>
          {t("createEvent")}
        </Link>
      </div>
    </div>
  );
}
