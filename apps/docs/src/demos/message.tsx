import { Avatar, AvatarFallback } from "@oceanui/react/avatar"
import { Bubble, BubbleContent, BubbleGroup } from "@oceanui/react/bubble"
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageFooter,
  MessageHeader,
} from "@oceanui/react/message"

export default function MessageDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-6">
      <Message align="end">
        <MessageAvatar>
          <Avatar>
            <AvatarFallback>AN</AvatarFallback>
          </Avatar>
        </MessageAvatar>
        <MessageContent>
          <Bubble>
            <BubbleContent>Bisa bantu cek pesanan nomor 1042?</BubbleContent>
          </Bubble>
          <MessageFooter>Terkirim</MessageFooter>
        </MessageContent>
      </Message>
      <Message>
        <MessageAvatar>
          <Avatar>
            <AvatarFallback>RA</AvatarFallback>
          </Avatar>
        </MessageAvatar>
        <MessageContent>
          <MessageHeader>Rina Ayu</MessageHeader>
          <BubbleGroup>
            <Bubble variant="muted">
              <BubbleContent>Tentu, sebentar ya.</BubbleContent>
            </Bubble>
            <Bubble variant="muted">
              <BubbleContent>Pesanannya sudah dikirim kemarin sore.</BubbleContent>
            </Bubble>
          </BubbleGroup>
        </MessageContent>
      </Message>
    </div>
  )
}
