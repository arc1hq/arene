import { choice, definePlayground, icon, jsx, snippet, ui } from "../../lib/playground"

export const image = {
  src: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=300&auto=format&fit=crop&q=80",
  alt: "Office corridor with glass walls",
}

export const descriptions = {
  idle: "Waiting to upload",
  uploading: "Uploading · 48%",
  processing: "Processing",
  error: "The upload failed",
  done: "1.2 MB",
}

export default definePlayground({
  controls: {
    state: choice(["idle", "uploading", "processing", "error", "done"], { fallback: "done" }),
    size: choice(["default", "sm", "xs"], { fallback: "default" }),
    orientation: choice(["horizontal", "vertical"], { fallback: "horizontal" }),
    variant: choice(["icon", "image"], { fallback: "icon" }),
  },
  code: ({ variant, ...props }, values) => {
    const isImage = values.variant === "image"
    const name = isImage ? "office.png" : "lecture.pdf"
    return snippet(
      [
        !isImage && icon("FileText"),
        icon("X"),
        ui(
          "attachment",
          "Attachment",
          "AttachmentAction",
          "AttachmentActions",
          "AttachmentContent",
          "AttachmentDescription",
          "AttachmentMedia",
          "AttachmentTitle",
        ),
      ],
      jsx(
        "Attachment",
        props,
        jsx(
          "AttachmentMedia",
          { variant },
          isImage ? jsx("img", image) : '<FileTextIcon aria-hidden="true" />',
        ),
        jsx(
          "AttachmentContent",
          {},
          jsx("AttachmentTitle", {}, name),
          jsx("AttachmentDescription", {}, descriptions[values.state]),
        ),
        jsx(
          "AttachmentActions",
          {},
          jsx(
            "AttachmentAction",
            { "aria-label": `Remove ${name}` },
            '<XIcon aria-hidden="true" />',
          ),
        ),
      ),
    )
  },
})
