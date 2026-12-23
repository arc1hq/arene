import {
  definePlayground,
  expr,
  from,
  icon as phosphor,
  jsx,
  snippet,
  toggle,
  ui,
} from "../../lib/playground"

export default definePlayground({
  controls: {
    defaultOpen: toggle({ initial: true }),
    disabled: toggle(),
    icon: toggle(),
  },
  code: ({ icon, ...props }) => {
    const tsx = (name: string) =>
      jsx("File", { name, icon: icon && expr('<FileTsxIcon aria-hidden="true" />') })
    return snippet(
      [
        icon && phosphor("FileTsx"),
        ui("files", "File", "Files", "Folder"),
        from("@/theme/widths", "widths"),
      ],
      jsx(
        "Files",
        { xstyle: expr("widths.xs") },
        jsx("Folder", { name: "components", ...props }, tsx("button.tsx"), tsx("input.tsx")),
        jsx("Folder", { name: "theme" }, jsx("File", { name: "states.ts" })),
        tsx("main.tsx"),
        jsx("File", { name: "package.json" }),
      ),
    )
  },
})
