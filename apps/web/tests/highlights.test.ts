import assert from "node:assert/strict"
import { test } from "node:test"
import { evaluate } from "@mdx-js/mdx"
import { createElement } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import * as runtime from "react/jsx-runtime"
import type { Element, Root } from "hast"
import { visit } from "unist-util-visit"
import { rehypeHighlights } from "../plugins/rehype-highlights.ts"
import { remarkPackageManager } from "../plugins/remark-package-manager.ts"

async function compile(source: string, packageManager = false, asString = false) {
  let tree: Root | undefined
  const result = await evaluate(source, {
    ...runtime,
    remarkPlugins: packageManager ? [remarkPackageManager] : [],
    rehypePlugins: [
      [rehypeHighlights, { html: asString }],
      () => (value: Root) => {
        tree = value
      },
    ],
  })
  const html = renderToStaticMarkup(
    createElement(result.default, {
      components: {
        pre: ({ allowCopy: _copy, icon: _icon, children, ...props }) =>
          createElement("pre", props, children),
        CodeBlockTabs: ({ children }) => createElement("section", null, children),
        CodeBlockTab: ({ children }) => createElement("div", null, children),
      },
    }),
  )
  const elements: Element[] = []
  visit(tree!, "element", (node) => {
    elements.push(node)
  })
  return { html, elements }
}

function text(node: Element): string {
  return node.children
    .map((child) =>
      child.type === "text" ? child.value : child.type === "element" ? text(child) : "",
    )
    .join("")
}

function hasClass(node: Element, name: string) {
  const value = node.properties.class ?? node.properties.className ?? ""
  return (Array.isArray(value) ? value.map(String) : String(value).split(" ")).includes(name)
}

const fence = (lang: string, code: string, meta = "") => `\`\`\`${lang} ${meta}\n${code}\n\`\`\``

test("fence metadata, icons, both GitHub themes, blank lines and copy text survive", async () => {
  const code = 'const greeting = "こんにちは 👋"\n\nconsole.log(greeting)'
  const { html, elements } = await compile(
    fence("ts", code, 'title="hello.ts" lineNumbers=8 noCopy'),
  )
  const pre = elements.find((node) => node.tagName === "pre")!
  assert.equal(pre.properties.title, "hello.ts")
  assert.equal(pre.properties.allowCopy, "false")
  assert.equal(pre.properties["data-line-numbers"], true)
  assert.equal(pre.properties["data-line-numbers-start"], 8)
  assert.match(String(pre.properties.icon), /<svg/)
  assert.ok(hasClass(pre, "highlights"))
  assert.match(html, /--hls-light:/)
  assert.match(html, /--hls-dark:/)
  assert.match(html, /--hls-light-bg:/)
  assert.equal(text(pre), code)
  assert.equal(elements.filter((node) => hasClass(node, "line")).length, 3)
  assert.doesNotMatch(html, /class="shiki/)
})

test("diff, highlight, focus and word annotations are applied and removed from copied text", async () => {
  const code = [
    "const added = 1 // [!code ++]",
    "const removed = 2 // [!code --]",
    "const marked = 3 // [!code highlight]",
    "const focused = 4 // [!code focus]",
    "// [!code word:added]",
    "console.log(added)",
  ].join("\n")
  const { elements } = await compile(fence("ts", code))
  for (const name of [
    "add",
    "remove",
    "highlighted",
    "focused",
    "highlighted-word",
    "has-focused",
  ]) {
    assert.ok(
      elements.some((node) => hasClass(node, name)),
      `missing ${name}`,
    )
  }
  assert.doesNotMatch(text(elements.find((node) => node.tagName === "pre")!), /!code/)
})

test("unknown, absent and empty languages render escaped plain text", async () => {
  for (const lang of ["unknown-language", "", "text"]) {
    const { elements, html } = await compile(fence(lang, '<script>&"👋"</script>'))
    assert.equal(text(elements.find((node) => node.tagName === "pre")!), '<script>&"👋"</script>')
    assert.match(html, /&lt;script&gt;/)
  }
  const { elements } = await compile(fence("ts", ""))
  assert.equal(text(elements.find((node) => node.tagName === "pre")!), "")
})

test("all package managers retain the full copy command and isolate only the prefix token", async () => {
  const { elements, html } = await compile(fence("bash", "npm install arene"), true)
  const lines = elements.filter((node) => hasClass(node, "line"))
  assert.equal(lines.length, 4)
  for (const [index, manager] of ["pnpm", "npm", "yarn", "bun"].entries()) {
    const line = lines[index]!
    assert.equal(text(line.children[0] as Element), manager)
    assert.match(text(line).slice(manager.length), /^ /)
    assert.equal(text(line), `${manager} ${manager === "npm" ? "install" : "add"} arene`)
  }
  assert.match(html, /<section>/)
  const script = await compile(fence("bash", "npm install arene\nnpm run dev"), true)
  assert.doesNotMatch(script.html, /<section>/)
})

test("a command keeps each argument in one token so a wrapped line breaks only between them", async () => {
  const { elements } = await compile(
    fence("bash", "npm install @base-ui/react @stylexjs/stylex clsx"),
    true,
  )
  const line = elements.find((node) => hasClass(node, "line"))!
  assert.deepEqual(
    line.children.map((child) => (child.type === "text" ? child.value : text(child as Element))),
    ["pnpm", " ", "add", " ", "@base-ui/react", " ", "@stylexjs/stylex", " ", "clsx"],
  )
  assert.deepEqual(
    line.children.map((child) => child.type),
    ["element", "text", "element", "text", "element", "text", "element", "text", "element"],
  )
})

test("JSX, CSS and HTML comment notations preserve the existing transformer contract", async () => {
  for (const [lang, code] of [
    ["tsx", "<div>\n{/* [!code highlight] */}\nHello\n</div>"],
    ["css", ".hello { color: red; } /* [!code highlight] */"],
    ["html", "<div>Hello</div> <!-- [!code highlight] -->"],
  ]) {
    const { elements } = await compile(fence(lang!, code!))
    assert.ok(
      elements.some((node) => hasClass(node, "highlighted")),
      lang,
    )
  }
})

test("an annotated block keeps a space-separated class list", async () => {
  const { html, elements } = await compile(fence("ts", "const a = 1 // [!code highlight]"))
  const pre = elements.find((node) => node.tagName === "pre")!
  assert.ok(hasClass(pre, "highlights"))
  assert.ok(hasClass(pre, "has-highlighted"))
  assert.doesNotMatch(html, /class="[^"]*,/)
  assert.ok(hasClass(pre, "github-light-default") && hasClass(pre, "github-dark-default"))
  assert.ok(!hasClass(pre, "GitHub") && !hasClass(pre, "Dark"))
})

