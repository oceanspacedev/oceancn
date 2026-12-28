import { useState } from "react"
import { PaperPlaneRightIcon } from "@phosphor-icons/react"
import { Bubble, BubbleContent } from "@oceancn/react/bubble"
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@oceancn/react/input-group"
import { Spinner } from "@oceancn/react/spinner"

const answers = ["Siap, saya cek dulu.", "Sudah saya teruskan ke gudang.", "Oke, ada lagi?"]

export function Chat() {
  const [lines, setLines] = useState([
    { mine: true, text: "Paket 1042 sudah jalan?" },
    { mine: false, text: "Sudah, tiba besok siang." },
  ])
  const [text, setText] = useState("")
  const [typing, setTyping] = useState(false)

  function send() {
    if (!text.trim() || typing) return
    setLines([...lines, { mine: true, text: text.trim() }])
    setText("")
    setTyping(true)
    setTimeout(() => {
      setLines((lines) => [...lines, { mine: false, text: answers[(lines.length >> 1) % answers.length] }])
      setTyping(false)
    }, 1300)
  }

  return (
    <div className="grid w-full max-w-72 gap-4">
      <div className="flex h-40 flex-col justify-end gap-2.5 overflow-hidden" aria-live="polite">
        {lines.slice(-4).map((line, index) => (
          <Bubble key={`${lines.length}-${index}`} align={line.mine ? "end" : "start"} variant={line.mine ? "default" : "muted"}>
            <BubbleContent>{line.text}</BubbleContent>
          </Bubble>
        ))}
        {typing && (
          <Bubble variant="muted">
            <BubbleContent className="flex items-center gap-2">
              <Spinner aria-label="Sedang mengetik" />
              Mengetik
            </BubbleContent>
          </Bubble>
        )}
      </div>
      <form
        onSubmit={(event) => {
          event.preventDefault()
          send()
        }}
      >
        <InputGroup>
          <InputGroupInput value={text} onChange={(event) => setText(event.target.value)} placeholder="Tulis pesan" aria-label="Pesan" autoComplete="off" />
          <InputGroupAddon align="inline-end">
            <InputGroupButton type="submit" size="icon-xs" aria-label="Kirim">
              <PaperPlaneRightIcon />
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      </form>
    </div>
  )
}
