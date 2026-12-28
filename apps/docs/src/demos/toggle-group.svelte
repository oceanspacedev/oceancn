<script lang="ts">
  import TextBIcon from "phosphor-svelte/lib/TextBIcon"
  import TextItalicIcon from "phosphor-svelte/lib/TextItalicIcon"
  import TextUnderlineIcon from "phosphor-svelte/lib/TextUnderlineIcon"
  import { ToggleGroup, ToggleGroupItem } from "@oceancn/svelte/toggle-group"
</script>

<ToggleGroup variant="outline" type="multiple" value={["tebal"]}>
  <ToggleGroupItem value="tebal" aria-label="Tebal">
    <TextBIcon />
  </ToggleGroupItem>
  <ToggleGroupItem value="miring" aria-label="Miring">
    <TextItalicIcon />
  </ToggleGroupItem>
  <ToggleGroupItem value="garis-bawah" aria-label="Garis bawah">
    <TextUnderlineIcon />
  </ToggleGroupItem>
</ToggleGroup>
