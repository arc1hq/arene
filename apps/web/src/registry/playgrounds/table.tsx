import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@ui/base/table"
import type { PlaygroundValues } from "@/lib/playground"
import type controls from "./table.controls"

const builds = [
  { build: "b-4821", status: "Ready", branch: "main", duration: "1m 42s" },
  { build: "b-4820", status: "Building", branch: "fix/focus-ring", duration: "2m 05s" },
  { build: "b-4819", status: "Failed", branch: "feat/calendar", duration: "0m 38s" },
]

export default function TablePlayground({ align, selected }: PlaygroundValues<typeof controls>) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Build</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Branch</TableHead>
          <TableHead align={align}>Duration</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {builds.map((row) => (
          <TableRow key={row.build} selected={selected && row.status === "Building"}>
            <TableHead>{row.build}</TableHead>
            <TableCell>{row.status}</TableCell>
            <TableCell>{row.branch}</TableCell>
            <TableCell align={align}>{row.duration}</TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={3}>Total</TableCell>
          <TableCell align={align}>4m 25s</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  )
}
