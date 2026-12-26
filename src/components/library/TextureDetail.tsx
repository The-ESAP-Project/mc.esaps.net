import { ArrowLeft, ArrowRight, LogIn, Shirt, User } from "lucide-react";
import { useEffect, useState } from "react";
import { TexturePreview } from "@/components/library/TexturePreview";
import { buttonVariants } from "@/components/ui/Button";
import { formatBytes, type LibraryTexture, textureName, textureTypeLabel } from "@/lib/library";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

interface TextureDetailProps {
	texture: LibraryTexture;
}

async function readCookie(name: string): Promise<string | null> {
	const encoded = `${encodeURIComponent(name)}=`;
	for (const part of document.cookie.split(";")) {
		const trimmed = part.trim();
		if (trimmed.startsWith(encoded)) return decodeURIComponent(trimmed.slice(encoded.length));
	}
	return null;
}

export function TextureDetail({ texture }: TextureDetailProps) {
	const [copying, setCopying] = useState(false);
	const [copied, setCopied] = useState(false);
	const [message, setMessage] = useState<string | null>(null);
	const [csrfCookieName, setCsrfCookieName] = useState<string | null>(null);
	const name = textureName(texture);

	useEffect(() => {
		fetch("/api/v1/pub/frontend-config", {
			headers: { Accept: "application/json" },
			credentials: "same-origin",
		})
			.then((response) => response.json())
			.then((body: { data?: { csrf_cookie_name?: string } }) => {
				if (typeof body.data?.csrf_cookie_name === "string") {
					setCsrfCookieName(body.data.csrf_cookie_name);
				}
			})
			.catch(() => undefined);
	}, []);

	async function copyToWardrobe() {
		setCopying(true);
		setMessage(null);
		try {
			const csrf = csrfCookieName ? await readCookie(csrfCookieName) : null;
			const response = await fetch(`/api/v1/me/wardrobe/textures/${texture.id}/copy`, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					...(csrf ? { "X-CSRF-Token": csrf } : {}),
				},
				credentials: "same-origin",
				body: "{}",
			});
			if (response.status === 401) {
				setMessage("请先登录皮肤站，再回来复制。");
				return;
			}
			const body = (await response.json().catch(() => null)) as {
				code?: string;
				msg?: string;
			} | null;
			if (!response.ok || body?.code !== "success") {
				setMessage(body?.msg || "复制失败，请稍后再试。");
				return;
			}
			setCopied(true);
			setMessage("已复制到你的衣柜，可在皮肤站的「衣柜」里找到。");
		} catch {
			setMessage("网络异常，请稍后再试。");
		} finally {
			setCopying(false);
		}
	}

	const loginHref = `${SITE.skinSiteLogin}?next=${encodeURIComponent(`/textures/${texture.id}/`)}`;

	return (
		<div className="grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
			<div className="overflow-hidden rounded-2xl border border-border bg-card">
				<TexturePreview
					src={texture.preview_url ?? texture.url}
					fallbackSrc={texture.url}
					alt={`${name} 的${textureTypeLabel(texture.texture_type)}预览`}
				/>
				<div className="flex flex-wrap gap-2 border-t border-border p-4">
					<a
						href={texture.url}
						download={`${name}.png`}
						className={buttonVariants({ variant: "outline", size: "sm" })}
					>
						下载原图 PNG
					</a>
				</div>
			</div>

			<div className="flex flex-col gap-6">
				<div>
					<a
						href={SITE.library}
						className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground"
					>
						<ArrowLeft className="size-4" />
						返回材质库
					</a>
					<h1 className="mt-4 text-3xl font-bold break-words sm:text-4xl">{name}</h1>
					<p className="mt-2 text-sm text-muted-foreground">
						{textureTypeLabel(texture.texture_type)} · 上传者 {texture.uploader?.name ?? "匿名玩家"}
					</p>
				</div>

				<dl className="grid gap-4 rounded-xl border border-border bg-card p-5 text-sm sm:grid-cols-2">
					<div>
						<dt className="text-xs text-muted-foreground">类型</dt>
						<dd className="mt-1 flex items-center gap-1.5 font-medium">
							<Shirt className="size-4 text-muted-foreground" />
							{textureTypeLabel(texture.texture_type)}
							{texture.texture_type === "skin" ? `（${texture.texture_model}）` : ""}
						</dd>
					</div>
					<div>
						<dt className="text-xs text-muted-foreground">上传者</dt>
						<dd className="mt-1 flex items-center gap-1.5 font-medium">
							<User className="size-4 text-muted-foreground" />
							{texture.uploader?.name ?? "匿名玩家"}
						</dd>
					</div>
					<div>
						<dt className="text-xs text-muted-foreground">尺寸</dt>
						<dd className="mt-1 font-mono font-medium">
							{texture.width}×{texture.height}
						</dd>
					</div>
					<div>
						<dt className="text-xs text-muted-foreground">文件大小</dt>
						<dd className="mt-1 font-mono font-medium">{formatBytes(texture.file_size)}</dd>
					</div>
					<div className="sm:col-span-2">
						<dt className="text-xs text-muted-foreground">SHA-256</dt>
						<dd className="mt-1 font-mono text-xs break-all text-muted-foreground">
							{texture.hash}
						</dd>
					</div>
					{texture.tags.length > 0 ? (
						<div className="sm:col-span-2">
							<dt className="text-xs text-muted-foreground">标签</dt>
							<dd className="mt-2 flex flex-wrap gap-1.5">
								{texture.tags.map((tag) => (
									<span
										key={tag.id}
										className="rounded-full border px-2 py-0.5 text-xs font-medium"
										style={{ borderColor: `${tag.color}55`, color: tag.color }}
									>
										{tag.name}
									</span>
								))}
							</dd>
						</div>
					) : null}
				</dl>

				<div className="rounded-xl border border-border bg-card p-5">
					<h2 className="text-base font-semibold">用这件材质</h2>
					<p className="mt-1 text-sm leading-relaxed text-muted-foreground">
						复制到你的衣柜后，在皮肤站里把它绑定到角色档案，启动器登录后就会同步。
					</p>
					<div className="mt-4 flex flex-wrap items-center gap-2">
						<button
							type="button"
							disabled={copying}
							onClick={() => void copyToWardrobe()}
							className={cn(buttonVariants({ variant: copied ? "outline" : "default" }))}
						>
							{copied ? "已复制到衣柜" : copying ? "复制中…" : "复制到我的衣柜"}
							<ArrowRight />
						</button>
						<a href={loginHref} className={buttonVariants({ variant: "ghost" })}>
							<LogIn />
							去皮肤站登录
						</a>
					</div>
					{message ? (
						<p className="mt-3 text-sm text-muted-foreground" role="status">
							{message}
						</p>
					) : null}
				</div>
			</div>
		</div>
	);
}
