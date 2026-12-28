import { Button } from "@oceancn/react/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@oceancn/react/card"

export default function Contoh() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Anggota tim</CardTitle>
        <CardDescription>8 orang punya akses.</CardDescription>
        <CardAction>
          <Button variant="secondary" size="sm">Undang</Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <p>Undangan berlaku selama 7 hari.</p>
      </CardContent>
    </Card>
  )
}
