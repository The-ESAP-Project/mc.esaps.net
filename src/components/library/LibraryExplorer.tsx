import { ImageOff, RefreshCw, Search, X } from "lucide-react";
import { type SubmitEvent, useCallback, useEffect, useRef, useState } from "react";
import { TexturePreview } from "@/components/library/TexturePreview";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import {
	formatBytes,
	type LibraryCursor,
	type LibraryTexture,
	listLibraryTextures,
	type TextureType,
	textureName,
	textureTypeLabel,
} from "@/lib/library";
import { cn } from "@/lib/utils";

const PAGE_SIZE = 12;
type TypeFilter = "all" | TextureType;

const TYPE_OPTIONS: { value: TypeFilter; label: string }[] = [
	{ value: "all", label: "全部" },
	{ value: "skin", label: "皮肤" },
	{ value: "cape", label: "披风" },
];

export function LibraryExplorer() {
	const [typeFilter, setTypeFilter] = useState<TypeFilter>("all");
	const [queryInput, setQueryInput] = useState("");
	const [query, setQuery] = useState("");
	const [items, setItems] = useState<LibraryTexture[]>([]);
	const [total, setTotal] = useState(0);
	const [cursor, setCursor] = useState<LibraryCursor | null>(null);
	const [loading, setLoading] = useState(true);
	const [loadingMore, setLoadingMore] = useState(false);
	const [error, setError] = useState<string | null>(null);
	const requestId = useRef(0);

	const loadFirstPage = useCallback(
		async (filter: TypeFilter, search: string, signal?: AbortSignal) => {
			const id = ++requestId.current;
			setLoading(true);
			setError(null);
			try {
				const page = await listLibraryTextures({
					limit: PAGE_SIZE,
					q: search,
					textureType: filter,
					signal,
				});
				if (id !== requestId.current) return;
				setItems(page.items);
				setTotal(page.total);
				setCursor(page.next_cursor);
			} catch (err) {
				if (signal?.aborted || id !== requestId.current) return;
				setError(err instanceof Error ? err.message : "加载失败，请重试。");
				setItems([]);
				setTotal(0);
				setCursor(null);
			} finally {
				if (id === requestId.current) setLoading(false);
			}
		},
		[],
	);

	useEffect(() => {
		const controller = new AbortController();
		void loadFirstPage(typeFilter, query, controller.signal);
		return () => controller.abort();
	}, [typeFilter, query, loadFirstPage]);

	async function loadMore() {
		if (!cursor || loadingMore) return;
		const id = requestId.current;
		setLoadingMore(true);
		try {
			const page = await listLibraryTextures({
				limit: PAGE_SIZE,
				q: query,
				textureType: typeFilter,
				cursor,
			});
			if (id !== requestId.current) return;
			setItems((current) => {
				const seen = new Set(current.map((item) => item.id));
				return [...current, ...page.items.filter((item) => !seen.has(item.id))];
			});
			setTotal(page.total);
			setCursor(page.next_cursor);
		} catch (err) {
			if (id === requestId.current) {
				setError(err instanceof Error ? err.message : "加载更多失败，请重试。");
			}
		} finally {
			setLoadingMore(false);
		}
	}

	function submitSearch(event: SubmitEvent<HTMLFormElement>) {
		event.preventDefault();
		setQuery(queryInput.trim());
	}

	return (
		<div>
			<div className="flex flex-col gap-3 rounded-xl border border-border bg-card p-3 sm:flex-row sm:items-center sm:justify-between">
				<fieldset className="flex gap-1">
					<legend className="sr-only">材质类型</legend>
					{TYPE_OPTIONS.map((option) => (
						<button
							key={option.value}
							type="button"
							aria-pressed={typeFilter === option.value}
							onClick={() => setTypeFilter(option.value)}
							className={cn(
								"rounded-lg px-3 py-1.5 text-sm font-medium transition-colors",
								typeFilter === option.value
									? "bg-primary text-primary-foreground"
									: "text-muted-foreground hover:bg-accent hover:text-foreground",
							)}
						>
							{option.label}
						</button>
					))}
				</fieldset>

				<form onSubmit={submitSearch} className="flex min-w-0 items-center gap-2 sm:w-96">
					<div className="relative min-w-0 flex-1">
						<Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
						<Input
							value={queryInput}
							onChange={(event) => setQueryInput(event.target.value)}
							placeholder="搜索材质名、标签或上传者"
							aria-label="搜索材质"
							className="pl-9"
						/>
						{queryInput ? (
							<button
								type="button"
								aria-label="清空搜索"
								onClick={() => {
									setQueryInput("");
									setQuery("");
								}}
								className="absolute top-1/2 right-2 grid size-6 -translate-y-1/2 place-items-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground"
							>
								<X className="size-3.5" />
							</button>
						) : null}
					</div>
					<Button type="submit" variant="outline" size="sm" className="h-10">
						搜索
					</Button>
				</form>
			</div>

			<div
				className="mt-4 flex flex-wrap items-center justify-between gap-2 text-sm text-muted-foreground"
				aria-live="polite"
			>
				<span>{loading ? "正在加载材质…" : `共 ${total} 件已发布材质`}</span>
				{error && items.length > 0 ? <span className="text-destructive">{error}</span> : null}
			</div>

			{loading ? (
				<div
					className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4"
					aria-hidden="true"
				>
					{Array.from({ length: 8 }, (_, index) => `skeleton-${index}`).map((key) => (
						<div key={key} className="overflow-hidden rounded-xl border border-border bg-card">
							<div className="aspect-square animate-pulse bg-secondary" />
							<div className="space-y-2 border-t border-border p-4">
								<div className="h-4 w-2/3 animate-pulse rounded bg-secondary" />
								<div className="h-3 w-1/3 animate-pulse rounded bg-secondary" />
							</div>
						</div>
					))}
				</div>
			) : error && items.length === 0 ? (
				<div className="mt-6 flex flex-col items-center gap-3 rounded-xl border border-border bg-card px-6 py-14 text-center">
					<ImageOff className="size-8 text-muted-foreground" />
					<p className="text-sm text-muted-foreground">材质列表加载失败：{error}</p>
					<Button
						type="button"
						variant="outline"
						size="sm"
						onClick={() => void loadFirstPage(typeFilter, query)}
					>
						<RefreshCw />
						重新加载
					</Button>
				</div>
			) : items.length === 0 ? (
				<div className="mt-6 flex flex-col items-center gap-3 rounded-xl border border-border bg-card px-6 py-14 text-center">
					<ImageOff className="size-8 text-muted-foreground" />
					<p className="text-sm text-muted-foreground">
						{query ? `没有找到与「${query}」匹配的材质。` : "还没有已发布的材质。"}
					</p>
					{query ? (
						<Button
							type="button"
							variant="outline"
							size="sm"
							onClick={() => {
								setQueryInput("");
								setQuery("");
							}}
						>
							清空搜索
						</Button>
					) : null}
				</div>
			) : (
				<>
					<ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
						{items.map((texture) => (
							<li key={texture.id}>
								<a
									href={`/textures/${texture.id}/`}
									className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card transition-[border-color,box-shadow] duration-200 hover:border-primary/50 hover:shadow-[0_10px_24px_-16px_oklch(0.56_0.17_48_/_0.5)]"
								>
									<TexturePreview
										src={texture.preview_url ?? texture.url}
										fallbackSrc={texture.url}
										alt={`${textureName(texture)} 的${textureTypeLabel(texture.texture_type)}预览`}
									/>
									<div className="flex flex-1 flex-col gap-2 border-t border-border p-3.5">
										<span className="truncate text-sm font-semibold text-foreground group-hover:text-primary">
											{textureName(texture)}
										</span>
										<div className="flex flex-wrap items-center gap-1.5 text-xs">
											<span className="rounded-full bg-secondary px-2 py-0.5 font-medium text-secondary-foreground">
												{textureTypeLabel(texture.texture_type)}
											</span>
											{texture.tags.map((tag) => (
												<span
													key={tag.id}
													className="rounded-full border px-2 py-0.5 font-medium"
													style={{ borderColor: `${tag.color}55`, color: tag.color }}
												>
													{tag.name}
												</span>
											))}
										</div>
										<span className="mt-auto text-xs text-muted-foreground">
											{texture.uploader?.name ?? "匿名玩家"} · {formatBytes(texture.file_size)}
										</span>
									</div>
								</a>
							</li>
						))}
					</ul>

					{cursor ? (
						<div className="mt-8 flex justify-center">
							<Button
								type="button"
								variant="outline"
								disabled={loadingMore}
								onClick={() => void loadMore()}
							>
								{loadingMore ? "加载中…" : "加载更多"}
							</Button>
						</div>
					) : null}
				</>
			)}
		</div>
	);
}
