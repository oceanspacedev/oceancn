<script setup lang="ts" generic="TData extends RowData">
import type { RowData, SortingState } from "@tanstack/vue-table"
import type { HTMLAttributes } from "vue"
import type { DataTableColumn, DataTableInstance, DataTableLabels } from "./data-table"
import { FlexRender, useTable } from "@tanstack/vue-table"
import { cn } from "../../lib/utils"
import { computed, watch } from "vue"
import { PhArrowDown, PhArrowUp, PhCaretDoubleLeft, PhCaretDoubleRight, PhCaretLeft, PhCaretRight, PhCaretUpDown, PhColumns, PhMagnifyingGlass } from "@phosphor-icons/vue"
import { Button } from "../button"
import { Checkbox } from "../checkbox"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "../dropdown-menu"
import { InputGroup, InputGroupAddon, InputGroupInput } from "../input-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../select"
import { Skeleton } from "../skeleton"
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "../table"
import { dataTableFeatures, defaultLabels } from "./data-table"

const props = withDefaults(defineProps<{
  columns: DataTableColumn<TData>[]
  data: TData[]
  /** Stable id per row. Keeps the selection right when the data changes. */
  getRowId?: (row: TData, index: number) => string
  /** Describes the table to screen readers. */
  caption?: string
  searchable?: boolean
  selectable?: boolean
  columnToggle?: boolean
  /** Rows per page, or `false` to show every row. */
  pageSize?: number | false
  pageSizeOptions?: number[]
  defaultSorting?: SortingState
  loading?: boolean
  /** Every text in the table, for translation. */
  labels?: Partial<DataTableLabels>
  class?: HTMLAttributes["class"]
}>(), {
  searchable: true,
  selectable: false,
  columnToggle: true,
  pageSize: 10,
  pageSizeOptions: () => [10, 20, 50],
  defaultSorting: () => [],
  loading: false,
})

const emits = defineEmits<{
  selectionChange: [rows: TData[]]
}>()

defineSlots<{
  /** Extra controls next to the search box, such as filters and actions. */
  toolbar?: (context: { table: DataTableInstance<TData>, selected: TData[] }) => unknown
  /** Replaces the text shown when there is no data. */
  empty?: () => unknown
}>()

const SELECTION_WIDTH = "w-10"
const text = computed(() => ({ ...defaultLabels, ...props.labels }))

const table = useTable({
  features: dataTableFeatures,
  get columns() { return props.columns },
  get data() { return props.data },
  get getRowId() { return props.getRowId },
  get enableRowSelection() { return props.selectable },
  sortDescFirst: false,
  initialState: {
    sorting: props.defaultSorting,
    pagination: {
      pageIndex: 0,
      pageSize: props.pageSize === false ? Number.MAX_SAFE_INTEGER : props.pageSize,
    },
  },
})

const selected = computed(() => table.getSelectedRowModel().rows.map(row => row.original))
watch(() => Object.keys(table.atoms.rowSelection.get()).join("\n"), () => emits("selectionChange", selected.value))

const rows = computed(() => table.getRowModel().rows)
const total = computed(() => table.getFilteredRowModel().rows.length)
const pageIndex = computed(() => table.atoms.pagination.get().pageIndex)
const size = computed(() => table.atoms.pagination.get().pageSize)
const columnCount = computed(() => table.getVisibleLeafColumns().length + (props.selectable ? 1 : 0))
const hideable = computed(() => table.getAllLeafColumns().filter(column => column.getCanHide()))
const allRows = computed(() => {
  if (!rows.value.length)
    return false
  if (table.getIsAllPageRowsSelected())
    return true
  return table.getIsSomePageRowsSelected() ? "indeterminate" : false
})
const pages = computed(() => [
  { key: "first", label: text.value.firstPage, disabled: !table.getCanPreviousPage(), go: () => table.firstPage() },
  { key: "previous", label: text.value.previousPage, disabled: !table.getCanPreviousPage(), go: () => table.previousPage() },
  { key: "next", label: text.value.nextPage, disabled: !table.getCanNextPage(), go: () => table.nextPage() },
  { key: "last", label: text.value.lastPage, disabled: !table.getCanNextPage(), go: () => table.lastPage() },
])
const count = computed(() => {
  if (props.loading)
    return text.value.loading
  if (selected.value.length)
    return text.value.selected(selected.value.length, props.data.length)
  const from = total.value ? pageIndex.value * size.value + 1 : 0
  return text.value.range(from, Math.min((pageIndex.value + 1) * size.value, total.value), total.value)
})
</script>

