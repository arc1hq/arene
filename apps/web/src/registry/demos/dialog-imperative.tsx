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
import { Text } from "@ui/base/text"

type Release = { version: string; date: string; summary: string }

const releaseDialog = defineDialog<Release>((release) => (
  <DialogContent>
    <DialogHeader>
      <DialogTitle>carbon {release.version}</DialogTitle>
      <DialogDescription>Released {release.date}.</DialogDescription>
    </DialogHeader>
    <p>{release.summary}</p>
    <DialogFooter>
      <Button variant="outline" onClick={() => releaseDialog.close()}>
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

export default function DialogImperativeDemo() {
  return (
    <VStack gap={2} align="start">
      {releases.map((release) => (
        <Button key={release.version} variant="outline" onClick={() => releaseDialog.open(release)}>
          {release.version}
          <Text tone="muted">{release.date}</Text>
        </Button>
      ))}
      <releaseDialog.Root />
    </VStack>
  )
}
