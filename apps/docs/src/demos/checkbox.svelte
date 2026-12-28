<script lang="ts">
  import { Checkbox } from "@oceanui/svelte/checkbox"
  import { Label } from "@oceanui/svelte/label"
</script>

<div class="grid gap-3">
  <Label>
    <Checkbox checked />
    Kirim ringkasan mingguan
  </Label>
  <Label>
    <Checkbox indeterminate />
    Kirim ke sebagian anggota
  </Label>
  <Label>
    <Checkbox />
    Kirim pemberitahuan masuk
  </Label>
  <Label>
    <Checkbox aria-invalid="true" />
    Setujui syarat layanan
  </Label>
  <Label class="opacity-50">
    <Checkbox disabled />
    Dikunci oleh admin
  </Label>
</div>
