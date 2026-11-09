import { codeToTokens, isSupportedLanguage } from "@pierre/highlights"
import { githubDark, githubLight } from "@pierre/highlights/themes"
import { splitTokens, tokensToHast } from "@shikijs/core"
import type { CodeToHastOptions } from "@shikijs/core"
import {
  rehypeCodeDefaultOptions,
  transformerIcon,
} from "fumadocs-core/mdx-plugins/rehype-code.core"
import type { Element, ElementContent, Root } from "hast"
import { toHtml } from "hast-util-to-html"
import { visit } from "unist-util-visit"

type MdxJsxAttribute = {
  type: "mdxJsxAttribute"
  name: string
  value:
    | string
    | { type: "mdxJsxAttributeValueExpression"; value: string; data: { estree: unknown } }
}

type MdxJsxFlowElement = {
  type: "mdxJsxFlowElement"
  name: string
  attributes: MdxJsxAttribute[]
  children: []
}

const defaults = rehypeCodeDefaultOptions()
const themes = { light: githubLight, dark: githubDark }

type Tokens = ReturnType<typeof codeToTokens>["tokens"]

const colorReplacements: Record<string, Record<string, string>> = {
  "--hls-light": { "#d73a49": "#cf222e" },
  "--hls-dark": { "#6a737d": "#8b949e" },
}

function replaceColors(tokens: Tokens): Tokens {
  return tokens.map((line) =>
    line.map((token) => {
      if (!token.htmlStyle) return token
      const htmlStyle = { ...token.htmlStyle }
      for (const [property, map] of Object.entries(colorReplacements)) {
        const value = htmlStyle[property]
        const replaced = typeof value === "string" ? map[value.toLowerCase()] : undefined
        if (replaced) htmlStyle[property] = replaced
      }
      return { ...token, htmlStyle }
    }),
  )
}

function mergeWhitespace(tokens: Tokens): Tokens {
  return tokens.map((line) => {
    const merged: Tokens[number] = []
    let carry = ""
    let carryOffset = 0
    line.forEach((token, index) => {
      if (/^\s+$/.test(token.content) && line[index + 1]) {
        if (!carry) carryOffset = token.offset
        carry += token.content
        return
      }
      merged.push(carry ? { ...token, offset: carryOffset, content: carry + token.content } : token)
      carry = ""
    })
    return merged
  })
}

function tokenize(source: string, language: string) {
  const lang = isSupportedLanguage(language) ? language : "plaintext"
  const result = codeToTokens(source, { lang, themes, defaultColor: false })
  result.tokens = replaceColors(mergeWhitespace(result.tokens))
  result.themeName = "github-light github-dark"
  if (["bash", "sh", "shell", "shellscript", "zsh"].includes(language)) {
    const word = /^\S+/.exec(source)?.[0]
    if (word) result.tokens = splitTokens(result.tokens, [word.length])
  }
  return result
}

function render(source: string, options: CodeToHastOptions): Root {
  const result = tokenize(source, options.lang ?? "plaintext")
  return tokensToHast(
    result.tokens,
    { ...options, ...result },
    {
      source,
      options,
      meta: {},
      codeToHast: render,
      codeToTokens: (code, opts) => tokenize(code, opts.lang ?? "plaintext"),
    },
  )
}

function codeAttributes(code: Element): MdxJsxAttribute[] {
  return Object.entries(code.properties).flatMap(([name, value]): MdxJsxAttribute[] => {
    if (value == null || value === false) return []
    const text = Array.isArray(value) ? value.join(" ") : String(value)
    if (name === "className") return [{ type: "mdxJsxAttribute", name, value: text }]
    if (/^data[A-Z]/.test(name)) {
      const attribute = name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)
      return [{ type: "mdxJsxAttribute", name: attribute, value: text }]
    }
    throw new Error(`rehypeHighlights: unexpected \`${name}\` on a highlighted <code>`)
  })
}

function asHtml(code: Element): MdxJsxFlowElement {
  const html = toHtml(code.children, { characterReferences: { useNamedReferences: true } })
  const expression = {
    type: "ObjectExpression",
    properties: [
      {
        type: "Property",
        key: { type: "Identifier", name: "__html" },
        value: { type: "Literal", value: html },
        kind: "init",
        method: false,
        shorthand: false,
        computed: false,
      },
    ],
  }
  return {
    type: "mdxJsxFlowElement",
    name: "code",
    attributes: [
      ...codeAttributes(code),
      {
        type: "mdxJsxAttribute",
        name: "dangerouslySetInnerHTML",
        value: {
          type: "mdxJsxAttributeValueExpression",
          value: "{ __html }",
          data: {
            estree: {
              type: "Program",
              sourceType: "module",
              body: [{ type: "ExpressionStatement", expression }],
            },
          },
        },
      },
    ],
    children: [],
  }
}

export function rehypeHighlights({ html = true }: { html?: boolean } = {}) {
  return (tree: Root) => {
    visit(tree, "element", (node: Element, index, parent) => {
      if (node.tagName !== "pre" || index == null || !parent) return
      const code = node.children[0]
      if (code?.type !== "element" || code.tagName !== "code") return
      const classes = code.properties.className
      const language =
        (Array.isArray(classes) ? classes : [])
          .find((value) => typeof value === "string" && value.startsWith("language-"))
          ?.toString()
          .slice(9) ?? "plaintext"
      const source = code.children
        .map((child) => (child.type === "text" ? child.value : ""))
        .join("")
        .replace(/\n$/, "")
      const raw = code.data?.meta?.toString() ?? code.properties.metastring?.toString() ?? ""
      const meta = defaults.parseMetaString?.(raw, node, tree) ?? {}
      const fragment = render(source, {
        lang: language,
        themes: { light: "github-light", dark: "github-dark" },
        defaultColor: false,
        meta: { __raw: raw, ...meta },
        transformers: [
          ...(defaults.transformers ?? []),
          transformerIcon(),
          {
            pre(pre) {
              const value = pre.properties.class
              const classes = (Array.isArray(value) ? value : String(value ?? "").split(" "))
                .map(String)
                .filter(Boolean)
              pre.properties.class = classes
                .map((name) => (name === "shiki" ? "highlights" : name))
                .join(" ")
            },
          },
        ],
      })
      for (const pre of fragment.children) {
        if (!html || pre.type !== "element") continue
        pre.children = pre.children.map((child) =>
          child.type === "element" && child.tagName === "code"
            ? (asHtml(child) as unknown as ElementContent)
            : child,
        )
      }
      parent.children.splice(index, 1, ...(fragment.children as Element[]))
      return "skip"
    })
  }
}