test("an indented JSX annotation highlights the next line and leaves no blank row", async () => {
  const code = [
    "function A() {",
    "  return (",
    "    <div>",
    "      {/* [!code highlight] */}",
    "      <span>hi</span>",
    "    </div>",
    "  )",
    "}",
  ].join("\n")
  const { elements } = await compile(fence("tsx", code))
  const lines = elements.filter((node) => hasClass(node, "line"))
  const highlighted = lines.filter((node) => hasClass(node, "highlighted"))
  assert.equal(highlighted.length, 1)
  assert.equal(text(highlighted[0]!), "      <span>hi</span>")
  assert.equal(lines.length, 7)
  assert.ok(lines.every((line) => text(line).trim() !== ""))
})

test("comments and keywords take the GitHub default colours", async () => {
  const { html } = await compile(fence("ts", "const a = 1 // note"))
  assert.match(html, /--hls-light:#cf222e/i)
  assert.match(html, /--hls-dark:#8b949e/i)
  assert.doesNotMatch(html, /--hls-light:#d73a49/i)
  assert.doesNotMatch(html, /--hls-dark:#6a737d/i)
})

test("the HTML string a page ships renders the same markup as the token elements", async () => {
  const normalize = (markup: string) =>
    markup.replaceAll("&gt;", ">").replaceAll("&quot;", '"').replaceAll("&#x27;", "'")
  for (const source of [
    fence(
      "tsx",
      'export function A() {\n  return <a href="/x">it\'s & <b>ok</b></a> // [!code highlight]\n}',
    ),
    fence("ts", "const a = 1 // [!code ++]\nconst b = 2", 'title="a.ts"'),
    fence("unknown-language", '<script>&"👋"</script>'),
  ]) {
    const elements = await compile(source, false, false)
    const string = await compile(source, false, true)
    assert.equal(normalize(string.html), normalize(elements.html))
    assert.doesNotMatch(string.html, /<script>/)
  }
  const commands = await compile(fence("bash", "npm install arene"), true, true)
  assert.equal(
    normalize(commands.html),
    normalize((await compile(fence("bash", "npm install arene"), true)).html),
  )
})
