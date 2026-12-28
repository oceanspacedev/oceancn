export type Entry = {
  slug: string
  name: string
  description: string
  /** Components to install. Defaults to the slug. Recipes list several, or none. */
  install?: string[]
  /** For components that some frameworks lack: what to use there. */
  instead?: string
}
export type Group = { title: string; items: Entry[] }

export const groups: Group[] = [
  {
    title: "Tindakan",
    items: [
      { slug: "button", name: "Button", description: "Memicu sebuah tindakan. Pakai satu tombol utama per bagian." },
      { slug: "button-group", name: "Button Group", description: "Menyatukan beberapa tombol yang saling terkait." },
      { slug: "toggle", name: "Toggle", description: "Tombol yang bisa dinyalakan dan dimatikan." },
      { slug: "toggle-group", name: "Toggle Group", description: "Sekelompok tombol yang bisa dinyalakan dan dimatikan." },
      { slug: "dropdown-menu", name: "Dropdown Menu", description: "Daftar tindakan yang muncul dari sebuah tombol." },
      { slug: "context-menu", name: "Context Menu", description: "Daftar tindakan yang muncul lewat klik kanan." },
      { slug: "command", name: "Command", description: "Mencari halaman atau tindakan lewat papan ketik." },
    ],
  },
  {
    title: "Formulir",
    items: [
      { slug: "field", name: "Field", description: "Menyatukan label, input, petunjuk dan pesan kesalahan." },
      {
        slug: "form",
        name: "Form",
        description: "Menghubungkan isian dengan validasi vee-validate.",
        instead: "Di React dan Svelte, susun formulir dengan Field.",
      },
      { slug: "label", name: "Label", description: "Nama untuk sebuah isian." },
      { slug: "input", name: "Input", description: "Isian teks satu baris." },
      { slug: "input-group", name: "Input Group", description: "Input dengan ikon, teks atau tombol di dalamnya." },
      { slug: "input-otp", name: "Input OTP", description: "Isian kode sekali pakai, satu kotak per angka." },
      {
        slug: "pin-input",
        name: "Pin Input",
        description: "Isian PIN yang bisa disamarkan.",
        instead: "Di React dan Svelte, pakai Input OTP.",
      },
      {
        slug: "number-field",
        name: "Number Field",
        description: "Isian angka dengan tombol tambah dan kurang.",
        instead: 'Di React dan Svelte, pakai Input dengan type="number".',
      },
      { slug: "textarea", name: "Textarea", description: "Isian teks beberapa baris." },
      { slug: "select", name: "Select", description: "Memilih satu nilai dari sebuah daftar." },
      { slug: "native-select", name: "Native Select", description: "Select bawaan browser, cocok untuk ponsel." },
      { slug: "combobox", name: "Combobox", description: "Memilih dari daftar panjang sambil mengetik." },
      {
        slug: "tags-input",
        name: "Tags Input",
        description: "Menambahkan beberapa label bebas dalam satu isian.",
        instead: "Di React dan Svelte, Combobox dengan pilihan ganda mendekati fungsinya.",
      },
      { slug: "checkbox", name: "Checkbox", description: "Memilih beberapa opsi, atau menyetujui sesuatu." },
      { slug: "radio-group", name: "Radio Group", description: "Memilih tepat satu dari beberapa opsi." },
      { slug: "switch", name: "Switch", description: "Menyalakan pengaturan yang langsung berlaku." },
      { slug: "slider", name: "Slider", description: "Memilih nilai dalam sebuah rentang." },
      { slug: "calendar", name: "Calendar", description: "Memilih tanggal dari kalender bulanan." },
      {
        slug: "range-calendar",
        name: "Range Calendar",
        description: "Memilih rentang tanggal.",
        instead: 'Di React, pakai Calendar dengan mode="range".',
      },
      {
        slug: "date-picker",
        name: "Date Picker",
        description: "Kalender di dalam popover. Resep dari Popover dan Calendar.",
        install: ["popover", "calendar", "button", "label"],
      },
    ],
  },
  {
    title: "Tampilan data",
    items: [
      { slug: "card", name: "Card", description: "Wadah untuk satu topik atau satu objek." },
      { slug: "table", name: "Table", description: "Data dalam baris dan kolom." },
      { slug: "data-table", name: "Data Table", description: "Tabel dengan pencarian, pengurutan, pilihan baris dan halaman." },
      { slug: "chart", name: "Chart", description: "Grafik dengan warna, legenda dan tooltip yang seragam." },
      { slug: "item", name: "Item", description: "Satu baris berisi ikon, teks dan tindakan." },
      { slug: "badge", name: "Badge", description: "Label pendek untuk status atau kategori." },
      { slug: "avatar", name: "Avatar", description: "Foto atau inisial seseorang." },
      { slug: "carousel", name: "Carousel", description: "Deretan konten yang bisa digeser." },
      { slug: "code-block", name: "Code Block", description: "Potongan kode dengan pewarnaan dan tombol salin." },
      { slug: "kbd", name: "Kbd", description: "Tombol papan ketik." },
      { slug: "empty", name: "Empty", description: "Keadaan kosong, beserta langkah berikutnya." },
      {
        slug: "typography",
        name: "Typography",
        description: "Gaya judul, paragraf, kutipan dan daftar. Hanya kelas Tailwind, tanpa komponen.",
        install: [],
      },
    ],
  },
  {
    title: "Umpan balik",
    items: [
      { slug: "alert", name: "Alert", description: "Pesan penting di dalam halaman." },
      { slug: "toast", name: "Toast", description: "Pesan singkat yang hilang sendiri." },
      { slug: "sonner", name: "Sonner", description: "Pesan singkat dengan pustaka Sonner." },
      { slug: "progress", name: "Progress", description: "Kemajuan atau pemakaian terhadap batas." },
      { slug: "spinner", name: "Spinner", description: "Tanda bahwa sesuatu sedang berjalan." },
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
      { slug: "drawer", name: "Drawer", description: "Panel yang bisa ditarik, terutama untuk ponsel." },
      { slug: "popover", name: "Popover", description: "Konten tambahan yang menempel pada pemicunya." },
      { slug: "hover-card", name: "Hover Card", description: "Pratinjau sebuah tautan saat kursor diarahkan." },
    ],
  },
  {
    title: "Navigasi",
    items: [
      { slug: "sidebar", name: "Sidebar", description: "Menu utama aplikasi yang bisa diciutkan." },
      { slug: "navigation-menu", name: "Navigation Menu", description: "Menu situs dengan panel berisi tautan." },
      { slug: "menubar", name: "Menubar", description: "Deretan menu seperti di aplikasi desktop." },
      { slug: "tabs", name: "Tabs", description: "Berpindah tampilan dalam konteks yang sama." },
      { slug: "breadcrumb", name: "Breadcrumb", description: "Posisi halaman di dalam hierarki." },
      { slug: "pagination", name: "Pagination", description: "Berpindah halaman dalam daftar yang panjang." },
      {
        slug: "stepper",
        name: "Stepper",
        description: "Urutan langkah beserta posisi saat ini.",
        instead: "shadcn belum menyediakannya untuk React dan Svelte.",
      },
    ],
  },
  {
    title: "Tata letak",
    items: [
      { slug: "accordion", name: "Accordion", description: "Bagian yang bisa dibuka dan ditutup." },
      { slug: "collapsible", name: "Collapsible", description: "Satu bagian yang bisa dibuka dan ditutup." },
      { slug: "separator", name: "Separator", description: "Garis pemisah antar bagian." },
      { slug: "scroll-area", name: "Scroll Area", description: "Area gulir dengan scrollbar yang seragam." },
      { slug: "resizable", name: "Resizable", description: "Panel yang lebarnya bisa diubah." },
      { slug: "aspect-ratio", name: "Aspect Ratio", description: "Menjaga perbandingan lebar dan tinggi." },
      { slug: "direction", name: "Direction", description: "Arah baca untuk bahasa seperti Arab dan Ibrani." },
    ],
  },
  {
    title: "Percakapan",
    items: [
      { slug: "message", name: "Message", description: "Satu pesan beserta pengirimnya." },
      { slug: "bubble", name: "Bubble", description: "Balon teks di dalam percakapan." },
      { slug: "message-scroller", name: "Message Scroller", description: "Area gulir yang mengikuti pesan terbaru." },
      { slug: "attachment", name: "Attachment", description: "Berkas yang dilampirkan, beserta status unggahannya." },
      { slug: "marker", name: "Marker", description: "Catatan kecil di antara pesan." },
      { slug: "trace", name: "Trace", description: "Langkah yang dikerjakan sebuah agen." },
      { slug: "questionnaire", name: "Questionnaire", description: "Pertanyaan yang dijawab satu per satu." },
    ],
  },
]

export const documented = groups.flatMap((group) => group.items)
