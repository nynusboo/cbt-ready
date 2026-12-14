import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Flag, Send, Sparkles } from "lucide-react";
import { useEffect } from "react";
import { CBTScenarioIllustration } from "@/features/cbt-ready/components/illustrations/CBTScenarioIllustration";
import type {
	CBTLayoutVariant,
	CBTOptionKey,
	CBTQuestion,
} from "@/features/cbt-ready/types";
import { Button } from "@/shared/components/ui/button";
import { Card, CardContent, CardHeader } from "@/shared/components/ui/card";
import { cn } from "@/shared/lib/utils";

interface CBTQuestionStageProps {
	question: CBTQuestion;
	totalQuestions: number;
	selectedOption?: CBTOptionKey;
	isFlagged: boolean;
	layoutVariant: CBTLayoutVariant;
	onSelectOption: (option: CBTOptionKey) => void;
	onToggleFlag: () => void;
	onPrevious: () => void;
	onNext: () => void;
	onOpenSubmitReview: () => void;
}

const KEY_TO_OPTION: Record<string, CBTOptionKey> = {
	"1": "A",
	"2": "B",
	"3": "C",
	"4": "D",
	a: "A",
	b: "B",
	c: "C",
	d: "D",
};

export const CBTQuestionStage = ({
	question,
	totalQuestions,
	selectedOption,
	isFlagged,
	layoutVariant,
	onSelectOption,
	onToggleFlag,
	onPrevious,
	onNext,
	onOpenSubmitReview,
}: CBTQuestionStageProps) => {
	const isFirst = question.number <= 1;
	const isLast = question.number >= totalQuestions;

	useEffect(() => {
		const handleKeyDown = (event: KeyboardEvent) => {
			const target = event.target as HTMLElement | null;
			if (
				target &&
				(target.tagName === "INPUT" ||
					target.tagName === "TEXTAREA" ||
					target.isContentEditable)
			) {
				return;
			}
			if (event.metaKey || event.ctrlKey || event.altKey) return;

			if (event.key === "ArrowLeft" && !isFirst) {
				event.preventDefault();
				onPrevious();
				return;
			}
			if (event.key === "ArrowRight" && !isLast) {
				event.preventDefault();
				onNext();
				return;
			}

			const mapped = KEY_TO_OPTION[event.key.toLowerCase()];
			if (mapped) {
				onSelectOption(mapped);
			}
		};

		window.addEventListener("keydown", handleKeyDown);
		return () => window.removeEventListener("keydown", handleKeyDown);
	}, [isFirst, isLast, onNext, onPrevious, onSelectOption]);

	const navButtons = (
		<div className="flex flex-wrap items-center justify-between gap-2">
			<Button
				type="button"
				variant="outline"
				disabled={isFirst}
				onClick={onPrevious}
				className="min-h-11 gap-1.5 rounded-xl font-semibold"
			>
				<ArrowLeft className="size-4" />
				<span>Câu trước</span>
			</Button>

			<div className="flex items-center gap-2">
				{!isLast ? (
					<Button
						type="button"
						onClick={onNext}
						className="min-h-11 gap-1.5 rounded-xl font-bold"
					>
						<span>Câu tiếp theo</span>
						<ArrowRight className="size-4" />
					</Button>
				) : (
					<Button
						type="button"
						onClick={onOpenSubmitReview}
						className="min-h-11 gap-1.5 rounded-xl font-bold shadow-xs"
					>
						<Send className="size-4" />
						<span>Rà soát & Nộp bài</span>
					</Button>
				)}
			</div>
		</div>
	);

	return (
		<motion.div
			key={question.id}
			initial={{ opacity: 0, y: 6 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.16, ease: "easeOut" }}
			className="min-w-0"
		>
			<Card className="min-w-0 gap-0 rounded-2xl border border-border/80 bg-card py-0 shadow-xs">
				<CardHeader className="space-y-3 border-b border-border/60 px-4 py-3.5 sm:px-6 sm:py-4">
					<div className="flex min-w-0 items-center justify-between gap-2">
						<div className="flex min-w-0 flex-1 items-center gap-2">
							<span className="inline-flex h-7 shrink-0 items-center rounded-lg bg-foreground px-2.5 font-display text-xs font-extrabold text-background">
								Câu {question.number}/{totalQuestions}
							</span>
							<span className="min-w-0 truncate text-xs font-medium text-muted-foreground">
								Tình huống {question.part} • {question.competencyTag}
							</span>
						</div>

						<Button
							type="button"
							variant={isFlagged ? "secondary" : "outline"}
							size="sm"
							onClick={onToggleFlag}
							aria-pressed={isFlagged}
							aria-label={isFlagged ? "Bỏ đánh dấu xem lại" : "Đánh dấu xem lại"}
							className={cn(
								"min-h-10 shrink-0 gap-1.5 rounded-xl px-2.5 text-xs font-semibold sm:px-3",
								isFlagged &&
									"border-amber-400 bg-amber-50 text-amber-900 hover:bg-amber-100",
							)}
						>
							<Flag className={cn("size-3.5", isFlagged && "fill-amber-500 text-amber-600")} />
							<span className="sm:hidden">{isFlagged ? "Đã gắn cờ" : "Đánh dấu"}</span>
							<span className="hidden sm:inline">
								{isFlagged ? "Đã đánh dấu xem lại" : "Đánh dấu để xem lại"}
							</span>
						</Button>
					</div>

					{layoutVariant === "B" && (
						<div className="space-y-2.5 rounded-xl border border-border/80 bg-muted/45 p-3">
							<p className="inline-flex items-center gap-1.5 text-xs font-semibold text-foreground">
								<Sparkles className="size-3.5 shrink-0 text-primary" />
								<span>Bố cục B: Nút điều hướng đặt phía trên</span>
							</p>
							{navButtons}
						</div>
					)}
				</CardHeader>

				<CardContent className="space-y-5 px-4 pt-4 pb-5 sm:px-6 sm:pt-5">
					<h2 className="font-display text-base leading-relaxed font-bold text-foreground sm:text-lg">
						{question.prompt}
					</h2>

					{question.illustrationId && (
						<CBTScenarioIllustration illustrationId={question.illustrationId} />
					)}

					<div
						role="radiogroup"
						aria-label={`Chọn đáp án cho câu ${question.number}`}
						className="space-y-2.5"
					>
						{question.options.map((option) => {
							const isSelected = selectedOption === option.key;
							return (
								<button
									key={option.key}
									type="button"
									role="radio"
									aria-checked={isSelected}
									onClick={() => onSelectOption(option.key)}
									className={cn(
										"flex w-full min-h-[52px] items-start gap-3 rounded-2xl border p-3.5 text-left transition-all sm:items-center",
										isSelected
											? "border-primary bg-primary/10 ring-2 ring-primary/25 shadow-2xs"
											: "border-border bg-background hover:border-primary/40 hover:bg-muted/40",
									)}
								>
									<span
										className={cn(
											"flex size-8 shrink-0 items-center justify-center rounded-full border font-display text-sm font-extrabold transition-colors",
											isSelected
												? "border-primary bg-primary text-primary-foreground"
												: "border-border bg-muted/60 text-foreground",
										)}
									>
										{option.key}
									</span>
									<span className="flex-1 text-sm leading-relaxed font-medium text-foreground sm:text-base">
										{option.text}
									</span>
								</button>
							);
						})}
					</div>

					{layoutVariant === "A" && (
						<div className="border-t border-border/70 pt-4">{navButtons}</div>
					)}

					<p className="hidden text-[11px] text-muted-foreground md:block">
						Mẹo thao tác nhanh: Dùng phím <strong>A / B / C / D</strong> (hoặc{" "}
						<strong>1–4</strong>) để chọn đáp án và mũi tên <strong>← / →</strong>{" "}
						để chuyển câu.
					</p>
				</CardContent>
			</Card>
		</motion.div>
	);
};
