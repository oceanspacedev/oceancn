import { getContext, setContext } from "svelte";
import { SvelteMap } from "svelte/reactivity";

export type ComboboxOption = { value: string; label: string; disabled?: boolean };

/** Shared by the parts of one combobox. Bits UI does the listbox, this does the filtering. */
export class ComboboxState {
	/** What the input shows. */
	inputValue = $state("");
	/** What the list is filtered on. Empty until someone types, so opening shows every option. */
	query = $state("");
	/** The box the list lines up with. */
	anchor = $state<HTMLElement | null>(null);
	#labels = new SvelteMap<string, string>();
	#mounted = new SvelteMap<string, string>();
	#read: () => { value: string | string[]; open: boolean; items: ComboboxOption[]; multiple: boolean };
	#write: { value: (value: string | string[]) => void; open: (open: boolean) => void };

	constructor(
		read: () => { value: string | string[]; open: boolean; items: ComboboxOption[]; multiple: boolean },
		write: { value: (value: string | string[]) => void; open: (open: boolean) => void }
	) {
		this.#read = read;
		this.#write = write;
	}

	get selected(): string[] {
		const { value } = this.#read();
		return Array.isArray(value) ? value : value ? [value] : [];
	}

	get multiple() {
		return this.#read().multiple;
	}

	get empty() {
		return ![...this.#mounted.values()].some((label) => this.matches(label));
	}

	matches(label: string) {
		return label.toLocaleLowerCase().includes(this.query.trim().toLocaleLowerCase());
	}

	labelOf(value: string) {
		return this.#read().items.find((item) => item.value === value)?.label ?? this.#labels.get(value) ?? value;
	}

	register(value: string, label: string) {
		this.#labels.set(value, label);
		this.#mounted.set(value, label);
		return () => {
			this.#mounted.delete(value);
		};
	}

	type(text: string) {
		this.inputValue = text;
		this.query = text;
		this.open(true);
	}

	/** Puts the selected label back, so the input never shows text that is not a choice. */
	reset() {
		this.inputValue = this.multiple ? "" : this.selected.map((value) => this.labelOf(value)).join("");
	}

	open(open: boolean) {
		if (this.#read().open !== open) this.#write.open(open);
	}

	deselect(value: string) {
		this.#write.value(this.multiple ? this.selected.filter((other) => other !== value) : "");
		this.reset();
	}

	clear() {
		this.#write.value(this.multiple ? [] : "");
		this.query = "";
		this.inputValue = "";
	}
}

const KEY = Symbol("combobox");
export const setCombobox = (state: ComboboxState) => setContext(KEY, state);
export const useCombobox = () => getContext<ComboboxState>(KEY);
