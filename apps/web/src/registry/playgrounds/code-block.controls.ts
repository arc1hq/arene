import {
  definePlayground,
  expr,
  from,
  icon as phosphor,
  jsx,
  snippet,
  text,
  toggle,
  ui,
} from "../../lib/playground"

const output = `
const output = \`$ npm run build
vite v7.1.4 building for production...
✓ 412 modules transformed.
dist/assets/index-Bx3k9aQe.css   18.92 kB │ gzip:  4.61 kB
dist/assets/index-C7mR2fLp.js   214.37 kB │ gzip: 68.05 kB
(!) Some chunks are larger than 200 kB after minification. Use dynamic import() to split them.
✓ built in 2.14s\``

export default definePlayground({
  controls: {
    title: text("Terminal", { fallback: "" }),
    icon: toggle({ initial: true, when: ({ title }) => title !== "" }),
    defaultWrap: toggle(),
    allowCopy: toggle({ fallback: true }),
  },
  code: ({ icon, title, ...props }) =>
    snippet(
      [
        icon && phosphor("Terminal"),
        ui("code-block", "CodeBlock", "Pre"),
        ui("stack", "VStack"),
        from("@/theme/widths", "widths"),
        output,
      ],
      jsx(
        "VStack",
        { xstyle: expr("widths.lg") },
        jsx(
          "CodeBlock",
          {
            title,
            icon: icon && expr("<TerminalIcon />"),
            ...props,
          },
          jsx("Pre", {}, jsx("code", {}, "{output}")),
        ),
      ),
    ),
})
