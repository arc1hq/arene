import { FileTextIcon } from "@phosphor-icons/react/dist/csr/FileText"
import { XIcon } from "@phosphor-icons/react/dist/csr/X"
import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentTitle,
} from "@ui/base/attachment"
import type { PlaygroundValues } from "@/lib/playground"
import { descriptions, image, type default as controls } from "./attachment.controls"

export default function AttachmentPlayground({
  variant,
  ...props
}: PlaygroundValues<typeof controls>) {
  const name = variant === "image" ? "office.png" : "lecture.pdf"

  return (
    <Attachment {...props}>
      <AttachmentMedia variant={variant}>
        {variant === "image" ? (
          <img src={image.src} alt={image.alt} />
        ) : (
          <FileTextIcon aria-hidden="true" />
        )}
      </AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle>{name}</AttachmentTitle>
        <AttachmentDescription>{descriptions[props.state]}</AttachmentDescription>
      </AttachmentContent>
      <AttachmentActions>
        <AttachmentAction aria-label={`Remove ${name}`}>
          <XIcon aria-hidden="true" />
        </AttachmentAction>
      </AttachmentActions>
    </Attachment>
  )
}
