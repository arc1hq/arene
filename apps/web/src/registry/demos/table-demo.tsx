import { Badge } from "@ui/base/badge"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@ui/base/table"

const builds = [
  { build: "b-4821", status: "Ready", branch: "main", duration: "1m 42s" },
  { build: "b-4820", status: "Building", branch: "fix/focus-ring", duration: "2m 05s" },
  { build: "b-4819", status: "Failed", branch: "feat/calendar", duration: "0m 38s" },
  { build: "b-4818", status: "Ready", branch: "main", duration: "1m 57s" },
  { build: "b-4817", status: "Ready", branch: "docs/theming", duration: "2m 29s" },
]

export default function TableDemo() {
  return (
    <Table>
      <TableCaption>Builds from the last 24 hours.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Build</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Branch</TableHead>
          <TableHead align="end">Duration</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {builds.map((row) => (
          <TableRow key={row.build}>
            <TableHead>{row.build}</TableHead>
            <TableCell>
              <Badge variant={row.status === "Failed" ? "outline" : "secondary"}>
                {row.status}
              </Badge>
            </TableCell>
            <TableCell>{row.branch}</TableCell>
            <TableCell align="end">{row.duration}</TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={3}>Total</TableCell>
          <TableCell align="end">8m 51s</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  )
}
