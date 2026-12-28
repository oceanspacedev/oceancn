# Tabs (React)

Berpindah tampilan dalam konteks yang sama.

Pasang: `npx -y oceancn@latest add tabs`

```ts
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
```

## Contoh

```tsx
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function TabsDemo() {
  return (
    <div className="grid w-full max-w-md gap-8">
      <Tabs defaultValue="ringkasan">
        <TabsList>
          <TabsTrigger value="ringkasan">Ringkasan</TabsTrigger>
          <TabsTrigger value="aktivitas">Aktivitas</TabsTrigger>
          <TabsTrigger value="anggota">Anggota</TabsTrigger>
        </TabsList>
        <TabsContent value="ringkasan">12 proyek aktif bulan ini.</TabsContent>
        <TabsContent value="aktivitas">Belum ada aktivitas hari ini.</TabsContent>
        <TabsContent value="anggota">8 anggota, 2 undangan tertunda.</TabsContent>
      </Tabs>
      <Tabs defaultValue="umum">
        <TabsList variant="line">
          <TabsTrigger value="umum">Umum</TabsTrigger>
          <TabsTrigger value="tagihan">Tagihan</TabsTrigger>
        </TabsList>
        <TabsContent value="umum">Nama, logo dan zona waktu.</TabsContent>
        <TabsContent value="tagihan">Metode pembayaran dan faktur.</TabsContent>
      </Tabs>
    </div>
  )
}
```

### Garis

Untuk berpindah bagian di dalam satu halaman.

```tsx
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function Contoh() {
  return (
    <Tabs defaultValue="umum" className="w-full max-w-md">
      <TabsList variant="line">
        <TabsTrigger value="umum">Umum</TabsTrigger>
        <TabsTrigger value="tagihan">Tagihan</TabsTrigger>
        <TabsTrigger value="anggota" disabled>Anggota</TabsTrigger>
      </TabsList>
      <TabsContent value="umum">Nama, logo dan zona waktu.</TabsContent>
      <TabsContent value="tagihan">Metode pembayaran dan faktur.</TabsContent>
    </Tabs>
  )
}
```

## Referensi

- Keadaan awal: `defaultValue`
- Baca dan ubah dari kode: `value, onValueChange`

| Bagian | Properti | Pilihan | Bawaan | Arti |
| --- | --- | --- | --- | --- |
| TabsList | `variant` | `"default" \| "line"` | `default` | Gaya tampilan |

Properti lain diteruskan ke Base UI: https://base-ui.com/react/components/tabs
