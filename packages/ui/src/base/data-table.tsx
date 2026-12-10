"use client"

import type { ComponentProps, ReactNode } from "react"
import {
  FlexRender,
  columnFilteringFeature,
  columnVisibilityFeature,
  createColumnHelper,
  createFilteredRowModel,
  createPaginatedRowModel,
  createSortedRowModel,
  filterFn_arrIncludesSome,
  filterFn_equalsString,
  filterFn_includesString,
  globalFilteringFeature,
  rowPaginationFeature,
  rowSelectionFeature,
  rowSortingFeature,
  sortFn_alphanumeric,
  sortFn_basic,
  sortFn_datetime,
  sortFn_text,
  tableFeatures,
  useTable,
  type Column,
  type DisplayColumnDef,
  type ReactTable,
  type Row,
  type RowData,
  type TableOptions,
} from "@tanstack/react-table"
import * as stylex from "@stylexjs/stylex"
import type { StyleXStyles } from "@stylexjs/stylex"
import { ArrowDownIcon } from "@phosphor-icons/react/dist/csr/ArrowDown"
import { ArrowUpIcon } from "@phosphor-icons/react/dist/csr/ArrowUp"
import { CaretDoubleLeftIcon } from "@phosphor-icons/react/dist/csr/CaretDoubleLeft"
import { CaretDoubleRightIcon } from "@phosphor-icons/react/dist/csr/CaretDoubleRight"
import { CaretLeftIcon } from "@phosphor-icons/react/dist/csr/CaretLeft"
import { CaretRightIcon } from "@phosphor-icons/react/dist/csr/CaretRight"
import { CaretUpDownIcon } from "@phosphor-icons/react/dist/csr/CaretUpDown"
import { SlidersHorizontalIcon } from "@phosphor-icons/react/dist/csr/SlidersHorizontal"

import { Button } from "@ui/base/button"
import { Checkbox } from "@ui/base/checkbox"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@ui/base/dropdown-menu"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@ui/base/select"
import { Skeleton } from "@ui/base/skeleton"
import { HStack } from "@ui/base/stack"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  type TableAlign,
} from "@ui/base/table"
import { Text } from "@ui/base/text"
import { color, leading, space } from "@ui/theme/tokens.stylex"
import { visibility } from "@ui/theme/visibility"

const styles = stylex.create({
  empty: { height: space.s24, color: color.mutedForeground },
  sortStart: {
    marginInlineStart: `calc(-1 * ${space.s2})`,
    marginBlock: `calc(-1 * ${space.s1})`,
  },
  sortEnd: {
    marginInlineEnd: `calc(-1 * ${space.s2})`,
    marginBlock: `calc(-1 * ${space.s1})`,
  },
  loadingLine: { height: `calc(${leading.sm} * 1em)`, maxWidth: space.s24 },
})

const dataTableStyles = {
  empty: styles.empty,
  loading: styles.loadingLine,
  sort: { start: styles.sortStart, end: styles.sortEnd },
}

type DataTableLabels = {
  empty: string
  selectAll: string
  selectRow: string
  view: string
  toggleColumns: string
  rowsPerPage: string
  firstPage: string
  previousPage: string
  nextPage: string
  lastPage: string
  rows: (count: number) => string
  selected: (selected: number, total: number) => string
  page: (page: number, pageCount: number) => string
}

const rowCount = (count: number) => `${count} ${count === 1 ? "row" : "rows"}`

const defaultDataTableLabels: DataTableLabels = {
  empty: "No results.",
  selectAll: "Select all rows on this page",
  selectRow: "Select row",
  view: "View",
  toggleColumns: "Toggle columns",
  rowsPerPage: "Rows per page",
  firstPage: "First page",
  previousPage: "Previous page",
  nextPage: "Next page",
  lastPage: "Last page",
  rows: rowCount,
  selected: (selected, total) => `${selected} of ${rowCount(total)} selected`,
  page: (page, pageCount) => `Page ${page} of ${pageCount}`,
}

type DataTableColumnMeta = {
  label?: string
  align?: TableAlign
}

const dataTableFeatures = tableFeatures({
  rowSortingFeature,
  sortedRowModel: createSortedRowModel(),
  sortFns: {
    alphanumeric: sortFn_alphanumeric,
    basic: sortFn_basic,
    datetime: sortFn_datetime,
    text: sortFn_text,
  },
  columnFilteringFeature,
  globalFilteringFeature,
  filteredRowModel: createFilteredRowModel(),
  filterFns: {
    arrIncludesSome: filterFn_arrIncludesSome,
    equalsString: filterFn_equalsString,
    includesString: filterFn_includesString,
  },
  rowPaginationFeature,
  paginatedRowModel: createPaginatedRowModel(),
  rowSelectionFeature,
  columnVisibilityFeature,
  columnMeta: {} as DataTableColumnMeta,
})

type DataTableFeatures = typeof dataTableFeatures

type DataTableInstance<TData extends RowData> = ReactTable<DataTableFeatures, TData>

type DataTableOptions<TData extends RowData> = Omit<
  TableOptions<DataTableFeatures, TData>,
  "features"
