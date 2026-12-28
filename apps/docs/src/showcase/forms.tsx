import { Fragment, useState } from "react"
import { EyeIcon, EyeSlashIcon, LockSimpleIcon, MagnifyingGlassIcon } from "@phosphor-icons/react"
import { Checkbox } from "@oceancn/react/checkbox"
import {
  Combobox, ComboboxChip, ComboboxChips, ComboboxChipsInput, ComboboxContent, ComboboxEmpty, ComboboxInput, ComboboxItem, ComboboxList,
  ComboboxValue, useComboboxAnchor,
} from "@oceancn/react/combobox"
import { Field, FieldContent, FieldDescription, FieldError, FieldLabel, FieldTitle } from "@oceancn/react/field"
import { Input } from "@oceancn/react/input"
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput, InputGroupText } from "@oceancn/react/input-group"
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "@oceancn/react/input-otp"
import { Kbd } from "@oceancn/react/kbd"
import { Label } from "@oceancn/react/label"
import { RadioGroup, RadioGroupItem } from "@oceancn/react/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@oceancn/react/select"
import { Slider } from "@oceancn/react/slider"
import { Switch } from "@oceancn/react/switch"
import { Textarea } from "@oceancn/react/textarea"

export function Inputs() {
  const [email, setEmail] = useState("rina@contoh")

  return (
    <div className="grid w-56 gap-2.5">
      <Input placeholder="Nama lengkap" aria-label="Nama lengkap" />
      <Input
        type="email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        aria-label="Email"
        aria-invalid={!/^\S+@\S+\.\S+$/.test(email)}
      />
      <Input defaultValue="PLG-0042" aria-label="Kode pelanggan" disabled />
    </div>
  )
}

const cities = ["Bandung", "Denpasar", "Jakarta", "Makassar", "Medan", "Surabaya", "Yogyakarta"]
const labels = ["Desain", "Keuangan", "Mendesak", "Pemasaran", "Prioritas"]

