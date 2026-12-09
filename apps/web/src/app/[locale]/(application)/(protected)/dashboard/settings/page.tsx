import { TypographyH2, TypographyP, TypographyH3 } from "@repo/ui/typography";
import { fetchUserProfile } from "@/lib/api/user";
import { toast } from "@repo/ui/sonner";
import {
  EmailPreferenceForm,
  NameForm,
} from "@/components/dashboard/settings/forms";
import { getServerSession } from "next-auth";
import { Card, CardContent } from "@repo/ui/card";
import { Button } from "@repo/ui/button";
import { UnAuthenticatedUserError } from "@/components/errors/unauthenticated";
import { getTranslations } from "next-intl/server";
import { LocaleSwitcher } from "@/components/layout/locale-switcher";

const SettingsPage = async () => {
  const session = await getServerSession();
  const t = await getTranslations("Settings");

  if (!session?.user?.email) {
    toast.error(t("errorSession"));
    return <UnAuthenticatedUserError />;
  }

  const profile = await fetchUserProfile(session.user.email);
  if (!profile) {
    toast.error(t("errorProfile"));
    return (
      <div>
        <TypographyP className="text-red-200">
          {t("errorProfileTitle")}
        </TypographyP>
      </div>
    );
  }

  return (
    <div>
      <TypographyH2>{t("title")}</TypographyH2>
      <div className="my-4 mt-6">
        <TypographyH3>{t("general")}</TypographyH3>
        <div className="w-full max-w-screen-md space-y-2">
          <NameForm name={profile.name || ""} email={session.user.email} />
          <div className="flex items-center space-x-4 w-full justify-between">
            <TypographyP>{t("email")}</TypographyP>
            <TypographyP>{profile.email}</TypographyP>
          </div>
          <div className="flex items-center space-x-4 w-full justify-between">
            <TypographyP>{t("language")}</TypographyP>
            <LocaleSwitcher className="w-[180px]" />
          </div>
          <div className="flex items-center space-x-4 w-full justify-between">
            <TypographyP>{t("timeZone")}</TypographyP>
            <TypographyP>{profile.timeZone}</TypographyP>
          </div>
        </div>
      </div>
      <EmailPreferenceForm
        checked={profile.newsletter}
        email={session.user.email}
      />
      <div className="mt-6">
        <TypographyH3>{t("dangerZone")}</TypographyH3>
        <Card className="backdrop-blur-xl backdrop-opacity-60 my-6 bg-destructive/30 ring-2 w-full max-w-md px-2">
          <CardContent className="p-4 flex flex-col items-start justify-center space-y-2">
            <p className="text-sm text-left font-semibold">
              {t("deleteAccountDescription")}
            </p>

            <p>{t("deleteAccountSoon")}</p>

            <Button disabled variant="destructive">
              {t("delete")}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default SettingsPage;
