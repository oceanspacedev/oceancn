import { MagnifyingGlassIcon } from "@phosphor-icons/react"
import { Marker, MarkerContent, MarkerIcon } from "@oceanui/react/marker"
import { Spinner } from "@oceanui/react/spinner"

export default function MarkerDemo() {
  return (
    <div className="grid w-full max-w-sm gap-6">
      <Marker>
        <MarkerIcon>
          <MagnifyingGlassIcon />
        </MarkerIcon>
        <MarkerContent>Mencari di 4 dokumen</MarkerContent>
      </Marker>
      <Marker role="status">
        <MarkerIcon>
          <Spinner aria-label="Memuat" />
        </MarkerIcon>
        <MarkerContent className="shimmer">Sedang berpikir</MarkerContent>
      </Marker>
      <Marker variant="separator">
        <MarkerContent>Hari ini</MarkerContent>
      </Marker>
    </div>
  )
}
