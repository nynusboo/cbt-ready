import { Link, useParams } from "@tanstack/react-router";
import {
	ArrowLeft,
	BookOpen,
	ChevronLeft,
	ChevronRight,
	Clock,
	FileText,
	LayoutGrid,
	LifeBuoy,
	Play,
	Send,
	ShieldCheck,
} from "lucide-react";
import { useState } from "react";
import { CBTSubmitReviewDialog } from "@/features/cbt-ready/components/test/CBTSubmitReviewDialog";
import { QuestionNavigator } from "@/features/exam/components/QuestionNavigator";
import { ExamConnectionBanner } from "@/features/exam/components/taking/ExamConnectionBanner";
import { ExamIncidentSupportDialog } from "@/features/exam/components/taking/ExamIncidentSupportDialog";
import { GraduationQuestionCard } from "@/features/graduation-exam/components/GraduationQuestionCard";
import { GraduationResultView } from "@/features/graduation-exam/components/GraduationResultView";
import { useGraduationExamSession } from "@/features/graduation-exam/hooks/useGraduationExamSession";
import { Badge } from "@/shared/components/ui/badge";
import { Button } from "@/shared/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/components/ui/card";
import { Input } from "@/shared/components/ui/input";
import { Label } from "@/shared/components/ui/label";
import { Progress } from "@/shared/components/ui/progress";
import {
	Sheet,
	SheetContent,
	SheetHeader,
	SheetTitle,
	SheetTrigger,
} from "@/shared/components/ui/sheet";
import { cn } from "@/shared/lib/utils";

function formatClock(totalSeconds: number): string {
	const safe = Math.max(0, totalSeconds);
	const mins = Math.floor(safe / 60);
	const secs = safe % 60;
	return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
}

