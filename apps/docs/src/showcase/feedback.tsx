import { useEffect, useState } from "react"
import {
  ArrowClockwiseIcon, CheckCircleIcon, ClockIcon, FileTextIcon, FolderOpenIcon, InfoIcon, SparkleIcon, WarningCircleIcon, WarningIcon, XIcon,
} from "@phosphor-icons/react"
import { Alert, AlertTitle } from "@oceanui/react/alert"
import {
  Attachment, AttachmentAction, AttachmentActions, AttachmentContent, AttachmentDescription, AttachmentMedia, AttachmentTitle,
} from "@oceanui/react/attachment"
import { Badge } from "@oceanui/react/badge"
import { Button } from "@oceanui/react/button"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@oceanui/react/empty"
import { Progress } from "@oceanui/react/progress"
import { Skeleton } from "@oceanui/react/skeleton"
import { Spinner } from "@oceanui/react/spinner"
import { toast, Toaster } from "@oceanui/react/toast"

export function Alerts() {
  return (
    <div className="grid w-full max-w-72 gap-2">
      <Alert>
        <InfoIcon />
        <AlertTitle>Versi baru tersedia.</AlertTitle>
      </Alert>
      <Alert className="bg-success-tint text-success-text">
        <CheckCircleIcon />
        <AlertTitle>Pembayaran diterima.</AlertTitle>
      </Alert>
      <Alert className="bg-warning-tint text-warning-text">
        <WarningIcon />
        <AlertTitle>Kuota hampir habis.</AlertTitle>
      </Alert>
      <Alert variant="destructive">
        <WarningCircleIcon />
        <AlertTitle>Kartu Anda ditolak.</AlertTitle>
      </Alert>
    </div>
  )
}

export function Badges() {
  return (
    <div className="grid justify-items-center gap-2.5">
      <div className="flex gap-2">
        <Badge>Baru</Badge>
        <Badge variant="secondary">Draf</Badge>
        <Badge variant="outline">Arsip</Badge>
        <Badge variant="destructive">Gagal</Badge>
      </div>
      <div className="flex gap-2">
        <Badge className="bg-success-tint text-success-text">Lunas</Badge>
        <Badge className="bg-warning-tint text-warning-text">Tertunda</Badge>
        <Badge className="bg-info-tint text-info-text">Dikirim</Badge>
      </div>
      <div className="flex gap-2">
        <Badge variant="secondary">
          <Spinner data-icon="inline-start" />
          Memproses
        </Badge>
        <Badge variant="outline">
          <SparkleIcon data-icon="inline-start" />
          Uji coba
        </Badge>
        <Badge variant="outline">
          <ClockIcon data-icon="inline-start" />2 hari
        </Badge>
      </div>
    </div>
  )
}

export function Uploads() {
  const [done, setDone] = useState(0)
  const [running, setRunning] = useState(true)
  useEffect(() => {
    if (!running) return
    const timer = setInterval(() => setDone((value) => Math.min(value + 4, 100)), 160)
    return () => clearInterval(timer)
  }, [running])
  const finished = done === 100

  return (
    <div className="grid w-full max-w-72 gap-3">
      <div className="flex items-center gap-2 font-medium">
        {finished ? <CheckCircleIcon weight="fill" className="text-success size-4" /> : <Spinner className={running ? "" : "animate-none"} />}
        {finished ? "Laporan terunggah" : running ? "Mengunggah laporan" : "Dijeda"}
        <span className="text-muted-foreground ml-auto font-normal tabular-nums">{done}%</span>
      </div>
      <Progress value={done} aria-label="Unggahan laporan" />
      <Button
        variant="ghost"
        size="sm"
        className="justify-self-start"
        onClick={() => {
          if (finished) setDone(0)
          setRunning(finished || !running)
        }}
      >
        {finished ? "Ulangi" : running ? "Jeda" : "Lanjutkan"}
      </Button>
    </div>
  )
}

