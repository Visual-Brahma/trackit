"use client";

import { CaretSortIcon } from "@radix-ui/react-icons";
import { Button, buttonVariants } from "@repo/ui/button";
import { Checkbox } from "@repo/ui/checkbox";
import { toast } from "@repo/ui/sonner";
import { ColumnDef } from "@tanstack/react-table";
import { Link } from "@/i18n/navigation";
import { useLocale, useFormatter, useTranslations } from "next-intl";
import { useMemo } from "react";
import { routing } from "@/i18n/routing";
import ListTable from "@/components/dashboard/table";

export interface InPersonEventItem {
  name: string;
  slug: string;
  date: Date;
  startTime: Date;
  endTime: Date | null;
}

export function InPersonEventsTable({ data }: { data: InPersonEventItem[] }) {
  const t = useTranslations("InPerson");
  const common = useTranslations("Common");
  const tableT = useTranslations("Table");
  const format = useFormatter();
  const locale = useLocale();

  const columns = useMemo<ColumnDef<InPersonEventItem>[]>(
    () => [
      {
        id: "select",
        header: ({ table }) => (
          <Checkbox
            checked={
              table.getIsAllPageRowsSelected() ||
              (table.getIsSomePageRowsSelected() && "indeterminate")
            }
            onCheckedChange={(value) =>
              table.toggleAllPageRowsSelected(!!value)
            }
            aria-label={tableT("selectAll")}
          />
        ),
        cell: ({ row }) => (
          <Checkbox
            checked={row.getIsSelected()}
            onCheckedChange={(value) => row.toggleSelected(!!value)}
            aria-label={tableT("selectRow")}
          />
        ),
        enableSorting: false,
        enableHiding: false,
      },
      {
        accessorKey: "name",
        header: t("table.eventName"),
        enableHiding: false,
      },
      {
        id: "date",
        accessorKey: "date",
        header: ({ column }) => {
          return (
            <Button
              variant="ghost"
              onClick={() =>
                column.toggleSorting(column.getIsSorted() === "asc")
              }
            >
              {t("table.date")}
              <CaretSortIcon className="ml-2 h-4 w-4" />
            </Button>
          );
        },
        cell: ({ row }) =>
          format.dateTime(row.original.date, {
            day: "2-digit",
            month: "short",
            year: "numeric",
          }),
      },
      {
        id: "startTime",
        accessorKey: "startTime",
        header: ({ column }) => {
          return (
            <Button
              variant="ghost"
              onClick={() =>
                column.toggleSorting(column.getIsSorted() === "asc")
              }
            >
              {t("table.startTime")}
              <CaretSortIcon className="ml-2 h-4 w-4" />
            </Button>
          );
        },
        cell: ({ row }) =>
          format.dateTime(row.original.startTime, {
            hour: "numeric",
            minute: "numeric",
          }),
      },
      {
        id: "endTime",
        accessorKey: "endTime",
        header: ({ column }) => {
          return (
            <Button
              variant="ghost"
              onClick={() =>
                column.toggleSorting(column.getIsSorted() === "asc")
              }
            >
              {t("table.endTime")}
              <CaretSortIcon className="ml-2 h-4 w-4" />
            </Button>
          );
        },
        cell: ({ row }) =>
          row.original.endTime
            ? format.dateTime(row.original.endTime, {
                hour: "numeric",
                minute: "numeric",
              })
            : "-",
      },
      {
        id: "view",
        header: t("table.viewReport"),
        cell: ({ row }) => {
          const hasLocalePrefix =
            locale !== routing.defaultLocale ? `/${locale}` : "";
          const publicPath = `${hasLocalePrefix}/in-person/${row.original.slug}`;

          return (
            <div className="flex flex-col sm:flex-row items-center justify-center gap-2">
              <Button
                variant={"secondary"}
                onClick={async () => {
                  await navigator.clipboard.writeText(
                    `${window.location.origin}${publicPath}`,
                  );
                  toast.success(common("linkCopied"));
                }}
              >
                {common("share")}
              </Button>
              <Link
                href={`/dashboard/in-person/${row.original.slug}`}
                className={buttonVariants()}
              >
                {common("view")}
              </Link>
            </div>
          );
        },
        enableHiding: false,
      },
    ],
    [common, format, locale, t, tableT],
  );

  return <ListTable<InPersonEventItem> data={data} columns={columns} />;
}
