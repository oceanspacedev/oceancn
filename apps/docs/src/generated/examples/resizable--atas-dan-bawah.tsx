import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@oceanui/react/resizable"

export default function Contoh() {
  return (
    <ResizablePanelGroup orientation="vertical" className="border-border h-56 w-full max-w-sm rounded-lg border">
      <ResizablePanel>
        <div className="flex h-full items-center justify-center text-sm">Peta</div>
      </ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel>
        <div className="flex h-full items-center justify-center text-sm">Daftar alamat</div>
      </ResizablePanel>
    </ResizablePanelGroup>
  )
}
