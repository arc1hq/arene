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
import { widths } from "@ui/theme/widths"

const styles = stylex.create({
  trigger: { width: "100%", justifyContent: "space-between" },
  content: { paddingInline: space.s2_5, paddingBlockEnd: space.s2_5 },
})

export default function CollapsibleBasic() {
  return (
    <Card xstyle={widths.sm}>
      <CardContent>
        <Collapsible>
          <CollapsibleTrigger render={<Button variant="ghost" xstyle={styles.trigger} />}>
            Release notes
            <CaretDownIcon aria-hidden="true" {...stylex.props(collapsibleStyles.chevron)} />
          </CollapsibleTrigger>
          <CollapsibleContent xstyle={styles.content}>
            <VStack gap={2} align="start">
              <p>Version 2.4 adds offline editing and fixes sync on slow networks.</p>
              <Button size="xs">Learn more</Button>
            </VStack>
          </CollapsibleContent>
        </Collapsible>
      </CardContent>
    </Card>
  )
}
