import * as stylex from "@stylexjs/stylex"
import { Button } from "@ui/base/button"
import { Card, CardContent } from "@ui/base/card"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
  collapsibleStyles,
} from "@ui/base/collapsible"
import { VStack } from "@ui/base/stack"
import { space } from "@ui/theme/tokens.stylex"
import { CaretDownIcon } from "@phosphor-icons/react/dist/csr/CaretDown"

const styles = stylex.create({
  card: { width: "100%", maxWidth: "24rem" },
  trigger: { width: "100%", justifyContent: "space-between" },
  content: { paddingInline: space.s2_5, paddingBlockEnd: space.s2_5 },
})

export default function CollapsibleBasic() {
  return (
    <Card xstyle={styles.card}>
      <CardContent>
        <Collapsible>
          <CollapsibleTrigger render={<Button variant="ghost" xstyle={styles.trigger} />}>
            Product details
            <CaretDownIcon aria-hidden="true" {...stylex.props(collapsibleStyles.chevron)} />
          </CollapsibleTrigger>
          <CollapsibleContent xstyle={styles.content}>
            <VStack gap={2} align="start">
              <p>This panel can be expanded or collapsed to reveal additional content.</p>
              <Button size="xs">Learn More</Button>
            </VStack>
          </CollapsibleContent>
        </Collapsible>
      </CardContent>
    </Card>
  )
}
