import { Bubble, BubbleContent, BubbleGroup, BubbleReactions } from "@oceancn/react/bubble"

export default function BubbleDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-6">
      <Bubble align="end">
        <BubbleContent>Faktur bulan ini sudah dikirim?</BubbleContent>
      </Bubble>
      <BubbleGroup>
        <Bubble variant="muted">
          <BubbleContent>Sudah, tadi pagi.</BubbleContent>
        </Bubble>
        <Bubble variant="muted">
          <BubbleContent>Dua pelanggan langsung membayar.</BubbleContent>
          <BubbleReactions role="img" aria-label="Reaksi: jempol">
            <span>👍</span>
          </BubbleReactions>
        </Bubble>
      </BubbleGroup>
      <Bubble variant="tinted">
        <BubbleContent>Sisanya jatuh tempo hari Jumat.</BubbleContent>
      </Bubble>
    </div>
  )
}
