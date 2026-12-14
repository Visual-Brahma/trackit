import { buttonVariants } from "@repo/ui/button";
import { Link } from "@/i18n/navigation";
import { getTranslations } from "next-intl/server";

const TestPage = async () => {
  const t = await getTranslations("Test");

  return (
    <div>
      <h1>{t("title")}</h1>
      <Link
        href={"/test/email"}
        className={buttonVariants({ variant: "ghost" })}
      >
        {t("testEmails")}
      </Link>
    </div>
  );
};

export default TestPage;
