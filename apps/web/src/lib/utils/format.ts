export type DurationUnit = "year" | "day" | "hour" | "minute" | "second";

export type DurationPart = {
  unit: DurationUnit;
  value: number;
};

const toDate = (date: Date | string): Date => {
  if (date instanceof Date) return date;
  if (date.includes("T")) return new Date(date);

  const [hours = 0, minutes = 0, seconds = 0] = date.split(":").map(Number);
  return new Date(Date.UTC(1970, 0, 1, hours, minutes, seconds));
};

export const formatTime = (
  date: Date | string,
  locale: string,
  timeZone?: string,
): string => {
  const isTimeOnly = typeof date === "string" && !date.includes("T");
  const value = toDate(date);

  return new Intl.DateTimeFormat(locale, {
    hour: "numeric",
    minute: "numeric",
    timeZone: isTimeOnly ? "UTC" : timeZone,
  }).format(value);
};

export const getDurationParts = (
  date1: Date,
  date2: Date,
): { parts: DurationPart[]; seconds: number } => {
  const difference = Math.abs(date2.getTime() - date1.getTime());
  const seconds = Math.floor(difference / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);
  const years = Math.floor(days / 365);

  const parts: DurationPart[] = [];
  if (years > 0) {
    parts.push({ unit: "year", value: years });
    if (days % 365 > 0) parts.push({ unit: "day", value: days % 365 });
  } else if (days > 0) {
    parts.push({ unit: "day", value: days });
    if (hours % 24 > 0) parts.push({ unit: "hour", value: hours % 24 });
  } else if (hours > 0) {
    parts.push({ unit: "hour", value: hours });
    if (minutes % 60 > 0) parts.push({ unit: "minute", value: minutes % 60 });
  } else if (minutes > 0) {
    parts.push({ unit: "minute", value: minutes });
    if (seconds % 60 > 0) parts.push({ unit: "second", value: seconds % 60 });
  } else {
    parts.push({ unit: "second", value: seconds });
  }

  return { parts, seconds };
};

export const extractMeetCodeFromLink = (url: string): string => {
  const regex = /https:\/\/meet\.google\.com\/(.*)$/;
  const match = url.match(regex);

  if (match) {
    const code = match[1];
    return code || "-";
  } else {
    console.error("Invalid URL format");
    return "-";
  }
};
