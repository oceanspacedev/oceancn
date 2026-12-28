# Accordion (React)

Bagian yang bisa dibuka dan ditutup.

Pasang: `npx -y oceancn@latest add accordion`

```ts
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion"
```

## Contoh

```tsx
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

export default function AccordionDemo() {
  return (
    <Accordion defaultValue={["biaya"]} className="w-full max-w-md">
      <AccordionItem value="biaya">
        <AccordionTrigger>Bagaimana cara menghitung biayanya?</AccordionTrigger>
        <AccordionContent>Tagihan dihitung per anggota aktif setiap bulan.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="batal">
        <AccordionTrigger>Bisakah saya berhenti kapan saja?</AccordionTrigger>
        <AccordionContent>Bisa. Akses tetap berlaku sampai akhir periode tagihan.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="data">
        <AccordionTrigger>Di mana data saya disimpan?</AccordionTrigger>
        <AccordionContent>Di region yang Anda pilih saat membuat proyek.</AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}
```

### Buka beberapa sekaligus

```tsx
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

export default function Contoh() {
  return (
    <Accordion multiple className="w-full max-w-md">
      <AccordionItem value="kirim">
        <AccordionTrigger>Berapa lama pengirimannya?</AccordionTrigger>
        <AccordionContent>Dua sampai empat hari kerja.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="retur">
        <AccordionTrigger>Bagaimana kalau barangnya rusak?</AccordionTrigger>
        <AccordionContent>Kirim fotonya, kami ganti tanpa biaya.</AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}
```

## Referensi

- Keadaan awal: `defaultValue`
- Baca dan ubah dari kode: `value, onValueChange`

Properti lain diteruskan ke Base UI: https://base-ui.com/react/components/accordion
