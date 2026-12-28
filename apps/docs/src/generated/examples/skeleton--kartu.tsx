import { Card, CardContent, CardHeader } from "@oceancn/react/card"
import { Skeleton } from "@oceancn/react/skeleton"

export default function Contoh() {
  return (
    <Card className="w-full max-w-xs">
      <CardHeader>
        <Skeleton className="h-4 w-1/2" />
        <Skeleton className="h-3 w-3/4" />
      </CardHeader>
      <CardContent>
        <Skeleton className="h-24 w-full" />
      </CardContent>
    </Card>
  )
}
