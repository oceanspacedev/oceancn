import { Button } from "@oceancn/react/button"
import { Kbd, KbdGroup } from "@oceancn/react/kbd"

export default function KbdDemo() {
  return (
    <div className="grid gap-3 text-sm">
      <p>
        Tekan <Kbd>Esc</Kbd> untuk menutup.
      </p>
      <p className="flex items-center gap-2">
        Buka pencarian
        <KbdGroup>
          <Kbd>⌘</Kbd>
          <Kbd>K</Kbd>
        </KbdGroup>
      </p>
      <Button variant="secondary">
        Simpan
        <Kbd>⌘S</Kbd>
      </Button>
    </div>
  )
}
