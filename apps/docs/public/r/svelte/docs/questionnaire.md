# Questionnaire (Svelte)

Pertanyaan yang dijawab satu per satu.

Pasang: `npx -y oceancn@latest add questionnaire`

```ts
import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoiceDescription,
  QuestionnaireChoices,
  QuestionnaireDescription,
  QuestionnaireError,
  QuestionnaireInput,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSkip,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from "@/components/ui/questionnaire"
```

## Contoh

```svelte
<script lang="ts">
  import {
    Questionnaire,
    QuestionnaireActions,
    QuestionnaireChoice,
    QuestionnaireChoices,
    QuestionnaireDescription,
    QuestionnaireError,
    QuestionnaireItem,
    QuestionnaireNext,
    QuestionnairePrevious,
    QuestionnaireProgress,
    QuestionnaireSkip,
    QuestionnaireSubmit,
    QuestionnaireTitle,
  } from "@/components/ui/questionnaire"

  const items = [
    { name: "tujuan", required: true, choices: [{ value: "penjualan" }, { value: "stok" }, { value: "keuangan" }] },
    { name: "kiriman", choices: [{ value: "email" }, { value: "aplikasi" }] },
  ]
  let answer = $state("")

  function save(event: SubmitEvent) {
    event.preventDefault()
    const data = new FormData(event.target as HTMLFormElement)
    answer = [data.get("tujuan"), ...data.getAll("kiriman")].filter(Boolean).join(", ")
  }
</script>

<div class="grid w-full max-w-md gap-3">
  <Questionnaire defaultItem="tujuan" items={items} shortcuts="letters" onSubmit={save}>
    <QuestionnaireProgress>
      {#snippet child({ props, current, total })}
        <div {...props}>Pertanyaan {current} dari {total}</div>
      {/snippet}
    </QuestionnaireProgress>
    <QuestionnaireItem name="tujuan" required>
      <QuestionnaireTitle>Laporan apa yang paling Anda butuhkan?</QuestionnaireTitle>
      <QuestionnaireDescription>Pilih satu. Anda bisa mengubahnya nanti.</QuestionnaireDescription>
      <QuestionnaireChoices>
        <QuestionnaireChoice value="penjualan">Penjualan harian</QuestionnaireChoice>
        <QuestionnaireChoice value="stok">Sisa stok</QuestionnaireChoice>
        <QuestionnaireChoice value="keuangan">Arus kas</QuestionnaireChoice>
      </QuestionnaireChoices>
      <QuestionnaireError>Pilih satu jawaban untuk melanjutkan.</QuestionnaireError>
    </QuestionnaireItem>
    <QuestionnaireItem name="kiriman" multiple>
      <QuestionnaireTitle>Ke mana laporannya dikirim?</QuestionnaireTitle>
      <QuestionnaireDescription>Boleh lebih dari satu, atau lewati.</QuestionnaireDescription>
      <QuestionnaireChoices>
        <QuestionnaireChoice value="email">Email</QuestionnaireChoice>
        <QuestionnaireChoice value="aplikasi">Pemberitahuan aplikasi</QuestionnaireChoice>
      </QuestionnaireChoices>
      <QuestionnaireError>Pilih jawaban atau lewati pertanyaan ini.</QuestionnaireError>
    </QuestionnaireItem>
    <QuestionnaireActions>
      <QuestionnairePrevious>Kembali</QuestionnairePrevious>
      <QuestionnaireSkip>Lewati</QuestionnaireSkip>
      <QuestionnaireNext>Lanjut</QuestionnaireNext>
      <QuestionnaireSubmit>Simpan</QuestionnaireSubmit>
    </QuestionnaireActions>
  </Questionnaire>
  {#if answer}
    <p role="status" class="text-muted-foreground text-sm">Tersimpan: {answer}</p>
  {/if}
</div>
```
