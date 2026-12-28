import { Avatar, AvatarFallback } from "@oceancn/react/avatar"

export default function Contoh() {
  return (
    <div className="flex items-center gap-3">
      <Avatar size="sm">
        <AvatarFallback>RA</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback>RA</AvatarFallback>
      </Avatar>
      <Avatar size="lg">
        <AvatarFallback>RA</AvatarFallback>
      </Avatar>
    </div>
  )
}
