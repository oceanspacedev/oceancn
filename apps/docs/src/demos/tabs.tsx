import { Tabs, TabsContent, TabsList, TabsTrigger } from "@oceanui/react/tabs"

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
