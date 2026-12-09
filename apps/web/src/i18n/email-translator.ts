import { createFormatter, createTranslator } from "next-intl";
import en from "../../messages/en.json";
import ptBR from "../../messages/pt-BR.json";
import { routing, type Locale } from "./routing";

const messages = {
  en,
  "pt-BR": ptBR,
} as const;

export const resolveLocale = (value?: string | null): Locale =>
  routing.locales.includes(value as Locale)
    ? (value as Locale)
    : routing.defaultLocale;

export const getEmailTranslator = (locale: Locale) => {
  const safeLocale = resolveLocale(locale);
  const localeMessages = messages[safeLocale];

  return {
    t: createTranslator({
      locale: safeLocale,
      messages: localeMessages,
      namespace: "Auth",
    }),
    format: createFormatter({
      locale: safeLocale,
      timeZone: "UTC",
    }),
  };
};
