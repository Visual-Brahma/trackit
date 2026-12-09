"use server";
import { cookies } from "next/headers";
import { getServerSession } from "next-auth";
import { dbClient } from "@/lib/db/db_client";
import { routing, type Locale } from "@/i18n/routing";

const LOCALE_COOKIE = "NEXT_LOCALE";
const TIME_ZONE_COOKIE = "USER_TIME_ZONE";
const COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

export const setNewsletterPreference = async (
  isSubscribed: boolean,
  email: string,
) => {
  try {
    dbClient
      .updateTable("User")
      .set({
        newsletter: isSubscribed,
      })
      .where("email", "=", email)
      .execute();
    return true;
  } catch (error) {
    console.error(error);
    return false;
  }
};

export const fetchUserProfile = async (email: string) => {
  try {
    const response = dbClient
      .selectFrom("User")
      .select(["email", "name", "newsletter", "image", "locale", "timeZone"])
      .where("email", "=", email)
      .executeTakeFirst();

    if (response) {
      return response;
    }
  } catch (error) {
    console.error(error);
  }
};

export const setUserName = async (name: string, email: string) => {
  try {
    dbClient
      .updateTable("User")
      .set({
        name,
      })
      .where("email", "=", email)
      .execute();
    return true;
  } catch (error) {
    console.error(error);
    return false;
  }
};

export const syncUserPreferences = async () => {
  const session = await getServerSession();
  const email = session?.user?.email;
  if (!email) {
    return null;
  }

  const profile = await fetchUserProfile(email);
  if (!profile) {
    return null;
  }

  const locale = (routing.locales.includes(profile.locale as Locale)
    ? profile.locale
    : routing.defaultLocale) as Locale;

  let timeZone = "UTC";
  try {
    new Intl.DateTimeFormat("en", { timeZone: profile.timeZone });
    timeZone = profile.timeZone;
  } catch {
    // Keep UTC when the stored zone is invalid.
  }

  cookies().set(LOCALE_COOKIE, locale, {
    path: "/",
    maxAge: COOKIE_MAX_AGE,
    sameSite: "lax",
  });
  cookies().set(TIME_ZONE_COOKIE, timeZone, {
    path: "/",
    maxAge: COOKIE_MAX_AGE,
    sameSite: "lax",
  });

  return { locale, timeZone };
};

export const setUserLocale = async (locale: string) => {
  if (!routing.locales.includes(locale as Locale)) {
    return false;
  }

  cookies().set(LOCALE_COOKIE, locale, {
    path: "/",
    maxAge: COOKIE_MAX_AGE,
    sameSite: "lax",
  });

  const session = await getServerSession();
  const email = session?.user?.email;
  if (!email) {
    return true;
  }

  try {
    await dbClient
      .updateTable("User")
      .set({ locale })
      .where("email", "=", email)
      .execute();
    return true;
  } catch (error) {
    console.error(error);
    return false;
  }
};

export const setUserTimeZone = async (timeZone: string) => {
  if (!timeZone || timeZone.length > 64) {
    return false;
  }

  try {
    new Intl.DateTimeFormat("en", { timeZone });
  } catch {
    return false;
  }

  cookies().set(TIME_ZONE_COOKIE, timeZone, {
    path: "/",
    maxAge: COOKIE_MAX_AGE,
    sameSite: "lax",
  });

  const session = await getServerSession();
  const email = session?.user?.email;
  if (!email) {
    return true;
  }

  try {
    await dbClient
      .updateTable("User")
      .set({ timeZone })
      .where("email", "=", email)
      .execute();
    return true;
  } catch (error) {
    console.error(error);
    return false;
  }
};
