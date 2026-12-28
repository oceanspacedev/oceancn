# Message Scroller (Vue)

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

```vue
<script setup lang="ts">
import { ref } from "vue"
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
const messages = ref(history)

function ask() {
  const i = messages.value.length / 2
  messages.value.push(
    { id: `tanya-${i}`, mine: true, text: questions[i % 3] },
    { id: `jawab-${i}`, mine: false, text: replies[i % 3] },
  )
}
</script>

<template>
  <div class="border-border flex h-80 w-full max-w-sm flex-col overflow-hidden rounded-lg border">
    <MessageScrollerProvider auto-scroll>
      <MessageScroller class="min-h-0 flex-1">
        <MessageScrollerViewport>
          <MessageScrollerContent class="p-4">
            <MessageScrollerItem
              v-for="message in messages"
              :key="message.id"
              :message-id="message.id"
              :scroll-anchor="message.mine"
            >
              <Message :align="message.mine ? 'end' : 'start'">
                <MessageContent>
                  <Bubble :variant="message.mine ? 'default' : 'muted'">
                    <BubbleContent>{{ message.text }}</BubbleContent>
                  </Bubble>
                </MessageContent>
              </Message>
            </MessageScrollerItem>
          </MessageScrollerContent>
        </MessageScrollerViewport>
        <MessageScrollerButton aria-label="Ke pesan terbaru" />
      </MessageScroller>
    </MessageScrollerProvider>
    <div class="border-hairline border-t p-3">
      <Button class="w-full" @click="ask">Kirim pertanyaan</Button>
    </div>
  </div>
</template>
```
