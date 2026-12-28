import { Tabs, TabsContent, TabsList, TabsTrigger } from "@oceanui/react/tabs"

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
