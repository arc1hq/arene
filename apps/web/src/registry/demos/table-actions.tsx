import * as stylex from "@stylexjs/stylex"
import { Avatar, AvatarFallback } from "@ui/base/avatar"
import { Button } from "@ui/base/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@ui/base/dropdown-menu"
import { HStack, VStack } from "@ui/base/stack"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@ui/base/table"
import { DotsThreeIcon } from "@phosphor-icons/react/dist/csr/DotsThree"
import { Text } from "@ui/base/text"

const members = [
  { name: "Ada Lovelace", email: "ada@example.com", initials: "AL", role: "Owner" },
  { name: "Alan Turing", email: "alan@example.com", initials: "AT", role: "Admin" },
  { name: "Emmy Noether", email: "emmy@example.com", initials: "EN", role: "Member" },
]

const styles = stylex.create({
  actions: { width: "1%" },
})

export default function TableActions() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Member</TableHead>
          <TableHead>Role</TableHead>
          <TableHead aria-label="Actions" xstyle={styles.actions} />
        </TableRow>
      </TableHeader>
      <TableBody>
        {members.map((member) => (
          <TableRow key={member.email}>
            <TableCell>
              <HStack gap={3} align="center">
                <Avatar>
                  <AvatarFallback>{member.initials}</AvatarFallback>
                </Avatar>
                <VStack>
                  <Text weight="medium">{member.name}</Text>
                  <Text size="xs" tone="muted">
                    {member.email}
                  </Text>
                </VStack>
              </HStack>
            </TableCell>
            <TableCell>{member.role}</TableCell>
            <TableCell align="end">
              <DropdownMenu>
                <DropdownMenuTrigger
                  render={<Button variant="ghost" size="icon-sm" />}
                  aria-label={`Actions for ${member.name}`}
                >
                  <DotsThreeIcon aria-hidden="true" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>Change role</DropdownMenuItem>
                  <DropdownMenuItem>Resend invite</DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem variant="destructive">Remove</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
