import { TypographyH3 } from "@repo/ui/typography";
import { getTranslations } from "next-intl/server";

export const UpdateNotes = async () => {
  const t = await getTranslations("UpdateNotes");
  const updates = t.raw("items") as string[];

  return (
    <div className="mt-6 m-2 p-4 italic rounded-lg bg-secondary">
      <TypographyH3>{t("title")}</TypographyH3>
      <ul className="prose ml-4 my-4 list-disc list-inside">
        {updates.map((update) => (
          <li key={update}>{update}</li>
        ))}
      </ul>
    </div>
  );
};
