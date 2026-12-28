import { Fragment } from "react"
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxValue,
  useComboboxAnchor,
} from "@oceanui/react/combobox"
import { Label } from "@oceanui/react/label"

const cities = ["Bandung", "Denpasar", "Jakarta", "Makassar", "Medan", "Surabaya", "Yogyakarta"]

export default function ComboboxDemo() {
  const anchor = useComboboxAnchor()

  return (
    <div className="grid w-full max-w-xs gap-5">
      <div className="grid gap-2">
        <Label htmlFor="kota-react">Kota pengiriman</Label>
        <Combobox items={cities} autoHighlight>
          <ComboboxInput id="kota-react" placeholder="Cari kota" />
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
      </div>
      <div className="grid gap-2">
        <Label htmlFor="cabang-react">Cabang</Label>
        <Combobox multiple items={cities} autoHighlight defaultValue={["Jakarta", "Medan"]}>
          <ComboboxChips ref={anchor}>
            <ComboboxValue>
              {(values: string[]) => (
                <Fragment>
                  {values.map((value) => (
                    <ComboboxChip key={value}>{value}</ComboboxChip>
                  ))}
                  <ComboboxChipsInput id="cabang-react" placeholder="Tambah cabang" />
                </Fragment>
              )}
            </ComboboxValue>
          </ComboboxChips>
          <ComboboxContent anchor={anchor}>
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
      </div>
    </div>
  )
}
