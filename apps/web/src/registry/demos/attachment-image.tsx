/* oxlint-disable jsx-a11y/anchor-has-content, jsx-a11y/control-has-associated-label */
import { XIcon } from "@phosphor-icons/react/dist/csr/X"
import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentTitle,
  AttachmentTrigger,
} from "@ui/base/attachment"
import { widths } from "@ui/theme/widths"

const images = [
  {
    name: "office-corridor.png",
    meta: "PNG · 760 KB",
    src: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=300&auto=format&fit=crop&q=80",
    alt: "Office corridor with glass walls",
  },
  {
    name: "window-desk.jpg",
    meta: "JPG · 1.3 MB",
    src: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=300&auto=format&fit=crop&q=80",
    alt: "Laptop on a long desk by a window",
  },
  {
    name: "meeting-room.jpg",
    meta: "JPG · 880 KB",
    src: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=300&auto=format&fit=crop&q=80",
    alt: "Meeting table in an open room",
  },
]

export default function AttachmentImage() {
  return (
    <AttachmentGroup xstyle={widths.sm}>
      {images.map((image) => (
        <Attachment key={image.name} orientation="vertical">
          <AttachmentMedia variant="image">
            <img src={image.src} alt={image.alt} />
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>{image.name}</AttachmentTitle>
            <AttachmentDescription>{image.meta}</AttachmentDescription>
          </AttachmentContent>
          <AttachmentActions>
            <AttachmentAction aria-label={`Remove ${image.name}`}>
              <XIcon aria-hidden="true" />
            </AttachmentAction>
          </AttachmentActions>
          <AttachmentTrigger
            render={
              <a
                href={image.src}
                target="_blank"
                rel="noreferrer"
                aria-label={`Open ${image.name}`}
              />
            }
          />
        </Attachment>
      ))}
    </AttachmentGroup>
  )
}
