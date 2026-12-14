import {
	Clock,
	Columns2,
	LayoutGrid,
	LifeBuoy,
	MoreVertical,
	RefreshCw,
	Send,
	WifiOff,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type {
	CBTLayoutVariant,
	CBTSessionProfile,
} from "@/features/cbt-ready/types";
import type { ExamConnectionState } from "@/features/exam/hooks/useExamConnectionMonitor";
import { Badge } from "@/shared/components/ui/badge";
import { Button } from "@/shared/components/ui/button";
import { cn } from "@/shared/lib/utils";

interface CBTTestHeaderProps {
	profile: CBTSessionProfile;
	partLabel: string;
	timeLeftSeconds: number;
	answeredCount: number;
	totalQuestions: number;
	layoutVariant: CBTLayoutVariant;
	isSimulatedOffline: boolean;
	connectionState: ExamConnectionState;
	onToggleSimulatedOffline: () => void;
	onToggleLayoutVariant: () => void;
	onOpenSupport: () => void;
	onOpenMobileNavigator: () => void;
	onOpenSubmitReview: () => void;
}

function formatClock(totalSeconds: number): string {
	const safe = Math.max(0, totalSeconds);
	const mins = Math.floor(safe / 60);
	const secs = safe % 60;
	return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export const CBTTestHeader = ({
	profile,
	partLabel,
	timeLeftSeconds,
	answeredCount,
	totalQuestions,
	layoutVariant,
	isSimulatedOffline,
	connectionState,
	onToggleSimulatedOffline,
	onToggleLayoutVariant,
	onOpenSupport,
	onOpenMobileNavigator,
	onOpenSubmitReview,
}: CBTTestHeaderProps) => {
	const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
	const menuRef = useRef<HTMLDivElement | null>(null);

	useEffect(() => {
		if (!mobileMenuOpen) return;

		const handlePointerDown = (event: PointerEvent) => {
			if (!menuRef.current?.contains(event.target as Node)) {
				setMobileMenuOpen(false);
			}
		};

		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape") {
				setMobileMenuOpen(false);
			}
		};

		document.addEventListener("pointerdown", handlePointerDown);
		window.addEventListener("keydown", handleKeyDown);
		return () => {
			document.removeEventListener("pointerdown", handlePointerDown);
			window.removeEventListener("keydown", handleKeyDown);
		};
	}, [mobileMenuOpen]);

	const isLowTime = timeLeftSeconds > 0 && timeLeftSeconds <= 180;
	const isCriticalTime = timeLeftSeconds > 0 && timeLeftSeconds <= 60;
	const isOffline =
		!connectionState.isOnline || connectionState.syncStatus === "offline";

	return (
		<>
			<header
				role="banner"
				className="fixed inset-x-0 top-0 z-40 border-b border-border/80 bg-card/95 backdrop-blur-md"
			>
				<div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-2 px-3 sm:h-16 md:px-6">
					{/* Left: Compact identity (sm+) & Integrated Timer+Status Pill */}
					<div className="flex min-w-0 items-center gap-2 sm:gap-3">
						<div className="hidden min-w-0 sm:block">
							<div className="flex items-center gap-1.5">
								<span className="font-display text-sm font-extrabold text-foreground md:text-base">
									CBT-Ready
								</span>
								<Badge variant="outline" className="font-mono text-[11px]">
									{profile.candidateCode}
								</Badge>
								<Badge
									variant="secondary"
									className="hidden text-[11px] font-semibold lg:inline-flex"
								>
									{partLabel}
								</Badge>
							</div>
						</div>

						{/* Timer + Status Dot Pill (always single-line, compact on mobile) */}
						<div
							aria-live="polite"
							title={
								isOffline
									? "Đang ngoại tuyến (đã lưu trên máy)"
									: "Đã lưu cục bộ"
							}
							className={cn(
								"inline-flex shrink-0 items-center gap-1.5 rounded-xl border px-2.5 py-1.5 font-mono text-xs font-extrabold sm:px-3 sm:text-sm",
								isOffline
									? "border-destructive/40 bg-destructive/10 text-destructive"
									: isCriticalTime
										? "animate-pulse border-destructive bg-destructive/10 text-destructive"
										: isLowTime
											? "border-amber-400 bg-amber-50 text-amber-800"
											: "border-border/80 bg-background text-foreground",
							)}
						>
							<span
								aria-hidden="true"
								className={cn(
									"size-2 shrink-0 rounded-full",
									isOffline ? "animate-pulse bg-destructive" : "bg-emerald-500",
								)}
							/>
							<Clock className="size-3.5 shrink-0 sm:size-4" />
							<span>{formatClock(timeLeftSeconds)}</span>
						</div>

						<span className="hidden text-xs font-medium text-muted-foreground lg:inline">
							{answeredCount}/{totalQuestions} câu
						</span>
					</div>

					{/* Right: Desktop Toolbar (md+) + Clean Single-Row Mobile Actions (< md) */}
					<div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
						{profile.mode === "adaptive" && (
							<div className="hidden items-center gap-1.5 md:flex">
								<Button
									type="button"
									size="sm"
									variant={isSimulatedOffline ? "destructive" : "outline"}
									onClick={onToggleSimulatedOffline}
									aria-label={
										isSimulatedOffline
											? "Khôi phục kết nối"
											: "Giả lập mất mạng"
									}
									className="min-h-10 gap-1.5 text-xs font-semibold"
								>
									<WifiOff className="size-3.5" />
									<span>
										{isSimulatedOffline ? "Đang mất mạng" : "Giả lập mất mạng"}
									</span>
								</Button>

								<Button
									type="button"
									size="sm"
									variant={layoutVariant === "B" ? "secondary" : "outline"}
									onClick={onToggleLayoutVariant}
									aria-label={`Đổi bố cục giao diện, hiện tại là bố cục ${layoutVariant}`}
									className="min-h-10 gap-1.5 text-xs font-semibold"
								>
									<Columns2 className="size-3.5" />
									<span>Bố cục {layoutVariant}</span>
								</Button>
							</div>
						)}

						<Button
							type="button"
							size="sm"
							variant="outline"
							onClick={onOpenSupport}
							aria-label="Báo sự cố / Hỗ trợ"
							className="hidden min-h-10 gap-1.5 text-xs font-semibold md:inline-flex"
						>
							<LifeBuoy className="size-3.5 text-primary" />
							<span>Báo sự cố / Hỗ trợ</span>
						</Button>

						{/* Mobile Navigator Trigger */}
						<Button
							type="button"
							size="sm"
							variant="outline"
							onClick={onOpenMobileNavigator}
							aria-label={`Mở danh sách câu hỏi (${answeredCount}/${totalQuestions})`}
							className="min-h-10 gap-1.5 rounded-xl px-2.5 text-xs font-semibold lg:hidden"
						>
							<LayoutGrid className="size-3.5 shrink-0" />
							<span>
								{answeredCount}/{totalQuestions}
							</span>
						</Button>

						<Button
							type="button"
							size="sm"
							onClick={onOpenSubmitReview}
							className="min-h-10 gap-1.5 rounded-xl px-3 text-xs font-bold shadow-2xs sm:px-4 sm:text-sm"
						>
							<Send className="size-3.5 shrink-0" />
							<span>Nộp bài</span>
						</Button>

						{/* Mobile Overflow Menu (Support & Adaptive Simulation Tools) */}
						<div ref={menuRef} className="relative md:hidden">
							<Button
								type="button"
								size="icon"
								variant="outline"
								aria-label="Công cụ và hỗ trợ"
								aria-haspopup="menu"
								aria-expanded={mobileMenuOpen}
								onClick={() => setMobileMenuOpen((prev) => !prev)}
								className="size-10 rounded-xl"
							>
								<MoreVertical className="size-4" />
							</Button>

							{mobileMenuOpen && (
								<div
									role="menu"
									aria-label="Công cụ và hỗ trợ"
									className="absolute top-full right-0 z-50 mt-2 w-60 rounded-2xl border border-border/80 bg-card p-1.5 shadow-lg"
								>
									<button
										type="button"
										role="menuitem"
										onClick={() => {
											setMobileMenuOpen(false);
											onOpenSupport();
										}}
										className="flex min-h-11 w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-sm font-medium text-foreground transition-colors hover:bg-muted/70"
									>
										<LifeBuoy className="size-4 shrink-0 text-primary" />
										<span>Báo sự cố / Hỗ trợ</span>
									</button>

									{profile.mode === "adaptive" && (
										<>
											<div
												role="separator"
												className="my-1 h-px bg-border/70"
											/>
											<button
												type="button"
												role="menuitem"
												onClick={() => {
													setMobileMenuOpen(false);
													onToggleSimulatedOffline();
												}}
												className="flex min-h-11 w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-sm font-medium text-foreground transition-colors hover:bg-muted/70"
											>
												{isSimulatedOffline ? (
													<>
														<RefreshCw className="size-4 shrink-0 text-emerald-600" />
														<span>Khôi phục kết nối mạng</span>
													</>
												) : (
													<>
														<WifiOff className="size-4 shrink-0 text-destructive" />
														<span>Giả lập mất kết nối</span>
													</>
												)}
											</button>

											<button
												type="button"
												role="menuitem"
												onClick={() => {
													setMobileMenuOpen(false);
													onToggleLayoutVariant();
												}}
												className="flex min-h-11 w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-sm font-medium text-foreground transition-colors hover:bg-muted/70"
											>
												<Columns2 className="size-4 shrink-0 text-foreground" />
												<span>
													Đổi sang Bố cục {layoutVariant === "A" ? "B" : "A"}
												</span>
											</button>
										</>
									)}
								</div>
							)}
						</div>
					</div>
				</div>
			</header>
			<div aria-hidden="true" className="h-14 sm:h-16" />
		</>
	);
};
