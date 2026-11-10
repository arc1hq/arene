"use client"

import {
  DataTable,
  DataTableColumnHeader,
  createDataTableColumnHelper,
  useDataTable,
} from "@ui/base/data-table"

type Release = { version: string; date: Date; downloads: number }

const releases: Release[] = [
  { version: "2.4.0", date: new Date(2025, 4, 12), downloads: 18240 },
  { version: "2.3.1", date: new Date(2025, 2, 3), downloads: 30512 },
  { version: "2.3.0", date: new Date(2025, 1, 18), downloads: 9875 },
  { version: "2.2.0", date: new Date(2024, 10, 27), downloads: 44120 },
  { version: "2.1.0", date: new Date(2024, 7, 9), downloads: 12603 },
]

const day = new Intl.DateTimeFormat("en-US", { dateStyle: "medium" })
const count = new Intl.NumberFormat("en-US")

const helper = createDataTableColumnHelper<Release>()

const columns = helper.columns([
  helper.accessor("version", {
    header: ({ column }) => <DataTableColumnHeader column={column}>Version</DataTableColumnHeader>,
    sortFn: "alphanumeric",
  }),
  helper.accessor("date", {
    header: ({ column }) => <DataTableColumnHeader column={column}>Released</DataTableColumnHeader>,
    sortFn: "datetime",
    cell: ({ cell }) => day.format(cell.getValue()),
  }),
  helper.accessor("downloads", {
    header: ({ column }) => (
      <DataTableColumnHeader column={column}>Downloads</DataTableColumnHeader>
    ),
    meta: { align: "end" },
    cell: ({ cell }) => count.format(cell.getValue()),
  }),
])

export default function DataTableSorting() {
  const table = useDataTable({
    data: releases,
    columns,
    getRowId: (release) => release.version,
    initialState: { sorting: [{ id: "date", desc: true }] },
  })
  return <DataTable table={table} />
}
