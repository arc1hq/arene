import { Suspense } from "react"
import { createFileRoute } from "@tanstack/react-router"
import * as stylex from "@stylexjs/stylex"
import { Heading } from "@ui/base/heading"
import { breakpoints } from "@ui/theme/breakpoints.stylex"
import { color, leading, space, text } from "@ui/theme/tokens.stylex"
import { DocsPager } from "@/components/docs-pager"
import { ArticleLayout } from "@/components/article-layout"
import { DocsPageBar } from "@/components/docs-page-bar"
import { mdxComponents } from "@/components/mdx"
import { PageActions } from "@/components/page-actions"
import { useDocContent } from "@/lib/doc-content"
import { adjacentDocs, findDoc } from "@/lib/docs"
import { docMarkdownPath } from "@/config/site"
import { pageHead } from "@/lib/page-head"
import { shellQuery } from "@/styles/tokens.stylex"

const styles = stylex.create({
  article: { minWidth: 0, flexGrow: 1 },
  header: {
    display: "grid",
    gridTemplateColumns: { default: "minmax(0, 1fr)", [breakpoints.md]: "minmax(0, 1fr) auto" },
    gridTemplateAreas: {
      default: '"title" "description" "actions"',
      [breakpoints.md]: '"title actions" "description description"',
    },
    alignItems: "center",
    columnGap: space.s3,
    marginBlockEnd: space.s8,
  },
  actions: {
    gridRowStart: "actions",
    gridRowEnd: "actions",
    gridColumnStart: "actions",
    gridColumnEnd: "actions",
    marginBlockStart: { default: space.s4, [breakpoints.md]: 0 },
  },
  title: {
    gridRowStart: "title",
    gridRowEnd: "title",
    gridColumnStart: "title",
    gridColumnEnd: "title",
  },
  eyebrow: {
    display: { default: "none", [shellQuery.toc]: "block" },
    color: color.mutedForeground,
    marginBlockEnd: space.s2,
    fontSize: text.sm,
    lineHeight: leading.sm,
    fontWeight: 500,
  },
  description: {
    gridRowStart: "description",
    gridRowEnd: "description",
    gridColumnStart: "description",
    gridColumnEnd: "description",
    maxInlineSize: "45ch",
    color: color.mutedForeground,
    marginBlockStart: space.s2,
    fontSize: text.sm,
    lineHeight: leading.sm,
    textWrap: "pretty",
  },
})

export const Route = createFileRoute("/_shell/docs/$")({
  component: DocPage,
  loader: async ({ params }) => {
    const slug = params._splat ?? ""
    const { title, description, group } = findDoc(slug)
    const { loadDocContent } = await import("@/lib/doc-content")
    await loadDocContent(slug)
    return { title, description, group }
  },
  head: ({ loaderData, params }) =>
    pageHead({
      title: loaderData?.title ?? "Docs",
      description: loaderData?.description ?? "",
      path: `/docs/${params._splat ?? ""}`,
      article: { markdownPath: docMarkdownPath(params._splat ?? ""), group: loaderData?.group },
    }),
})

function DocPage() {
  const { _splat } = Route.useParams()

  return (
    <Suspense>
      <DocArticle slug={_splat ?? ""} />
    </Suspense>
  )
}

function DocArticle({ slug }: { slug: string }) {
  const { title, description, group } = findDoc(slug)
  const { toc, Content } = useDocContent(slug)
  const { prev, next } = adjacentDocs(slug)

  return (
    <ArticleLayout toc={toc}>
      <article {...stylex.props(styles.article)}>
        <DocsPageBar group={group} title={title} toc={toc} />
        {group && <p {...stylex.props(styles.eyebrow)}>{group}</p>}
        <header {...stylex.props(styles.header)}>
          <Heading level={1} xstyle={styles.title}>
            {title}
          </Heading>
          <div {...stylex.props(styles.actions)}>
            <PageActions slug={slug} prev={prev} next={next} />
          </div>
          <p {...stylex.props(styles.description)}>{description}</p>
        </header>

        <div className="typeset typeset-docs">
          <Content components={mdxComponents} />
        </div>

        <DocsPager prev={prev} next={next} />
      </article>
    </ArticleLayout>
  )
}
