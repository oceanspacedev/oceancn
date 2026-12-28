<script setup lang="ts">
import { useForm } from "vee-validate"
import { ref } from "vue"
import { Button } from "@oceanui/vue/button"
import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@oceanui/vue/form"
import { Input } from "@oceanui/vue/input"

const saved = ref("")
const { handleSubmit } = useForm({
  initialValues: { nama: "", email: "" },
  validationSchema: {
    nama: (value: string) => (value.trim() ? true : "Isi nama toko."),
    email: (value: string) => (/^\S+@\S+\.\S+$/.test(value) ? true : "Isi alamat email yang benar."),
  },
})
const save = handleSubmit((values) => {
  saved.value = `Tersimpan: ${values.nama}`
})
</script>

<template>
  <form class="grid w-full max-w-sm gap-5" novalidate @submit="save">
    <FormField v-slot="{ componentField }" name="nama">
      <FormItem>
        <FormLabel>Nama toko</FormLabel>
        <FormControl>
          <Input type="text" v-bind="componentField" />
        </FormControl>
        <FormDescription>Tampil di setiap faktur.</FormDescription>
        <FormMessage />
      </FormItem>
    </FormField>
    <FormField v-slot="{ componentField }" name="email">
      <FormItem>
        <FormLabel>Email</FormLabel>
        <FormControl>
          <Input type="email" placeholder="nama@contoh.com" v-bind="componentField" />
        </FormControl>
        <FormMessage />
      </FormItem>
    </FormField>
    <Button type="submit" class="justify-self-start">Simpan</Button>
    <p v-if="saved" role="status" class="text-muted-foreground text-sm">{{ saved }}</p>
  </form>
</template>
