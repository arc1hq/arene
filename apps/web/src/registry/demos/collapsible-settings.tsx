"use client"

import { useState } from "react"
import * as stylex from "@stylexjs/stylex"
import { Button } from "@ui/base/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@ui/base/card"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@ui/base/collapsible"
import { Input } from "@ui/base/input"
import { HStack, VStack } from "@ui/base/stack"
import { space } from "@ui/theme/tokens.stylex"
import { ArrowsOutIcon } from "@phosphor-icons/react/dist/csr/ArrowsOut"
import { ArrowsInIcon } from "@phosphor-icons/react/dist/csr/ArrowsIn"
import { widths } from "@ui/theme/widths"

const styles = stylex.create({
  content: { paddingBlockStart: space.s2 },
})

export default function CollapsibleSettings() {
  const [open, setOpen] = useState(false)

  return (
    <Card size="sm" xstyle={widths.xs}>
      <CardHeader>
        <CardTitle>Corner radius</CardTitle>
        <CardDescription>Give each corner its own value in pixels.</CardDescription>
      </CardHeader>
      <CardContent>
        <Collapsible open={open} onOpenChange={setOpen}>
          <HStack gap={2} align="start">
            <VStack grow>
              <HStack gap={2}>
                <Input aria-label="Top left radius" placeholder="0" defaultValue={0} />
                <Input aria-label="Top right radius" placeholder="0" defaultValue={0} />
              </HStack>
              <CollapsibleContent xstyle={styles.content}>
                <HStack gap={2}>
                  <Input aria-label="Bottom left radius" placeholder="0" defaultValue={0} />
                  <Input aria-label="Bottom right radius" placeholder="0" defaultValue={0} />
                </HStack>
              </CollapsibleContent>
            </VStack>
            <CollapsibleTrigger
              render={
                <Button
                  variant="outline"
                  size="icon"
                  aria-label={open ? "Fewer options" : "More options"}
                />
              }
            >
              {open ? <ArrowsInIcon aria-hidden="true" /> : <ArrowsOutIcon aria-hidden="true" />}
            </CollapsibleTrigger>
          </HStack>
        </Collapsible>
      </CardContent>
    </Card>
  )
}
