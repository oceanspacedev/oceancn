import { Avatar, AvatarFallback } from "@oceancn/react/avatar"
import { Button } from "@oceancn/react/button"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@oceancn/react/hover-card"

export default function HoverCardDemo() {
  return (
    <HoverCard>
      <HoverCardTrigger delay={100} render={<Button variant="link" />}>Rina Ayu</HoverCardTrigger>
      <HoverCardContent className="flex w-72 gap-3">
        <Avatar>
          <AvatarFallback>RA</AvatarFallback>
        </Avatar>
        <div className="grid gap-1">
          <p className="font-medium">Rina Ayu</p>
          <p className="text-muted-foreground">Desainer produk di tim Pembayaran.</p>
          <p className="text-muted-foreground text-xs">Bergabung Maret 2024</p>
        </div>
      </HoverCardContent>
    </HoverCard>
  )
}
