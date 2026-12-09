"use client";

import { useEffect } from "react";
import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import {
  setUserTimeZone,
  syncUserPreferences,
} from "@/lib/api/user";

const LOCALE_COOKIE = "NEXT_LOCALE";
const TIME_ZONE_COOKIE = "USER_TIME_ZONE";
const COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

const hasCookie = (name: string) =>
  document.cookie.split("; ").some((cookie) => cookie.startsWith(`${name}=`));

const writeCookie = (name: string, value: string) => {
  document.cookie = `${name}=${encodeURIComponent(
    value,
  )}; path=/; max-age=${COOKIE_MAX_AGE}; samesite=lax`;
};

export function PreferencesSync() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const browserTimeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const explicitLocale = routing.locales.find(
      (item) =>
        item !== routing.defaultLocale &&
        window.location.pathname.startsWith(`/${item}`),
    );

    // An explicit URL locale wins over the stored preference.
    if (explicitLocale) {
      if (!hasCookie(LOCALE_COOKIE)) writeCookie(LOCALE_COOKIE, explicitLocale);
      if (!hasCookie(TIME_ZONE_COOKIE) && browserTimeZone) {
        writeCookie(TIME_ZONE_COOKIE, browserTimeZone);
        void setUserTimeZone(browserTimeZone);
      }
      return;
    }

    if (hasCookie(LOCALE_COOKIE) && hasCookie(TIME_ZONE_COOKIE)) {
      return;
    }

    void syncUserPreferences().then((preferences) => {
      if (preferences) {
        if (preferences.locale !== locale) {
          router.replace(
            `${pathname}${window.location.search}${window.location.hash}`,
            { locale: preferences.locale },
          );
        } else if (!hasCookie(TIME_ZONE_COOKIE)) {
          router.refresh();
        }
        return;
      }

      // Anonymous visitors use their browser time zone.
      if (!hasCookie(TIME_ZONE_COOKIE) && browserTimeZone) {
        writeCookie(TIME_ZONE_COOKIE, browserTimeZone);
        void setUserTimeZone(browserTimeZone);
        router.refresh();
      }
    });
  }, [locale, pathname, router]);

  return null;
}