export function Comboboxes() {
  const anchor = useComboboxAnchor()

  return (
    <div className="grid w-full max-w-72 gap-2.5">
      <Combobox items={cities}>
        <ComboboxInput placeholder="Cari kota" aria-label="Kota" />
        <ComboboxContent>
          <ComboboxEmpty>Kota tidak ditemukan.</ComboboxEmpty>
          <ComboboxList>
            {(city: string) => (
              <ComboboxItem key={city} value={city}>
                {city}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
      <Combobox multiple items={labels} defaultValue={["Desain", "Prioritas"]}>
        <ComboboxChips ref={anchor}>
          <ComboboxValue>
            {(values: string[]) => (
              <Fragment>
                {values.map((value) => (
                  <ComboboxChip key={value}>{value}</ComboboxChip>
                ))}
                <ComboboxChipsInput placeholder="Tambah label" aria-label="Label" />
              </Fragment>
            )}
          </ComboboxValue>
        </ComboboxChips>
        <ComboboxContent anchor={anchor}>
          <ComboboxEmpty>Label tidak ditemukan.</ComboboxEmpty>
          <ComboboxList>
            {(label: string) => (
              <ComboboxItem key={label} value={label}>
                {label}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </div>
  )
}

export function Selects() {
  const [plan, setPlan] = useState<string | null>(null)

  return (
    <div className="grid w-56 gap-2.5">
      <Select defaultValue="bulanan">
        <SelectTrigger className="w-full" aria-label="Penagihan">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="bulanan">Setiap bulan</SelectItem>
          <SelectItem value="tahunan">Setiap tahun</SelectItem>
        </SelectContent>
      </Select>
      <Select value={plan} onValueChange={setPlan}>
        <SelectTrigger className="w-full" aria-label="Paket" aria-invalid={plan === null}>
          <SelectValue placeholder="Pilih paket" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="gratis">Gratis</SelectItem>
          <SelectItem value="tim">Tim</SelectItem>
          <SelectItem value="khusus" disabled>
            Khusus
          </SelectItem>
        </SelectContent>
      </Select>
      <Select defaultValue="jakarta" disabled>
        <SelectTrigger className="w-full" aria-label="Region">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="jakarta">Jakarta</SelectItem>
        </SelectContent>
      </Select>
    </div>
  )
}

export function InputGroups() {
  const [visible, setVisible] = useState(false)

  return (
    <div className="grid w-full max-w-72 gap-2.5">
      <InputGroup>
        <InputGroupAddon>
          <MagnifyingGlassIcon />
        </InputGroupAddon>
        <InputGroupInput placeholder="Cari proyek" aria-label="Cari proyek" />
        <InputGroupAddon align="inline-end">
          <Kbd>⌘K</Kbd>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput defaultValue="toko-laut" aria-label="Alamat situs" />
        <InputGroupAddon align="inline-end">
          <InputGroupText>.contoh.com</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput type={visible ? "text" : "password"} defaultValue="ombak-biru-42" aria-label="Kunci rahasia" autoComplete="off" />
        <InputGroupAddon align="inline-end">
          <InputGroupButton size="icon-xs" aria-label={visible ? "Sembunyikan" : "Tampilkan"} onClick={() => setVisible(!visible)}>
            {visible ? <EyeSlashIcon /> : <EyeIcon />}
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </div>
  )
}

const channels = ["Email", "SMS", "Aplikasi"]

export function Checkboxes() {
  const [on, setOn] = useState(["Email", "Aplikasi"])

  return (
    <div className="grid gap-3">
      <Label>
        <Checkbox
          checked={on.length === channels.length}
          indeterminate={on.length > 0 && on.length < channels.length}
          onCheckedChange={(checked) => setOn(checked ? channels : [])}
        />
        Semua pemberitahuan
      </Label>
      <div className="grid gap-3 pl-6">
        {channels.map((name) => (
          <Label key={name}>
            <Checkbox
              checked={on.includes(name)}
              onCheckedChange={(checked) => setOn(checked ? [...on, name] : on.filter((other) => other !== name))}
            />
            {name}
          </Label>
        ))}
        <Label className="opacity-50">
          <Checkbox disabled />
          Faks
        </Label>
      </div>
    </div>
  )
}

export function Switches() {
  return (
    <div className="grid w-full max-w-64 gap-4">
      <Field orientation="horizontal">
        <FieldLabel htmlFor="beranda-cadangan">Cadangan otomatis</FieldLabel>
        <Switch id="beranda-cadangan" defaultChecked />
      </Field>
      <Field orientation="horizontal">
        <FieldLabel htmlFor="beranda-pemeliharaan">Mode pemeliharaan</FieldLabel>
        <Switch id="beranda-pemeliharaan" />
      </Field>
      <Field orientation="horizontal" data-disabled="true">
        <FieldLabel htmlFor="beranda-dua-langkah">
          Masuk dua langkah
          <LockSimpleIcon className="text-muted-foreground size-4" />
        </FieldLabel>
        <Switch id="beranda-dua-langkah" defaultChecked disabled />
      </Field>
    </div>
  )
}

export function RadioGroups() {
  return (
    <RadioGroup defaultValue="reguler" className="w-full max-w-72" aria-label="Pengiriman">
      {[
        { value: "reguler", name: "Reguler", note: "3 sampai 5 hari, gratis" },
        { value: "kilat", name: "Kilat", note: "Tiba besok, Rp 15.000" },
        { value: "kurir", name: "Kurir toko", note: "Belum ada di kota Anda", disabled: true },
      ].map(({ value, name, note, disabled }) => (
        <FieldLabel key={value} htmlFor={`beranda-${value}`}>
          <Field orientation="horizontal" data-disabled={disabled}>
            <FieldContent>
              <FieldTitle>{name}</FieldTitle>
              <FieldDescription>{note}</FieldDescription>
            </FieldContent>
            <RadioGroupItem value={value} id={`beranda-${value}`} disabled={disabled} />
          </Field>
        </FieldLabel>
      ))}
    </RadioGroup>
  )
}

export function Fields() {
  const [password, setPassword] = useState("ombak")
  const [visible, setVisible] = useState(true)
  const missing = 12 - password.length

  return (
    <div className="grid w-full max-w-72 gap-5">
      <Field>
        <FieldLabel htmlFor="beranda-toko">Nama toko</FieldLabel>
        <Input id="beranda-toko" placeholder="Toko Laut" />
        <FieldDescription>Terlihat di faktur pelanggan.</FieldDescription>
      </Field>
      <Field data-invalid={missing > 0}>
        <FieldLabel htmlFor="beranda-sandi">Kata sandi baru</FieldLabel>
        <InputGroup>
          <InputGroupInput
            id="beranda-sandi"
            type={visible ? "text" : "password"}
            autoComplete="off"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            aria-invalid={missing > 0}
          />
          <InputGroupAddon align="inline-end">
            <InputGroupButton size="icon-xs" aria-label={visible ? "Sembunyikan" : "Tampilkan"} onClick={() => setVisible(!visible)}>
              {visible ? <EyeSlashIcon /> : <EyeIcon />}
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
        {missing > 0 ? (
          <FieldError>Tambah {missing} karakter lagi.</FieldError>
        ) : (
          <FieldDescription className="text-success-text">Panjangnya sudah cukup.</FieldDescription>
        )}
      </Field>
    </div>
  )
}

export function Sliders() {
  const [price, setPrice] = useState<readonly number[]>([2, 6])
  const [volume, setVolume] = useState<readonly number[]>([40])

  return (
    <div className="grid w-full max-w-72 gap-7">
      <div className="grid gap-3">
        <div className="flex justify-between font-medium">
          Harga
          <span className="text-muted-foreground font-normal tabular-nums">
            Rp {price[0]} – {price[1]} juta
          </span>
        </div>
        <Slider value={price} onValueChange={(value) => setPrice(value as number[])} min={0} max={10} aria-label="Harga" />
      </div>
      <div className="grid gap-3">
        <div className="flex justify-between font-medium">
          Volume
          <span className="text-muted-foreground font-normal tabular-nums">{volume[0]}%</span>
        </div>
        <Slider value={volume} onValueChange={(value) => setVolume(value as number[])} aria-label="Volume" />
      </div>
      <Slider defaultValue={[70]} disabled aria-label="Dikunci" />
    </div>
  )
}

export function OneTimeCode() {
  const [code, setCode] = useState("481")
  const done = code.length === 6

  return (
    <div className="grid gap-2.5">
      <Label htmlFor="beranda-kode">Kode verifikasi</Label>
      <InputOTP id="beranda-kode" maxLength={6} value={code} onChange={setCode}>
        <InputOTPGroup>
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
        </InputOTPGroup>
        <InputOTPSeparator />
        <InputOTPGroup>
          <InputOTPSlot index={3} />
          <InputOTPSlot index={4} />
          <InputOTPSlot index={5} />
        </InputOTPGroup>
      </InputOTP>
      <p className={`text-[13px] ${done ? "text-success-text" : "text-muted-foreground"}`} aria-live="polite">
        {done ? "Kode lengkap." : `Tinggal ${6 - code.length} angka lagi.`}
      </p>
    </div>
  )
}

const LIMIT = 80

export function Textareas() {
  const [text, setText] = useState("Mohon kirim sebelum jam 5 sore dan titipkan ke satpam kalau rumah sedang kosong ya.")
  const left = LIMIT - text.length

  return (
    <Field className="w-full max-w-72" data-invalid={left < 0}>
      <FieldLabel htmlFor="beranda-catatan">Catatan untuk kurir</FieldLabel>
      <Textarea id="beranda-catatan" rows={4} value={text} onChange={(event) => setText(event.target.value)} aria-invalid={left < 0} />
      {left < 0 ? <FieldError>Kelebihan {-left} karakter.</FieldError> : <FieldDescription>Sisa {left} karakter.</FieldDescription>}
    </Field>
  )
}
