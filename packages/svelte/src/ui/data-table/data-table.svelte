<script lang="ts" generics="TData extends RowData">
	import {
		createTable,
		FlexRender,
		type RowData,
		type SortingState,
	} from "@tanstack/svelte-table";
	import type { Snippet } from "svelte";
	import type { HTMLAttributes } from "svelte/elements";
	import ArrowDownIcon from "phosphor-svelte/lib/ArrowDownIcon";
	import ArrowUpIcon from "phosphor-svelte/lib/ArrowUpIcon";
	import CaretDoubleLeftIcon from "phosphor-svelte/lib/CaretDoubleLeftIcon";
	import CaretDoubleRightIcon from "phosphor-svelte/lib/CaretDoubleRightIcon";
	import CaretLeftIcon from "phosphor-svelte/lib/CaretLeftIcon";
	import CaretRightIcon from "phosphor-svelte/lib/CaretRightIcon";
	import CaretUpDownIcon from "phosphor-svelte/lib/CaretUpDownIcon";
	import ColumnsIcon from "phosphor-svelte/lib/ColumnsIcon";
	import MagnifyingGlassIcon from "phosphor-svelte/lib/MagnifyingGlassIcon";
	import { Button } from "../button/index.js";
	import { Checkbox } from "../checkbox/index.js";
	import * as DropdownMenu from "../dropdown-menu/index.js";
	import * as InputGroup from "../input-group/index.js";
	import * as Select from "../select/index.js";
	import { Skeleton } from "../skeleton/index.js";
	import * as Table from "../table/index.js";
	import { cn, type WithElementRef } from "../../lib/utils.js";
	import {
		dataTableFeatures,
		defaultLabels,
		type DataTableColumn,
		type DataTableInstance,
		type DataTableLabels,
	} from "./data-table.js";

	let {
		ref = $bindable(null),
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
		class: className,
		...restProps
	}: Omit<WithElementRef<HTMLAttributes<HTMLDivElement>>, "children"> & {
		columns: DataTableColumn<TData>[];
		data: TData[];
		/** Stable id per row. Keeps the selection right when the data changes. */
		getRowId?: (row: TData, index: number) => string;
		/** Describes the table to screen readers. */
		caption?: string;
		searchable?: boolean;
		selectable?: boolean;
		columnToggle?: boolean;
		/** Rows per page, or `false` to show every row. */
		pageSize?: number | false;
		pageSizeOptions?: number[];
		defaultSorting?: SortingState;
		loading?: boolean;
		onSelectionChange?: (rows: TData[]) => void;
		/** Extra controls next to the search box, such as filters and actions. */
		toolbar?: Snippet<[{ table: DataTableInstance<TData>; selected: TData[] }]>;
		/** Replaces the text shown when there is no data. */
		empty?: Snippet;
		/** Every text in the table, for translation. */
		labels?: Partial<DataTableLabels>;
	} = $props();

	const SELECTION_WIDTH = "w-10";
	const ariaSort = { asc: "ascending", desc: "descending", none: undefined } as const;
	const text = $derived({ ...defaultLabels, ...labels });

	// Only the first values count: from then on the table keeps this state itself.
	const initialState = () => ({
		sorting: defaultSorting,
		pagination: {
			pageIndex: 0,
			pageSize: pageSize === false ? Number.MAX_SAFE_INTEGER : pageSize,
		},
	});

	const table = createTable({
		features: dataTableFeatures,
		get columns() {
			return columns;
		},
		get data() {
			return data;
		},
		get getRowId() {
			return getRowId;
		},
		get enableRowSelection() {
			return selectable;
		},
		sortDescFirst: false,
		initialState: initialState(),
	});

	const selected = $derived(table.getSelectedRowModel().rows.map((row) => row.original));
	const rows = $derived(table.getRowModel().rows);
	const total = $derived(table.getFilteredRowModel().rows.length);
	const pageIndex = $derived(table.atoms.pagination.get().pageIndex);
	const size = $derived(table.atoms.pagination.get().pageSize);
	const columnCount = $derived(table.getVisibleLeafColumns().length + (selectable ? 1 : 0));
	const hideable = $derived(table.getAllLeafColumns().filter((column) => column.getCanHide()));
	const count = $derived.by(() => {
		if (loading) return text.loading;
		if (selected.length) return text.selected(selected.length, data.length);
		return text.range(
			total ? pageIndex * size + 1 : 0,
			Math.min((pageIndex + 1) * size, total),
			total
		);
	});

	const selectionKey = $derived(Object.keys(table.atoms.rowSelection.get()).join("\n"));
	let notified = "";
	$effect(() => {
		if (selectionKey === notified) return;
		notified = selectionKey;
		onSelectionChange?.(selected);
	});
