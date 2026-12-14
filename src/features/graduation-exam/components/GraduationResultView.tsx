import { Link } from "@tanstack/react-router";
import {
	Award,
	BookOpen,
	CheckCircle2,
	Clock,
	MinusCircle,
	RotateCcw,
	XCircle,
} from "lucide-react";
import { useMemo, useState } from "react";
import type {
	GraduationAnswersState,
	GraduationExamData,
	GraduationExamResult,
	GraduationQuestion,
} from "@/features/graduation-exam/types";
import { RichMathContent } from "@/shared/components/RichMathContent";
import { Badge } from "@/shared/components/ui/badge";
import { Button } from "@/shared/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/components/ui/card";
import { cn } from "@/shared/lib/utils";

interface GraduationResultViewProps {
	exam: GraduationExamData;
	candidateName: string;
	answers: GraduationAnswersState;
	result: GraduationExamResult;
	onRestart: () => void;
}

type ReviewFilter = "all" | "wrong" | "correct" | "unanswered";

function formatDuration(seconds: number): string {
	const mins = Math.floor(seconds / 60);
	const secs = seconds % 60;
	return `${mins} phút ${secs.toString().padStart(2, "0")} giây`;
}

function renderCorrectAnswerSummary(q: GraduationQuestion): string {
	if (q.type === "MC") return `Đáp án ${q.correctOption ?? "?"}`;
	if (q.type === "TF") {
		const parts = (q.statements ?? []).map(
			(s) => `${s.key}: ${s.isCorrect ? "Đúng" : "Sai"}`,
		);
		return parts.join(" • ");
	}
	return (q.correctAnswers ?? []).join(" / ");
}

function renderUserAnswerSummary(
	q: GraduationQuestion,
	answers: GraduationAnswersState,
): string {
	if (q.type === "MC") {
		const val = answers.mc[q.id];
		return val ? `Chọn ${val}` : "Chưa trả lời";
	}
	if (q.type === "TF") {
		const tf = answers.tf[q.id];
		if (!tf) return "Chưa trả lời";
		const parts = (q.statements ?? []).map((s) => {
			const v = tf[s.key];
			return `${s.key}: ${typeof v === "boolean" ? (v ? "Đúng" : "Sai") : "—"}`;
		});
		return parts.join(" • ");
	}
	const val = (answers.sa[q.id] ?? "").trim();
	return val || "Chưa trả lời";
}

