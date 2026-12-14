"use client";
import { buttonVariants } from "@repo/ui/button";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { LocaleSwitcher } from "./locale-switcher";

const Footer = () => {
  const t = useTranslations("Footer");

  return (
    <div className="w-full border-t border-border py-5 text-center self-end">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center">
        <div className="text-center sm:text-left">
          <p className="text-sm">
            {t("rights", { year: new Date().getFullYear() })}
          </p>
        </div>
        <div className="flex flex-col mt-4 sm:mt-0 sm:flex-row items-center">
          <Link
            href="/privacy-policy"
            className={buttonVariants({ variant: "ghost" })}
          >
            {t("privacy")}
          </Link>
          <Link href="/guide" className={buttonVariants({ variant: "ghost" })}>
            {t("guide")}
          </Link>
          <Link
            href="/feedback"
            className={buttonVariants({ variant: "ghost" })}
          >
            {t("feedback")}
          </Link>
          <a
            href="https://github.com/Visual-Brahma/trackit"
            className={buttonVariants({ variant: "ghost" })}
          >
            {t("contribute")}
          </a>
          <a
            href="https://www.buymeacoffee.com/blaze2004"
            className={buttonVariants({ variant: "ghost" })}
          >
            {t("donate")}
          </a>
          <button
            onClick={() => {
              window.tidioChatApi.display(true);
              window.tidioChatApi.open();
            }}
            className={buttonVariants({ variant: "ghost" })}
          >
            {t("contactUs")}
          </button>
          <LocaleSwitcher className="w-[150px] sm:ml-2" />
        </div>
      </div>
    </div>
  );
};

export default Footer;
