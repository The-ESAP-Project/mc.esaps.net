export type TextureType = "skin" | "cape";
export type TextureModel = "default" | "slim";

export interface LibraryTag {
	id: number;
	name: string;
	color: string;
}

export interface LibraryTexture {
	id: number;
	name: string;
	display_name: string | null;
	hash: string;
	texture_type: TextureType;
	texture_model: TextureModel;
	tags: LibraryTag[];
	uploader: { name: string | null } | null;
	width: number;
	height: number;
	file_size: number;
	url: string;
	preview_url: string | null;
	updated_at: string;
}

export interface LibraryCursor {
	value: string;
	id: number;
	rank?: number;
}

export interface LibraryPage {
	items: LibraryTexture[];
	total: number;
	next_cursor: LibraryCursor | null;
}

export interface HistoryQuery {
	items: LibraryTexture[];
	total: number;
	next_cursor: LibraryCursor | null;
}

type Envelope<T> = { code: string; msg: string; data: T };

const API_BASE = "/api/v1";

async function request<T>(path: string, init?: RequestInit): Promise<T> {
	const response = await fetch(`${API_BASE}${path}`, {
		headers: { Accept: "application/json", ...init?.headers },
		credentials: "same-origin",
		...init,
	});
	let body: Envelope<T> | null = null;
	try {
		body = (await response.json()) as Envelope<T>;
	} catch {
		body = null;
	}
	if (!response.ok || !body || body.code !== "success") {
		throw new Error(body?.msg || `请求失败（${response.status}）`);
	}
	return body.data;
}

export interface ListTexturesOptions {
	limit?: number;
	q?: string;
	textureType?: TextureType | "all";
	cursor?: LibraryCursor | null;
	signal?: AbortSignal;
}

export function listLibraryTextures(options: ListTexturesOptions = {}): Promise<LibraryPage> {
	const params = new URLSearchParams();
	params.set("limit", String(options.limit ?? 12));
	if (options.q?.trim()) params.set("q", options.q.trim());
	if (options.textureType && options.textureType !== "all") {
		params.set("texture_type", options.textureType);
	}
	if (options.cursor) {
		params.set("after_updated_at", options.cursor.value);
		params.set("after_id", String(options.cursor.id));
		if (options.cursor.rank !== undefined) params.set("after_rank", String(options.cursor.rank));
	}
	return request<LibraryPage>(`/pub/texture-library/textures?${params.toString()}`, {
		signal: options.signal,
	});
}

export function getLibraryTexture(id: number, signal?: AbortSignal): Promise<LibraryTexture> {
	return request<LibraryTexture>(`/pub/texture-library/textures/${id}`, { signal });
}

export function textureName(texture: LibraryTexture): string {
	return texture.display_name?.trim() || texture.name;
}

export function formatBytes(bytes: number): string {
	if (!Number.isFinite(bytes) || bytes < 0) return "-";
	if (bytes < 1024) return `${bytes} B`;
	if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
	return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function textureTypeLabel(type: TextureType): string {
	return type === "skin" ? "皮肤" : "披风";
}

/** Public texture detail pages are generated at build time from the live API. */
export const LIBRARY_PAGE_LIMIT = 100;

export async function fetchPublishedTextureIds(baseUrl: string): Promise<number[]> {
	try {
		const response = await fetch(
			`${baseUrl}/api/v1/pub/texture-library/textures?limit=${LIBRARY_PAGE_LIMIT}`,
			{ headers: { Accept: "application/json", "User-Agent": "mc.esaps.net-build" } },
		);
		if (!response.ok) throw new Error(`texture list returned ${response.status}`);
		const body = (await response.json()) as Envelope<LibraryPage>;
		if (body.code !== "success") throw new Error(body.msg || "texture list failed");
		return body.data.items.map((item) => item.id);
	} catch (error) {
		// The API may be unreachable during a local or offline build; the
		// library index still renders and fetches its list in the browser.
		console.warn(`texture library detail pages skipped: ${String(error)}`);
		return [];
	}
}
