"use client";

import { useEffect } from "react";
import { setUserTimeZone } from "@/lib/api/user";

const COOKIE_NAME = "USER_TIME_ZONE";

export function TimeZoneSync() {
  useEffect(() => {
    const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (!timeZone) return;

    const current = document.cookie
      .split("; ")
      .find((cookie) => cookie.startsWith(`${COOKIE_NAME}=`))
      ?.split("=")[1];

    if (current === timeZone) return;

    document.cookie = `${COOKIE_NAME}=${encodeURIComponent(
      timeZone,
    )}; path=/; max-age=31536000; samesite=lax`;
    void setUserTimeZone(timeZone);
  }, []);

  return null;
}
