import { Clock, ShieldCheck } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/shared/lib/utils";

interface CBTMockupFrameProps {
	headerTitle: string;
	timerText?: string;
	children: ReactNode;
	sidebar?: ReactNode;
	className?: string;
}

export const CBTMockupFrame = ({
	headerTitle,
	timerText = "--:--",
	children,
	sidebar,
	className,
}: CBTMockupFrameProps) => (
	<div
		className={cn(
			"overflow-hidden rounded-2xl border border-slate-200/90 bg-slate-50 shadow-sm",
			className,
		)}
	>
		{/* Soft simulated browser chrome */}
		<div className="flex items-center justify-between gap-2 border-b border-slate-200 bg-slate-100/90 px-3 py-1 text-[10px] text-slate-500">
			<div className="flex items-center gap-1.5">
				<span className="size-2 rounded-full bg-rose-400/80" />
				<span className="size-2 rounded-full bg-amber-400/80" />
				<span className="size-2 rounded-full bg-emerald-400/80" />
			</div>
			<div className="flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 font-mono text-[10px] text-slate-600 shadow-2xs">
				<ShieldCheck className="size-3 text-emerald-600" />
				<span className="truncate">cbt-sim.edu.vn</span>
			</div>
			<span className="hidden sm:inline text-[10px] font-medium text-slate-400">
				Mô phỏng
			</span>
		</div>

		{/* Charcoal-Slate CBT System Header */}
		<div className="flex flex-wrap items-center justify-between gap-2 bg-slate-800 px-3.5 py-2.5 text-white sm:px-5">
			<span className="font-display text-xs font-bold tracking-wide uppercase sm:text-sm">
				{headerTitle}
			</span>
			<span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 font-mono text-xs font-bold text-slate-800 shadow-xs">
				<Clock className="size-3.5 text-slate-800" />
				<span>{timerText}</span>
			</span>
		</div>

		{/* Workspace Body */}
		<div className="p-3 sm:p-4">
			{sidebar ? (
				<div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_188px] md:items-stretch">
					<div className="rounded-xl border border-slate-200/90 bg-white p-3.5 shadow-2xs sm:p-4">
						{children}
					</div>
					<div className="rounded-xl border border-slate-200/90 bg-white p-3 shadow-2xs">
						{sidebar}
					</div>
				</div>
			) : (
				<div className="rounded-xl border border-slate-200/90 bg-white p-4 shadow-2xs sm:p-5">
					{children}
				</div>
			)}
		</div>

		{/* Standard Simulation Disclaimer */}
		<div className="border-t border-slate-200/80 bg-slate-100/70 px-3 py-1.5 text-center text-[11px] font-medium text-slate-500">
			GIAO DIỆN CBT MÔ PHỎNG • Không phải giao diện chính thức của một kỳ thi cụ thể
		</div>
	</div>
);

interface MiniQuestionSidebarProps {
	current?: number;
	answered?: number[];
	flagged?: number[];
	highlightedTarget?: number;
}

export const MiniQuestionSidebar = ({
	current,
	answered = [],
	flagged = [],
	highlightedTarget,
}: MiniQuestionSidebarProps) => {
	const answeredSet = new Set(answered);
	const flaggedSet = new Set(flagged);

	return (
		<div className="flex h-full flex-col justify-between gap-3">
			<div>
				<p className="mb-2.5 font-display text-[11px] font-bold tracking-wide text-slate-800 uppercase">
					Danh sách câu
				</p>
				<div className="grid grid-cols-5 gap-1.5">
					{Array.from({ length: 10 }, (_, idx) => idx + 1).map((num) => {
						const isCurrent = num === current;
						const isFlagged = flaggedSet.has(num);
						const isAnswered = answeredSet.has(num);
						const isHighlighted = num === highlightedTarget;

						return (
							<div
								key={num}
								className={cn(
									"relative flex h-7 items-center justify-center rounded-md border text-[11px] font-semibold transition-all",
									isCurrent
										? "border-slate-700 bg-slate-100 text-slate-900 ring-2 ring-slate-400/40"
										: isFlagged
											? "border-amber-400 bg-amber-50 text-amber-800"
											: isAnswered
												? "border-emerald-500 bg-emerald-50 text-emerald-800"
												: "border-slate-200 bg-slate-50 text-slate-600",
									isHighlighted &&
										"ring-2 ring-rose-500 ring-offset-1 border-rose-500 bg-rose-50 text-rose-700 font-bold",
								)}
							>
								{num}
							</div>
						);
					})}
				</div>
			</div>

			<div className="space-y-1 border-t border-slate-100 pt-2 text-[10px] text-slate-500">
				<div className="flex items-center gap-1.5">
					<span className="size-2 rounded-full bg-emerald-500" />
					<span>Đã trả lời</span>
				</div>
				<div className="flex items-center gap-1.5">
					<span className="size-2 rounded-full bg-amber-500" />
					<span>Đánh dấu xem lại</span>
				</div>
				<div className="flex items-center gap-1.5">
					<span className="size-2 rounded-full border border-slate-400 bg-white" />
					<span>Chưa trả lời</span>
				</div>
			</div>
		</div>
	);
};

interface CBTVariantTwoFrameProps {
	leftTitle?: string;
	timeRemainingText: string;
	children: ReactNode;
}

export const CBTVariantTwoFrame = ({
	leftTitle = "CBT-READY – ĐỢT 2",
	timeRemainingText,
	children,
}: CBTVariantTwoFrameProps) => (
	<div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
		<div className="flex flex-wrap items-center justify-between gap-2 bg-slate-700 px-4 py-2.5 text-white">
			<span className="font-display text-xs font-bold tracking-wide uppercase sm:text-sm">
				{leftTitle}
			</span>
			<span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-0.5 font-mono text-xs font-semibold text-white">
				<Clock className="size-3.5" />
				<span>Thời gian còn lại: {timeRemainingText}</span>
			</span>
		</div>
		<div className="p-4 sm:p-5">{children}</div>
		<div className="border-t border-slate-100 bg-slate-50 px-3 py-1.5 text-center text-[11px] font-medium text-slate-500">
			MẪU GIAO DIỆN ĐỢT 2 (MÔ PHỎNG) • Không phải kỳ thi chính thức
		</div>
	</div>
);
