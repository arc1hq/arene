import { docsEntryPath, llmsTxtPath, siteConfig } from "@/config/site"

export const absoluteUrl = (path: string) => new URL(path, siteConfig.url).href.replace(/\/$/, "")

const ids = {
  site: `${siteConfig.url}/#website`,
  org: `${siteConfig.url}/#organization`,
  code: `${siteConfig.url}/#source`,
}

const publisher = {
  "@type": "Organization",
  "@id": ids.org,
  name: siteConfig.org.name,
  url: siteConfig.org.url,
  description: `${siteConfig.org.name} builds and maintains ${siteConfig.name}, an open-source React design system.`,
  sameAs: [siteConfig.socials.github],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "technical support",
    url: `${siteConfig.socials.github}/issues`,
    availableLanguage: "en",
  },
}

const website = {
  "@type": "WebSite",
  "@id": ids.site,
  name: siteConfig.name,
  url: siteConfig.url,
  description: siteConfig.description,
  inLanguage: "en",
  publisher: { "@id": ids.org },
}

export const homeStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    website,
    publisher,
    {
      "@type": "SoftwareSourceCode",
      "@id": ids.code,
      name: siteConfig.name,
      description: siteConfig.description,
      url: siteConfig.url,
      codeRepository: siteConfig.socials.github,
      programmingLanguage: ["TypeScript", "React"],
      runtimePlatform: "React",
      license: siteConfig.license,
      author: { "@id": ids.org },
    },
  ],
}

type Crumb = { name: string; path: string }

type ArticleData = {
  title: string
  description: string
  url: string
  markdownUrl: string
  crumbs: Crumb[]
}

function articleStructuredData({ title, description, url, markdownUrl, crumbs }: ArticleData) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TechArticle",
        "@id": `${url}#article`,
        headline: title,
        description,
        url,
        mainEntityOfPage: url,
        image: absoluteUrl(siteConfig.ogImage.path),
        inLanguage: "en",
        isPartOf: { "@id": ids.site },
        about: { "@id": ids.code },
        author: { "@id": ids.org },
        publisher: { "@id": ids.org },
        encoding: {
          "@type": "MediaObject",
          contentUrl: markdownUrl,
          encodingFormat: "text/markdown",
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [...crumbs, { name: title, path: "" }].map((crumb, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: crumb.name,
          ...(crumb.path ? { item: absoluteUrl(crumb.path) } : {}),
        })),
      },
      website,
      publisher,
    ],
  }
}

type PageHead = {
  title: string
  description: string
  path: string
  article?: { markdownPath: string; group?: string }
  image?: { path: string; alt: string }
}

export function pageHead({ title, description, path, article, image }: PageHead) {
  const url = absoluteUrl(path)
  const crumbs: Crumb[] = [{ name: siteConfig.name, path: "/" }]
  if (path !== docsEntryPath) crumbs.push({ name: "Docs", path: docsEntryPath })

  return {
    meta: [
      { title: `${title} · ${siteConfig.name}` },
      { name: "description", content: description },
      { property: "og:type", content: article ? "article" : "website" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      ...(image
        ? [
            { property: "og:image", content: absoluteUrl(image.path) },
            { property: "og:image:alt", content: image.alt },
            { name: "twitter:image", content: absoluteUrl(image.path) },
            { name: "twitter:image:alt", content: image.alt },
          ]
        : []),
      ...(article
        ? [
            ...(article.group ? [{ property: "article:section", content: article.group }] : []),
            {
              "script:ld+json": articleStructuredData({
                title,
                description,
                url,
                markdownUrl: absoluteUrl(article.markdownPath),
                crumbs,
              }),
            },
          ]
        : []),
    ],
    links: [
      { rel: "canonical", href: url },
      ...(article
        ? [
            { rel: "alternate", type: "text/markdown", href: article.markdownPath, title },
            { rel: "describedby", type: "text/markdown", href: llmsTxtPath },
          ]
        : []),
    ],
  }
}