<template>
  <div data-slot="data-table" :class="cn('grid w-full grid-cols-1 gap-3', props.class)">
    <div v-if="searchable || columnToggle || $slots.toolbar" data-slot="data-table-toolbar" class="flex flex-wrap items-center gap-2">
      <InputGroup v-if="searchable" class="w-full sm:w-64">
        <InputGroupAddon>
          <PhMagnifyingGlass />
        </InputGroupAddon>
        <InputGroupInput
          type="search"
          :aria-label="text.search"
          :placeholder="text.search"
          :model-value="table.atoms.globalFilter.get() ?? ''"
          @update:model-value="(value: string | number) => table.setGlobalFilter(value)"
        />
      </InputGroup>
      <slot name="toolbar" :table="table" :selected="selected" />
      <DropdownMenu v-if="columnToggle">
        <DropdownMenuTrigger as-child>
          <Button variant="outline" class="ml-auto">
            <PhColumns data-icon="inline-start" />
            {{ text.columns }}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" class="w-auto min-w-44">
          <DropdownMenuCheckboxItem
            v-for="column in hideable"
            :key="column.id"
            :model-value="column.getIsVisible()"
            @update:model-value="(value: boolean) => column.toggleVisibility(value)"
            @select="(event: Event) => event.preventDefault()"
          >
            {{ column.columnDef.meta?.label ?? (typeof column.columnDef.header === "string" ? column.columnDef.header : column.id) }}
          </DropdownMenuCheckboxItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>

    <div data-slot="data-table-frame" class="ring-border bg-card overflow-hidden rounded-lg text-sm shadow-xs ring-1">
      <Table :aria-busy="loading" :data-loading="loading ? '' : undefined">
        <TableCaption v-if="caption" class="sr-only">
          {{ caption }}
        </TableCaption>
        <TableHeader>
          <TableRow v-for="group in table.getHeaderGroups()" :key="group.id">
            <TableHead v-if="selectable" :class="SELECTION_WIDTH">
              <Checkbox
                :aria-label="text.selectAll"
                :disabled="!rows.length"
                :model-value="allRows"
                @update:model-value="(value: boolean | 'indeterminate') => table.toggleAllPageRowsSelected(!!value)"
              />
            </TableHead>
            <TableHead
              v-for="header in group.headers"
              :key="header.id"
              :colspan="header.colSpan"
              :data-align="header.column.columnDef.meta?.align ?? 'start'"
              class="data-[align=center]:text-center data-[align=end]:text-right"
              :aria-sort="header.column.getIsSorted() === 'asc' ? 'ascending' : header.column.getIsSorted() === 'desc' ? 'descending' : undefined"
            >
              <button
                v-if="header.column.getCanSort()"
                type="button"
                data-slot="data-table-sort"
                :data-sorted="header.column.getIsSorted() || undefined"
                class="-mx-1.5 inline-flex h-7 cursor-pointer items-center gap-1 rounded-md px-1.5 outline-none transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring in-data-[align=end]:flex-row-reverse"
                @click="header.column.getToggleSortingHandler()?.($event)"
              >
                <FlexRender v-if="!header.isPlaceholder" :header="header" />
                <PhArrowUp v-if="header.column.getIsSorted() === 'asc'" class="text-placeholder size-3.5 shrink-0 in-data-sorted:text-foreground" />
                <PhArrowDown v-else-if="header.column.getIsSorted() === 'desc'" class="text-placeholder size-3.5 shrink-0 in-data-sorted:text-foreground" />
                <PhCaretUpDown v-else class="text-placeholder size-3.5 shrink-0 in-data-sorted:text-foreground" />
              </button>
              <FlexRender v-else-if="!header.isPlaceholder" :header="header" />
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody class="transition-opacity in-data-loading:opacity-60">
          <TableRow v-for="row in rows" :key="row.id" :data-state="row.getIsSelected() ? 'selected' : undefined">
            <TableCell v-if="selectable" :class="SELECTION_WIDTH">
              <Checkbox
                :aria-label="text.selectRow"
                :model-value="row.getIsSelected()"
                @update:model-value="(value: boolean | 'indeterminate') => row.toggleSelected(!!value)"
              />
            </TableCell>
            <TableCell
              v-for="cell in row.getVisibleCells()"
              :key="cell.id"
              :data-align="cell.column.columnDef.meta?.align ?? 'start'"
              class="data-[align=center]:text-center data-[align=end]:text-right data-[align=end]:tabular-nums"
            >
              <FlexRender :cell="cell" />
            </TableCell>
          </TableRow>
          <template v-if="!rows.length && loading">
            <TableRow v-for="index in 5" :key="index" aria-hidden="true">
              <TableCell :colspan="columnCount">
                <Skeleton class="h-5" />
              </TableCell>
            </TableRow>
          </template>
          <TableRow v-else-if="!rows.length" class="hover:bg-transparent">
            <TableCell :colspan="columnCount" data-slot="data-table-empty" class="text-muted-foreground h-40 text-center whitespace-normal [&>button]:mt-3">
              <template v-if="table.atoms.globalFilter.get()">
                <p>{{ text.noResults }}</p>
                <Button variant="outline" size="sm" @click="table.setGlobalFilter('')">
                  {{ text.clearSearch }}
                </Button>
              </template>
              <slot v-else name="empty">
                <p>{{ text.empty }}</p>
              </slot>
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>

      <div v-if="pageSize !== false || selectable" data-slot="data-table-footer" class="bg-elevated border-hairline text-muted-foreground flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t px-3 py-2 text-[13px]">
        <p aria-live="polite" class="tabular-nums">
          {{ count }}
        </p>
        <div v-if="pageSize !== false" class="flex flex-wrap items-center gap-x-6 gap-y-2">
          <label class="flex items-center gap-2">
            <span>{{ text.rowsPerPage }}</span>
            <Select :model-value="size" @update:model-value="(value) => table.setPageSize(Number(value))">
              <SelectTrigger size="sm" :aria-label="text.rowsPerPage">
                <SelectValue />
              </SelectTrigger>
              <SelectContent align="end">
                <SelectItem v-for="option in pageSizeOptions" :key="option" :value="option">
                  {{ option }}
                </SelectItem>
              </SelectContent>
            </Select>
          </label>
          <nav :aria-label="text.pagination" class="flex items-center gap-1 tabular-nums [&>span]:mr-1.5">
            <span>{{ text.page(table.getPageCount() ? pageIndex + 1 : 0, table.getPageCount()) }}</span>
            <Button
              v-for="page in pages"
              :key="page.key"
              variant="outline"
              size="icon-sm"
              :aria-label="page.label"
              :disabled="page.disabled"
              @click="page.go()"
            >
              <PhCaretDoubleLeft v-if="page.key === 'first'" class="rtl:rotate-180" />
              <PhCaretLeft v-else-if="page.key === 'previous'" class="rtl:rotate-180" />
              <PhCaretRight v-else-if="page.key === 'next'" class="rtl:rotate-180" />
              <PhCaretDoubleRight v-else class="rtl:rotate-180" />
            </Button>
          </nav>
        </div>
      </div>
    </div>
  </div>
</template>
