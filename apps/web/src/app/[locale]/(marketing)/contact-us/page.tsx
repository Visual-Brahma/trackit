"use client";
import { Button } from "@repo/ui/button";
import { useTranslations } from "next-intl";

export default function ContactUs() {
  const t = useTranslations("Marketing.Contact");

  return (
    <div className="flex mx-5 min-h-screen max-w-screen-xl items-center justify-between xl:mx-auto">
      <div className="mt-4">
        <h1
          className={
            "text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-left mb-8 max-w-screen-md"
          }
        >
          {t("title")}
        </h1>
        <p
          className={
            "text-lg sm:text-xl md:text-2xl text-muted-foreground mb-12 text-left"
          }
        >
          {t.rich("description", {
            email: (chunks) => (
              <a
                href="mailto:teamtrackit@gmail.com"
                className={"text-primary underline-offset-4 hover:underline"}
              >
                {chunks}
              </a>
            ),
          })}
        </p>
        <div className="w-full flex items-center justify-start">
          <Button
            onClick={() => {
              window.tidioChatApi.display(true);
              window.tidioChatApi.open();
            }}
          >
            {t("chatNow")}
          </Button>
        </div>
      </div>
    </div>
  );
}
