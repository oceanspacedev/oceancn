export type Entry = { slug: string; name: string; description: string }
export type Group = { title: string; items: Entry[] }

export const groups: Group[] = [
  {
    title: "Tindakan",
    items: [
      { slug: "button", name: "Button", description: "Memicu sebuah tindakan. Pakai satu tombol utama per bagian." },
      { slug: "button-group", name: "Button Group", description: "Menyatukan beberapa tombol yang saling terkait." },
      { slug: "dropdown-menu", name: "Dropdown Menu", description: "Daftar tindakan yang muncul dari sebuah tombol." },
      { slug: "toggle-group", name: "Toggle Group", description: "Sekelompok tombol yang bisa dinyalakan dan dimatikan." },
    ],
  },
  {
    title: "Formulir",
    items: [
      { slug: "field", name: "Field", description: "Menyatukan label, input, petunjuk dan pesan kesalahan." },
      { slug: "input", name: "Input", description: "Isian teks satu baris." },
      { slug: "input-group", name: "Input Group", description: "Input dengan ikon, teks atau tombol di dalamnya." },
      { slug: "textarea", name: "Textarea", description: "Isian teks beberapa baris." },
      { slug: "select", name: "Select", description: "Memilih satu nilai dari sebuah daftar." },
      { slug: "checkbox", name: "Checkbox", description: "Memilih beberapa opsi, atau menyetujui sesuatu." },
      { slug: "radio-group", name: "Radio Group", description: "Memilih tepat satu dari beberapa opsi." },
      { slug: "switch", name: "Switch", description: "Menyalakan pengaturan yang langsung berlaku." },
      { slug: "slider", name: "Slider", description: "Memilih nilai dalam sebuah rentang." },
    ],
  },
  {
    title: "Tampilan data",
    items: [
      { slug: "card", name: "Card", description: "Wadah untuk satu topik atau satu objek." },
      { slug: "table", name: "Table", description: "Data dalam baris dan kolom." },
      { slug: "badge", name: "Badge", description: "Label pendek untuk status atau kategori." },
      { slug: "avatar", name: "Avatar", description: "Foto atau inisial seseorang." },
      { slug: "accordion", name: "Accordion", description: "Bagian yang bisa dibuka dan ditutup." },
      { slug: "empty", name: "Empty", description: "Keadaan kosong, beserta langkah berikutnya." },
    ],
  },
  {
    title: "Umpan balik",
    items: [
      { slug: "alert", name: "Alert", description: "Pesan penting di dalam halaman." },
      { slug: "progress", name: "Progress", description: "Kemajuan atau pemakaian terhadap batas." },
      { slug: "skeleton", name: "Skeleton", description: "Pengganti sementara saat konten dimuat." },
      { slug: "tooltip", name: "Tooltip", description: "Keterangan singkat saat kursor diarahkan." },
    ],
  },
  {
    title: "Lapisan",
    items: [
      { slug: "dialog", name: "Dialog", description: "Tugas singkat di atas halaman." },
      { slug: "alert-dialog", name: "Alert Dialog", description: "Konfirmasi sebelum tindakan yang tidak bisa dibatalkan." },
      { slug: "sheet", name: "Sheet", description: "Panel yang masuk dari tepi layar." },
      { slug: "popover", name: "Popover", description: "Konten tambahan yang menempel pada pemicunya." },
    ],
  },
  {
    title: "Navigasi",
    items: [
      { slug: "tabs", name: "Tabs", description: "Berpindah tampilan dalam konteks yang sama." },
      { slug: "breadcrumb", name: "Breadcrumb", description: "Posisi halaman di dalam hierarki." },
      { slug: "pagination", name: "Pagination", description: "Berpindah halaman dalam daftar yang panjang." },
    ],
  },
]

export const documented = groups.flatMap((group) => group.items)
