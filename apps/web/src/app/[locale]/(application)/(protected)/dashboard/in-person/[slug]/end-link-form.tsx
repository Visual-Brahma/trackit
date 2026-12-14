"use client";
import { endInPersonEvent } from "@/lib/api/in-person";
import { Button } from "@repo/ui/button";
import Loading from "@repo/ui/loading";
import { toast } from "@repo/ui/sonner";
import { useRouter } from "@/i18n/navigation";
import { useState } from "react";
import { useTranslations } from "next-intl";

export default function StopAcceptingResponsesForm({ id }: { id: number }) {
  const router = useRouter();
  const t = useTranslations("InPerson.info");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async () => {
    setIsLoading(true);
    const res = await endInPersonEvent({
      id: id,
      endTime: new Date().toISOString(),
    });

    if (res) {
      toast.success(t("stopped"));
      router.refresh();
    } else {
      toast.error(t("stopError"));
    }
    setIsLoading(false);
  };
  return (
    <Button onClick={handleSubmit}>
      {isLoading ? <Loading /> : t("stopAccepting")}
    </Button>
  );
}
