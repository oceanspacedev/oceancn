export type ToastOptions = {
	/** Adding a toast with the id of a visible one updates that toast. */
	id?: string;
	title?: string;
	description?: string;
	/** `loading` toasts stay until they are updated or closed. */
	type?: "success" | "info" | "warning" | "error" | "loading" | (string & {});
	/** Milliseconds until the toast closes. `0` keeps it open. */
	timeout?: number;
	/** `high` interrupts screen readers. Keep it for problems that need action now. */
	priority?: "low" | "high";
	/** Shows a button. The toast closes when it is clicked. */
	actionProps?: { label: string; onclick?: (event: MouseEvent) => void };
	onClose?: () => void;
};

export type ToastObject = Omit<ToastOptions, "id"> & {
	id: string;
	/** Goes up on every update, which restarts the timer. */
	updateKey: number;
	/** The toast is playing its exit animation. */
	ending: boolean;
	height: number;
};

type ToastUpdate = Omit<ToastOptions, "id">;
type ToastText = string | ToastUpdate;

const asOptions = (value: ToastText) => (typeof value === "string" ? { description: value } : value);

export class ToastManager {
	/** Newest first. */
	toasts = $state<ToastObject[]>([]);
	#count = 0;

	#find(id: string) {
		return this.toasts.find((toast) => toast.id === id && !toast.ending);
	}

	add = (options: ToastOptions): string => {
		const id = options.id ?? `toast-${++this.#count}`;
		if (this.#find(id)) {
			this.update(id, options);
			return id;
		}
		// The same id may still be on its way out.
		const rest = this.toasts.filter((toast) => toast.id !== id);
		this.toasts = [{ ...options, id, updateKey: 0, ending: false, height: 0 }, ...rest];
		return id;
	};

	update = (id: string, options: ToastUpdate) => {
		const toast = this.#find(id);
		if (toast) Object.assign(toast, options, { id, updateKey: toast.updateKey + 1 });
	};

	/** Closes one toast, or all of them. */
	close = (id?: string) => {
		for (const toast of this.toasts) {
			if (toast.ending || (id !== undefined && toast.id !== id)) continue;
			toast.ending = true;
			toast.onClose?.();
		}
	};

	/** Takes a closed toast off the screen, once its exit animation is over. */
	remove = (id: string) => {
		this.toasts = this.toasts.filter((toast) => toast.id !== id || !toast.ending);
	};

	/** Shows one toast that follows a promise from loading to its result. */
	promise = async <T>(
		promise: Promise<T>,
		options: {
			loading: ToastText;
			success: ToastText | ((value: T) => ToastText);
			error: ToastText | ((error: unknown) => ToastText);
		}
	): Promise<T> => {
		const id = this.add({ ...asOptions(options.loading), type: "loading" });
		const settle = (type: string, text: ToastText) => this.update(id, { ...asOptions(text), type });
		try {
			const value = await promise;
			settle(
				"success",
				typeof options.success === "function" ? options.success(value) : options.success
			);
			return value;
		} catch (error) {
			settle("error", typeof options.error === "function" ? options.error(error) : options.error);
			throw error;
		}
	};
}

export const createToastManager = () => new ToastManager();

/** Shows toasts from anywhere: `toast.add({ title: "Saved" })`. Needs one `Toaster` in the app. */
export const toast = createToastManager();
