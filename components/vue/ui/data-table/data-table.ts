import type { ColumnDef, RowData, VueTable } from "@tanstack/vue-table"
import {
  columnFilteringFeature,
  columnVisibilityFeature,
  createColumnHelper,
  createFilteredRowModel,
  createPaginatedRowModel,
  createSortedRowModel,
  filterFn_equals,
  filterFn_includesString,
  globalFilteringFeature,
  rowPaginationFeature,
  rowSelectionFeature,
  rowSortingFeature,
  sortFn_alphanumeric,
  sortFn_datetime,
  sortFn_text,
  tableFeatures,
} from "@tanstack/vue-table"

export interface DataTableColumnMeta {
  /** Name in the column menu. Needed when `header` is not plain text. */
  label?: string
  align?: "start" | "center" | "end"
}

export const dataTableFeatures = tableFeatures({
  columnFilteringFeature,
  columnVisibilityFeature,
  globalFilteringFeature,
  rowPaginationFeature,
  rowSelectionFeature,
  rowSortingFeature,
  filteredRowModel: createFilteredRowModel(),
  paginatedRowModel: createPaginatedRowModel(),
  sortedRowModel: createSortedRowModel(),
  filterFns: {
    equals: filterFn_equals,
    includesString: filterFn_includesString,
  },
  sortFns: {
    alphanumeric: sortFn_alphanumeric,
    datetime: sortFn_datetime,
    text: sortFn_text,
  },
  columnMeta: {} as DataTableColumnMeta,
})

export type DataTableFeatures = typeof dataTableFeatures
// eslint-disable-next-line ts/no-explicit-any
export type DataTableColumn<TData extends RowData> = ColumnDef<DataTableFeatures, TData, any>
export type DataTableInstance<TData extends RowData> = VueTable<DataTableFeatures, TData>

/** Typed helper to define columns: `helper.columns([helper.accessor("name", { … })])`. */
export function createDataTableColumnHelper<TData extends RowData>() {
  return createColumnHelper<DataTableFeatures, TData>()
}

export const defaultLabels = {
  search: "Search",
  columns: "Columns",
  empty: "No data yet.",
  noResults: "No results found.",
  clearSearch: "Clear search",
  loading: "Loading",
  selectAll: "Select all rows on this page",
  selectRow: "Select row",
  selected: (count: number, total: number) => `${count} of ${total} selected`,
  range: (from: number, to: number, total: number) => `${from}–${to} of ${total}`,
  rowsPerPage: "Rows per page",
  pagination: "Table pages",
  page: (page: number, pages: number) => `Page ${page} of ${pages}`,
  firstPage: "First page",
  previousPage: "Previous page",
  nextPage: "Next page",
  lastPage: "Last page",
}

export type DataTableLabels = typeof defaultLabels