export function Toasts() {
  return (
    <div className="grid w-48 gap-2.5">
      <Button variant="secondary" onClick={() => toast.add({ title: "Perubahan tersimpan", type: "success" })}>
        <CheckCircleIcon data-icon="inline-start" className="text-success" />
        Berhasil
      </Button>
      <Button variant="secondary" onClick={() => toast.add({ title: "Kartu ditolak", description: "Coba kartu lain.", type: "error" })}>
        <WarningCircleIcon data-icon="inline-start" className="text-destructive" />
        Gagal
      </Button>
      <Button
        variant="secondary"
        onClick={() =>
          toast.promise(new Promise((resolve) => setTimeout(resolve, 1800)), {
            loading: "Mengirim faktur",
            success: "Faktur terkirim",
            error: "Faktur gagal dikirim",
          })
        }
      >
        <ArrowClockwiseIcon data-icon="inline-start" />
        Menunggu proses
      </Button>
      <Toaster />
    </div>
  )
}

export function Skeletons() {
  const [loading, setLoading] = useState(true)

  return (
    <div className="grid w-full max-w-64 justify-items-start gap-4">
      <div className="grid h-28 w-full content-start gap-4" aria-busy={loading}>
        <div className="flex items-center gap-3">
          {loading ? (
            <>
              <Skeleton className="size-10 rounded-full" />
              <div className="grid flex-1 gap-2">
                <Skeleton className="h-3 w-1/2" />
                <Skeleton className="h-3 w-3/4" />
              </div>
            </>
          ) : (
            <>
              <span className="bg-info-tint text-info-text flex size-10 items-center justify-center rounded-full">
                <FileTextIcon className="size-5" />
              </span>
              <div>
                <p className="font-medium">Laporan Januari</p>
                <p className="text-muted-foreground">Dibuat Rina Ayu</p>
              </div>
            </>
          )}
        </div>
        {loading ? (
          <div className="grid gap-2">
            <Skeleton className="h-3 w-full" />
            <Skeleton className="h-3 w-5/6" />
          </div>
        ) : (
          <p>Penjualan naik 12% dibanding bulan lalu.</p>
        )}
      </div>
      <Button variant="secondary" size="sm" onClick={() => setLoading(!loading)}>
        {loading ? "Tampilkan isinya" : "Muat ulang"}
      </Button>
    </div>
  )
}

export function Empties() {
  return (
    <Empty className="max-w-80 flex-none px-6 py-10">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <FolderOpenIcon />
        </EmptyMedia>
        <EmptyTitle>Belum ada proyek</EmptyTitle>
        <EmptyDescription>Buat proyek pertama untuk mulai mengundang tim.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button>Buat proyek</Button>
      </EmptyContent>
    </Empty>
  )
}

export function Attachments() {
  const [retrying, setRetrying] = useState(false)

  return (
    <div className="grid w-full max-w-72 gap-2.5">
      <Attachment size="sm" state="uploading" className="w-full">
        <AttachmentMedia>
          <Spinner aria-label="Mengunggah" />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>laporan-penjualan.pdf</AttachmentTitle>
          <AttachmentDescription>Mengunggah, 64%</AttachmentDescription>
        </AttachmentContent>
        <AttachmentActions>
          <AttachmentAction aria-label="Batalkan unggahan">
            <XIcon />
          </AttachmentAction>
        </AttachmentActions>
      </Attachment>
      <Attachment size="sm" className="w-full">
        <AttachmentMedia>
          <FileTextIcon />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>catatan-rapat.docx</AttachmentTitle>
          <AttachmentDescription>12 KB</AttachmentDescription>
        </AttachmentContent>
      </Attachment>
      <Attachment size="sm" state={retrying ? "uploading" : "error"} className="w-full">
        <AttachmentMedia>{retrying ? <Spinner aria-label="Mencoba lagi" /> : <WarningCircleIcon />}</AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>rekaman.mov</AttachmentTitle>
          <AttachmentDescription>{retrying ? "Mencoba lagi" : "Koneksi terputus"}</AttachmentDescription>
        </AttachmentContent>
        <AttachmentActions>
          <AttachmentAction
            aria-label="Coba lagi"
            disabled={retrying}
            onClick={() => {
              setRetrying(true)
              setTimeout(() => setRetrying(false), 1800)
            }}
          >
            <ArrowClockwiseIcon />
          </AttachmentAction>
        </AttachmentActions>
      </Attachment>
    </div>
  )
}
