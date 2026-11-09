import assert from "node:assert/strict"
import { test } from "node:test"
import { markdownPath, prefersMarkdown } from "../worker/index.ts"

test("markdown is chosen only when asked for at least as strongly as HTML", () => {
  assert.equal(prefersMarkdown("text/markdown"), true)
  assert.equal(prefersMarkdown("text/markdown, text/html;q=0.9"), true)
  assert.equal(prefersMarkdown("text/html, text/markdown"), true)
  assert.equal(prefersMarkdown("text/markdown;q=0.5, text/html"), false)
  assert.equal(prefersMarkdown("text/html,application/xhtml+xml,*/*;q=0.8"), false)
  assert.equal(prefersMarkdown("*/*"), false)
  assert.equal(prefersMarkdown("text/markdown;q=0"), false)
  assert.equal(prefersMarkdown(null), false)
})

test("each page maps to its Markdown twin", () => {
  assert.equal(markdownPath("/"), "/llms.txt")
  assert.equal(markdownPath("/index.md"), "/llms.txt")
  assert.equal(markdownPath("/docs"), "/docs/installation.md")
  assert.equal(markdownPath("/docs/"), "/docs/installation.md")
  assert.equal(markdownPath("/docs/components/button"), "/docs/components/button.md")
  assert.equal(markdownPath("/docs/components/button/"), "/docs/components/button.md")
  assert.equal(markdownPath("/docs/components/button.md"), undefined)
  assert.equal(markdownPath("/elsewhere"), undefined)
})
