"use client"

import { Badge } from "@ui/base/badge"
import { Button } from "@ui/base/button"
import {
  DataTable,
  DataTableColumnHeader,
  DataTablePagination,
  DataTableViewOptions,
  createDataTableColumnHelper,
  dataTableSelectColumn,
  useDataTable,
} from "@ui/base/data-table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@ui/base/dropdown-menu"
import { Input } from "@ui/base/input"
import { HStack, VStack } from "@ui/base/stack"
import { widths } from "@ui/theme/widths"
import { DotsThreeIcon } from "@phosphor-icons/react/dist/csr/DotsThree"

type Payment = {
  id: string
  amount: number
  status: "pending" | "processing" | "succeeded" | "failed"
  email: string
}

const payments: Payment[] = [
  { id: "pay_7f3k", amount: 316, status: "succeeded", email: "ken99@example.com" },
  { id: "pay_2m8q", amount: 242, status: "succeeded", email: "abe45@example.com" },
  { id: "pay_9x1d", amount: 837, status: "processing", email: "monserrat44@example.com" },
  { id: "pay_4c6v", amount: 874, status: "succeeded", email: "silas22@example.com" },
  { id: "pay_8b2n", amount: 721, status: "failed", email: "carmella@example.com" },
  { id: "pay_1h5t", amount: 128.5, status: "pending", email: "orin.k@example.com" },
  { id: "pay_6r9w", amount: 64, status: "succeeded", email: "lena.m@example.com" },
  { id: "pay_3j7p", amount: 1250, status: "processing", email: "devon@example.com" },
  { id: "pay_5s4z", amount: 19.99, status: "failed", email: "priya.r@example.com" },
  { id: "pay_0y8e", amount: 432, status: "pending", email: "tomas@example.com" },
  { id: "pay_7u2a", amount: 590, status: "succeeded", email: "noor.a@example.com" },
  { id: "pay_2g6l", amount: 77.25, status: "succeeded", email: "jules@example.com" },
]

const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" })

function PaymentActions({ payment }: { payment: Payment }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={<Button variant="ghost" size="icon-xs" aria-label={`Actions for ${payment.id}`} />}
      >
        <DotsThreeIcon aria-hidden="true" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuGroup>
          <DropdownMenuLabel>Actions</DropdownMenuLabel>
          <DropdownMenuItem onClick={() => navigator.clipboard.writeText(payment.id)}>
            Copy payment ID
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem>View customer</DropdownMenuItem>
          <DropdownMenuItem>View payment details</DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

const helper = createDataTableColumnHelper<Payment>()

const columns = helper.columns([
  dataTableSelectColumn<Payment>(),
  helper.accessor("status", {
    header: "Status",
    enableSorting: false,
    meta: { label: "Status" },
    cell: ({ cell }) => <Badge variant="outline">{cell.getValue()}</Badge>,
  }),
  helper.accessor("email", {
    header: ({ column }) => <DataTableColumnHeader column={column} />,
    filterFn: "includesString",
    meta: { label: "Email" },
  }),
  helper.accessor("amount", {
    header: ({ column }) => <DataTableColumnHeader column={column} />,
    meta: { label: "Amount", align: "end" },
    cell: ({ cell }) => currency.format(cell.getValue()),
  }),
  helper.display({
    id: "actions",
    enableHiding: false,
    meta: { align: "end" },
    cell: ({ row }) => <PaymentActions payment={row.original} />,
  }),
])

export default function DataTableDemo() {
  const table = useDataTable({
    data: payments,
    columns,
    getRowId: (payment) => payment.id,
    initialState: { pagination: { pageIndex: 0, pageSize: 5 } },
  })
  const email = table.getColumn("email")

  return (
    <VStack gap={4} width="100%">
      <HStack justify="between" align="center" gap={2}>
        <Input
          placeholder="Filter emails…"
          aria-label="Filter emails"
          xstyle={widths.narrow}
          value={String(email?.getFilterValue() ?? "")}
          onChange={(event) => email?.setFilterValue(event.target.value)}
        />
        <DataTableViewOptions table={table} />
      </HStack>
      <DataTable table={table} />
      <DataTablePagination table={table} pageSizes={[5, 10, 20]} />
    </VStack>
  )
}
