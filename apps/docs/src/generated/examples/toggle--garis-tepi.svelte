<script lang="ts">
  import PushPinIcon from "phosphor-svelte/lib/PushPinIcon"
  import StarIcon from "phosphor-svelte/lib/StarIcon"
  import { Toggle } from "@oceancn/svelte/toggle"
</script>

<div class="flex flex-wrap items-center gap-2">
  <Toggle variant="outline" pressed>
    <PushPinIcon />
    Sematkan
  </Toggle>
  <Toggle variant="outline">
    <StarIcon />
    Favorit
  </Toggle>
</div>
