import { Avatar, AvatarFallback, AvatarGroup, AvatarGroupCount } from "@oceanui/react/avatar"

export default function AvatarDemo() {
  return (
    <div className="flex items-center gap-6">
      <Avatar size="sm">
        <AvatarFallback>RA</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback>BS</AvatarFallback>
      </Avatar>
      <Avatar size="lg">
        <AvatarFallback>DW</AvatarFallback>
      </Avatar>
      <AvatarGroup>
        <Avatar>
          <AvatarFallback>RA</AvatarFallback>
        </Avatar>
        <Avatar>
          <AvatarFallback>BS</AvatarFallback>
        </Avatar>
        <AvatarGroupCount>+4</AvatarGroupCount>
      </AvatarGroup>
    </div>
  )
}
