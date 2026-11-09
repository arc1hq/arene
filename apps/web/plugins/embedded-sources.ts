type Embeds = Map<string, Set<string>>

const key = Symbol.for("carbon.embedded-sources")
const store = globalThis as typeof globalThis & { [key]?: Embeds }
const embeds: Embeds = (store[key] ??= new Map())

export function recordEmbed(docPath: string, sourcePath: string) {
  let docs = embeds.get(sourcePath)
  if (!docs) embeds.set(sourcePath, (docs = new Set()))
  docs.add(docPath)
}

export function docsEmbedding(sourcePath: string): ReadonlySet<string> | undefined {
  return embeds.get(sourcePath)
}

export function sourcesEmbeddedBy(docPath: string): string[] {
  return [...embeds].filter(([, docs]) => docs.has(docPath)).map(([source]) => source)
}
