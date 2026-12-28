<script lang="ts">
  import { Label } from "@oceancn/svelte/label"
  import { RadioGroup, RadioGroupItem } from "@oceancn/svelte/radio-group"
</script>

<RadioGroup value="bulanan">
  <Label>
    <RadioGroupItem value="bulanan" />
    Bulanan
  </Label>
  <Label>
    <RadioGroupItem value="tahunan" />
    Tahunan
  </Label>
  <Label class="opacity-50">
    <RadioGroupItem value="khusus" disabled />
    Kontrak khusus
  </Label>
</RadioGroup>
