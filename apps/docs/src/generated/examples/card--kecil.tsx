import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@oceanui/react/card"

export default function Contoh() {
  return (
    <Card size="sm" className="w-full max-w-xs">
      <CardHeader>
        <CardTitle>Pesanan hari ini</CardTitle>
        <CardDescription>Naik 12% dari kemarin.</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-2xl font-semibold tabular-nums">128</p>
      </CardContent>
    </Card>
  )
}