export default function GraduationExamTakePage() {
	const { examId } = useParams({ strict: false }) as { examId?: string };
	const session = useGraduationExamSession(examId ?? "");

	const [navSheetOpen, setNavSheetOpen] = useState(false);
	const [submitDialogOpen, setSubmitDialogOpen] = useState(false);
	const [supportDialogOpen, setSupportDialogOpen] = useState(false);

	if (session.loading) {
		return (
			<div className="flex min-h-screen items-center justify-center bg-background p-6 text-sm text-muted-foreground">
				Đang tải nội dung đề thi...
			</div>
		);
	}

	if (session.loadError || !session.exam) {
		return (
			<div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background p-6 text-center">
				<p className="font-display text-lg font-bold text-destructive">
					{session.loadError ?? "Không tìm thấy đề thi."}
				</p>
				<Button asChild variant="outline" className="min-h-11 rounded-xl">
					<Link to="/practice">Quay lại kho đề thi</Link>
				</Button>
			</div>
		);
	}

	const { exam } = session;

	// Phase 1: Overview & Candidate Check-in
	if (session.phase === "overview") {
		return (
			<div className="min-h-screen bg-background px-4 py-8 md:py-14">
				<div className="mx-auto max-w-xl">
					<div className="mb-4">
						<Link
							to="/practice"
							className="inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-muted-foreground hover:text-foreground"
						>
							<ArrowLeft className="size-4" />
							<span>Chọn đề thi khác</span>
						</Link>
					</div>

					<Card className="overflow-hidden rounded-3xl border border-border/80 bg-card shadow-sm">
						<CardHeader className="border-b border-border/60 bg-slate-900 p-6 text-white">
							<p className="font-mono text-xs font-bold tracking-wider text-primary uppercase">
								Đề thi chính thức Bộ GD&ĐT • {exam.subject}
							</p>
							<CardTitle className="mt-1 font-display text-xl leading-snug text-white sm:text-2xl">
								{exam.title}
							</CardTitle>
							<div className="mt-3 flex flex-wrap gap-2 text-xs">
								<span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1">
									Năm {exam.year}
								</span>
								{exam.examCode && (
									<span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1">
										Mã đề {exam.examCode}
									</span>
								)}
							</div>
						</CardHeader>

						<CardContent className="space-y-5 p-6">
							<div className="grid gap-2.5 sm:grid-cols-3">
								<div className="rounded-xl border border-border/70 bg-muted/35 p-3">
									<p className="flex items-center gap-1.5 text-xs text-muted-foreground">
										<FileText className="size-3.5 text-primary" />
										Số lượng câu
									</p>
									<p className="mt-1 font-display text-lg font-extrabold">
										{exam.questionCount} câu
									</p>
								</div>
								<div className="rounded-xl border border-border/70 bg-muted/35 p-3">
									<p className="flex items-center gap-1.5 text-xs text-muted-foreground">
										<Clock className="size-3.5 text-primary" />
										Thời gian
									</p>
									<p className="mt-1 font-display text-lg font-extrabold">
										{exam.durationMinutes} phút
									</p>
								</div>
								<div className="rounded-xl border border-border/70 bg-muted/35 p-3">
									<p className="flex items-center gap-1.5 text-xs text-muted-foreground">
										<ShieldCheck className="size-3.5 text-emerald-600" />
										Lưu nháp
									</p>
									<p className="mt-1 font-display text-sm font-bold text-foreground">
										Tự động theo câu
									</p>
								</div>
							</div>

							<div className="rounded-xl border border-border/70 bg-background p-3.5 text-xs text-muted-foreground">
								Cấu trúc đề:{" "}
								<strong className="text-foreground">
									{exam.countsByType.mc > 0 ? `${exam.countsByType.mc} câu Trắc nghiệm 4 phương án` : ""}
									{exam.countsByType.tf > 0 ? ` • ${exam.countsByType.tf} câu Đúng/Sai` : ""}
									{exam.countsByType.sa > 0 ? ` • ${exam.countsByType.sa} câu Trả lời ngắn` : ""}
								</strong>
								. Điểm tự động quy đổi về thang 10,00 ngay khi nộp bài.
							</div>

							<form
								onSubmit={(e) => {
									e.preventDefault();
									session.startExam(session.candidateName);
								}}
								className="space-y-4"
							>
								<div className="space-y-1.5">
									<Label htmlFor="grad-candidate-name" className="text-sm font-semibold">
										Họ và tên / Mã thí sinh
									</Label>
									<Input
										id="grad-candidate-name"
										value={session.candidateName}
										onChange={(e) => session.setCandidateName(e.target.value)}
										placeholder="Nhập tên của bạn..."
										className="h-11 rounded-xl"
									/>
								</div>

								<Button
									type="submit"
									size="lg"
									className="min-h-12 w-full gap-2 rounded-xl text-base font-bold"
								>
									<Play className="size-4" />
									<span>Bắt đầu làm bài</span>
								</Button>
							</form>
						</CardContent>
					</Card>
				</div>
			</div>
		);
	}

	// Phase 3: Final Score Report & Solutions
	if (session.phase === "result" && session.result) {
		return (
			<div className="min-h-screen bg-background">
				<header className="sticky top-0 z-30 border-b border-border/70 bg-background/95 backdrop-blur">
					<div className="container mx-auto flex h-14 items-center justify-between gap-2 px-4 md:px-8">
						<Link
							to="/practice"
							className="inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-muted-foreground hover:text-foreground"
						>
							<ArrowLeft className="size-4" />
							<span>Kho đề thi</span>
						</Link>
						<Badge variant="secondary" className="font-bold">
							{exam.subject} • {exam.year}
						</Badge>
					</div>
				</header>
				<GraduationResultView
					exam={exam}
					candidateName={session.candidateName}
					answers={session.answers}
					result={session.result}
					onRestart={session.restartExam}
				/>
			</div>
		);
	}

	// Phase 2: Taking Exam
	const currentQuestion = session.currentQuestion;
	if (!currentQuestion) return null;

	const passage = currentQuestion.passageId
		? exam.passages[currentQuestion.passageId] ?? null
		: null;
	const progressPercent = Math.round(
		(session.answeredCount / exam.questionCount) * 100,
	);
	const isLowTime = session.timeLeftSeconds <= 5 * 60;

	return (
		<div className="min-h-screen bg-background pb-20 lg:pb-8">
			{/* Compact 57px Exam Header */}
			<header className="sticky top-0 z-30 border-b border-border/80 bg-card/95 backdrop-blur">
				<div className="container mx-auto flex min-h-14 items-center justify-between gap-2 px-3 py-2 md:px-8">
					<div className="flex min-w-0 items-center gap-2">
						<Link
							to="/practice"
							aria-label="Quay lại kho đề thi"
							className="inline-flex size-9 shrink-0 items-center justify-center rounded-xl border border-border/70 bg-background text-muted-foreground hover:text-foreground"
						>
							<BookOpen className="size-4" />
						</Link>
						<div className="min-w-0">
							<p className="truncate font-display text-sm font-extrabold text-foreground">
								{exam.subject} ({exam.year})
								{exam.examCode ? ` • ${exam.examCode}` : ""}
							</p>
							<p className="hidden truncate text-[11px] text-muted-foreground sm:block">
								{session.candidateName} • Đã làm {session.answeredCount}/
								{exam.questionCount} câu
							</p>
						</div>
					</div>

					<div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
						{/* Countdown */}
						<div
							className={cn(
								"inline-flex min-h-9 items-center gap-1.5 rounded-xl border px-2.5 font-mono text-xs font-extrabold sm:px-3 sm:text-sm",
								isLowTime
									? "border-rose-500/40 bg-rose-500/10 text-rose-700"
									: "border-border/80 bg-background text-foreground",
							)}
						>
							<Clock className="size-3.5 shrink-0" />
							<span>{formatClock(session.timeLeftSeconds)}</span>
						</div>

						{/* Mobile Question Navigator Drawer */}
						<Sheet open={navSheetOpen} onOpenChange={setNavSheetOpen}>
							<SheetTrigger asChild>
								<Button
									type="button"
									variant="outline"
									size="sm"
									aria-label="Mở bảng câu hỏi"
									className="min-h-9 gap-1 rounded-xl px-2.5 lg:hidden"
								>
									<LayoutGrid className="size-4" />
									<span className="text-xs font-bold">
										{session.answeredCount}/{exam.questionCount}
									</span>
								</Button>
							</SheetTrigger>
							<SheetContent side="right" className="w-[88vw] max-w-sm overflow-y-auto p-4">
								<SheetHeader className="mb-3">
									<SheetTitle className="font-display text-base">
										Danh sách câu ({session.answeredCount}/{exam.questionCount})
									</SheetTitle>
								</SheetHeader>
								<QuestionNavigator
									hideTitle
									totalQuestions={exam.questionCount}
									currentIndex={session.currentIndex}
									answers={session.navigatorAnswers}
									tfAnswers={session.navigatorTfAnswers}
									flags={session.flags}
									questions={exam.questions}
									onNavigate={(idx) => {
										session.goToQuestion(idx);
										setNavSheetOpen(false);
									}}
								/>
							</SheetContent>
						</Sheet>

						{/* Support Dialog Trigger */}
						<Button
							type="button"
							variant="outline"
							size="sm"
							aria-label="Trạng thái lưu bài & hỗ trợ"
							onClick={() => setSupportDialogOpen(true)}
							className="hidden min-h-9 rounded-xl px-2.5 sm:inline-flex"
						>
							<LifeBuoy className="size-4 text-primary" />
						</Button>

						{/* Submit Button */}
						<Button
							type="button"
							size="sm"
							onClick={() => setSubmitDialogOpen(true)}
							className="min-h-9 gap-1.5 rounded-xl px-3 text-xs font-bold sm:px-4 sm:text-sm"
						>
							<Send className="size-3.5" />
							<span>Nộp bài</span>
						</Button>
					</div>
				</div>
				<Progress value={progressPercent} className="h-1 rounded-none" />
			</header>

			<main className="container mx-auto px-4 pt-5 md:px-8">
				<ExamConnectionBanner
					connectionState={session.connectionState}
					completedCount={session.answeredCount}
					totalQuestions={exam.questionCount}
					onCheckAndSync={session.checkAndSync}
					onOpenSupport={() => setSupportDialogOpen(true)}
					onDismissRecovered={session.dismissRecoveredNotice}
				/>

				<div className="mt-4 grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
					{/* Question Area */}
					<div className="space-y-4">
						<GraduationQuestionCard
							question={currentQuestion}
							passage={passage}
							totalQuestions={exam.questionCount}
							answers={session.answers}
							isFlagged={Boolean(session.flags[currentQuestion.id])}
							onSelectMC={session.selectMC}
							onSelectTF={session.selectTF}
							onChangeSA={session.changeSA}
							onToggleFlag={session.toggleFlag}
						/>

						{/* Prev / Next Navigation */}
						<div className="flex items-center justify-between gap-3 pt-1">
							<Button
								type="button"
								variant="outline"
								disabled={session.currentIndex === 0}
								onClick={() => session.goToQuestion(session.currentIndex - 1)}
								className="min-h-11 gap-1.5 rounded-xl font-semibold"
							>
								<ChevronLeft className="size-4" />
								<span>Câu trước</span>
							</Button>

							{session.currentIndex < exam.questionCount - 1 ? (
								<Button
									type="button"
									onClick={() => session.goToQuestion(session.currentIndex + 1)}
									className="min-h-11 gap-1.5 rounded-xl font-bold"
								>
									<span>Câu tiếp theo</span>
									<ChevronRight className="size-4" />
								</Button>
							) : (
								<Button
									type="button"
									onClick={() => setSubmitDialogOpen(true)}
									className="min-h-11 gap-1.5 rounded-xl font-bold"
								>
									<Send className="size-4" />
									<span>Rà soát & nộp bài</span>
								</Button>
							)}
						</div>
					</div>

					{/* Desktop Sidebar Question Navigator */}
					<aside className="hidden lg:block">
						<div className="sticky top-20">
							<QuestionNavigator
								totalQuestions={exam.questionCount}
								currentIndex={session.currentIndex}
								answers={session.navigatorAnswers}
								tfAnswers={session.navigatorTfAnswers}
								flags={session.flags}
								questions={exam.questions}
								onNavigate={session.goToQuestion}
							/>
						</div>
					</aside>
				</div>
			</main>

			<CBTSubmitReviewDialog
				open={submitDialogOpen}
				onOpenChange={setSubmitDialogOpen}
				answeredCount={session.answeredCount}
				totalQuestions={exam.questionCount}
				flaggedCount={session.flaggedCount}
				firstUnansweredIndex={session.firstUnansweredIndex}
				onReviewUnanswered={session.goToQuestion}
				onConfirmSubmit={session.submitExam}
			/>

			<ExamIncidentSupportDialog
				open={supportDialogOpen}
				onOpenChange={setSupportDialogOpen}
				attemptId={`LOCAL-${exam.id}`}
				examId={exam.id}
				completedCount={session.answeredCount}
				totalQuestions={exam.questionCount}
				connectionState={session.connectionState}
				onCheckAndSync={session.checkAndSync}
			/>
		</div>
	);
}
