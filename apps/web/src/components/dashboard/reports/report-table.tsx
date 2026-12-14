"use client";

import { CaretSortIcon } from "@radix-ui/react-icons";
import { Button } from "@repo/ui/button";
import { Checkbox } from "@repo/ui/checkbox";
import { Progress } from "@repo/ui/progress";
import { ColumnDef } from "@tanstack/react-table";
import { Avatar, AvatarFallback, AvatarImage } from "@repo/ui/avatar";
import { useFormatter, useTranslations } from "next-intl";
import { useMemo } from "react";
import ListTable from "@/components/dashboard/table";

export interface AttendanceReportParticipant {
  id: string;
  name: string;
  joinTime: string;
  exitTime: string;
  attendancePercentage: number;
  avatar?: string;
}

export function AttendanceReportParticipantsTable({
  data,
}: {
  data: AttendanceReportParticipant[];
}) {
  const t = useTranslations("Reports");
  const tableT = useTranslations("Table");
  const format = useFormatter();

  const columns = useMemo<ColumnDef<AttendanceReportParticipant>[]>(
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
              {t("participantsTable.participantName")}
              <CaretSortIcon className="ml-2 h-4 w-4" />
            </Button>
          );
        },
        cell: ({ row }) => (
          <div className="flex items-center gap-2">
            <Avatar>
              <AvatarImage
                src={
                  row.original.avatar ||
                  `https://api.dicebear.com/9.x/initials/svg?seed=${row.getValue(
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
        id: "joinTime",
        accessorKey: "joinTime",
        header: ({ column }) => {
          return (
            <Button
              variant="ghost"
              onClick={() =>
                column.toggleSorting(column.getIsSorted() === "asc")
              }
            >
              {t("participantsTable.joinTime")}
              <CaretSortIcon className="ml-2 h-4 w-4" />
            </Button>
          );
        },
      },
      {
        id: "exitTime",
        accessorKey: "exitTime",
        header: ({ column }) => {
          return (
            <Button
              variant="ghost"
              onClick={() =>
                column.toggleSorting(column.getIsSorted() === "asc")
              }
            >
              {t("participantsTable.exitTime")}
              <CaretSortIcon className="ml-2 h-4 w-4" />
            </Button>
          );
        },
      },
      {
        accessorKey: "attendancePercentage",
        header: ({ column }) => {
          return (
            <Button
              variant="ghost"
              onClick={() =>
                column.toggleSorting(column.getIsSorted() === "asc")
              }
            >
              {t("participantsTable.attendancePercentage")}
              <CaretSortIcon className="ml-2 h-4 w-4" />
            </Button>
          );
        },
        cell: ({ row }) => (
          <div className="flex items-center justify-between gap-2 max-w-sm">
            <Progress value={row.original.attendancePercentage} />
            {format.number(row.original.attendancePercentage / 100, {
              style: "percent",
            })}
          </div>
        ),
        enableHiding: false,
      },
    ],
    [format, t, tableT],
  );

  return (
    <ListTable<AttendanceReportParticipant> data={data} columns={columns} />
  );
}
