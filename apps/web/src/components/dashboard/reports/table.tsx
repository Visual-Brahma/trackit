"use client";

import { CaretSortIcon } from "@radix-ui/react-icons";
import { Button, buttonVariants } from "@repo/ui/button";
import { Checkbox } from "@repo/ui/checkbox";
import { ColumnDef } from "@tanstack/react-table";
import { Link } from "@/i18n/navigation";
import { useFormatter, useTranslations } from "next-intl";
import { useMemo } from "react";
import ListTable from "@/components/dashboard/table";

export interface AttendanceReportItem {
  id: number;
  meetCode: string;
  date: Date;
  participantsCount: number;
  duration: string;
  groupId: string;
  slug: string;
}

export function AttendanceReportsTable({
  data,
}: {
  data: AttendanceReportItem[];
}) {
  const t = useTranslations("Reports");
  const common = useTranslations("Common");
  const tableT = useTranslations("Table");
  const format = useFormatter();

  const columns = useMemo<ColumnDef<AttendanceReportItem>[]>(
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
        accessorKey: "meetCode",
        header: t("meetCode"),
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
              {t("date")}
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
        accessorKey: "duration",
        header: ({ column }) => {
          return (
            <Button
              variant="ghost"
              onClick={() =>
                column.toggleSorting(column.getIsSorted() === "asc")
              }
            >
              {t("duration")}
              <CaretSortIcon className="ml-2 h-4 w-4" />
            </Button>
          );
        },
      },
      {
        id: "participants",
        accessorKey: "participantsCount",
        header: ({ column }) => {
          return (
            <Button
              variant="ghost"
              onClick={() =>
                column.toggleSorting(column.getIsSorted() === "asc")
              }
            >
              {t("participants")}
              <CaretSortIcon className="ml-2 h-4 w-4" />
            </Button>
          );
        },
      },
      {
        id: "view",
        header: t("viewReport"),
        cell: ({ row }) => (
          <Link
            href={`/g/${row.original.groupId}/r/${row.original.slug}`}
            className={buttonVariants()}
          >
            {common("view")}
          </Link>
        ),
        enableHiding: false,
      },
    ],
    [common, format, t, tableT],
  );

  return <ListTable<AttendanceReportItem> data={data} columns={columns} />;
}