export const GraduationResultView = ({
	exam,
	candidateName,
	answers,
	result,
	onRestart,
}: GraduationResultViewProps) => {
	const [filter, setFilter] = useState<ReviewFilter>("all");
	const [openSolutions, setOpenSolutions] = useState<Record<string, boolean>>({});

	const filteredQuestions = useMemo(() => {
		return exam.questions.filter((q) => {
			const g = result.questionGrades[q.id];
			if (!g) return true;
			if (filter === "wrong") return g.status === "wrong" || g.status === "partial";
			if (filter === "correct") return g.status === "correct";
			if (filter === "unanswered") return g.status === "unanswered";
			return true;
		});
	}, [exam.questions, filter, result.questionGrades]);

	return (
		<div className="container mx-auto max-w-5xl space-y-6 px-4 py-6 md:px-8 md:py-10">
			{/* Score Hero Summary */}
			<Card className="overflow-hidden rounded-3xl border border-border/80 bg-card shadow-sm">
				<div className="border-b border-border/60 bg-primary/8 px-6 py-6 sm:px-8">
					<div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
						<div className="space-y-1.5">
							<Badge variant="outline" className="bg-background font-semibold">
								{exam.subject} • Năm {exam.year}
								{exam.examCode ? ` • Mã đề ${exam.examCode}` : ""}
							</Badge>
							<h1 className="font-display text-2xl font-extrabold text-foreground sm:text-3xl">
								Kết quả bài thi thử tốt nghiệp THPT
							</h1>
							<p className="text-sm text-muted-foreground">
								Thí sinh: <strong className="text-foreground">{candidateName}</strong>{" "}
								• {exam.title}
							</p>
						</div>

						<div className="flex shrink-0 items-center gap-4 rounded-2xl border border-primary/30 bg-card px-5 py-4 shadow-2xs">
							<Award className="size-8 text-primary" />
							<div>
								<p className="text-xs font-semibold text-muted-foreground">
									Điểm quy đổi (Thang 10)
								</p>
								<p className="font-display text-3xl font-extrabold text-primary sm:text-4xl">
									{result.score10.toFixed(2)}
									<span className="text-base font-bold text-muted-foreground">
										/10
									</span>
								</p>
							</div>
						</div>
					</div>
				</div>

				<CardContent className="space-y-6 p-6 sm:p-8">
					{/* Quick Metrics */}
					<div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
						<div className="rounded-2xl border border-border/70 bg-muted/30 p-3.5">
							<p className="text-xs text-muted-foreground">Đạt trọn điểm</p>
							<p className="mt-1 font-display text-xl font-extrabold text-emerald-700">
								{result.correctCount}/{result.totalQuestions} câu
							</p>
						</div>
						<div className="rounded-2xl border border-border/70 bg-muted/30 p-3.5">
							<p className="text-xs text-muted-foreground">Đúng một phần (Đ/S)</p>
							<p className="mt-1 font-display text-xl font-extrabold text-amber-700">
								{result.partialCount} câu
							</p>
						</div>
						<div className="rounded-2xl border border-border/70 bg-muted/30 p-3.5">
							<p className="text-xs text-muted-foreground">Sai / Chưa làm</p>
							<p className="mt-1 font-display text-xl font-extrabold text-rose-700">
								{result.wrongCount} sai / {result.unansweredCount} trống
							</p>
						</div>
						<div className="rounded-2xl border border-border/70 bg-muted/30 p-3.5">
							<p className="text-xs text-muted-foreground">Thời gian làm bài</p>
							<p className="mt-1 flex items-center gap-1.5 font-display text-sm font-bold text-foreground sm:text-base">
								<Clock className="size-4 text-primary" />
								<span>{formatDuration(result.elapsedSeconds)}</span>
							</p>
						</div>
					</div>

					{/* Part Breakdown */}
					<div className="grid gap-3 md:grid-cols-3">
						{result.partBreakdown.map((part) => (
							<div
								key={part.type}
								className="rounded-2xl border border-border/80 bg-background p-4"
							>
								<p className="font-display text-xs font-bold text-muted-foreground uppercase">
									{part.label}
								</p>
								<div className="mt-2 flex items-baseline justify-between">
									<span className="font-display text-2xl font-extrabold text-foreground">
										{part.earnedPoints}
										<span className="text-sm font-semibold text-muted-foreground">
											/{part.maxPoints} đ
										</span>
									</span>
									<span className="text-xs font-semibold text-muted-foreground">
										{part.correctCount}/{part.totalCount} câu trọn vẹn
									</span>
								</div>
							</div>
						))}
					</div>

					{/* Readiness Note & Actions */}
					<div className="flex flex-col justify-between gap-4 rounded-2xl border border-border/70 bg-muted/35 p-4 sm:flex-row sm:items-center">
						<div>
							<p className="font-display text-sm font-bold text-foreground">
								Đánh giá: {result.readinessLabel}
							</p>
							{result.rawMaxPoints !== 10 && (
								<p className="mt-0.5 text-xs text-muted-foreground">
									Điểm thô: {result.rawEarnedPoints}/{result.rawMaxPoints} (được
									quy đổi tuyến tính về thang điểm 10,00).
								</p>
							)}
						</div>
						<div className="flex flex-wrap gap-2">
							<Button
								type="button"
								variant="outline"
								onClick={onRestart}
								className="min-h-11 gap-1.5 rounded-xl font-semibold"
							>
								<RotateCcw className="size-4" />
								<span>Làm lại đề này</span>
							</Button>
							<Button asChild className="min-h-11 gap-1.5 rounded-xl font-bold">
								<Link to="/practice">
									<BookOpen className="size-4" />
									<span>Chọn đề môn khác</span>
								</Link>
							</Button>
						</div>
					</div>
				</CardContent>
			</Card>

			{/* Detailed Question Review */}
			<Card className="rounded-3xl border border-border/80 bg-card shadow-xs">
				<CardHeader className="border-b border-border/60 px-6 py-5">
					<div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
						<CardTitle className="font-display text-lg sm:text-xl">
							Chi tiết đáp án & Lời giải từng câu
						</CardTitle>
						<div className="flex flex-wrap gap-1.5">
							{(
								[
									{ id: "all", label: `Tất cả (${result.totalQuestions})` },
									{
										id: "wrong",
										label: `Cần xem lại (${result.wrongCount + result.partialCount})`,
									},
									{ id: "correct", label: `Đúng (${result.correctCount})` },
									{ id: "unanswered", label: `Bỏ trống (${result.unansweredCount})` },
								] as const
							).map((tab) => (
								<Button
									key={tab.id}
									type="button"
									size="sm"
									variant={filter === tab.id ? "default" : "outline"}
									onClick={() => setFilter(tab.id)}
									className="min-h-9 rounded-full text-xs font-semibold"
								>
									{tab.label}
								</Button>
							))}
						</div>
					</div>
				</CardHeader>

				<CardContent className="divide-y divide-border/70 p-0">
					{filteredQuestions.map((q) => {
						const grade = result.questionGrades[q.id];
						const isCorrect = grade?.status === "correct";
						const isPartial = grade?.status === "partial";
						const isUnanswered = grade?.status === "unanswered";
						const showSol = Boolean(openSolutions[q.id]);

						return (
							<div key={q.id} className="space-y-3 px-6 py-5">
								<div className="flex flex-wrap items-center justify-between gap-2">
									<div className="flex items-center gap-2">
										<span className="font-display text-sm font-extrabold text-foreground">
											Câu {q.number}
										</span>
										<Badge variant="outline" className="text-[11px]">
											{q.type}
										</Badge>
									</div>

									<div className="flex items-center gap-2 text-xs font-bold">
										{isCorrect && (
											<span className="inline-flex items-center gap-1 text-emerald-700">
												<CheckCircle2 className="size-4" />+{grade.earnedPoints}đ
											</span>
										)}
										{isPartial && (
											<span className="inline-flex items-center gap-1 text-amber-700">
												<CheckCircle2 className="size-4" />+{grade.earnedPoints}/
												{grade.maxPoints}đ ({grade.tfCorrectStatements}/4 ý)
											</span>
										)}
										{grade?.status === "wrong" && (
											<span className="inline-flex items-center gap-1 text-rose-700">
												<XCircle className="size-4" />
												Sai (0đ)
											</span>
										)}
										{isUnanswered && (
											<span className="inline-flex items-center gap-1 text-muted-foreground">
												<MinusCircle className="size-4" />
												Chưa trả lời (0đ)
											</span>
										)}
									</div>
								</div>

								<div className="text-sm">
									<RichMathContent content={q.content} />
								</div>

								{q.type === "MC" && q.options && (
									<div className="grid gap-1.5 sm:grid-cols-2">
										{q.options.map((opt) => {
											const picked = answers.mc[q.id] === opt.key;
											const right = q.correctOption === opt.key;
											return (
												<div
													key={opt.key}
													className={cn(
														"flex items-start gap-2 rounded-xl border px-3 py-2 text-xs",
														right
															? "border-emerald-500/60 bg-emerald-500/10"
															: picked
																? "border-rose-500/60 bg-rose-500/10"
																: "border-border/60 bg-background",
													)}
												>
													<span className="font-display font-bold">{opt.key}.</span>
													<div className="min-w-0 flex-1">
														<RichMathContent content={opt.content} />
													</div>
												</div>
											);
										})}
									</div>
								)}

								<div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-muted/40 px-3.5 py-2.5 text-xs">
									<div>
										<span className="text-muted-foreground">Bài làm: </span>
										<strong className="text-foreground">
											{renderUserAnswerSummary(q, answers)}
										</strong>
										<span className="mx-2 text-muted-foreground">•</span>
										<span className="text-muted-foreground">Đáp án chuẩn: </span>
										<strong className="text-emerald-700">
											{renderCorrectAnswerSummary(q)}
										</strong>
									</div>
									{q.solution && (
										<Button
											type="button"
											size="sm"
											variant="ghost"
											onClick={() =>
												setOpenSolutions((prev) => ({
													...prev,
													[q.id]: !prev[q.id],
												}))
											}
											className="h-8 text-xs font-semibold text-primary"
										>
											{showSol ? "Ẩn lời giải" : "Xem lời giải chi tiết"}
										</Button>
									)}
								</div>

								{showSol && q.solution && (
									<div className="rounded-xl border border-primary/25 bg-primary/5 p-4 text-sm">
										<p className="mb-1.5 font-display text-xs font-bold tracking-wide text-primary uppercase">
											Lời giải tham khảo
										</p>
										<RichMathContent content={q.solution} />
									</div>
								)}
							</div>
						);
					})}
					{filteredQuestions.length === 0 && (
						<div className="p-8 text-center text-sm text-muted-foreground">
							Không có câu hỏi nào trong mục lọc này.
						</div>
					)}
				</CardContent>
			</Card>
		</div>
	);
};
