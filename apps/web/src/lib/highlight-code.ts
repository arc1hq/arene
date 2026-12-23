import { codeToTokens } from "@pierre/highlights"
import { githubDarkDefault, githubLightDefault } from "@pierre/highlights/themes"

const themes = { light: githubLightDefault, dark: githubDarkDefault }

export type Tokens = ReturnType<typeof codeToTokens>["tokens"]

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

const escapes: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }

const escape = (text: string) => text.replace(/[&<>"]/g, (char) => escapes[char] ?? char)

function styleAttribute(style: Record<string, string> | undefined) {
  if (!style) return ""
  const value = Object.entries(style)
    .map(([key, entry]) => `${key}:${entry}`)
    .join(";")
  return value ? ` style="${escape(value)}"` : ""
}

export function tokenize(source: string, lang: Parameters<typeof codeToTokens>[1]["lang"]) {
  const result = codeToTokens(source, { lang, themes, defaultColor: false })
  result.tokens = mergeWhitespace(result.tokens)
  return result
}

export function highlightCode(source: string, lang: "typescript" | "tsx" | "css") {
  const result = tokenize(source, lang)
  const html = result.tokens
    .map(
      (line) =>
        `<span class="line">${line
          .map((token) => `<span${styleAttribute(token.htmlStyle)}>${escape(token.content)}</span>`)
          .join("")}</span>`,
    )
    .join("\n")
  const style = Object.fromEntries(
    (result.rootStyle ?? "")
      .split(";")
      .filter(Boolean)
      .map((entry) => entry.split(":") as [string, string]),
  )
  return { html, style }
}
