import { Heading, Hr, Button, Text, Link } from "@react-email/components";
import * as React from "react";
import EmailLayout from "./layout";
import { appName } from "@/lib/constants/brand";
import { buttonVariants } from "@repo/ui/button";
import environmentVariables from "@/config/environment";
import type { Locale } from "@/i18n/routing";
import { getEmailTranslator } from "@/i18n/email-translator";

export interface MagicLinkEmailProps {
  url: string;
  host: string;
  locale?: Locale;
}

export const MagicLinkEmail = ({
  url,
  host,
  locale = "en",
}: MagicLinkEmailProps) => {
  const { t } = getEmailTranslator(locale);
  const previewText = t("magicLinkPreview", { appName });

  return (
    <EmailLayout previewText={previewText} locale={locale}>
      <Heading className="text-2xl font-normal text-center my-8 mx-0">
        {t("magicLinkHeading")}
      </Heading>
      <Text>
        {t("magicLinkWelcome", { appName })}<br />
        <br />
        {t("magicLinkInstructions")}
      </Text>
      <Button href={url} className={buttonVariants()}>
        {t("magicLinkButton")}
      </Button>
      <Text>{t("magicLinkCopy")}</Text>
      <Link href={url}>{url}</Link>

      <Hr className="border border-solid border-[#eaeaea] my-4 mx-0 w-full" />
      <Text className="text-muted">
        {t.rich("magicLinkFooter", {
          appName: (chunks) => (
            <Link href={environmentVariables.baseUrl}>{chunks}</Link>
          ),
        })}
      </Text>
    </EmailLayout>
  );
};

export default MagicLinkEmail;
