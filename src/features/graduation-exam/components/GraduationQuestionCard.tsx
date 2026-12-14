import { BookOpenText, Check, ChevronDown, ChevronUp, Flag } from "lucide-react";
import { useState } from "react";
import type {
	GraduationAnswersState,
	GraduationPassage,
	GraduationQuestion,
	MCOptionKey,
	TFStatementKey,
} from "@/features/graduation-exam/types";
import { RichMathContent } from "@/shared/components/RichMathContent";
import { Badge } from "@/shared/components/ui/badge";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import { Label } from "@/shared/components/ui/label";
import { cn } from "@/shared/lib/utils";

interface GraduationQuestionCardProps {
	question: GraduationQuestion;
	passage?: GraduationPassage | null;
	totalQuestions: number;
	answers: GraduationAnswersState;
	isFlagged: boolean;
	onSelectMC: (questionId: string, option: MCOptionKey) => void;
	onSelectTF: (questionId: string, stmtKey: TFStatementKey, value: boolean) => void;
	onChangeSA: (questionId: string, value: string) => void;
	onToggleFlag: (questionId: string) => void;
}

const PART_BADGE: Record<GraduationQuestion["type"], { part: string; label: string }> = {
	MC: { part: "Phần I", label: "Trắc nghiệm 4 phương án" },
	TF: { part: "Phần II", label: "Đúng / Sai (4 ý)" },
	SA: { part: "Phần III", label: "Trả lời ngắn" },
};

