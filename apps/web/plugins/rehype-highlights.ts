import { codeToTokens, isSupportedLanguage } from "@pierre/highlights"
import { githubDark, githubLight } from "@pierre/highlights/themes"
import { splitTokens, tokensToHast } from "@shikijs/core"
import type { CodeToHastOptions } from "@shikijs/core"
import {
  rehypeCodeDefaultOptions,
  transformerIcon,
} from "fumadocs-core/mdx-plugins/rehype-code.core"
import type { Element, ElementContentMap, Root } from "hast"
import { toHtml } from "hast-util-to-html"
import { visit } from "unist-util-visit"

type MdxJsxFlowElement = ElementContentMap["mdxJsxFlowElement"]
type MdxJsxAttribute = Extract<MdxJsxFlowElement["attributes"][number], { type: "mdxJsxAttribute" }>

type AttributeExpression = Exclude<MdxJsxAttribute["value"], string | null | undefined>
type Program = NonNullable<NonNullable<AttributeExpression["data"]>["estree"]>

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

function sameStyle(a: Tokens[number][number], b: Tokens[number][number]) {
  return a.fontStyle === b.fontStyle && JSON.stringify(a.htmlStyle) === JSON.stringify(b.htmlStyle)
}

function mergeWords(tokens: Tokens): Tokens {
  return tokens.map((line) =>
    line.reduce<Tokens[number]>((merged, token) => {
      const previous = merged.at(-1)
      if (
        previous &&
        sameStyle(previous, token) &&
        !/\s$/.test(previous.content) &&
        !/^\s/.test(token.content)
      ) {
        merged[merged.length - 1] = { ...previous, content: previous.content + token.content }
      } else {
        merged.push(token)
      }
      return merged
    }, []),
  )
}

const SHELL_LANGS = ["bash", "sh", "shell", "shellscript", "zsh"]

function whitespaceBoundaries(source: string) {
  return [...source.matchAll(/\s+/g)].flatMap((match) => [
    match.index,
    match.index + match[0].length,
  ])
}

function unwrapWhitespace(root: Root) {
  visit(root, "element", (node: Element) => {
    if (!(node.properties.class ?? "").toString().split(" ").includes("line")) return
    node.children = node.children.map((child) =>
      child.type === "element" &&
      child.children.length === 1 &&
      child.children[0]?.type === "text" &&
      /^\s+$/.test(child.children[0].value)
        ? child.children[0]
        : child,
    )
    return "skip"
  })
}

function tokenize(source: string, language: string) {
  const lang = isSupportedLanguage(language) ? language : "plaintext"
  const result = codeToTokens(source, { lang, themes, defaultColor: false })
  result.tokens = replaceColors(mergeWhitespace(result.tokens))
  result.themeName = "github-light github-dark"
  if (SHELL_LANGS.includes(language)) {
    result.tokens = splitTokens(mergeWords(result.tokens), whitespaceBoundaries(source))
  }
  return result
}

function render(source: string, options: CodeToHastOptions): Root {
  const result = tokenize(source, options.lang ?? "plaintext")
  const root = tokensToHast(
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
  if (SHELL_LANGS.includes(options.lang ?? "")) unwrapWhitespace(root)
  return root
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
  const expressionStatement: Program["body"][number] = {
    type: "ExpressionStatement",
    expression: {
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
    },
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
              body: [expressionStatement],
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
          child.type === "element" && child.tagName === "code" ? asHtml(child) : child,
        )
      }
      parent.children.splice(
        index,
        1,
        ...fragment.children.filter((child) => child.type !== "doctype"),
      )
      return "skip"
    })
  }
}
