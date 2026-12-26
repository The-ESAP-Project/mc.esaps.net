import { ImageOff } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface TexturePreviewProps {
	src: string;
	fallbackSrc: string;
	alt: string;
	className?: string;
}

/**
 * Shows the rendered preview when it is ready and falls back to the raw texture
 * meanwhile (previews can answer 202 while the worker renders them).
 */
export function TexturePreview({ src, fallbackSrc, alt, className }: TexturePreviewProps) {
	const [current, setCurrent] = useState(src);
	const [failed, setFailed] = useState(false);

	useEffect(() => {
		setCurrent(src);
		setFailed(false);
	}, [src]);

	return (
		<div
			className={cn(
				"relative grid aspect-square place-items-center overflow-hidden bg-[repeating-conic-gradient(var(--secondary)_0%_25%,var(--card)_0%_50%)] bg-[length:24px_24px]",
				className,
			)}
		>
			{failed ? (
				<div className="flex flex-col items-center gap-1 text-muted-foreground">
					<ImageOff className="size-6" />
					<span className="text-xs">暂无预览</span>
				</div>
			) : (
				<img
					src={current}
					alt={alt}
					loading="lazy"
					decoding="async"
					className="pixelated h-full w-full object-contain p-4"
					onError={() => {
						if (current === fallbackSrc) setFailed(true);
						else setCurrent(fallbackSrc);
					}}
				/>
			)}
		</div>
	);
}
