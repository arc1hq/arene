"use client"

import { useState } from "react"
import { AttachmentDropzone } from "@ui/base/attachment"
import { Grid } from "@ui/base/grid"
import { widths } from "@ui/theme/widths"

export default function AttachmentDropzoneOptions() {
  const [file, setFile] = useState<File>()
  return (
    <Grid minWidth="narrow" gap={3} xstyle={widths.md}>
      <AttachmentDropzone
        accept=".csv"
        labels={{ prompt: file ? `${file.name} added` : "Drop one CSV file, or click to browse" }}
        onFiles={([next]) => {
          if (next) setFile(next)
        }}
      />
      <AttachmentDropzone disabled labels={{ prompt: "Uploads are paused" }} />
    </Grid>
  )
}
