import { NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import { KyselyAdapter } from "@/lib/db/adapter";
import { dbClient } from "@/lib/db/db_client";
import EmailProvider from "next-auth/providers/email";
import environmentVariables from "@/config/environment";
import { render } from "@react-email/render";
import { cookies, headers } from "next/headers";
import MagicLinkEmail from "@/emails/magic-link-email";
import { plunk } from "@/emails";
import { appName } from "../constants/brand";
import { getEmailTranslator, resolveLocale } from "@/i18n/email-translator";

export const authOptions: NextAuthOptions = {
  adapter: KyselyAdapter(dbClient),
  session: {
    strategy: "jwt",
  },
  theme: {
    logo: "/logo.svg",
    brandColor: "#6B13FA",
  },
  providers: [
    EmailProvider({
      async sendVerificationRequest(params) {
        const { identifier, url } = params;
        const { host } = new URL(url);

        const escapedHost = host.replace(/\./g, "&#8203;.");
        const cookieLocale = cookies().get("NEXT_LOCALE")?.value;
        const acceptLanguage = headers()
          .get("accept-language")
          ?.split(",")[0]
          ?.trim();
        const locale = resolveLocale(cookieLocale ?? acceptLanguage);
        const { t } = getEmailTranslator(locale);

        const html = render(
          MagicLinkEmail({ url, host: escapedHost, locale }),
        );

        await plunk.send({
          name: "Trackit",
          from: "trackit@visualbrahma.tech",
          to: identifier,
          subject: t("magicLinkSubject", { appName }),
          body: html,
        });
      },
    }),
    GoogleProvider({
      clientId: environmentVariables.auth.google.clientId,
      clientSecret: environmentVariables.auth.google.clientSecret,
      allowDangerousEmailAccountLinking: true,
    }),
  ],
};
