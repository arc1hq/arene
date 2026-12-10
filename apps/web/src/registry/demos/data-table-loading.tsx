"use client"

import { useState } from "react"
import { DataTable, createDataTableColumnHelper, useDataTable } from "@ui/base/data-table"
import { Label } from "@ui/base/label"
import { HStack, VStack } from "@ui/base/stack"
import { Switch } from "@ui/base/switch"

type Invoice = { id: string; customer: string; status: string; total: number }

const invoices: Invoice[] = [
  { id: "INV-1042", customer: "Euler Labs", status: "Paid", total: 1250 },
  { id: "INV-1043", customer: "Kepler Optics", status: "Pending", total: 480 },
  { id: "INV-1044", customer: "Gauss & Co", status: "Overdue", total: 2100 },
]

const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" })

const helper = createDataTableColumnHelper<Invoice>()

const columns = helper.columns([
  helper.accessor("id", { header: "Invoice" }),
  helper.accessor("customer", { header: "Customer" }),
  helper.accessor("status", { header: "Status" }),
  helper.accessor("total", {
    header: "Total",
    meta: { align: "end" },
    cell: ({ cell }) => currency.format(cell.getValue()),
  }),
])

export default function DataTableLoading() {
  const [loading, setLoading] = useState(true)
  const table = useDataTable({ data: invoices, columns, getRowId: (invoice) => invoice.id })
  return (
    <VStack gap={4}>
      <HStack gap={2} align="center">
        <Switch id="data-table-loading" checked={loading} onCheckedChange={setLoading} />
        <Label htmlFor="data-table-loading">Loading</Label>
      </HStack>
      <DataTable table={table} loading={loading} />
    </VStack>
  )
}
