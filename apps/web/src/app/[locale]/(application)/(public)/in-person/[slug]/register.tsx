"use client";

import { registerToInPersonEvent } from "@/lib/api/in-person";
import { Button } from "@repo/ui/button";
import { LoadingCircle } from "@repo/ui/icons";
import { toast } from "@repo/ui/sonner";
import { useRouter } from "@/i18n/navigation";
import { useState } from "react";
import { useTranslations } from "next-intl";

export default function RegisterToInPersonEventAction({
  eventId,
}: {
  eventId: number;
}) {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const t = useTranslations("InPerson.public");

  const handleRegister = async () => {
    setIsLoading(true);

    const success = await registerToInPersonEvent({
      registrationTime: new Date().toISOString(),
      eventId,
    });

    if (success) {
      toast.success(t("registerSuccess"));
      router.refresh();
    } else {
      toast.error(t("registerError"));
    }
    setIsLoading(false);
  };
  return (
    <Button onClick={handleRegister} disabled={isLoading}>
      {isLoading ? <LoadingCircle /> : t("register")}
    </Button>
  );
}
