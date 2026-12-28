import { ScrollArea } from "@oceanui/react/scroll-area"

const versions = Array.from({ length: 30 }, (_, i) => `v2.${30 - i}.0`)

export default function ScrollAreaDemo() {
  return (
    <ScrollArea className="border-border h-64 w-56 rounded-lg border">
      <div className="p-4">
        <h4 className="mb-2 text-sm font-medium">Riwayat versi</h4>
        {versions.map((version) => (
          <div key={version} className="border-hairline border-t py-2 text-sm tabular-nums">{version}</div>
        ))}
      </div>
    </ScrollArea>
  )
}
