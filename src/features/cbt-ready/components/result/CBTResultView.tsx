import { Link } from "@tanstack/react-router";
import {
	Award,
	BookOpen,
	CheckCircle2,
	Image as ImageIcon,
	LogOut,
	RotateCcw,
	XCircle,
} from "lucide-react";
import { useMemo, useState } from "react";
import { CBTScenarioIllustration } from "@/features/cbt-ready/components/illustrations/CBTScenarioIllustration";
import { CBT_WORD_QUESTIONS } from "@/features/cbt-ready/data/cbt-word-questions";
import type {
	CBTOptionKey,
	CBTResultSummary,
	CBTSessionProfile,
} from "@/features/cbt-ready/types";
import {
	AlertDialog,
	AlertDialogAction,
	AlertDialogCancel,
	AlertDialogContent,
	AlertDialogDescription,
	AlertDialogFooter,
	AlertDialogHeader,
	AlertDialogTitle,
	AlertDialogTrigger,
} from "@/shared/components/ui/alert-dialog";
import { Badge } from "@/shared/components/ui/badge";
import { Button } from "@/shared/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/components/ui/card";
import { Progress } from "@/shared/components/ui/progress";
import { cn } from "@/shared/lib/utils";

interface CBTResultViewProps {
	profile: CBTSessionProfile;
	answers: Record<string, CBTOptionKey>;
	summary: CBTResultSummary;
	onRestart: () => void;
	onEndSessionLogout: () => void;
}

type ReviewFilter = "all" | "wrong" | "correct";

function formatDuration(seconds: number): string {
	const mins = Math.floor(seconds / 60);
	const secs = seconds % 60;
	return `${mins}p ${String(secs).padStart(2, "0")}s`;
}

