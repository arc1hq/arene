import { FileTextIcon } from "@phosphor-icons/react/dist/csr/FileText"
import {
  Attachment,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentTitle,
} from "@ui/base/attachment"
import { Avatar, AvatarFallback } from "@ui/base/avatar"
import { Bubble, BubbleContent } from "@ui/base/bubble"
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageHeader,
  type MessageContentProps,
} from "@ui/base/message"
import { widths } from "@ui/theme/widths"
import type { PlaygroundValues } from "@/lib/playground"
import type controls from "./message.controls"

export default function MessagePlayground({ align, gap }: PlaygroundValues<typeof controls>) {
  return (
    <Message align={align} xstyle={widths.sm}>
      <MessageAvatar>
        <Avatar>
          <AvatarFallback>AL</AvatarFallback>
        </Avatar>
      </MessageAvatar>
      <MessageHeader>Ada</MessageHeader>
      <MessageContent gap={Number(gap) as MessageContentProps["gap"]}>
        <Bubble variant="secondary">
          <BubbleContent>I reran the benchmark on both machines.</BubbleContent>
        </Bubble>
        <Attachment>
          <AttachmentMedia>
            <FileTextIcon aria-hidden="true" />
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>benchmark.pdf</AttachmentTitle>
            <AttachmentDescription>PDF · 340 KB</AttachmentDescription>
          </AttachmentContent>
        </Attachment>
      </MessageContent>
    </Message>
  )
}
