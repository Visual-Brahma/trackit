"use client";

import { Button } from "@repo/ui/button";
import { signIn } from "next-auth/react";
import { useTranslations } from "next-intl";
import { usePathname } from "@/i18n/navigation";

export default function SignInButton({
  callbackUrl,
}: {
  callbackUrl?: string;
}) {
  const t = useTranslations("Auth");
  const pathname = usePathname();

  return (
    <Button
      onClick={() =>
        signIn(undefined, { callbackUrl: callbackUrl ?? pathname })
      }
    >
      {t("signIn")}
    </Button>
  );
}
