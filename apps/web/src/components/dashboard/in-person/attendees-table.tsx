"use client";

import { CaretSortIcon } from "@radix-ui/react-icons";
import { Button } from "@repo/ui/button";
import { Checkbox } from "@repo/ui/checkbox";
import { ColumnDef } from "@tanstack/react-table";
import { Avatar, AvatarFallback, AvatarImage } from "@repo/ui/avatar";
import { useFormatter, useTranslations } from "next-intl";
import { useMemo } from "react";
import ListTable from "@/components/dashboard/table";

export interface InPersonEventAttendanceReportParticipant {
  email: string;
  name: string | null;
  image: string | null;
  checkInTime: Date | null;
}

export function InPersonAttendeesTable({
  data,
}: {
  data: InPersonEventAttendanceReportParticipant[];
}) {
  const t = useTranslations("InPerson");
  const common = useTranslations("Common");
  const tableT = useTranslations("Table");
  const format = useFormatter();

  const columns = useMemo<
    ColumnDef<InPersonEventAttendanceReportParticipant>[]
  >(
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
        enableHiding: false,
        header: ({ column }) => {
          return (
            <Button
              variant="ghost"
              onClick={() =>
                column.toggleSorting(column.getIsSorted() === "asc")
              }
            >
              {t("attendeesTable.participantName")}
              <CaretSortIcon className="ml-2 h-4 w-4" />
            </Button>
          );
        },
        cell: ({ row }) => (
          <div className="flex items-center gap-2">
            <Avatar>
              <AvatarImage
                src={
                  row.original.image ||
                  `https://api.dicebear.com/7.x/notionists-neutral/svg?seed=${row.getValue(
                    "name",
                  )}`
                }
              />
              <AvatarFallback>
                {(row.getValue("name") as string)
                  .split(" ")
                  .map((x) => x[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>
            <p>{row.getValue("name")}</p>
          </div>
        ),
      },
      {
        accessorKey: "email",
        header: t("attendeesTable.email"),
        enableHiding: false,
      },
      {
        id: "checkInTime",
        accessorKey: "checkInTime",
        header: ({ column }) => {
          return (
            <Button
              variant="ghost"
              onClick={() =>
                column.toggleSorting(column.getIsSorted() === "asc")
              }
            >
              {t("attendeesTable.checkInTime")}
              <CaretSortIcon className="ml-2 h-4 w-4" />
            </Button>
          );
        },
        cell: ({ row }) =>
          row.original.checkInTime
            ? format.dateTime(row.original.checkInTime, {
                hour: "numeric",
                minute: "numeric",
              })
            : common("notCheckedIn"),
      },
    ],
    [common, format, t, tableT],
  );

  return (
    <ListTable<InPersonEventAttendanceReportParticipant>
      data={data}
      columns={columns}
    />
  );
}
