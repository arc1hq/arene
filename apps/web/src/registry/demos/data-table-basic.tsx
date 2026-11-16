"use client"

import { DataTable, createDataTableColumnHelper, useDataTable } from "@ui/base/data-table"

type Invoice = { id: string; customer: string; status: string; total: number }

const invoices: Invoice[] = [
  { id: "INV-1042", customer: "Euler Labs", status: "Paid", total: 1250 },
  { id: "INV-1043", customer: "Kepler Optics", status: "Pending", total: 480 },
  { id: "INV-1044", customer: "Gauss & Co", status: "Overdue", total: 2100 },
  { id: "INV-1045", customer: "Curie Studio", status: "Paid", total: 760 },
  { id: "INV-1046", customer: "Noether Group", status: "Pending", total: 95 },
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

export default function DataTableBasic() {
  const table = useDataTable({ data: invoices, columns, getRowId: (invoice) => invoice.id })
  return <DataTable table={table} />
}
