<script lang="ts">
  import PushPinIcon from "phosphor-svelte/lib/PushPinIcon"
  import TextBIcon from "phosphor-svelte/lib/TextBIcon"
  import TextItalicIcon from "phosphor-svelte/lib/TextItalicIcon"
  import { Toggle } from "@oceancn/svelte/toggle"
</script>

<div class="flex flex-wrap items-center gap-2">
  <Toggle aria-label="Tebal" pressed>
    <TextBIcon />
  </Toggle>
  <Toggle aria-label="Miring">
    <TextItalicIcon />
  </Toggle>
  <Toggle variant="outline">
    <PushPinIcon />
    Sematkan
  </Toggle>
  <Toggle disabled>Nonaktif</Toggle>
</div>
