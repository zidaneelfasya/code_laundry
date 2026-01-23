"use client";

import { useEffect, useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSequence } from "./sequence-context";

export function Preloader({ onComplete }: { onComplete: () => void }) {
	const { progress, loaded } = useSequence();
	const [phase, setPhase] = useState<
		"loading" | "welcome" | "transition" | "complete"
	>("loading");

	const loadingText = useMemo(() => {
		if (progress < 25) return "Initializing System...";
		if (progress < 50) return "Allocating Resources...";
		if (progress < 75) return "Downloading Sequence...";
		if (progress < 90) return "Processing Visuals...";
		return "Finalizing Setup...";
	}, [progress]);

	// Phase Control
	useEffect(() => {
		if (loaded && phase === "loading") {
			// Delay slightly to ensure 100% is registered visually before switching to welcome
			setTimeout(() => setPhase("welcome"), 500);
		}
	}, [loaded, phase]);

	useEffect(() => {
		if (phase === "welcome") {
			// Hold "Welcome" for 1.5 seconds, then trigger transition
			setTimeout(() => setPhase("transition"), 1500);
		}
	}, [phase]);

	return (
		<AnimatePresence onExitComplete={onComplete}>
			{phase !== "complete" && (
				<div className="fixed inset-0 z-[5000] pointer-events-none font-[var(--font-outfit)]">
					{/* WELCOME Text Layer - Centered */}
					<AnimatePresence>
						{phase === "welcome" && (
							<motion.div
								initial={{ opacity: 0, scale: 0.9, y: 20 }}
								animate={{ opacity: 1, scale: 1, y: 0 }}
								exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
								transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
								className="absolute inset-0 flex items-center justify-center z-[40]"
							>
								<h1 className="text-4xl md:text-7xl font-bold tracking-tighter text-white uppercase drop-shadow-2xl">
									Welcome
								</h1>
							</motion.div>
						)}
					</AnimatePresence>

					{/* The Cinematic Mask (Also serves as Progress Bar) */}
					<motion.div
						initial={{
							height: "20vh", // Fixed height for the track
							width: "24px",
							bottom: "3.5rem",
							right: "3.5rem",
							background: "transparent",
						}}
						animate={
							phase === "transition"
								? {
										height: ["20vh", "100vh", "100vh"],
										width: ["24px", "24px", "100vw"],
										bottom: ["3.5rem", "0rem", "0rem"],
										right: ["3.5rem", "3.5rem", "0rem"],
									}
								: {
										height: "20vh",
										width: "24px",
									}
						}
						transition={
							phase === "transition"
								? {
										duration: 2.5,
										times: [0, 0.6, 1],
										ease: [0.83, 0.3, 0.5, 1],
									}
								: { type: "tween", ease: "linear", duration: 0.2 }
						}
						onAnimationComplete={() => {
							if (phase === "transition") {
								setPhase("complete");
							}
						}}
						style={{
							boxShadow: "0 0 0 250vmax black",
							overflow: "hidden",
						}}
						className="absolute z-[20] origin-bottom-right md:bottom-14 md:right-14 bottom-10 right-10 flex flex-col justify-end"
					>
						{/* Track Background (Neutral 400 with opacity) */}
						<motion.div
							className="absolute inset-0 bg-neutral-400 opacity-20"
							animate={{ opacity: phase === "transition" ? 0 : 0.2 }}
						/>

						{/* Progress Fill (White) */}
						<motion.div
							className="w-full bg-white relative z-10"
							initial={{ height: "0%" }}
							animate={{
								height: `${progress}%`,
								opacity: phase === "transition" ? 0 : 1,
							}}
							transition={{ ease: "linear", duration: 0.1 }}
						/>
					</motion.div>

					{/* Loading Status Text */}
					<motion.div
						initial={{ opacity: 0, x: -20 }}
						animate={{
							opacity: phase === "loading" ? 1 : 0,
							x: phase === "loading" ? 0 : -20,
						}}
						className="absolute bottom-10 right-20 md:bottom-14 md:right-24 z-[25] flex items-end justify-end h-[20vh]"
					>
						<p className="text-right text-xs md:text-sm font-mono tracking-widest text-neutral-400 uppercase w-64">
							<span className="block mb-2 text-[10px] text-neutral-600">
								Status
							</span>
							{loadingText}
						</p>
					</motion.div>

					{/* UI Layer (Counter & Text) - Fades out for Welcome */}
					<motion.div
						initial={{ opacity: 1 }}
						animate={{ opacity: phase === "loading" ? 1 : 0 }}
						transition={{ duration: 0.5 }}
						className="absolute inset-0 z-[30] p-10 md:p-14 flex flex-col justify-between"
					>
						<div className="text-xs font-medium uppercase tracking-[0.2em] text-neutral-500">
							System Boot please wait...
						</div>

						<div className="overflow-hidden">
							<span className="text-[12vw] md:text-[8vw] font-bold leading-none tracking-tighter text-white block">
								{progress}%
							</span>
						</div>
					</motion.div>
				</div>
			)}
		</AnimatePresence>
	);
}
