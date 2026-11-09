export const searchIndexPath = "/docs/search.json"

type SearchHeading = { id: string; title: string; depth: number }

export type SearchIndex = { slug: string; headings: SearchHeading[] }[]