</script>

<div
	bind:this={ref}
	data-slot="data-table"
	class={cn("grid w-full grid-cols-1 gap-3", className)}
	{...restProps}
>
	{#if searchable || columnToggle || toolbar}
		<div data-slot="data-table-toolbar" class="flex flex-wrap items-center gap-2">
			{#if searchable}
				<InputGroup.Root class="w-full sm:w-64">
					<InputGroup.Addon>
						<MagnifyingGlassIcon />
					</InputGroup.Addon>
					<InputGroup.Input
						type="search"
						aria-label={text.search}
						placeholder={text.search}
						bind:value={() => table.atoms.globalFilter.get() ?? "", (value) => table.setGlobalFilter(value)}
					/>
				</InputGroup.Root>
			{/if}
			{@render toolbar?.({ table, selected })}
			{#if columnToggle}
				<DropdownMenu.Root>
					<DropdownMenu.Trigger>
						{#snippet child({ props })}
							<Button {...props} variant="outline" class="ml-auto">
								<ColumnsIcon data-icon="inline-start" />
								{text.columns}
							</Button>
						{/snippet}
					</DropdownMenu.Trigger>
					<DropdownMenu.Content align="end" class="w-auto min-w-44">
						{#each hideable as column (column.id)}
							<DropdownMenu.CheckboxItem
								closeOnSelect={false}
								bind:checked={() => column.getIsVisible(), (value) => column.toggleVisibility(value)}
							>
								{column.columnDef.meta?.label ??
									(typeof column.columnDef.header === "string"
										? column.columnDef.header
										: column.id)}
							</DropdownMenu.CheckboxItem>
						{/each}
					</DropdownMenu.Content>
				</DropdownMenu.Root>
			{/if}
		</div>
	{/if}

	<div data-slot="data-table-frame" class="ring-border bg-card overflow-hidden rounded-lg text-sm shadow-xs ring-1">
		<Table.Root aria-busy={loading} data-loading={loading ? "" : undefined}>
			{#if caption}
				<Table.Caption class="sr-only">{caption}</Table.Caption>
			{/if}
			<Table.Header>
				{#each table.getHeaderGroups() as group (group.id)}
					<Table.Row>
						{#if selectable}
							<Table.Head class={SELECTION_WIDTH}>
								<Checkbox
									aria-label={text.selectAll}
									disabled={!rows.length}
									indeterminate={!table.getIsAllPageRowsSelected() && table.getIsSomePageRowsSelected()}
									bind:checked={
										() => rows.length > 0 && table.getIsAllPageRowsSelected(),
										(value) => table.toggleAllPageRowsSelected(value)
									}
								/>
							</Table.Head>
						{/if}
						{#each group.headers as header (header.id)}
							<Table.Head
								colspan={header.colSpan}
								data-align={header.column.columnDef.meta?.align ?? "start"}
								class="data-[align=center]:text-center data-[align=end]:text-right"
								aria-sort={ariaSort[header.column.getIsSorted() || "none"]}
							>
								{#if header.column.getCanSort()}
									<button
										type="button"
										data-slot="data-table-sort"
										data-sorted={header.column.getIsSorted() || undefined}
										class="-mx-1.5 inline-flex h-7 cursor-pointer items-center gap-1 rounded-md px-1.5 outline-none transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring in-data-[align=end]:flex-row-reverse"
										onclick={header.column.getToggleSortingHandler()}
									>
										{#if !header.isPlaceholder}
											<FlexRender {header} />
										{/if}
										{#if header.column.getIsSorted() === "asc"}
											<ArrowUpIcon class="text-placeholder size-3.5 shrink-0 in-data-sorted:text-foreground" />
										{:else if header.column.getIsSorted() === "desc"}
											<ArrowDownIcon class="text-placeholder size-3.5 shrink-0 in-data-sorted:text-foreground" />
										{:else}
											<CaretUpDownIcon class="text-placeholder size-3.5 shrink-0 in-data-sorted:text-foreground" />
										{/if}
									</button>
								{:else if !header.isPlaceholder}
									<FlexRender {header} />
								{/if}
							</Table.Head>
						{/each}
					</Table.Row>
				{/each}
			</Table.Header>
			<Table.Body class="transition-opacity in-data-loading:opacity-60">
				{#each rows as row (row.id)}
					<Table.Row data-state={row.getIsSelected() ? "selected" : undefined}>
						{#if selectable}
							<Table.Cell class={SELECTION_WIDTH}>
								<Checkbox
									aria-label={text.selectRow}
									bind:checked={() => row.getIsSelected(), (value) => row.toggleSelected(value)}
								/>
							</Table.Cell>
						{/if}
						{#each row.getVisibleCells() as cell (cell.id)}
							<Table.Cell
								data-align={cell.column.columnDef.meta?.align ?? "start"}
								class="data-[align=center]:text-center data-[align=end]:text-right data-[align=end]:tabular-nums"
							>
								<FlexRender {cell} />
							</Table.Cell>
						{/each}
					</Table.Row>
				{:else}
					{#if loading}
						{#each { length: 5 } as _, index (index)}
							<Table.Row aria-hidden="true">
								<Table.Cell colspan={columnCount}>
									<Skeleton class="h-5" />
								</Table.Cell>
							</Table.Row>
						{/each}
					{:else}
						<Table.Row class="hover:bg-transparent">
							<Table.Cell
								colspan={columnCount}
								data-slot="data-table-empty"
								class="text-muted-foreground h-40 text-center whitespace-normal [&>button]:mt-3"
							>
								{#if table.atoms.globalFilter.get()}
									<p>{text.noResults}</p>
									<Button variant="outline" size="sm" onclick={() => table.setGlobalFilter("")}>
										{text.clearSearch}
									</Button>
								{:else if empty}
									{@render empty()}
								{:else}
									<p>{text.empty}</p>
								{/if}
							</Table.Cell>
						</Table.Row>
					{/if}
				{/each}
			</Table.Body>
		</Table.Root>

		{#if pageSize !== false || selectable}
			<div data-slot="data-table-footer" class="bg-elevated border-hairline text-muted-foreground flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t px-3 py-2 text-[13px]">
				<p aria-live="polite" class="tabular-nums">{count}</p>
				{#if pageSize !== false}
					<div class="flex flex-wrap items-center gap-x-6 gap-y-2">
						<label class="flex items-center gap-2">
							<span>{text.rowsPerPage}</span>
							<Select.Root
								type="single"
								bind:value={() => String(size), (value) => table.setPageSize(Number(value))}
							>
								<Select.Trigger size="sm" aria-label={text.rowsPerPage}>{size}</Select.Trigger>
								<Select.Content align="end">
									{#each pageSizeOptions as option (option)}
										<Select.Item value={String(option)} label={String(option)} />
									{/each}
								</Select.Content>
							</Select.Root>
						</label>
						<nav aria-label={text.pagination} class="flex items-center gap-1 tabular-nums [&>span]:mr-1.5">
							<span>
								{text.page(table.getPageCount() ? pageIndex + 1 : 0, table.getPageCount())}
							</span>
							<Button
								variant="outline"
								size="icon-sm"
								aria-label={text.firstPage}
								disabled={!table.getCanPreviousPage()}
								onclick={() => table.firstPage()}
							>
								<CaretDoubleLeftIcon class="rtl:rotate-180" />
							</Button>
							<Button
								variant="outline"
								size="icon-sm"
								aria-label={text.previousPage}
								disabled={!table.getCanPreviousPage()}
								onclick={() => table.previousPage()}
							>
								<CaretLeftIcon class="rtl:rotate-180" />
							</Button>
							<Button
								variant="outline"
								size="icon-sm"
								aria-label={text.nextPage}
								disabled={!table.getCanNextPage()}
								onclick={() => table.nextPage()}
							>
								<CaretRightIcon class="rtl:rotate-180" />
							</Button>
							<Button
								variant="outline"
								size="icon-sm"
								aria-label={text.lastPage}
								disabled={!table.getCanNextPage()}
								onclick={() => table.lastPage()}
							>
								<CaretDoubleRightIcon class="rtl:rotate-180" />
							</Button>
						</nav>
					</div>
				{/if}
			</div>
		{/if}
	</div>
</div>
