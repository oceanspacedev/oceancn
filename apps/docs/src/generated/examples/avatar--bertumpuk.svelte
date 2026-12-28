<script lang="ts">
  import {
    Avatar,
    AvatarFallback,
    AvatarGroup,
    AvatarGroupCount,
  } from "@oceancn/svelte/avatar"
</script>

<AvatarGroup>
  <Avatar>
    <AvatarFallback>RA</AvatarFallback>
  </Avatar>
  <Avatar>
    <AvatarFallback>BS</AvatarFallback>
  </Avatar>
  <Avatar>
    <AvatarFallback>DW</AvatarFallback>
  </Avatar>
  <AvatarGroupCount>+5</AvatarGroupCount>
</AvatarGroup>
