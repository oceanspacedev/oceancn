"use client"

import * as React from "react"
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
  useTable,
  type ColumnDef,
  type ReactTable,
  type RowData,
  type SortingState,
} from "@tanstack/react-table"
import { cn } from "cn"

import { Button } from "@/registry/bases/base/ui/button"
import { Checkbox } from "@/registry/bases/base/ui/checkbox"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/registry/bases/base/ui/dropdown-menu"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/registry/bases/base/ui/input-group"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/bases/base/ui/select"
import { Skeleton } from "@/registry/bases/base/ui/skeleton"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/registry/bases/base/ui/table"
import { IconPlaceholder } from "@/app/(create)/components/icon-placeholder"

type DataTableColumnMeta = {
  /** Name in the column menu. Needed when `header` is not plain text. */
  label?: string
  align?: "start" | "center" | "end"
}

const dataTableFeatures = tableFeatures({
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

type DataTableFeatures = typeof dataTableFeatures
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type DataTableColumn<TData extends RowData> = ColumnDef<DataTableFeatures, TData, any>
type DataTableInstance<TData extends RowData> = ReactTable<DataTableFeatures, TData>

/** Typed helper to define columns: `helper.columns([helper.accessor("name", { … })])`. */
function createDataTableColumnHelper<TData extends RowData>() {
  return createColumnHelper<DataTableFeatures, TData>()
}

const defaultLabels = {
  search: "Search",
  columns: "Columns",
  empty: "No data yet.",
  noResults: "No results found.",
  clearSearch: "Clear search",
  loading: "Loading",
  selectAll: "Select all rows on this page",
  selectRow: "Select row",
  selected: (count: number, total: number) => `${count} of ${total} selected`,
  range: (from: number, to: number, total: number) =>
    `${from}–${to} of ${total}`,
  rowsPerPage: "Rows per page",
  pagination: "Table pages",
  page: (page: number, pages: number) => `Page ${page} of ${pages}`,
  firstPage: "First page",
  previousPage: "Previous page",
  nextPage: "Next page",
  lastPage: "Last page",
}

type DataTableLabels = typeof defaultLabels

type DataTableProps<TData extends RowData> = Omit<
  React.ComponentProps<"div">,
  "children"
> & {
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
  onSelectionChange?: (rows: TData[]) => void
  /** Extra controls next to the search box, such as filters and actions. */
  toolbar?: (context: {
    table: DataTableInstance<TData>
    selected: TData[]
  }) => React.ReactNode
  /** Replaces the text shown when there is no data. */
  empty?: React.ReactNode
  /** Every text in the table, for translation. */
  labels?: Partial<DataTableLabels>
}

const SELECTION_WIDTH = "w-10"

function DataTable<TData extends RowData>({
  columns,
  data,
  getRowId,
  caption,
  searchable = true,
  selectable = false,
  columnToggle = true,
  pageSize = 10,
  pageSizeOptions = [10, 20, 50],
  defaultSorting = [],
  loading = false,
  onSelectionChange,
  toolbar,
  empty,
  labels,
  className,
  ...props
}: DataTableProps<TData>) {
  const text = { ...defaultLabels, ...labels }
  const table = useTable({
    features: dataTableFeatures,
    columns,
    data,
    getRowId,
    enableRowSelection: selectable,
    sortDescFirst: false,
    initialState: {
      sorting: defaultSorting,
      pagination: {
        pageIndex: 0,
        pageSize: pageSize === false ? Number.MAX_SAFE_INTEGER : pageSize,
      },
    },
  })

  const selected = table.getSelectedRowModel().rows.map((row) => row.original)
  const selectionKey = Object.keys(table.state.rowSelection).join("\n")
  const notify = React.useRef({ onSelectionChange, selected, selectionKey })
  React.useEffect(() => {
    const changed = notify.current.selectionKey !== selectionKey
    notify.current = { onSelectionChange, selected, selectionKey }
    if (changed) onSelectionChange?.(selected)
  })

  const rows = table.getRowModel().rows
  const total = table.getFilteredRowModel().rows.length
  const { pageIndex, pageSize: size } = table.state.pagination
  const columnCount =
    table.getVisibleLeafColumns().length + (selectable ? 1 : 0)
  const searching = Boolean(table.state.globalFilter)
  const hideable = table.getAllLeafColumns().filter((c) => c.getCanHide())
  const showToolbar = searchable || toolbar || columnToggle
  const allPageRows = rows.length > 0 && table.getIsAllPageRowsSelected()
  const somePageRows = !allPageRows && table.getIsSomePageRowsSelected()

  return (
    <div
      data-slot="data-table"
      className={cn("cn-data-table", className)}
      {...props}
    >
      {showToolbar && (
        <div data-slot="data-table-toolbar" className="cn-data-table-toolbar">
          {searchable && (
            <InputGroup className="cn-data-table-search">
              <InputGroupAddon>
                <IconPlaceholder
                  lucide="SearchIcon"
                  tabler="IconSearch"
                  hugeicons="Search01Icon"
                  phosphor="MagnifyingGlassIcon"
                  remixicon="RiSearchLine"
                />
              </InputGroupAddon>
              <InputGroupInput
                type="search"
                aria-label={text.search}
                placeholder={text.search}
                value={table.state.globalFilter ?? ""}
                onChange={(event) => table.setGlobalFilter(event.target.value)}
              />
            </InputGroup>
          )}
          {toolbar?.({ table, selected })}
          {columnToggle && (
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button
                    variant="outline"
                    className="cn-data-table-column-toggle"
                  />
                }
              >
                <IconPlaceholder
                  lucide="Columns3Icon"
                  tabler="IconColumns3"
                  hugeicons="LayoutThreeColumnIcon"
                  phosphor="ColumnsIcon"
                  remixicon="RiLayoutColumnLine"
                  data-icon="inline-start"
                />
                {text.columns}
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-auto min-w-44">
                {hideable.map((column) => (
                  <DropdownMenuCheckboxItem
                    key={column.id}
                    checked={column.getIsVisible()}
                    onCheckedChange={(value) => column.toggleVisibility(!!value)}
                    closeOnClick={false}
                  >
                    {column.columnDef.meta?.label ??
                      (typeof column.columnDef.header === "string"
                        ? column.columnDef.header
                        : column.id)}
                  </DropdownMenuCheckboxItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>
      )}

      <div data-slot="data-table-frame" className="cn-data-table-frame">
        <Table aria-busy={loading} data-loading={loading ? "" : undefined}>
          {caption && <TableCaption className="sr-only">{caption}</TableCaption>}
          <TableHeader>
            {table.getHeaderGroups().map((group) => (
              <TableRow key={group.id}>
                {selectable && (
                  <TableHead className={SELECTION_WIDTH}>
                    <Checkbox
                      aria-label={text.selectAll}
                      disabled={!rows.length}
                      checked={allPageRows}
                      indeterminate={somePageRows}
                      onCheckedChange={(value) =>
                        table.toggleAllPageRowsSelected(!!value)
                      }
                    />
                  </TableHead>
                )}
                {group.headers.map((header) => {
                  const sorted = header.column.getIsSorted()
                  const label = !header.isPlaceholder && (
                    <table.FlexRender header={header} />
                  )
                  return (
                    <TableHead
                      key={header.id}
                      colSpan={header.colSpan}
                      data-align={header.column.columnDef.meta?.align ?? "start"}
                      className="cn-data-table-head"
                      aria-sort={
                        sorted === "asc"
                          ? "ascending"
                          : sorted === "desc"
                            ? "descending"
                            : undefined
                      }
                    >
                      {header.column.getCanSort() ? (
                        <button
                          type="button"
                          data-slot="data-table-sort"
                          data-sorted={sorted || undefined}
                          className="cn-data-table-sort"
                          onClick={header.column.getToggleSortingHandler()}
                        >
                          {label}
                          {sorted === "asc" ? (
                            <IconPlaceholder
                              lucide="ArrowUpIcon"
                              tabler="IconArrowUp"
                              hugeicons="ArrowUp01Icon"
                              phosphor="ArrowUpIcon"
                              remixicon="RiArrowUpLine"
                              className="cn-data-table-sort-icon"
                            />
                          ) : sorted === "desc" ? (
                            <IconPlaceholder
                              lucide="ArrowDownIcon"
                              tabler="IconArrowDown"
                              hugeicons="ArrowDown01Icon"
                              phosphor="ArrowDownIcon"
                              remixicon="RiArrowDownLine"
                              className="cn-data-table-sort-icon"
                            />
                          ) : (
                            <IconPlaceholder
                              lucide="ChevronsUpDownIcon"
                              tabler="IconSelector"
                              hugeicons="UnfoldMoreIcon"
                              phosphor="CaretUpDownIcon"
                              remixicon="RiExpandUpDownLine"
                              className="cn-data-table-sort-icon"
                            />
                          )}
                        </button>
                      ) : (
                        label
                      )}
                    </TableHead>
                  )
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody className="cn-data-table-body">
            {rows.map((row) => (
              <TableRow
                key={row.id}
                data-state={row.getIsSelected() ? "selected" : undefined}
              >
                {selectable && (
                  <TableCell className={SELECTION_WIDTH}>
                    <Checkbox
                      aria-label={text.selectRow}
                      checked={row.getIsSelected()}
                      onCheckedChange={(value) => row.toggleSelected(!!value)}
                    />
                  </TableCell>
                )}
                {row.getVisibleCells().map((cell) => (
                  <TableCell
                    key={cell.id}
                    data-align={cell.column.columnDef.meta?.align ?? "start"}
                    className="cn-data-table-cell"
                  >
                    <table.FlexRender cell={cell} />
                  </TableCell>
                ))}
              </TableRow>
            ))}
            {!rows.length &&
              loading &&
              Array.from({ length: 5 }, (_, index) => (
                <TableRow key={index} aria-hidden="true">
                  <TableCell colSpan={columnCount}>
                    <Skeleton className="h-5" />
                  </TableCell>
                </TableRow>
              ))}
            {!rows.length && !loading && (
              <TableRow className="hover:bg-transparent">
                <TableCell
                  colSpan={columnCount}
                  data-slot="data-table-empty"
                  className="cn-data-table-empty"
                >
                  {searching ? (
                    <>
                      <p>{text.noResults}</p>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => table.setGlobalFilter("")}
                      >
                        {text.clearSearch}
                      </Button>
                    </>
                  ) : (
                    (empty ?? <p>{text.empty}</p>)
                  )}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>

        {(pageSize !== false || selectable) && (
          <div data-slot="data-table-footer" className="cn-data-table-footer">
            <p aria-live="polite" className="cn-data-table-count">
              {loading
                ? text.loading
                : selected.length
                  ? text.selected(selected.length, data.length)
                  : text.range(
                      total ? pageIndex * size + 1 : 0,
                      Math.min((pageIndex + 1) * size, total),
                      total
                    )}
            </p>
            {pageSize !== false && (
              <div className="cn-data-table-pagination">
                <label className="cn-data-table-page-size">
                  <span>{text.rowsPerPage}</span>
                  <Select
                    value={size}
                    onValueChange={(value) => table.setPageSize(Number(value))}
                  >
                    <SelectTrigger size="sm" aria-label={text.rowsPerPage}>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent align="end">
                      {pageSizeOptions.map((option) => (
                        <SelectItem key={option} value={option}>
                          {option}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </label>
                <nav aria-label={text.pagination} className="cn-data-table-pages">
                  <span>
                    {text.page(
                      table.getPageCount() ? pageIndex + 1 : 0,
                      table.getPageCount()
                    )}
                  </span>
                  <Button
                    variant="outline"
                    size="icon-sm"
                    aria-label={text.firstPage}
                    disabled={!table.getCanPreviousPage()}
                    onClick={() => table.firstPage()}
                  >
                    <IconPlaceholder
                      lucide="ChevronsLeftIcon"
                      tabler="IconChevronsLeft"
                      hugeicons="ArrowLeftDoubleIcon"
                      phosphor="CaretDoubleLeftIcon"
                      remixicon="RiArrowLeftDoubleLine"
                      className="rtl:rotate-180"
                    />
                  </Button>
                  <Button
                    variant="outline"
                    size="icon-sm"
                    aria-label={text.previousPage}
                    disabled={!table.getCanPreviousPage()}
                    onClick={() => table.previousPage()}
                  >
                    <IconPlaceholder
                      lucide="ChevronLeftIcon"
                      tabler="IconChevronLeft"
                      hugeicons="ArrowLeft01Icon"
                      phosphor="CaretLeftIcon"
                      remixicon="RiArrowLeftSLine"
                      className="rtl:rotate-180"
                    />
                  </Button>
                  <Button
                    variant="outline"
                    size="icon-sm"
                    aria-label={text.nextPage}
                    disabled={!table.getCanNextPage()}
                    onClick={() => table.nextPage()}
                  >
                    <IconPlaceholder
                      lucide="ChevronRightIcon"
                      tabler="IconChevronRight"
                      hugeicons="ArrowRight01Icon"
                      phosphor="CaretRightIcon"
                      remixicon="RiArrowRightSLine"
                      className="rtl:rotate-180"
                    />
                  </Button>
                  <Button
                    variant="outline"
                    size="icon-sm"
                    aria-label={text.lastPage}
                    disabled={!table.getCanNextPage()}
                    onClick={() => table.lastPage()}
                  >
                    <IconPlaceholder
                      lucide="ChevronsRightIcon"
                      tabler="IconChevronsRight"
                      hugeicons="ArrowRightDoubleIcon"
                      phosphor="CaretDoubleRightIcon"
                      remixicon="RiArrowRightDoubleLine"
                      className="rtl:rotate-180"
                    />
                  </Button>
                </nav>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export {
  DataTable,
  createDataTableColumnHelper,
  dataTableFeatures,
  type DataTableColumn,
  type DataTableColumnMeta,
  type DataTableInstance,
  type DataTableLabels,
  type DataTableProps,
}
