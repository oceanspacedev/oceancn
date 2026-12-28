<script lang="ts">
  import { Label } from "@oceanui/svelte/label"
  import { Switch } from "@oceanui/svelte/switch"
</script>

<div class="grid gap-3">
  <Label>
    <Switch checked />
    Mode pemeliharaan
  </Label>
  <Label>
    <Switch />
    Cadangan otomatis
  </Label>
  <Label>
    <Switch size="sm" checked />
    Ukuran kecil
  </Label>
</div>
