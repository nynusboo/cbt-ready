import { motion } from "framer-motion";
import {
	ArrowRight,
	Award,
	BookOpen,
	CheckCircle2,
	ChevronDown,
	ChevronUp,
	LogOut,
	RotateCcw,
	ShieldCheck,
	XCircle,
} from "lucide-react";
import { useMemo, useState } from "react";
import { CBTScenarioIllustration } from "@/features/cbt-ready/components/illustrations/CBTScenarioIllustration";
import { getRealPracticeUrl } from "@/features/cbt-ready/data/cbt-project-content";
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
	return `${mins} phút ${String(secs).padStart(2, "0")} giây`;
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
	const realPracticeUrl = getRealPracticeUrl();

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
				<motion.div
					initial={{ opacity: 0, y: 12 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.2 }}
				>
					<Card className="gap-0 overflow-hidden rounded-2xl border border-border/80 bg-card py-0 shadow-2xs">
						<div className="border-b border-border/70 px-5 py-4 sm:px-7">
							<div className="flex flex-wrap items-center justify-between gap-2">
								<div>
									<p className="font-mono text-xs font-semibold text-muted-foreground">
										HOÀN TẤT CBT-READY • {profile.candidateCode}
									</p>
									<h1 className="mt-0.5 font-display text-lg font-extrabold text-foreground sm:text-2xl">
										Kết quả đánh giá kỹ năng & thích ứng CBT
									</h1>
								</div>
								<Badge className="border border-emerald-500/30 bg-emerald-500/12 font-semibold text-emerald-800 hover:bg-emerald-500/12">
									Đã nộp bài
								</Badge>
							</div>
						</div>

						<CardContent className="space-y-5 p-5 sm:p-7">
							<div className="grid gap-6 md:grid-cols-[220px_minmax(0,1fr)] md:items-center">
								<div className="flex flex-col items-center justify-center rounded-2xl border border-primary/25 bg-primary/[0.06] p-5 text-center">
									<Award className="mb-1 size-7 text-primary" />
									<p className="font-display text-4xl font-extrabold text-foreground">
										{summary.totalCorrect}/{summary.totalQuestions}
									</p>
									<p className="mt-1 text-xs font-bold text-primary">
										Điểm quy đổi: {summary.score10}/10 ({summary.percentage}%)
									</p>
									<p className="mt-1 text-[11px] text-muted-foreground">
										Thời gian: {formatDuration(summary.elapsedSeconds)}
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
												<p className="mt-0.5 text-[11px] text-muted-foreground">
													{part.subtitle}
												</p>
												<Progress value={part.percentage} className="mt-2 h-2" />
											</div>
										))}
									</div>
								</div>
							</div>

							{/* Real Exam Practice Next-Step Strip */}
							<div className="flex flex-col gap-3 rounded-2xl border border-primary/25 bg-primary/[0.05] p-4 sm:flex-row sm:items-center sm:justify-between">
								<div className="flex items-start gap-3">
									<BookOpen className="mt-0.5 size-5 shrink-0 text-primary" />
									<div className="space-y-0.5 text-xs sm:text-sm">
										<p className="font-display font-bold text-foreground">
											Cần luyện tập với đề thi thật?
										</p>
										<p className="text-muted-foreground">
											Áp dụng kỹ năng CBT vừa rèn luyện vào kho đề luyện tập trên
											StudyNyNus.
										</p>
									</div>
								</div>

								<Button
									asChild
									variant="outline"
									className="min-h-11 w-full shrink-0 gap-1.5 rounded-xl border-primary/35 bg-card font-bold text-foreground hover:bg-primary/10 sm:w-auto"
								>
									<a href={realPracticeUrl}>
										<span>Luyện tập làm đề thật</span>
										<ArrowRight className="size-4 text-primary" />
									</a>
								</Button>
							</div>

							{/* Shared-Device Safe Logout Prompt (Mirrors Q18) */}
							<div className="flex flex-col gap-4 rounded-2xl border border-border/80 bg-muted/40 p-4 sm:flex-row sm:items-center sm:justify-between">
								<div className="flex items-start gap-3">
									<ShieldCheck className="mt-0.5 size-5 shrink-0 text-foreground" />
									<div className="space-y-0.5 text-xs sm:text-sm">
										<p className="font-display font-bold text-foreground">
											Bước cuối trên máy tính dùng chung (Câu 18)
										</p>
										<p className="text-muted-foreground">
											Nhấn <strong>Kết thúc phiên & Đăng xuất</strong> để xóa toàn
											bộ bản nháp và thông tin thí sinh khỏi trình duyệt trước khi
											rời máy.
										</p>
									</div>
								</div>

								<div className="flex w-full flex-col gap-2 sm:w-auto sm:shrink-0 sm:flex-row sm:items-center">
									<Button
										type="button"
										variant="outline"
										onClick={onRestart}
										className="min-h-11 w-full gap-1.5 rounded-xl bg-card sm:w-auto"
									>
										<RotateCcw className="size-4" />
										<span>Làm lại bài thi</span>
									</Button>

									<AlertDialog>
										<AlertDialogTrigger asChild>
											<Button
												type="button"
												className="min-h-11 w-full gap-1.5 rounded-xl font-bold shadow-2xs sm:w-auto"
											>
												<LogOut className="size-4" />
												<span>Kết thúc phiên & Đăng xuất</span>
											</Button>
										</AlertDialogTrigger>
										<AlertDialogContent>
											<AlertDialogHeader>
												<AlertDialogTitle>
													Kết thúc phiên & Đăng xuất an toàn?
												</AlertDialogTitle>
												<AlertDialogDescription>
													Hệ thống sẽ xóa sạch toàn bộ dữ liệu tạm của phiên{" "}
													<strong>{profile.candidateCode}</strong> khỏi bộ nhớ
													trình duyệt trên thiết bị này.
												</AlertDialogDescription>
											</AlertDialogHeader>
											<AlertDialogFooter>
												<AlertDialogCancel className="min-h-11">
													Xem lại tiếp
												</AlertDialogCancel>
												<AlertDialogAction
													onClick={onEndSessionLogout}
													className="min-h-11 font-bold"
												>
													Đăng xuất & xóa dữ liệu phiên
												</AlertDialogAction>
											</AlertDialogFooter>
										</AlertDialogContent>
									</AlertDialog>
								</div>
							</div>
						</CardContent>
					</Card>
				</motion.div>

				{/* Detailed Answer Review */}
				<Card className="gap-0 rounded-2xl border border-border/80 bg-card py-0 shadow-2xs">
					<CardHeader className="flex flex-col gap-3 border-b border-border/60 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
						<div>
							<CardTitle className="font-display text-lg sm:text-xl">
								Xem lại chi tiết 20 câu hỏi & Giải thích CBT-Guide
							</CardTitle>
							<p className="mt-1 text-xs text-muted-foreground">
								Đối chiếu lựa chọn của em với đáp án chuẩn của dự án HMD26-011.
							</p>
						</div>

						<div className="flex flex-wrap items-center gap-1.5">
							{[
								{
									id: "all" as const,
									label: `Tất cả (${summary.totalQuestions})`,
								},
								{
									id: "wrong" as const,
									label: `Câu sai (${wrongCount})`,
								},
								{
									id: "correct" as const,
									label: `Câu đúng (${summary.totalCorrect})`,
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
								Không có câu hỏi nào trong nhóm lọc này.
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
											<div className="flex flex-wrap items-center gap-2">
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
														Câu {question.number} • {isCorrect ? "Đúng" : "Cần xem lại"}
													</span>
												</Badge>
												<Badge variant="outline" className="text-[11px]">
													{question.partLabel}
												</Badge>
											</div>

											{question.illustrationId && (
												<Button
													type="button"
													size="sm"
													variant="ghost"
													onClick={() => toggleIllustration(question.id)}
													className="min-h-9 gap-1 text-xs"
												>
													<span>
														{isIllustrationExpanded
															? "Ẩn hình minh họa"
															: "Xem hình minh họa"}
													</span>
													{isIllustrationExpanded ? (
														<ChevronUp className="size-3.5" />
													) : (
														<ChevronDown className="size-3.5" />
													)}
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
