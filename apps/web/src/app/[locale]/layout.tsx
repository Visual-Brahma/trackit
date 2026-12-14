import "@repo/ui/styles";
import "../globals.css";
import { Toaster } from "@repo/ui/sonner";
import Script from "next/script";
import type { Metadata, Viewport } from "next";
import { LayoutProps } from "@/types";
import { PT_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { NextIntlClientProvider } from "next-intl";
import {
  getMessages,
  getTranslations,
  setRequestLocale,
} from "next-intl/server";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import { Provider } from "@/components/layout/providers";
import { TidioUserInfo } from "@/components/layout/tidio";
import { PreferencesSync } from "@/components/layout/preferences-sync";
import { routing, type Locale } from "@/i18n/routing";
// import HackathonBanner from "@/components/hackathon-banner";

const PTsansDisplay = PT_Sans({ weight: "400", subsets: ["latin"] });

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params: { locale },
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "Metadata" });

  return {
    title: t("title"),
    description: t("description"),
    metadataBase: new URL("https://trackit.visualbrahma.tech"),
    applicationName: "Trackit",
    keywords: t.raw("keywords") as string[],
    creator: "Visual Brahma",
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#6B13FA",
};

declare global {
  interface Window {
    tidioChatApi: any;
  }
}

export default async function RootLayout({
  children,
  params: { locale },
}: LayoutProps & { params: { locale: string } }) {
  if (!routing.locales.includes(locale as Locale)) {
    notFound();
  }

  setRequestLocale(locale);

  const messages = await getMessages();
  const timeZone = cookies().get("USER_TIME_ZONE")?.value ?? "UTC";

  return (
    <html lang={locale}>
      <body className={PTsansDisplay.className}>
        {/*         <HackathonBanner /> */}
        <NextIntlClientProvider messages={messages} timeZone={timeZone}>
          <Provider>
            {children}
            <TidioUserInfo />
          </Provider>
        </NextIntlClientProvider>
        <Toaster richColors position={"top-right"} />
        <Script
          src="//code.tidio.co/zyi8qkhaweop5tc4oenpsdstwnvcjw6j.js"
          async={true}
        />
        <Analytics />
        <SpeedInsights />
        <PreferencesSync />
      </body>
    </html>
  );
}
