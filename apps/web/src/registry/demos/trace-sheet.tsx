import * as stylex from "@stylexjs/stylex"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@ui/base/sheet"
import { VStack } from "@ui/base/stack"
import { Trace, TraceIcon, TraceLine, TraceTitle } from "@ui/base/trace"
import { color, font, leading, text } from "@ui/theme/tokens.stylex"
import { widths } from "@ui/theme/widths"
import { CaretRightIcon } from "@phosphor-icons/react/dist/csr/CaretRight"
import { FileMagnifyingGlassIcon } from "@phosphor-icons/react/dist/csr/FileMagnifyingGlass"

const styles = stylex.create({
  file: {
    fontFamily: font.mono,
    fontSize: text.xs,
    lineHeight: leading.xs,
    color: color.foreground,
  },
})

const files = [
  "apps/web/src/lib/docs.ts",
  "apps/web/src/config/site.ts",
  "apps/web/vite.config.ts",
  "apps/web/package.json",
]

export default function TraceSheet() {
  return (
    <Trace xstyle={widths.sm}>
      <Sheet>
        <TraceLine render={<SheetTrigger />}>
          <TraceIcon>
            <FileMagnifyingGlassIcon />
          </TraceIcon>
          <TraceTitle>Explored {files.length} files</TraceTitle>
          <TraceIcon>
            <CaretRightIcon />
          </TraceIcon>
        </TraceLine>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Explored {files.length} files</SheetTitle>
            <SheetDescription>Files read while preparing the response.</SheetDescription>
          </SheetHeader>
          <VStack render={<ul />} gap={2} paddingInline={4}>
            {files.map((file) => (
              <li key={file} {...stylex.props(styles.file)}>
                {file}
              </li>
            ))}
          </VStack>
        </SheetContent>
      </Sheet>
    </Trace>
  )
}
