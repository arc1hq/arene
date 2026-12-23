import { Fragment } from "react"
import { Pre } from "@ui/base/code-block"

export function HighlightedPre({ source, html }: { source: string; html?: string }) {
  return (
    <Pre>
      {html === undefined ? (
        <code key="plain">
          {source.split("\n").map((line, i) => (
            <Fragment key={i}>
              {i > 0 && "\n"}
              <span className="line">{line}</span>
            </Fragment>
          ))}
        </code>
      ) : (
        <code key="highlighted" dangerouslySetInnerHTML={{ __html: html }} />
      )}
    </Pre>
  )
}
