import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
	ArrowLeft,
	ArrowRight,
	Lightbulb,
	PartyPopper,
	User,
} from "lucide-react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { BrandMark } from "../components/BrandMark";
import { getStoredAuthSession } from "../lib/auth";
import { TIPS } from "../data/tips";

const cardVariants: Variants = {
	enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? 60 : -60, scale: 0.97 }),
	center: { opacity: 1, x: 0, scale: 1 },
	exit: (dir: number) => ({
		opacity: 0,
		x: dir > 0 ? -60 : 60,
		scale: 0.97,
	}),
};

export default function TipsPage() {
	useEffect(() => {
		document.title = "টিপস — QuickTipsy";
	}, []);

	const navigate = useNavigate();
	const initRef = useRef(false);
	const [index, setIndex] = useState(0);
	const [direction, setDirection] = useState(1);
	const [finished, setFinished] = useState(false);

	useEffect(() => {
		if (initRef.current) return;
		initRef.current = true;
		if (!getStoredAuthSession()) {
			navigate("/", { replace: true });
		}
	}, [navigate]);

	const total = TIPS.length;
	const tip = TIPS[index];
	const progressPct = ((index + 1) / total) * 100;

	const goNext = () => {
		if (index >= total - 1) {
			setFinished(true);
			return;
		}
		setDirection(1);
		setIndex((i) => i + 1);
	};

	const goPrev = () => {
		if (index === 0) return;
		setDirection(-1);
		setIndex((i) => i - 1);
	};

	const restart = () => {
		setDirection(-1);
		setIndex(0);
		setFinished(false);
	};

	return (
		<div className="relative min-h-screen overflow-x-hidden bg-background">
			{/* ── Background wash matching sign-in ── */}
			<div
				aria-hidden
				className="pointer-events-none fixed inset-0 z-0"
				style={{
					background: [
						"linear-gradient(180deg, rgba(8,3,5,1) 0%, rgba(10,4,7,1) 50%, rgba(8,3,5,1) 100%)",
						"radial-gradient(ellipse 70% 45% at 100% 0%, rgba(200,20,50,0.16) 0%, transparent 60%)",
						"radial-gradient(ellipse 55% 40% at 0% 100%, rgba(160,15,40,0.12) 0%, transparent 60%)",
					].join(", "),
				}}
			/>
			<div
				aria-hidden
				className="pointer-events-none fixed inset-0 z-0 opacity-[0.03]"
				style={{
					backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
					backgroundRepeat: "repeat",
					backgroundSize: "128px",
				}}
			/>

			<div className="relative z-10 flex min-h-screen flex-col items-center px-4 py-8">
				<div className="w-full max-w-md">
					{/* ── Header ── */}
					<div className="mb-6 flex items-center justify-between">
						<div className="flex items-center gap-2.5">
							<BrandMark size="sm" />
							<div>
								<h1 className="font-display text-lg font-bold leading-tight text-white">
									QuickTipsy
								</h1>
								<p className="text-xs text-white/40">দ্রুত ও কার্যকর টিপস</p>
							</div>
						</div>
						<motion.button
							whileHover={{ scale: 1.08, rotate: 5 }}
							whileTap={{ scale: 0.92 }}
							onClick={() => navigate("/profile")}
							className="rounded-xl border border-white/[0.07] bg-white/[0.04] p-2.5 text-white/60 backdrop-blur-sm transition-colors hover:bg-white/10 hover:text-white"
							title="প্রোফাইল">
							<User className="h-5 w-5" />
						</motion.button>
					</div>

					{!finished ? (
						<>
							{/* ── Progress ── */}
							<div className="mb-5">
								<div className="mb-1.5 flex items-center justify-between text-xs text-white/40">
									<span>
										টিপ {index + 1} / {total}
									</span>
									<span>{Math.round(progressPct)}%</span>
								</div>
								<div className="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
									<motion.div
										className="h-full rounded-full"
										style={{
											background:
												"linear-gradient(90deg, rgba(220,28,60,0.95), rgba(180,40,20,0.9))",
										}}
										animate={{ width: `${progressPct}%` }}
										transition={{ duration: 0.35, ease: "easeOut" }}
									/>
								</div>
							</div>

							{/* ── Tip card ── */}
							<div className="relative h-[340px]">
								<AnimatePresence custom={direction} mode="wait">
									<motion.div
										key={tip.id}
										custom={direction}
										variants={cardVariants}
										initial="enter"
										animate="center"
										exit="exit"
										transition={{ duration: 0.3, ease: "easeOut" }}
										className="absolute inset-0 flex flex-col rounded-3xl border border-white/[0.07] p-7 shadow-2xl"
										style={{
											background: "rgba(12,5,8,0.55)",
											backdropFilter: "blur(20px)",
											WebkitBackdropFilter: "blur(20px)",
										}}>
										<div
											aria-hidden
											className="absolute -top-px left-1/2 h-px w-3/4 -translate-x-1/2 rounded-full bg-gradient-to-r from-transparent via-primary/50 to-transparent"
										/>

										<div className="mb-5 flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/15 text-primary">
											<Lightbulb className="h-5 w-5" />
										</div>

										<h2 className="font-display mb-3 text-xl font-bold leading-snug text-white">
											{tip.title}
										</h2>
										<p className="text-sm leading-relaxed text-white/60">
											{tip.body}
										</p>

										<div
											aria-hidden
											className="pointer-events-none absolute inset-0 rounded-3xl opacity-[0.045]"
											style={{
												backgroundImage:
													"radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)",
												backgroundSize: "22px 22px",
											}}
										/>
									</motion.div>
								</AnimatePresence>
							</div>

							{/* ── Controls ── */}
							<div className="mt-5 flex items-center gap-3">
								<motion.button
									whileTap={{ scale: 0.96 }}
									onClick={goPrev}
									disabled={index === 0}
									className="flex items-center justify-center gap-1.5 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white/60 backdrop-blur-sm transition-colors hover:bg-white/[0.06] hover:text-white disabled:opacity-30">
									<ArrowLeft className="h-4 w-4" />
									আগের
								</motion.button>
								<motion.button
									whileTap={{ scale: 0.98 }}
									onClick={goNext}
									className="flex flex-1 items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold text-white shadow-lg transition-opacity"
									style={{
										background:
											"linear-gradient(135deg, rgba(220,28,60,0.95) 0%, rgba(180,40,20,0.9) 100%)",
										boxShadow: "0 8px 24px rgba(220,28,60,0.25)",
									}}>
									{index === total - 1 ? "শেষ করুন" : "পরবর্তী"}
									<ArrowRight className="h-4 w-4" />
								</motion.button>
							</div>
						</>
					) : (
						<motion.div
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.4, ease: "easeOut" }}
							className="relative overflow-hidden rounded-3xl border border-white/[0.07] p-8 text-center shadow-2xl"
							style={{
								background: "rgba(12,5,8,0.55)",
								backdropFilter: "blur(20px)",
								WebkitBackdropFilter: "blur(20px)",
							}}>
							<div
								aria-hidden
								className="absolute -top-px left-1/2 h-px w-3/4 -translate-x-1/2 rounded-full bg-gradient-to-r from-transparent via-primary/50 to-transparent"
							/>
							<div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/15 text-primary">
								<PartyPopper className="h-7 w-7" />
							</div>
							<h2 className="font-display mb-2 text-xl font-bold text-white">
								সব টিপস সম্পন্ন হয়েছে!
							</h2>
							<p className="mb-6 text-sm text-white/50">
								আপনি {total}টি টিপসই দেখে ফেলেছেন। আশা করি এগুলো আপনার কাজে
								লাগবে।
							</p>
							<motion.button
								whileTap={{ scale: 0.98 }}
								onClick={restart}
								className="w-full rounded-2xl px-4 py-3 text-sm font-semibold text-white shadow-lg transition-opacity"
								style={{
									background:
										"linear-gradient(135deg, rgba(220,28,60,0.95) 0%, rgba(180,40,20,0.9) 100%)",
									boxShadow: "0 8px 24px rgba(220,28,60,0.25)",
								}}>
								আবার প্রথম থেকে দেখুন
							</motion.button>
						</motion.div>
					)}
				</div>
			</div>
		</div>
	);
}
