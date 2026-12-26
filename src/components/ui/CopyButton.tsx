import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

interface CopyButtonProps {
	value: string;
	label: string;
	copiedLabel?: string;
	variant?: "default" | "outline" | "secondary" | "ghost";
	size?: "default" | "sm" | "lg";
	className?: string;
}

export function CopyButton({
	value,
	label,
	copiedLabel = "已复制",
	variant = "default",
	size = "default",
	className,
}: CopyButtonProps) {
	const [copied, setCopied] = useState(false);
	const [failed, setFailed] = useState(false);

	async function copy() {
		setFailed(false);
		try {
			await navigator.clipboard.writeText(value);
			setCopied(true);
			window.setTimeout(() => setCopied(false), 2000);
		} catch {
			// Clipboard API is unavailable on insecure origins or denied permission.
			setFailed(true);
		}
	}

	return (
		<span className={cn("inline-flex flex-col items-start gap-1", className)}>
			<Button type="button" variant={variant} size={size} onClick={() => void copy()}>
				{copied ? <Check /> : <Copy />}
				{copied ? copiedLabel : label}
			</Button>
			{failed ? (
				<span className="text-xs text-destructive" role="status">
					复制失败，请手动选中文本复制
				</span>
			) : null}
		</span>
	);
}
