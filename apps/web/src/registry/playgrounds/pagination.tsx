import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@ui/base/pagination"
import type { PlaygroundValues } from "@/lib/playground"
import type controls from "./pagination.controls"

const directionSizes = {
  icon: undefined,
  "icon-xs": "xs",
  "icon-sm": "sm",
  "icon-lg": "lg",
} as const

export default function PaginationPlayground({
  size,
  isActive,
  disabled,
}: PlaygroundValues<typeof controls>) {
  const directionSize = directionSizes[size]
  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious href="#" size={directionSize} disabled={disabled} />
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#" size={size} isActive={isActive}>
            1
          </PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#" size={size}>
            2
          </PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#" size={size}>
            3
          </PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationEllipsis />
        </PaginationItem>
        <PaginationItem>
          <PaginationNext href="#" size={directionSize} />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  )
}
