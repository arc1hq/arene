import { readFileSync } from "node:fs"
import AxeBuilder from "@axe-core/playwright"
import { expect, test } from "@playwright/test"

const sitemap = readFileSync(new URL("../dist/client/sitemap.xml", import.meta.url), "utf8")
const paths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
  (match) => new URL(match[1] ?? "").pathname,
)
const componentPaths = paths.filter((path) => path.startsWith("/docs/components/"))

test.beforeEach(async ({ page }) => {
  await page.route("https://api.github.com/**", (route) =>
    route.fulfill({
      json: { stargazers_count: 842 },
      headers: { "Access-Control-Allow-Origin": "*" },
    }),
  )
})

for (const path of paths) {
  test(`${path} hydrates without errors`, async ({ page }, info) => {
    test.skip(info.project.name !== "light", "hydration does not depend on the scheme")
    const errors: string[] = []
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text())
    })
    page.on("pageerror", (error) => errors.push(error.message))
    await page.goto(path, { waitUntil: "networkidle" })
    expect(errors).toEqual([])
  })
}

for (const path of componentPaths) {
  test(`${path} passes axe`, async ({ page }) => {
    await page.goto(path, { waitUntil: "networkidle" })
    const { violations } = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze()
    const summary = violations.map(
      ({ id, nodes }) => `${id}: ${nodes.map((node) => node.target.join(" ")).join(", ")}`,
    )
    expect(summary).toEqual([])
  })
}

test("client navigation never calls a server function", async ({ page }, info) => {
  test.skip(info.project.name !== "light", "navigation does not depend on the scheme")
  const serverCalls: string[] = []
  page.on("request", (request) => {
    if (request.url().includes("/_serverFn")) serverCalls.push(request.url())
  })
  await page.goto("/docs/installation", { waitUntil: "networkidle" })
  for (const slug of ["styling", "components/button", "components/dialog", "theming"]) {
    await page.locator(`a[href="/docs/${slug}"]`).first().click()
    await page.waitForURL(`**/docs/${slug}`)
  }
  expect(serverCalls).toEqual([])
})