>

function useDataTable<TData extends RowData>(options: DataTableOptions<TData>) {
  return useTable({ features: dataTableFeatures, ...options })
}

function createDataTableColumnHelper<TData extends RowData>() {
  return createColumnHelper<DataTableFeatures, TData>()
}

function columnLabel<TData extends RowData, TValue>(
  column: Column<DataTableFeatures, TData, TValue>,
) {
  return column.columnDef.meta?.label ?? column.id
}

const ariaSorts = { asc: "ascending", desc: "descending" } as const

function ariaSort<TData extends RowData, TValue>(column: Column<DataTableFeatures, TData, TValue>) {
  if (!column.getCanSort()) return undefined
  const sorted = column.getIsSorted()
  return sorted ? ariaSorts[sorted] : "none"
}

type Overrides = { xstyle?: StyleXStyles; className?: string }

type DataTableProps<TData extends RowData> = Omit<ComponentProps<typeof Table>, "children"> & {
  table: DataTableInstance<TData>
  empty?: ReactNode
  loading?: boolean
  labels?: Partial<DataTableLabels>
}

function DataTable<TData extends RowData>({
  table,
  empty,
  loading = false,
  labels,
  ...props
}: DataTableProps<TData>) {
  const text = { ...defaultDataTableLabels, ...labels }
  const rows = table.getRowModel().rows
  const columns = table.getVisibleLeafColumns()
  const loadingRows = Math.max(1, rows.length || table.state.pagination.pageSize)
  return (
    <Table data-slot="data-table" aria-busy={loading || undefined} {...props}>
      <TableHeader>
        {table.getHeaderGroups().map((group) => (
          <TableRow key={group.id}>
            {group.headers.map((header) => (
              <TableHead
                key={header.id}
                colSpan={header.colSpan}
                align={header.column.columnDef.meta?.align}
                aria-sort={ariaSort(header.column)}
              >
                {header.isPlaceholder ? null : <FlexRender header={header} />}
              </TableHead>
            ))}
          </TableRow>
        ))}
      </TableHeader>
      <TableBody>
        {loading ? (
          Array.from({ length: loadingRows }, (_, index) => (
            <TableRow key={index} data-slot="data-table-loading-row">
              {columns.map((column) => (
                <TableCell key={column.id} align={column.columnDef.meta?.align}>
                  <Skeleton xstyle={styles.loadingLine} />
                </TableCell>
              ))}
            </TableRow>
          ))
        ) : rows.length > 0 ? (
          rows.map((row) => (
            <TableRow key={row.id} selected={row.getIsSelected()}>
              {row.getVisibleCells().map((cell) => (
                <TableCell key={cell.id} align={cell.column.columnDef.meta?.align}>
                  <FlexRender cell={cell} />
                </TableCell>
              ))}
            </TableRow>
          ))
        ) : (
          <TableRow>
            <TableCell colSpan={columns.length} align="center" xstyle={styles.empty}>
              {empty ?? text.empty}
            </TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  )
}

type DataTableColumnHeaderProps<TData extends RowData, TValue> = Overrides & {
  column: Column<DataTableFeatures, TData, TValue>
  children?: ReactNode
}

function DataTableColumnHeader<TData extends RowData, TValue>({
  column,
  children = columnLabel(column),
  xstyle,
  className,
}: DataTableColumnHeaderProps<TData, TValue>) {
  if (!column.getCanSort()) return children
  const sorted = column.getIsSorted()
  const Icon = sorted === "asc" ? ArrowUpIcon : sorted === "desc" ? ArrowDownIcon : CaretUpDownIcon
  const align = column.columnDef.meta?.align === "end" ? "end" : "start"
  return (
    <Button
      data-slot="data-table-column-header"
      variant="ghost"
      size="xs"
      iconPosition="end"
      xstyle={[dataTableStyles.sort[align], xstyle]}
      className={className}
      onClick={column.getToggleSortingHandler()}
    >
      {children}
      <Icon aria-hidden="true" />
    </Button>
  )
}

type DataTableSelectColumnOptions<TData extends RowData> = {
  labels?: Partial<DataTableLabels>
  getRowLabel?: (row: Row<DataTableFeatures, TData>) => string
}

function dataTableSelectColumn<TData extends RowData>({
  labels,
  getRowLabel,
}: DataTableSelectColumnOptions<TData> = {}): DisplayColumnDef<DataTableFeatures, TData, unknown> {
  const text = { ...defaultDataTableLabels, ...labels }
  return {
    id: "select",
    enableSorting: false,
    enableHiding: false,
    header: ({ table }) => (
      <Checkbox
        checked={table.getIsAllPageRowsSelected()}
        indeterminate={table.getIsSomePageRowsSelected() && !table.getIsAllPageRowsSelected()}
        onCheckedChange={(checked) => table.toggleAllPageRowsSelected(checked)}
        aria-label={text.selectAll}
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        disabled={!row.getCanSelect()}
        onCheckedChange={(checked) => row.toggleSelected(checked)}
        aria-label={getRowLabel?.(row) ?? text.selectRow}
      />
    ),
  }
}

type DataTableViewOptionsProps<TData extends RowData> = {
  table: DataTableInstance<TData>
  children?: ReactNode
  labels?: Partial<DataTableLabels>
}

function DataTableViewOptions<TData extends RowData>({
  table,
  children,
  labels,
}: DataTableViewOptionsProps<TData>) {
  const text = { ...defaultDataTableLabels, ...labels }
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        data-slot="data-table-view-options"
        render={<Button variant="outline" size="sm" iconPosition="start" />}
      >
        <SlidersHorizontalIcon aria-hidden="true" />
        {children ?? text.view}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuGroup>
          <DropdownMenuLabel>{text.toggleColumns}</DropdownMenuLabel>
          {table
            .getAllLeafColumns()
            .filter((column) => column.getCanHide())
            .map((column) => (
              <DropdownMenuCheckboxItem
                key={column.id}
                checked={column.getIsVisible()}
                onCheckedChange={(visible) => column.toggleVisibility(visible)}
              >
                {columnLabel(column)}
              </DropdownMenuCheckboxItem>
            ))}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

type DataTablePaginationProps<TData extends RowData> = Overrides & {
  table: DataTableInstance<TData>
  pageSizes?: ReadonlyArray<number>
  labels?: Partial<DataTableLabels>
}

type PageButtonProps = Omit<ComponentProps<typeof Button>, "variant" | "size">

function PageButton({ disabled, ...props }: PageButtonProps) {
  return (
    <Button
      variant="outline"
      size="icon-sm"
      disabled={disabled}
      focusableWhenDisabled
      tabIndex={disabled ? -1 : undefined}
      {...props}
    />
  )
}

function DataTablePagination<TData extends RowData>({
  table,
  pageSizes = [10, 20, 30, 40, 50],
  labels,
  xstyle,
  className,
}: DataTablePaginationProps<TData>) {
  const text = { ...defaultDataTableLabels, ...labels }
  const { pageIndex, pageSize } = table.state.pagination
  const total = table.getFilteredRowModel().rows.length
  const selected = table.getFilteredSelectedRowModel().rows.length
  const sizes = pageSizes.map((size) => ({ label: String(size), value: size }))
  return (
    <HStack
      data-slot="data-table-pagination"
      justify="between"
      align="center"
      gap={4}
      wrap="wrap"
      xstyle={xstyle}
      className={className}
    >
      <Text size="sm" tone="muted" aria-live="polite">
        {selected > 0 ? text.selected(selected, total) : text.rows(total)}
      </Text>
      <HStack align="center" gap={6} wrap="wrap">
        <HStack align="center" gap={2} xstyle={visibility.flexFromMd}>
          <Text size="sm" weight="medium">
            {text.rowsPerPage}
          </Text>
          <Select
            items={sizes}
            value={pageSize}
            onValueChange={(size) => size != null && table.setPageSize(size)}
          >
            <SelectTrigger size="sm" aria-label={text.rowsPerPage}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {sizes.map((size) => (
                  <SelectItem key={size.value} value={size.value}>
                    {size.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </HStack>
        <Text size="sm" weight="medium" aria-live="polite">
          {text.page(pageIndex + 1, Math.max(1, table.getPageCount()))}
        </Text>
        <HStack align="center" gap={2}>
          <PageButton
            aria-label={text.firstPage}
            xstyle={visibility.inlineFlexFromMd}
            disabled={!table.getCanPreviousPage()}
            onClick={() => table.firstPage()}
          >
            <CaretDoubleLeftIcon aria-hidden="true" />
          </PageButton>
          <PageButton
            aria-label={text.previousPage}
            disabled={!table.getCanPreviousPage()}
            onClick={() => table.previousPage()}
          >
            <CaretLeftIcon aria-hidden="true" />
          </PageButton>
          <PageButton
            aria-label={text.nextPage}
            disabled={!table.getCanNextPage()}
            onClick={() => table.nextPage()}
          >
            <CaretRightIcon aria-hidden="true" />
          </PageButton>
          <PageButton
            aria-label={text.lastPage}
            xstyle={visibility.inlineFlexFromMd}
            disabled={!table.getCanNextPage()}
            onClick={() => table.lastPage()}
          >
            <CaretDoubleRightIcon aria-hidden="true" />
          </PageButton>
        </HStack>
      </HStack>
    </HStack>
  )
}

export {
  DataTable,
  DataTableColumnHeader,
  DataTablePagination,
  DataTableViewOptions,
  createDataTableColumnHelper,
  dataTableFeatures,
  dataTableSelectColumn,
  dataTableStyles,
  defaultDataTableLabels,
  useDataTable,
  type DataTableColumnHeaderProps,
  type DataTableColumnMeta,
  type DataTableFeatures,
  type DataTableInstance,
  type DataTableLabels,
  type DataTableOptions,
  type DataTablePaginationProps,
  type DataTableProps,
  type DataTableSelectColumnOptions,
  type DataTableViewOptionsProps,
}
