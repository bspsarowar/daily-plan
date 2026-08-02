import { Sparkles } from "lucide-react";

export function BrandMark({ size = "sm" }: { size?: "sm" | "md" }) {
	const dim = size === "sm" ? "h-10 w-10" : "h-14 w-14";
	const icon = size === "sm" ? "h-5 w-5" : "h-7 w-7";

	return (
		<div
			className={`${dim} flex items-center justify-center rounded-2xl shadow-lg`}
			style={{
				background:
					"linear-gradient(135deg, rgba(220,28,60,0.95) 0%, rgba(180,40,20,0.9) 100%)",
				boxShadow: "0 8px 24px rgba(220,28,60,0.3)",
			}}>
			<Sparkles className={`${icon} text-white`} />
		</div>
	);
}
