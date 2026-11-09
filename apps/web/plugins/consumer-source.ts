const ALIASES = [
  ["@ui/base/", "@/components/ui/"],
  ["@ui/theme/", "@/theme/"],
  ["@ui/lib/", "@/lib/"],
  ["@icons/", "@/components/icons/"],
] as const

export function toConsumerSource(code: string) {
  let out = code
  for (const [from, to] of ALIASES) out = out.replaceAll(from, to)
  return out
    .split("\n")
    .filter((line) => !/^\s*(\/\/|\/\*)\s*(oxlint|eslint)-disable/.test(line))
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim()
}
