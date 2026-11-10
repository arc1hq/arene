import * as stylex from "@stylexjs/stylex"
import { Button } from "@ui/base/button"
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@ui/base/empty"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@ui/base/table"
import { color, space } from "@ui/theme/tokens.stylex"
import { PlusIcon } from "@phosphor-icons/react/dist/csr/Plus"
import { WebhooksLogoIcon } from "@phosphor-icons/react/dist/csr/WebhooksLogo"

const styles = stylex.create({
  empty: { backgroundColor: color.transparent, paddingBlock: space.s10, whiteSpace: "normal" },
})

export default function EmptyTable() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Endpoint</TableHead>
          <TableHead>Events</TableHead>
          <TableHead align="end">Success rate</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell colSpan={3}>
            <Empty xstyle={styles.empty}>
              <EmptyHeader>
                <EmptyMedia variant="icon">
                  <WebhooksLogoIcon aria-hidden="true" />
                </EmptyMedia>
                <EmptyTitle>No endpoints</EmptyTitle>
                <EmptyDescription>Add an endpoint to start receiving events.</EmptyDescription>
              </EmptyHeader>
              <Button size="sm" variant="outline" iconPosition="start">
                <PlusIcon aria-hidden="true" />
                Add endpoint
              </Button>
            </Empty>
          </TableCell>
        </TableRow>
      </TableBody>
    </Table>
  )
}
