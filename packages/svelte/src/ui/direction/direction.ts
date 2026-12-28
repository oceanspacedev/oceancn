import { getBitsConfig } from "bits-ui";

export type Direction = "ltr" | "rtl";

/** The reading direction set by the nearest `DirectionProvider`. Read it from `.current`. */
export function useDirection(): { readonly current: Direction } {
	const { dir } = getBitsConfig();
	return {
		get current() {
			return dir.current ?? "ltr";
		},
	};
}
