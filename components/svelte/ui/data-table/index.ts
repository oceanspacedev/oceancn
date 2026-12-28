import Root from "./data-table.svelte";

// To show a component or snippet in a cell or header.
export { renderComponent, renderSnippet } from "@tanstack/svelte-table";
export { createDataTableColumnHelper, dataTableFeatures } from "./data-table.js";
export type {
	DataTableColumn,
	DataTableColumnMeta,
	DataTableInstance,
	DataTableLabels,
} from "./data-table.js";
export {
	Root,
	//
	Root as DataTable,
};
