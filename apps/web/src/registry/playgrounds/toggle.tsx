import { BookmarkSimpleIcon } from "@phosphor-icons/react/dist/csr/BookmarkSimple"
import { Toggle } from "@ui/base/toggle"
import type { PlaygroundValues } from "@/lib/playground"
import type controls from "./toggle.controls"

export default function TogglePlayground(props: PlaygroundValues<typeof controls>) {
  return (
    <Toggle key={String(props.defaultPressed)} {...props}>
      <BookmarkSimpleIcon aria-hidden="true" />
      Bookmark
    </Toggle>
  )
}
