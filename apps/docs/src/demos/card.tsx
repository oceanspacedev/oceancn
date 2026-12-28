import { Button } from "@oceancn/react/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@oceancn/react/card"

export default function CardDemo() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Paket Tim</CardTitle>
        <CardDescription>Untuk tim hingga 20 orang.</CardDescription>
      </CardHeader>
      <CardContent>
        <p>Rp 450.000 per bulan, termasuk ruang simpan 100 GB.</p>
      </CardContent>
      <CardFooter className="justify-end gap-2">
        <Button variant="ghost">Bandingkan</Button>
        <Button>Pilih paket</Button>
      </CardFooter>
    </Card>
  )
}
