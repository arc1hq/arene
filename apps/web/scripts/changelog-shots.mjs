import { spawn } from "node:child_process"
import { mkdtemp, mkdir, writeFile } from "node:fs/promises"
import { tmpdir } from "node:os"
import { join } from "node:path"

const chrome = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
const base = process.env.BASE_URL ?? "http://localhost:3001"
const outDir = process.argv[2] ?? "public/changelog"
const port = 9333

const shots = JSON.parse(process.argv[3] ?? "null") ?? [
  { name: "2026-12-15", path: "/studio", width: 1440 },
  { name: "2026-11-11", path: "/docs/components/message-scroller", stage: 0, inset: 6 },
  { name: "2026-11-10", path: "/docs/components/data-table", stage: 0, inset: 6 },
  { name: "2026-11-09", path: "/docs/components/button", width: 1440 },
]

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

const browser = spawn(chrome, [
  "--headless=new",
  `--remote-debugging-port=${port}`,
  `--user-data-dir=${await mkdtemp(join(tmpdir(), "arene-shots-"))}`,
  "--hide-scrollbars",
  "--no-first-run",
  "about:blank",
])

let target
for (let i = 0; i < 50 && !target; i++) {
  await sleep(200)
  target = await fetch(`http://127.0.0.1:${port}/json/list`)
    .then((res) => res.json())
    .then((list) => list.find((entry) => entry.type === "page"))
    .catch(() => undefined)
}

const socket = new WebSocket(target.webSocketDebuggerUrl)
await new Promise((resolve) => socket.addEventListener("open", resolve, { once: true }))

let nextId = 0
const pending = new Map()
socket.addEventListener("message", ({ data }) => {
  const message = JSON.parse(data)
  if (message.id && pending.has(message.id)) {
    pending.get(message.id)(message)
    pending.delete(message.id)
  }
})

const send = (method, params = {}) =>
  new Promise((resolve, reject) => {
    const id = ++nextId
    pending.set(id, (message) =>
      message.error
        ? reject(new Error(`${method}: ${message.error.message}`))
        : resolve(message.result),
    )
    socket.send(JSON.stringify({ id, method, params }))
  })

const evaluate = async (expression) =>
  (await send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true })).result
    .value

await mkdir(outDir, { recursive: true })

for (const shot of shots) {
  for (const scheme of ["light", "dark"]) {
    await send("Emulation.setDeviceMetricsOverride", {
      width: shot.width ?? 1280,
      height: shot.height ?? 900,
      deviceScaleFactor: 2,
      mobile: false,
    })
    await send("Emulation.setEmulatedMedia", {
      features: [
        { name: "prefers-color-scheme", value: scheme },
        { name: "prefers-reduced-motion", value: "reduce" },
      ],
    })
    await send("Page.navigate", { url: `${base}${shot.path}` })
    await sleep(2500)
    await evaluate("document.fonts.ready.then(() => true)")

    let clip = { x: 0, y: 0, width: shot.width ?? 1280, height: shot.height ?? 900 }
    if (shot.stage !== undefined) {
      const rect = await evaluate(`(() => {
        const stage = document.querySelectorAll("[data-align]")[${shot.stage}]
        stage.scrollIntoView({ block: "center" })
        const r = stage.getBoundingClientRect()
        return { x: r.x + window.scrollX, y: r.y + window.scrollY, width: r.width, height: r.height }
      })()`)
      const inset = shot.inset ?? 2
      clip = {
        x: rect.x + inset,
        y: rect.y + inset,
        width: rect.width - inset * 2,
        height: rect.height - inset * 2,
      }
      await sleep(300)
    }

    const { data } = await send("Page.captureScreenshot", {
      format: "webp",
      quality: 90,
      clip: { ...clip, scale: 1 },
      captureBeyondViewport: true,
    })
    const file = join(outDir, `${shot.name}-${scheme}.webp`)
    await writeFile(file, Buffer.from(data, "base64"))
    console.log(file)
  }
}

socket.close()
browser.kill()
process.exit(0)
