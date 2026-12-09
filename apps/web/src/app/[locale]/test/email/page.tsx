import { render } from "@react-email/render";
import PreviewEmailTemplate from "./preview-email";
import MagicLinkEmail from "@/emails/magic-link-email";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";

const PreviewEmail = async ({ params }: { params: { locale: Locale } }) => {
  const t = await getTranslations("Test");
  const emailTemplates: {
    id: string;
    name: string;
    email: string;
  }[] = [
    {
      id: "magic-link",
      name: t("magicLink"),
      email: render(
        <MagicLinkEmail
          host="trackit.visualbrahma.tech"
          url="https://trackit.visualbrahma.tech/some-verification-url"
          locale={params.locale}
        />,
        {
          pretty: true,
        },
      ),
    },
  ];

  return (
    <div>
      <h1>{t("previewEmail")}</h1>
      <PreviewEmailTemplate emailTemplates={emailTemplates} />
    </div>
  );
};

export default PreviewEmail;
