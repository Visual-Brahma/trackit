import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@repo/ui/dropdown";

import { Button, buttonVariants } from "@repo/ui/button";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";

export const ExtensionDropdown = ({ className }: { className?: string }) => {
  const t = useTranslations("Extension");

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="default" size={"xl"} className={className}>
          {t("getFree")}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <a href="https://microsoftedge.microsoft.com/addons/detail/trackit-meet-attendance/chidnckliojipjihhfmjdmehaglhplcl">
          <DropdownMenuItem>{t("edge")}</DropdownMenuItem>
        </a>
        <a href="https://chromewebstore.google.com/detail/trackit-meet-attendance-t/aopejafeamijmefcoclhohoaggbfhcgh">
          <DropdownMenuItem>{t("chrome")}</DropdownMenuItem>
        </a>
        <a href="https://addons.mozilla.org/en-US/firefox/addon/trackit">
          <DropdownMenuItem>{t("firefox")}</DropdownMenuItem>
        </a>
        <a href="https://chromewebstore.google.com/detail/trackit-meet-attendance-t/aopejafeamijmefcoclhohoaggbfhcgh">
          <DropdownMenuItem>{t("brave")}</DropdownMenuItem>
        </a>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

const ExtensionChooser = () => {
  const t = useTranslations("Extension");

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-2xl sm:text-4xl md:text-7xl p-8">
      <Link
        href={"/dashboard"}
        className={buttonVariants({ variant: "default", size: "xl" })}
      >
        {t("getStarted")}
      </Link>
      <ExtensionDropdown />
    </div>
  );
};

export default ExtensionChooser;
