"use client"

import { DataTable, createDataTableColumnHelper, useDataTable } from "@ui/base/data-table"
import { Input } from "@ui/base/input"
import { VStack } from "@ui/base/stack"
import { widths } from "@ui/theme/widths"

type Member = { name: string; role: string; team: string }

const members: Member[] = [
  { name: "Ada Okafor", role: "Engineer", team: "Platform" },
  { name: "Bruno Silva", role: "Designer", team: "Growth" },
  { name: "Chen Wei", role: "Engineer", team: "Growth" },
  { name: "Dana Fischer", role: "Manager", team: "Platform" },
  { name: "Elif Yilmaz", role: "Researcher", team: "Design" },
]

const helper = createDataTableColumnHelper<Member>()

const columns = helper.columns([
  helper.accessor("name", { header: "Name" }),
  helper.accessor("role", { header: "Role" }),
  helper.accessor("team", { header: "Team" }),
])

export default function DataTableSearch() {
  const table = useDataTable({
    data: members,
    columns,
    getRowId: (member) => member.name,
    globalFilterFn: "includesString",
  })
  return (
    <VStack gap={4} width="100%">
      <Input
        placeholder="Search people…"
        aria-label="Search people"
        xstyle={widths.narrow}
        value={String(table.state.globalFilter ?? "")}
        onChange={(event) => table.setGlobalFilter(event.target.value)}
      />
      <DataTable table={table} empty="No one matches that search." />
    </VStack>
  )
}
