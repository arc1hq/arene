export async function fetchText(url: string) {
  const response = await fetch(url)
  if (!response.ok) throw new Error(`${response.status} ${url}`)
  return response.text()
}

export async function writeClipboard(text: Promise<string>) {
  if (typeof ClipboardItem === "undefined") {
    return navigator.clipboard.writeText(await text)
  }
  const blob = text.then((value) => new Blob([value], { type: "text/plain" }))
  return navigator.clipboard.write([new ClipboardItem({ "text/plain": blob })])
}
