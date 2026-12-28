import { FileTextIcon, WarningCircleIcon, XIcon } from "@phosphor-icons/react"
import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentTitle,
} from "@oceancn/react/attachment"
import { Spinner } from "@oceancn/react/spinner"

export default function AttachmentDemo() {
  return (
    <div className="grid w-full max-w-sm gap-3">
      <Attachment state="uploading" className="w-full">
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
      <Attachment className="w-full">
        <AttachmentMedia>
          <FileTextIcon />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>catatan-rapat.docx</AttachmentTitle>
          <AttachmentDescription>Dokumen, 12 KB</AttachmentDescription>
        </AttachmentContent>
        <AttachmentActions>
          <AttachmentAction aria-label="Hapus catatan-rapat.docx">
            <XIcon />
          </AttachmentAction>
        </AttachmentActions>
      </Attachment>
      <Attachment state="error" className="w-full">
        <AttachmentMedia>
          <WarningCircleIcon />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>rekaman.mov</AttachmentTitle>
          <AttachmentDescription>Lebih besar dari batas 100 MB</AttachmentDescription>
        </AttachmentContent>
      </Attachment>
    </div>
  )
}