export const GraduationQuestionCard = ({
	question,
	passage,
	totalQuestions,
	answers,
	isFlagged,
	onSelectMC,
	onSelectTF,
	onChangeSA,
	onToggleFlag,
}: GraduationQuestionCardProps) => {
	const [passageExpanded, setPassageExpanded] = useState(true);
	const badgeInfo = PART_BADGE[question.type];
	const selectedMC = answers.mc[question.id];
	const selectedTF = answers.tf[question.id] ?? {};
	const enteredSA = answers.sa[question.id] ?? "";

	return (
		<div className="space-y-4">
			{passage && (
				<div className="rounded-2xl border border-border/80 bg-muted/35 p-4 sm:p-5">
					<button
						type="button"
						onClick={() => setPassageExpanded((prev) => !prev)}
						className="flex w-full items-center justify-between gap-2 text-left"
					>
						<div className="flex items-center gap-2 font-display text-sm font-bold text-foreground">
							<BookOpenText className="size-4 text-primary" />
							<span>{passage.title || "Đoạn ngữ liệu đọc hiểu"}</span>
						</div>
						{passageExpanded ? (
							<ChevronUp className="size-4 text-muted-foreground" />
						) : (
							<ChevronDown className="size-4 text-muted-foreground" />
						)}
					</button>
					{passageExpanded && (
						<div className="mt-3 max-h-80 overflow-y-auto border-t border-border/60 pt-3 pr-1 text-sm leading-relaxed">
							<RichMathContent content={passage.content} />
						</div>
					)}
				</div>
			)}

			<article className="rounded-2xl border border-border/80 bg-card p-5 shadow-xs sm:p-6">
				{/* Question Metadata Header */}
				<div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-3.5">
					<div className="flex flex-wrap items-center gap-2">
						<span className="inline-flex items-center rounded-full bg-foreground px-3 py-1 font-display text-xs font-bold text-background">
							Câu {question.number} / {totalQuestions}
						</span>
						<Badge variant="secondary" className="font-semibold">
							{badgeInfo.part} • {badgeInfo.label}
						</Badge>
					</div>

					<Button
						type="button"
						variant={isFlagged ? "default" : "outline"}
						size="sm"
						onClick={() => onToggleFlag(question.id)}
						className={cn(
							"min-h-10 gap-1.5 rounded-xl font-semibold",
							isFlagged
								? "bg-amber-500 text-slate-950 hover:bg-amber-600"
								: "text-muted-foreground hover:text-foreground",
						)}
					>
						<Flag className="size-3.5" />
						<span>{isFlagged ? "Đã đánh dấu xem lại" : "Đánh dấu xem lại"}</span>
					</Button>
				</div>

				{/* Question Prompt */}
				<div className="mb-5 text-[15px] leading-relaxed sm:text-base">
					<RichMathContent content={question.content} />
				</div>

				{/* MC Options */}
				{question.type === "MC" && question.options && (
					<div className="space-y-2.5" role="radiogroup" aria-label={`Câu ${question.number}`}>
						{question.options.map((opt) => {
							const active = selectedMC === opt.key;
							return (
								<button
									key={opt.key}
									type="button"
									role="radio"
									aria-checked={active}
									onClick={() => onSelectMC(question.id, opt.key)}
									className={cn(
										"flex min-h-12 w-full items-start gap-3 rounded-xl border p-3.5 text-left transition-all",
										active
											? "border-primary bg-primary/10 shadow-2xs ring-2 ring-primary/25"
											: "border-border/80 bg-background hover:border-primary/45 hover:bg-muted/35",
									)}
								>
									<span
										className={cn(
											"mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full border font-display text-xs font-extrabold transition-colors",
											active
												? "border-primary bg-primary text-primary-foreground"
												: "border-border bg-card text-foreground",
										)}
									>
										{opt.key}
									</span>
									<div className="min-w-0 flex-1 text-sm sm:text-[15px]">
										<RichMathContent content={opt.content} />
									</div>
									{active && <Check className="mt-1 size-4 shrink-0 text-primary" />}
								</button>
							);
						})}
					</div>
				)}

				{/* TF 4 Statements */}
				{question.type === "TF" && question.statements && (
					<div className="space-y-3">
						<p className="text-xs text-muted-foreground">
							Chọn <strong>Đúng</strong> hoặc <strong>Sai</strong> cho từng ý a), b), c), d). Đúng 1 ý: 0,1đ • 2 ý: 0,25đ • 3 ý: 0,5đ • 4 ý: 1,0đ.
						</p>
						<div className="divide-y divide-border/70 rounded-xl border border-border/80 bg-background">
							{question.statements.map((stmt) => {
								const val = selectedTF[stmt.key];
								return (
									<div
										key={stmt.key}
										className="flex flex-col gap-3 p-3.5 sm:flex-row sm:items-center sm:justify-between"
									>
										<div className="flex min-w-0 flex-1 items-start gap-2.5 text-sm sm:text-[15px]">
											<span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-md bg-muted font-mono text-xs font-bold text-foreground">
												{stmt.key})
											</span>
											<div className="min-w-0 flex-1">
												<RichMathContent content={stmt.content} />
											</div>
										</div>

										<div className="flex shrink-0 items-center gap-2">
											<Button
												type="button"
												size="sm"
												variant={val === true ? "default" : "outline"}
												onClick={() => onSelectTF(question.id, stmt.key, true)}
												className={cn(
													"min-h-11 min-w-18 rounded-xl font-bold",
													val === true && "bg-emerald-600 text-white hover:bg-emerald-700",
												)}
											>
												Đúng
											</Button>
											<Button
												type="button"
												size="sm"
												variant={val === false ? "default" : "outline"}
												onClick={() => onSelectTF(question.id, stmt.key, false)}
												className={cn(
													"min-h-11 min-w-18 rounded-xl font-bold",
													val === false && "bg-rose-600 text-white hover:bg-rose-700",
												)}
											>
												Sai
											</Button>
										</div>
									</div>
								);
							})}
						</div>
					</div>
				)}

				{/* SA Short Answer */}
				{question.type === "SA" && (
					<div className="space-y-2.5 rounded-xl border border-border/80 bg-muted/25 p-4">
						<Label
							htmlFor={`sa-input-${question.id}`}
							className="font-display text-sm font-bold text-foreground"
						>
							Nhập kết quả trả lời ngắn (số nguyên hoặc số thập phân)
						</Label>
						<Input
							id={`sa-input-${question.id}`}
							type="text"
							inputMode="decimal"
							value={enteredSA}
							onChange={(e) => onChangeSA(question.id, e.target.value)}
							placeholder="Ví dụ: 7,35 hoặc -12"
							className="h-12 max-w-xs rounded-xl bg-background font-mono text-base font-bold"
						/>
						<p className="text-xs text-muted-foreground">
							Hệ thống chấp nhận cả dấu phẩy (<code>7,35</code>) và dấu chấm (<code>7.35</code>).
						</p>
					</div>
				)}
			</article>
		</div>
	);
};
