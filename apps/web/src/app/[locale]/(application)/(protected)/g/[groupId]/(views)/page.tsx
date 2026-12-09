import { getTranslations } from "next-intl/server";

const GroupStreamPage = async () => {
  const t = await getTranslations("Groups");

  return (
    <div>
      <h1>{t("streamTitle")}</h1>
    </div>
  );
};

export default GroupStreamPage;
