# Questionnaire (Vue)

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

```vue
<script setup lang="ts">
import { ref } from "vue"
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
const answer = ref("")

function save(event: Event) {
  event.preventDefault()
  const data = new FormData(event.target as HTMLFormElement)
  answer.value = [data.get("tujuan"), ...data.getAll("kiriman")].filter(Boolean).join(", ")
}
</script>

<template>
  <div class="grid w-full max-w-md gap-3">
    <Questionnaire default-item="tujuan" :items="items" shortcuts="letters" @submit="save">
      <QuestionnaireProgress v-slot="{ current, total }">Pertanyaan {{ current }} dari {{ total }}</QuestionnaireProgress>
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
    <p v-if="answer" role="status" class="text-muted-foreground text-sm">Tersimpan: {{ answer }}</p>
  </div>
</template>
```
