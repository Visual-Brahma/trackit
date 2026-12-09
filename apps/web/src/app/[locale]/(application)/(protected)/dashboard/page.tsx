import {
  FeatureCard,
  FeatureCardProps,
} from "@/components/dashboard/feature-card";
import { UpdateNotes } from "@/components/dashboard/update-notes";
import { ExtensionDropdown } from "@/components/extension-chooser";
import { TypographyH2, TypographyH4 } from "@repo/ui/typography";
import {
  FileBarChart2Icon,
  MapPinIcon,
  // StickyNoteIcon,
  UsersIcon,
} from "lucide-react";
import { getServerSession } from "next-auth";
import { getTranslations } from "next-intl/server";

const DashboardPage = async () => {
  const session = await getServerSession();
  const t = await getTranslations("Dashboard");

  const features: FeatureCardProps[] = [
    {
      title: t("featureInPersonTitle"),
      description: t("featureInPersonDescription"),
      icon: <MapPinIcon className="mr-2 h-4 w-4" />,
      href: "/dashboard/in-person",
    },
    {
      title: t("featureReportsTitle"),
      description: t("featureReportsDescription"),
      icon: <FileBarChart2Icon className="mr-2 h-4 w-4" />,
      href: "/dashboard/reports",
    },
    {
      title: t("featureGroupsTitle"),
      description: t("featureGroupsDescription"),
      icon: <UsersIcon className="mr-2 h-4 w-4" />,
      href: "/dashboard/groups",
    },
  ];

  return (
    <div>
      <TypographyH2>{t("title")}</TypographyH2>
      <div className="my-6 p-2">
        <p>
          {t("welcome", { name: session?.user?.name ?? "" })}
        </p>
      </div>
      <TypographyH4 className="p-2">{t("tryFeatures")}</TypographyH4>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 p-2">
        {features.map((feature) => (
          <FeatureCard key={feature.title} {...feature} />
        ))}
      </div>
      <ExtensionDropdown className="mt-6 m-2 p-4" />
      <UpdateNotes />
    </div>
  );
};

export default DashboardPage;
