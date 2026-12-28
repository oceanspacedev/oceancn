import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@oceancn/react/resizable"

export default function ResizableDemo() {
  return (
    <ResizablePanelGroup
      orientation="horizontal"
      className="border-border h-56 w-full max-w-lg rounded-lg border"
    >
      <ResizablePanel defaultSize="35%" minSize="20%">
        <div className="flex h-full items-center justify-center p-4 text-sm font-medium">Daftar</div>
      </ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel defaultSize="65%" minSize="30%">
        <ResizablePanelGroup orientation="vertical">
          <ResizablePanel defaultSize="60%">
            <div className="flex h-full items-center justify-center p-4 text-sm font-medium">Isi</div>
          </ResizablePanel>
          <ResizableHandle />
          <ResizablePanel defaultSize="40%">
            <div className="flex h-full items-center justify-center p-4 text-sm font-medium">Catatan</div>
          </ResizablePanel>
        </ResizablePanelGroup>
      </ResizablePanel>
    </ResizablePanelGroup>
  )
}
