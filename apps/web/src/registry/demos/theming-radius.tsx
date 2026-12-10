import * as stylex from "@stylexjs/stylex"
import { Button } from "@ui/base/button"
import { Input } from "@ui/base/input"
import { HStack, VStack } from "@ui/base/stack"
import { Tabs, TabsList, TabsTrigger } from "@ui/base/tabs"
import { radius } from "@ui/theme/tokens.stylex"

const sharp = stylex.createTheme(radius, {
  md: "0.125rem",
  lg: "0.25rem",
  xl: "0.375rem",
})

function Sample() {
  return (
    <VStack gap={3}>
      <Tabs defaultValue="account">
        <TabsList>
          <TabsTrigger value="account">Account</TabsTrigger>
          <TabsTrigger value="billing">Billing</TabsTrigger>
        </TabsList>
      </Tabs>
      <HStack gap={2}>
        <Input aria-label="Email" placeholder="you@example.com" />
        <Button>Subscribe</Button>
      </HStack>
    </VStack>
  )
}

export default function ThemingRadius() {
  return (
    <HStack gap={8} wrap="wrap" justify="center">
      <Sample />
      <div {...stylex.props(sharp)}>
        <Sample />
      </div>
    </HStack>
  )
}
