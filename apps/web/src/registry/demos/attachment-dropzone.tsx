"use client"

import { useEffect, useState } from "react"
import { CheckIcon } from "@phosphor-icons/react/dist/csr/Check"
import { FileTextIcon } from "@phosphor-icons/react/dist/csr/FileText"
import { UploadSimpleIcon } from "@phosphor-icons/react/dist/csr/UploadSimple"
import { XIcon } from "@phosphor-icons/react/dist/csr/X"
import * as stylex from "@stylexjs/stylex"
import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentDropzone,
  AttachmentMedia,
  AttachmentTitle,
} from "@ui/base/attachment"
import { Progress } from "@ui/base/progress"
import { VStack } from "@ui/base/stack"
import { color, leading, space, text } from "@ui/theme/tokens.stylex"
import { widths } from "@ui/theme/widths"

const styles = stylex.create({
  full: { width: "100%" },
  progress: { paddingBlockStart: space.s1 },
  icon: { color: color.mutedForeground },
  title: { color: color.foreground, fontWeight: 500 },
  hint: { fontSize: text.xs, lineHeight: leading.xs },
})

type Upload = { id: string; file: File; progress: number }

const maxSize = 5 * 1024 * 1024

const sizeLabel = (bytes: number) =>
  bytes < 1024 * 1024
    ? `${Math.max(1, Math.round(bytes / 1024))} KB`
    : `${(bytes / 1048576).toFixed(1)} MB`

export default function AttachmentDropzoneDemo() {
  const [uploads, setUploads] = useState<Upload[]>([])
  const uploading = uploads.some((upload) => upload.progress < 100)

  useEffect(() => {
    if (!uploading) return
    const timer = window.setInterval(() => {
      setUploads((current) =>
        current.map((upload) => ({
          ...upload,
          progress: Math.min(100, upload.progress + 8 + Math.round(Math.random() * 12)),
        })),
      )
    }, 300)
    return () => window.clearInterval(timer)
  }, [uploading])

  return (
    <VStack gap={2} xstyle={widths.sm}>
      <AttachmentDropzone
        accept="image/*,.pdf"
        multiple
        maxSize={maxSize}
        onFiles={(files) =>
          setUploads((current) => [
            ...current,
            ...files.map((file) => ({ id: crypto.randomUUID(), file, progress: 0 })),
          ])
        }
      >
        <UploadSimpleIcon aria-hidden="true" {...stylex.props(styles.icon)} />
        <span {...stylex.props(styles.title)}>Drop files here, or click to browse</span>
        <span {...stylex.props(styles.hint)}>Images and PDFs, up to 5 MB each</span>
      </AttachmentDropzone>
      {uploads.map(({ id, file, progress }) => {
        const done = progress >= 100
        return (
          <Attachment key={id} state={done ? "done" : "uploading"} xstyle={styles.full}>
            <AttachmentMedia>
              {done ? <CheckIcon aria-hidden="true" /> : <FileTextIcon aria-hidden="true" />}
            </AttachmentMedia>
            <AttachmentContent>
              <AttachmentTitle>{file.name}</AttachmentTitle>
              <AttachmentDescription>
                {done ? sizeLabel(file.size) : `Uploading · ${progress}%`}
              </AttachmentDescription>
              {done ? null : (
                <Progress
                  value={progress}
                  aria-label={`Uploading ${file.name}`}
                  xstyle={styles.progress}
                />
              )}
            </AttachmentContent>
            <AttachmentActions>
              <AttachmentAction
                aria-label={done ? `Remove ${file.name}` : `Cancel upload of ${file.name}`}
                onClick={() =>
                  setUploads((current) => current.filter((upload) => upload.id !== id))
                }
              >
                <XIcon aria-hidden="true" />
              </AttachmentAction>
            </AttachmentActions>
          </Attachment>
        )
      })}
    </VStack>
  )
}
