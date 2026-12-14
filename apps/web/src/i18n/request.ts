import { cookies } from "next/headers";
import { getRequestConfig } from "next-intl/server";
import { routing, type Locale } from "./routing";

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale = routing.locales.includes(requested as Locale)
    ? (requested as Locale)
    : routing.defaultLocale;

  let timeZone = "UTC";
  try {
    timeZone = cookies().get("USER_TIME_ZONE")?.value || timeZone;
  } catch {
    // cookies() is unavailable during static rendering; keep the default.
  }

  return {
    locale,
    timeZone,
    messages: (await import(`../../messages/${locale}.json`)).default,
  };
});
