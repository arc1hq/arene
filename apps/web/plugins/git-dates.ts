import { execFileSync } from "node:child_process"
import path from "node:path"

const REPO_ROOT = path.resolve(import.meta.dirname, "../../..")
const COMMIT = "\u0001"

let cache: { head: string; dates: Map<string, string> } | undefined

function git(args: string[]) {
  try {
    return execFileSync("git", ["-c", "core.quotePath=false", ...args], {
      cwd: REPO_ROOT,
      encoding: "utf8",
      maxBuffer: 64 * 1024 * 1024,
      stdio: ["ignore", "pipe", "ignore"],
    })
  } catch {
    return ""
  }
}

function dateMap() {
  const head = git(["rev-parse", "HEAD"]).trim()
  if (cache?.head === head) return cache.dates

  const dates = new Map<string, string>()
  let date = ""
  for (const line of git(["log", `--format=${COMMIT}%cs`, "--name-only"]).split("\n")) {
    if (line.startsWith(COMMIT)) {
      date = line.slice(COMMIT.length)
    } else if (line) {
      const file = path.join(REPO_ROOT, line)
      const known = dates.get(file)
      if (!known || date > known) dates.set(file, date)
    }
  }

  cache = { head, dates }
  return dates
}

export function commitDates() {
  const dates = dateMap()
  return (files: Iterable<string>) => {
    let latest: string | undefined
    for (const file of files) {
      const date = dates.get(path.resolve(file))
      if (date && (!latest || date > latest)) latest = date
    }
    return latest
  }
}
