import { lazy, Suspense } from "react"
import { createRootRoute, HeadContent, Outlet, Scripts, useMatches } from "@tanstack/react-router"
import { TooltipProvider } from "@ui/base/tooltip"
import { NotFound } from "@/components/not-found"
import { ThemeProvider } from "@/components/theme-provider"
import { siteConfig } from "@/config/site"
import { absoluteUrl } from "@/lib/page-head"
import "@/styles/globals.css"

const ogImage = absoluteUrl(siteConfig.ogImage.path)

const Toaster = lazy(() => import("@ui/base/toast").then((m) => ({ default: m.Toaster })))

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: siteConfig.name },
      { name: "description", content: siteConfig.description },
      { name: "is-agentic-site-type", content: "content" },
      { name: "author", content: siteConfig.org.name },
      { name: "color-scheme", content: "light dark" },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: siteConfig.name },
      { property: "og:locale", content: "en_US" },
      { property: "og:title", content: siteConfig.name },
      { property: "og:description", content: siteConfig.description },
      { property: "og:url", content: siteConfig.url },
      { property: "og:image", content: ogImage },
      { property: "og:image:type", content: "image/png" },
      { property: "og:image:width", content: String(siteConfig.ogImage.width) },
      { property: "og:image:height", content: String(siteConfig.ogImage.height) },
      { property: "og:image:alt", content: siteConfig.ogImage.alt },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:creator", content: siteConfig.xHandle },
      { name: "twitter:title", content: siteConfig.name },
      { name: "twitter:description", content: siteConfig.description },
      { name: "twitter:image", content: ogImage },
      { name: "twitter:image:alt", content: siteConfig.ogImage.alt },
    ],
    links: [
      {
        rel: "icon",
        href: "/favicon-light.svg",
        type: "image/svg+xml",
        media: "(prefers-color-scheme: light)",
      },
      {
        rel: "icon",
        href: "/favicon-dark.svg",
        type: "image/svg+xml",
        media: "(prefers-color-scheme: dark)",
      },
      { rel: "icon", href: "/favicon.ico", sizes: "32x32" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
      { rel: "sitemap", type: "application/xml", href: "/sitemap.xml" },
    ],
  }),
  component: RootComponent,
  notFoundComponent: NotFound,
})

const themeScript = `(function(){try{var t=localStorage.getItem("carbon-theme");if(t==="dark"||t==="light")document.documentElement.classList.add(t)}catch(e){}})();`

const sidebarScript = `(function(){try{if(/(?:^|; )carbon-sidebar=false/.test(document.cookie))document.documentElement.setAttribute("data-sidebar-restore","collapsed")}catch(e){}})();`

function RootComponent() {
  const hydrates = useMatches({
    select: (matches) => matches.every((match) => match.routeId !== "/404"),
  })

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
        <meta name="theme-color" media="(prefers-color-scheme: light)" content="#ffffff" />
        <meta name="theme-color" media="(prefers-color-scheme: dark)" content="#0a0a0a" />
        {import.meta.env.DEV && (
          <>
            <link rel="stylesheet" href="/virtual:stylex.css" suppressHydrationWarning />
            <script type="module" src="/@id/virtual:stylex:runtime" />
          </>
        )}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script dangerouslySetInnerHTML={{ __html: sidebarScript }} />
      </head>
      <body>
        <ThemeProvider defaultTheme="system">
          <TooltipProvider>
            <Outlet />
          </TooltipProvider>
          <Suspense>
            <Toaster />
          </Suspense>
        </ThemeProvider>
        {hydrates && <Scripts />}
      </body>
    </html>
  )
}
