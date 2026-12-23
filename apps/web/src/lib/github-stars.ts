import { siteConfig } from "@/config/site"

const STORAGE_KEY = "arene-github-stars"
const RETRY_KEY = "arene-github-stars-retry"
const MAX_AGE = 60 * 60 * 1000
const RETRY_AFTER = 10 * 60 * 1000
const API_URL = siteConfig.socials.github.replace("://github.com/", "://api.github.com/repos/")

export const countFormat = { notation: "compact", maximumFractionDigits: 1 } as const

export const starsScript = `(function(){try{var c=JSON.parse(localStorage.getItem(${JSON.stringify(STORAGE_KEY)})).count;if(Number.isFinite(c))document.currentScript.previousElementSibling.firstElementChild.textContent=new Intl.NumberFormat("en-US",${JSON.stringify(countFormat)}).format(c)}catch(e){}})();`

type StarCount = { count: number; fetchedAt: number }

function isCount(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value)
}

export function readStars(): StarCount | null {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null")
    if (typeof value !== "object" || value === null) return null
    if (!("count" in value) || !("fetchedAt" in value)) return null
    if (!isCount(value.count) || !isCount(value.fetchedAt)) return null
    return { count: value.count, fetchedAt: value.fetchedAt }
  } catch {
    return null
  }
}

export function isFresh({ fetchedAt }: StarCount) {
  return isWithin(fetchedAt, MAX_AGE)
}

function isWithin(since: number, limit: number) {
  const age = Date.now() - since
  return age >= 0 && age < limit
}

function failedRecently() {
  try {
    return isWithin(Number(localStorage.getItem(RETRY_KEY) ?? Number.NaN), RETRY_AFTER)
  } catch {
    return false
  }
}

export async function fetchStars(signal: AbortSignal): Promise<number | null> {
  if (failedRecently()) return null
  try {
    const response = await fetch(API_URL, { signal })
    if (!response.ok) {
      localStorage.setItem(RETRY_KEY, String(Date.now()))
      return null
    }
    const body: { stargazers_count?: unknown } = await response.json()
    const count = body.stargazers_count
    if (!isCount(count)) return null
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ count, fetchedAt: Date.now() }))
    } catch {}
    return count
  } catch {
    return null
  }
}
