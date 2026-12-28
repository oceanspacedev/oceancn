<script lang="ts">
  import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@oceanui/svelte/field"
  import { Input } from "@oceanui/svelte/input"
</script>

<FieldGroup class="w-full max-w-sm">
  <Field>
    <FieldLabel for="surel-svelte">Email</FieldLabel>
    <Input id="surel-svelte" type="email" placeholder="nama@contoh.com" />
    <FieldDescription>Dipakai untuk masuk dan menerima tagihan.</FieldDescription>
  </Field>
  <Field data-invalid="true">
    <FieldLabel for="sandi-svelte">Kata sandi</FieldLabel>
    <Input id="sandi-svelte" type="password" aria-invalid="true" value="12345" />
    <FieldError>Gunakan minimal 12 karakter.</FieldError>
  </Field>
</FieldGroup>
