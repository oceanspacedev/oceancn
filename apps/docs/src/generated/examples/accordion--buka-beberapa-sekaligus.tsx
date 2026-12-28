import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@oceancn/react/accordion"

export default function Contoh() {
  return (
    <Accordion multiple className="w-full max-w-md">
      <AccordionItem value="kirim">
        <AccordionTrigger>Berapa lama pengirimannya?</AccordionTrigger>
        <AccordionContent>Dua sampai empat hari kerja.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="retur">
        <AccordionTrigger>Bagaimana kalau barangnya rusak?</AccordionTrigger>
        <AccordionContent>Kirim fotonya, kami ganti tanpa biaya.</AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}
