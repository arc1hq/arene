import * as stylex from "@stylexjs/stylex"
import { Button } from "@ui/base/button"
import {
  defineDialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@ui/base/dialog"
import { VStack } from "@ui/base/stack"
import { color } from "@ui/theme/tokens.stylex"

type Release = { version: string; date: string; summary: string }

const releaseDialog = defineDialog<Release>((release) => (
  <DialogContent>
    <DialogHeader>
      <DialogTitle>carbon {release.version}</DialogTitle>
      <DialogDescription>Released {release.date}.</DialogDescription>
    </DialogHeader>
    <p>{release.summary}</p>
    <DialogFooter>
      <Button variant="secondary" onClick={() => releaseDialog.close()}>
        Close
      </Button>
    </DialogFooter>
  </DialogContent>
))

const releases: Release[] = [
  {
    version: "0.4.0",
    date: "14 September 2026",
    summary: "Dialog and alert dialog, both on the Base UI viewport.",
  },
  {
    version: "0.3.0",
    date: "2 September 2026",
    summary: "Button groups, and a dropdown menu that reverses mid-exit.",
  },
  {
    version: "0.2.0",
    date: "18 August 2026",
    summary: "The token layer moved to light-dark() pairs.",
  },
]

const styles = stylex.create({
  meta: { color: color.mutedForeground },
})

export default function DialogImperativeDemo() {
  return (
    <VStack gap={2} align="start">
      {releases.map((release) => (
        <Button key={release.version} variant="outline" onClick={() => releaseDialog.open(release)}>
          {release.version}
          <span {...stylex.props(styles.meta)}>{release.date}</span>
        </Button>
      ))}
      <releaseDialog.Root />
    </VStack>
  )
}
