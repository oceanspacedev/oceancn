<script setup lang="ts" generic="TData extends RowData">
import type { RowData, SortingState } from "@tanstack/vue-table"
import type { HTMLAttributes } from "vue"
import type { DataTableColumn, DataTableInstance, DataTableLabels } from "./data-table"
import { FlexRender, useTable } from "@tanstack/vue-table"
import { cn } from "cn"
import { computed, watch } from "vue"
import { IconPlaceholder } from "@/registry/bases/reka/components/icon-placeholder"
import { Button } from "@/registry/bases/reka/ui/button"
import { Checkbox } from "@/registry/bases/reka/ui/checkbox"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/registry/bases/reka/ui/dropdown-menu"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/registry/bases/reka/ui/input-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/registry/bases/reka/ui/select"
import { Skeleton } from "@/registry/bases/reka/ui/skeleton"
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/registry/bases/reka/ui/table"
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
  <div data-slot="data-table" :class="cn('cn-data-table', props.class)">
    <div v-if="searchable || columnToggle || $slots.toolbar" data-slot="data-table-toolbar" class="cn-data-table-toolbar">
      <InputGroup v-if="searchable" class="cn-data-table-search">
        <InputGroupAddon>
          <IconPlaceholder lucide="SearchIcon" tabler="IconSearch" hugeicons="Search01Icon" phosphor="MagnifyingGlassIcon" remixicon="RiSearchLine" />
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
          <Button variant="outline" class="cn-data-table-column-toggle">
            <IconPlaceholder lucide="Columns3Icon" tabler="IconColumns3" hugeicons="LayoutThreeColumnIcon" phosphor="ColumnsIcon" remixicon="RiLayoutColumnLine" data-icon="inline-start" />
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

    <div data-slot="data-table-frame" class="cn-data-table-frame">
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
              class="cn-data-table-head"
              :aria-sort="header.column.getIsSorted() === 'asc' ? 'ascending' : header.column.getIsSorted() === 'desc' ? 'descending' : undefined"
            >
              <button
                v-if="header.column.getCanSort()"
                type="button"
                data-slot="data-table-sort"
                :data-sorted="header.column.getIsSorted() || undefined"
                class="cn-data-table-sort"
                @click="header.column.getToggleSortingHandler()?.($event)"
              >
                <FlexRender v-if="!header.isPlaceholder" :header="header" />
                <IconPlaceholder v-if="header.column.getIsSorted() === 'asc'" lucide="ArrowUpIcon" tabler="IconArrowUp" hugeicons="ArrowUp01Icon" phosphor="ArrowUpIcon" remixicon="RiArrowUpLine" class="cn-data-table-sort-icon" />
                <IconPlaceholder v-else-if="header.column.getIsSorted() === 'desc'" lucide="ArrowDownIcon" tabler="IconArrowDown" hugeicons="ArrowDown01Icon" phosphor="ArrowDownIcon" remixicon="RiArrowDownLine" class="cn-data-table-sort-icon" />
                <IconPlaceholder v-else lucide="ChevronsUpDownIcon" tabler="IconSelector" hugeicons="UnfoldMoreIcon" phosphor="CaretUpDownIcon" remixicon="RiExpandUpDownLine" class="cn-data-table-sort-icon" />
              </button>
              <FlexRender v-else-if="!header.isPlaceholder" :header="header" />
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody class="cn-data-table-body">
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
              class="cn-data-table-cell"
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
            <TableCell :colspan="columnCount" data-slot="data-table-empty" class="cn-data-table-empty">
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

      <div v-if="pageSize !== false || selectable" data-slot="data-table-footer" class="cn-data-table-footer">
        <p aria-live="polite" class="cn-data-table-count">
          {{ count }}
        </p>
        <div v-if="pageSize !== false" class="cn-data-table-pagination">
          <label class="cn-data-table-page-size">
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
          <nav :aria-label="text.pagination" class="cn-data-table-pages">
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
              <IconPlaceholder v-if="page.key === 'first'" lucide="ChevronsLeftIcon" tabler="IconChevronsLeft" hugeicons="ArrowLeftDoubleIcon" phosphor="CaretDoubleLeftIcon" remixicon="RiArrowLeftDoubleLine" class="rtl:rotate-180" />
              <IconPlaceholder v-else-if="page.key === 'previous'" lucide="ChevronLeftIcon" tabler="IconChevronLeft" hugeicons="ArrowLeft01Icon" phosphor="CaretLeftIcon" remixicon="RiArrowLeftSLine" class="rtl:rotate-180" />
              <IconPlaceholder v-else-if="page.key === 'next'" lucide="ChevronRightIcon" tabler="IconChevronRight" hugeicons="ArrowRight01Icon" phosphor="CaretRightIcon" remixicon="RiArrowRightSLine" class="rtl:rotate-180" />
              <IconPlaceholder v-else lucide="ChevronsRightIcon" tabler="IconChevronsRight" hugeicons="ArrowRightDoubleIcon" phosphor="CaretDoubleRightIcon" remixicon="RiArrowRightDoubleLine" class="rtl:rotate-180" />
            </Button>
          </nav>
        </div>
      </div>
    </div>
  </div>
</template>
