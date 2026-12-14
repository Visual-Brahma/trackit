import { buttonVariants } from "@repo/ui/button";
import { TypographyP } from "@repo/ui/typography";
import { Link } from "@/i18n/navigation";
import { Alert, AlertDescription, AlertTitle } from "@repo/ui/alert";
import { CheckCircleIcon } from "lucide-react";
import SignInButton from "@/components/signin-button";
import RegisterToInPersonEventAction from "./register";
import InPersonEventQrCode from "./qr";
import { getTranslations } from "next-intl/server";

export default async function PageAction({
  email,
  event,
  hasCheckedIn,
  hasRegistered,
  userId,
}: {
  email: string | null | undefined;
  event: {
    slug: string;
    id: number;
    name: string;
    venue: string | null;
    allowedEmailDomains: string[];
    allowedEmails: string[];
    startTime: Date;
    endTime: Date | null;
  };
  hasCheckedIn: boolean;
  hasRegistered: boolean;
  userId?: string;
}) {
  const t = await getTranslations("InPerson.public");

  if (event.endTime && event.endTime < new Date()) {
    return (
      <div className="flex flex-col items-center justify-center lg:items-start">
        <TypographyP className="mb-4">{t("ended")}</TypographyP>
        <Link href={`/dashboard/in-person`} className={buttonVariants()}>
          {t("createOwn")}
        </Link>
      </div>
    );
  }

  if (!email) {
    return (
      <div className="flex flex-col items-center justify-center lg:items-start">
        <TypographyP className="mb-4">{t("mustSignIn")}</TypographyP>
        <SignInButton />
      </div>
    );
  }

  const hasAccess =
    event.allowedEmails.length > 0
      ? event.allowedEmails.includes(email)
      : event.allowedEmailDomains.length > 0
        ? event.allowedEmailDomains.some(
            (domain) => email.split("@")![1] == domain,
          )
        : true;

  if (!hasAccess) {
    return (
      <div className="flex flex-col items-center justify-center lg:items-start">
        <TypographyP className="mb-4 text-destructive">{t("noAccess")}</TypographyP>
        <Link href={`/dashboard/in-person`} className={buttonVariants()}>
          {t("createOwnEvent")}
        </Link>
      </div>
    );
  }

  if (hasCheckedIn) {
    return (
      <div className="flex flex-col items-center justify-center lg:items-start gap-4">
        <Alert variant="success">
          <CheckCircleIcon className="h-4 w-4" />
          <AlertTitle>{t("success")}</AlertTitle>
          <AlertDescription>{t("alreadyCheckedIn")}</AlertDescription>
        </Alert>
        <Link href={`/dashboard/in-person`} className={buttonVariants()}>
          {t("createOwnEvent")}
        </Link>
      </div>
    );
  }

  if (hasRegistered && userId) {
    return (
      <div className="flex flex-col items-center justify-center lg:items-start gap-4">
        <InPersonEventQrCode eventId={event.id} userId={userId} />
        <TypographyP>{t("showQr")}</TypographyP>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center lg:items-start gap-4">
      <RegisterToInPersonEventAction eventId={event.id} />
    </div>
  );
}
