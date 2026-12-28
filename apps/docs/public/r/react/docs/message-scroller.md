# Message Scroller (React)

Area gulir yang mengikuti pesan terbaru.

Pasang: `npx -y oceancn@latest add message-scroller`

```ts
import {
  MessageScrollerProvider,
  MessageScroller,
  MessageScrollerViewport,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerButton,
} from "@/components/ui/message-scroller"
```

## Contoh

```tsx
import { useState } from "react"
import { Bubble, BubbleContent } from "@/components/ui/bubble"
import { Button } from "@/components/ui/button"
import { Message, MessageContent } from "@/components/ui/message"
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@/components/ui/message-scroller"

const replies = [
  "Stok kopi tersisa 18 kantong, cukup untuk sekitar enam hari.",
  "Penjualan minggu ini naik 12 persen dibanding minggu lalu.",
  "Tiga pelanggan belum membayar. Totalnya Rp 4.250.000.",
]
const questions = ["Berapa sisa stok kopi?", "Bagaimana penjualan minggu ini?", "Siapa yang belum membayar?"]
const history = [0, 1, 2].flatMap((i) => [
  { id: `tanya-${i}`, mine: true, text: questions[i] },
  { id: `jawab-${i}`, mine: false, text: replies[i] },
])

export default function MessageScrollerDemo() {
  const [messages, setMessages] = useState(history)

  function ask() {
    const i = messages.length / 2
    setMessages([
      ...messages,
      { id: `tanya-${i}`, mine: true, text: questions[i % 3] },
      { id: `jawab-${i}`, mine: false, text: replies[i % 3] },
    ])
  }

  return (
    <div className="border-border flex h-80 w-full max-w-sm flex-col overflow-hidden rounded-lg border">
      <MessageScrollerProvider autoScroll>
        <MessageScroller className="min-h-0 flex-1">
          <MessageScrollerViewport>
            <MessageScrollerContent className="p-4">
              {messages.map((message) => (
                <MessageScrollerItem key={message.id} messageId={message.id} scrollAnchor={message.mine}>
                  <Message align={message.mine ? "end" : "start"}>
                    <MessageContent>
                      <Bubble variant={message.mine ? "default" : "muted"}>
                        <BubbleContent>{message.text}</BubbleContent>
                      </Bubble>
                    </MessageContent>
                  </Message>
                </MessageScrollerItem>
              ))}
            </MessageScrollerContent>
          </MessageScrollerViewport>
          <MessageScrollerButton aria-label="Ke pesan terbaru" />
        </MessageScroller>
      </MessageScrollerProvider>
      <div className="border-hairline border-t p-3">
        <Button className="w-full" onClick={ask}>Kirim pertanyaan</Button>
      </div>
    </div>
  )
}
```
