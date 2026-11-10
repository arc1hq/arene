import { BookmarkSimpleIcon } from "@phosphor-icons/react/dist/csr/BookmarkSimple"

import { Toggle } from "@ui/base/toggle"

export default function ToggleDemo() {
  return (
    <Toggle aria-label="Toggle bookmark" size="sm" variant="outline">
      <BookmarkSimpleIcon aria-hidden="true" />
      Bookmark
    </Toggle>
  )
}