export const CBTResultView = ({
	profile,
	answers,
	summary,
	onRestart,
	onEndSessionLogout,
}: CBTResultViewProps) => {
	const [filter, setFilter] = useState<ReviewFilter>("all");
	const [expandedIllustrations, setExpandedIllustrations] = useState<
		Record<string, boolean>
	>({});

	const filteredQuestions = useMemo(() => {
		return CBT_WORD_QUESTIONS.filter((question) => {
			const isCorrect = answers[question.id] === question.correctOption;
			if (filter === "wrong") return !isCorrect;
			if (filter === "correct") return isCorrect;
			return true;
		});
	}, [answers, filter]);

	const toggleIllustration = (questionId: string) => {
		setExpandedIllustrations((prev) => ({
			...prev,
			[questionId]: !prev[questionId],
		}));
	};

	const wrongCount = summary.totalQuestions - summary.totalCorrect;

	return (
		<div className="min-h-screen bg-background px-4 py-6 sm:py-10">
			<div className="mx-auto max-w-5xl space-y-6">
				{/* Score Hero Card */}
				<div className="animate-fade-up">
					<Card className="gap-0 overflow-hidden rounded-2xl border border-border/80 bg-card py-0 shadow-2xs">
						<div className="border-b border-border/70 px-5 py-4 sm:px-7">
							<h1 className="font-display text-lg font-extrabold text-foreground sm:text-2xl">
								Kết quả CBT-Ready
							</h1>
							<p className="mt-0.5 text-xs font-medium text-muted-foreground">
								Thí sinh: <strong className="text-foreground">{profile.candidateCode}</strong>
							</p>
						</div>

						<CardContent className="space-y-5 p-5 sm:p-7">
							<div className="grid gap-6 md:grid-cols-[210px_minmax(0,1fr)] md:items-center">
								<div className="flex flex-col items-center justify-center rounded-2xl border border-primary/25 bg-primary/[0.06] p-5 text-center">
									<Award className="mb-1 size-7 text-primary" />
									<p className="font-display text-4xl font-extrabold text-foreground">
										{summary.totalCorrect}/{summary.totalQuestions}
									</p>
									<p className="mt-1 text-xs font-bold text-primary">
										{summary.score10}/10 ({summary.percentage}%)
									</p>
									<p className="mt-1 text-[11px] text-muted-foreground">
										{formatDuration(summary.elapsedSeconds)}
									</p>
								</div>

								<div className="space-y-4">
									<div>
										<Badge
											variant={
												summary.readinessTone === "high"
													? "default"
													: "secondary"
											}
											className="mb-2"
										>
											{summary.readinessLabel}
										</Badge>
										<p className="text-sm leading-relaxed text-muted-foreground">
											{summary.recommendation}
										</p>
									</div>

									{/* Part N1 & N4 Breakdown */}
									<div className="grid gap-3 sm:grid-cols-2">
										{summary.partBreakdown.map((part) => (
											<div
												key={part.part}
												className="rounded-xl border border-border/80 bg-background/70 p-3.5"
											>
												<div className="flex items-center justify-between gap-2 text-xs font-bold">
													<span>{part.title}</span>
													<span className="font-mono text-primary">
														{part.correctCount}/{part.totalCount} ({part.percentage}%)
													</span>
												</div>
												<Progress value={part.percentage} className="mt-2 h-2" />
											</div>
										))}
									</div>
								</div>
							</div>

							{/* Unified Compact Action Bar */}
							<div className="flex flex-col gap-2.5 rounded-2xl border border-border/80 bg-muted/35 p-3.5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
								<div className="flex flex-wrap gap-2">
									<Button
										asChild
										variant="outline"
										className="min-h-11 gap-1.5 rounded-xl border-primary/35 bg-card font-bold text-foreground hover:bg-primary/10"
									>
										<Link to="/practice">
											<BookOpen className="size-4 text-primary" />
											<span>Luyện đề thật</span>
										</Link>
									</Button>

									<Button
										type="button"
										variant="outline"
										onClick={onRestart}
										className="min-h-11 gap-1.5 rounded-xl bg-card"
									>
										<RotateCcw className="size-4" />
										<span>Làm lại</span>
									</Button>
								</div>

								<AlertDialog>
									<AlertDialogTrigger asChild>
										<Button
											type="button"
											className="min-h-11 gap-1.5 rounded-xl font-bold shadow-2xs"
										>
											<LogOut className="size-4" />
											<span>Đăng xuất an toàn</span>
										</Button>
									</AlertDialogTrigger>
									<AlertDialogContent>
										<AlertDialogHeader>
											<AlertDialogTitle>
												Kết thúc phiên & đăng xuất?
											</AlertDialogTitle>
											<AlertDialogDescription>
												Xóa toàn bộ dữ liệu tạm của{" "}
												<strong>{profile.candidateCode}</strong> khỏi trình
												duyệt.
											</AlertDialogDescription>
										</AlertDialogHeader>
										<AlertDialogFooter>
											<AlertDialogCancel className="min-h-11">
												Hủy
											</AlertDialogCancel>
											<AlertDialogAction
												onClick={onEndSessionLogout}
												className="min-h-11 font-bold"
											>
												Đăng xuất & xóa dữ liệu
											</AlertDialogAction>
										</AlertDialogFooter>
									</AlertDialogContent>
								</AlertDialog>
							</div>
						</CardContent>
					</Card>
				</div>

				{/* Detailed Answer Review */}
				<Card className="gap-0 rounded-2xl border border-border/80 bg-card py-0 shadow-2xs">
					<CardHeader className="flex flex-col gap-3 border-b border-border/60 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
						<CardTitle className="font-display text-lg sm:text-xl">
							Chi tiết 20 câu
						</CardTitle>

						<div className="flex flex-wrap items-center gap-1.5">
							{[
								{
									id: "all" as const,
									label: `Tất cả (${summary.totalQuestions})`,
								},
								{
									id: "wrong" as const,
									label: `Sai (${wrongCount})`,
								},
								{
									id: "correct" as const,
									label: `Đúng (${summary.totalCorrect})`,
								},
							].map((item) => (
								<Button
									key={item.id}
									type="button"
									size="sm"
									variant={filter === item.id ? "default" : "outline"}
									onClick={() => setFilter(item.id)}
									className="min-h-10 rounded-xl text-xs font-semibold"
								>
									{item.label}
								</Button>
							))}
						</div>
					</CardHeader>

					<CardContent className="space-y-4 p-4 sm:p-6">
						{filteredQuestions.length === 0 ? (
							<div className="rounded-2xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
								Không có câu nào trong mục này.
							</div>
						) : (
							filteredQuestions.map((question) => {
								const chosen = answers[question.id];
								const isCorrect = chosen === question.correctOption;
								const isIllustrationExpanded =
									Boolean(expandedIllustrations[question.id]);

								return (
									<div
										key={question.id}
										className="space-y-3 rounded-2xl border border-border/80 bg-background/60 p-4"
									>
										<div className="flex flex-wrap items-center justify-between gap-2">
											<Badge
												variant="outline"
												className={cn(
													"gap-1 font-semibold",
													isCorrect
														? "border-emerald-500/35 bg-emerald-500/12 text-emerald-800"
														: "border-destructive/35 bg-destructive/10 text-destructive",
												)}
											>
												{isCorrect ? (
													<CheckCircle2 className="size-3.5" />
												) : (
													<XCircle className="size-3.5" />
												)}
												<span>
													Câu {question.number} • {isCorrect ? "Đúng" : "Sai"}
												</span>
											</Badge>

											{question.illustrationId && (
												<Button
													type="button"
													size="sm"
													variant={isIllustrationExpanded ? "secondary" : "ghost"}
													onClick={() => toggleIllustration(question.id)}
													aria-label={
														isIllustrationExpanded
															? "Ẩn hình minh họa"
															: "Xem hình minh họa"
													}
													title={
														isIllustrationExpanded
															? "Ẩn hình minh họa"
															: "Xem hình minh họa"
													}
													className="min-h-9 gap-1 rounded-xl text-xs"
												>
													<ImageIcon className="size-3.5" />
													<span>Hình</span>
												</Button>
											)}
										</div>

										<p className="font-display text-sm font-bold text-foreground sm:text-base">
											{question.prompt}
										</p>

										{question.illustrationId && isIllustrationExpanded && (
											<CBTScenarioIllustration
												illustrationId={question.illustrationId}
												compact
											/>
										)}

										<div className="grid gap-1.5 sm:grid-cols-2">
											{question.options.map((opt) => {
												const isCorrectOpt = opt.key === question.correctOption;
												const isChosenOpt = opt.key === chosen;

												return (
													<div
														key={opt.key}
														className={cn(
															"rounded-xl border px-3 py-2 text-xs leading-relaxed",
															isCorrectOpt
																? "border-emerald-500 bg-emerald-50/70 font-semibold text-emerald-950"
																: isChosenOpt
																	? "border-destructive/60 bg-destructive/8 font-semibold text-destructive"
																	: "border-border/70 bg-card text-muted-foreground",
														)}
													>
														<strong className="mr-1.5">{opt.key}.</strong>
														{opt.text}
													</div>
												);
											})}
										</div>

										<div className="rounded-r-xl border-l-2 border-primary/60 bg-muted/35 py-2.5 pr-3 pl-3.5 text-xs leading-relaxed text-foreground">
											<strong className="text-primary">Giải thích: </strong>
											{question.explanation}
										</div>
									</div>
								);
							})
						)}
					</CardContent>
				</Card>
			</div>
		</div>
	);
};
