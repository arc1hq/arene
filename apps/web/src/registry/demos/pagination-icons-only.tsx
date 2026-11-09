import * as stylex from "@stylexjs/stylex"
import { Field, FieldLabel } from "@ui/base/field"
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
} from "@ui/base/pagination"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@ui/base/select"
import { HStack } from "@ui/base/stack"

const styles = stylex.create({
  row: { width: "100%" },
  field: { width: "fit-content" },
  trigger: { width: "5rem" },
  pagination: { width: "auto" },
})

const rows = ["10", "25", "50", "100"]

export default function PaginationIconsOnly() {
  return (
    <HStack gap={4} align="center" justify="between" xstyle={styles.row}>
      <Field orientation="horizontal" xstyle={styles.field}>
        <FieldLabel>Rows per page</FieldLabel>
        <Select defaultValue="25">
          <SelectTrigger xstyle={styles.trigger} id="select-rows-per-page">
            <SelectValue />
          </SelectTrigger>
          <SelectContent align="start">
            <SelectGroup>
              {rows.map((value) => (
                <SelectItem key={value} value={value}>
                  {value}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </Field>
      <Pagination xstyle={styles.pagination}>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious href="#" />
          </PaginationItem>
          <PaginationItem>
            <PaginationNext href="#" />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </HStack>
  )
}
