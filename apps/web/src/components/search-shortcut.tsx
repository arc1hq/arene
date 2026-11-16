import * as stylex from "@stylexjs/stylex"
import { CommandIcon } from "@phosphor-icons/react/dist/csr/Command"
import { Kbd, KbdGroup } from "@ui/base/kbd"
import { states } from "@ui/theme/states"
import { color, radius, space } from "@ui/theme/tokens.stylex"
import { useDocsSearch } from "@/components/docs-search"

const styles = stylex.create({
  search: {
    display: "inline-flex",
    alignItems: "center",
    gap: space.s2,
    borderRadius: radius.sm,
    color: color.mutedForeground,
    cursor: "pointer",
  },
})

export function SearchShortcut() {
  const search = useDocsSearch()
  return (
    <>
      <button
        type="button"
        aria-label="Search docs"
        aria-keyshortcuts="Meta+K Control+K /"
        onClick={search.show}
        onPointerEnter={search.preload}
        onFocus={search.preload}
        {...stylex.props(styles.search, states.focusRing)}
      >
        <KbdGroup aria-hidden>
          <Kbd>{search.modifier === "⌘" ? <CommandIcon aria-hidden /> : search.modifier}</Kbd>
          <Kbd>K</Kbd>
        </KbdGroup>
        <span aria-hidden>or</span>
        <Kbd aria-hidden>/</Kbd>
      </button>
      {search.palette}
    </>
  )
}
