import { useEffect, useMemo, useState } from "react";
import { CBTResultView } from "@/features/cbt-ready/components/result/CBTResultView";
import { CBTSessionEndedView } from "@/features/cbt-ready/components/result/CBTSessionEndedView";
import { CBTEntryGate } from "@/features/cbt-ready/components/test/CBTEntryGate";
import { CBTQuestionStage } from "@/features/cbt-ready/components/test/CBTQuestionStage";
import { CBTSubmitReviewDialog } from "@/features/cbt-ready/components/test/CBTSubmitReviewDialog";
import { CBTTestHeader } from "@/features/cbt-ready/components/test/CBTTestHeader";
import { CBT_WORD_QUESTIONS } from "@/features/cbt-ready/data/cbt-word-questions";
import { useCBTTestSession } from "@/features/cbt-ready/hooks/useCBTTestSession";
import { QuestionNavigator } from "@/features/exam/components/QuestionNavigator";
import type { NavigatorQuestion } from "@/features/exam/components/question-navigator.helpers";
import { ExamConnectionBanner } from "@/features/exam/components/taking/ExamConnectionBanner";
import { ExamIncidentSupportDialog } from "@/features/exam/components/taking/ExamIncidentSupportDialog";
import {
	Sheet,
	SheetContent,
	SheetDescription,
	SheetHeader,
	SheetTitle,
} from "@/shared/components/ui/sheet";

const CBTReadyTestPage = () => {
	const session = useCBTTestSession();
	const [supportOpen, setSupportOpen] = useState(false);
	const [submitReviewOpen, setSubmitReviewOpen] = useState(false);
	const [mobileNavOpen, setMobileNavOpen] = useState(false);

	useEffect(() => {
		document.title = "Phòng thi thử CBT-Ready • HMD26-011 | StudyNyNus";
	}, []);

	const navigatorQuestions = useMemo<NavigatorQuestion[]>(
		() =>
			CBT_WORD_QUESTIONS.map((question) => ({
				id: question.id,
				type: "MC",
			})),
		[],
	);

	if (session.phase === "ended") {
		return <CBTSessionEndedView onStartNewSession={session.resetToEntry} />;
	}

	if (session.phase === "entry" || !session.profile) {
		return (
			<CBTEntryGate
				isOnline={session.connectionState.isOnline}
				onStart={session.startSession}
			/>
		);
	}

	if (session.phase === "result") {
		return (
			<CBTResultView
				profile={session.profile}
				answers={session.answers}
				summary={session.resultSummary}
				onRestart={session.restartTest}
				onEndSessionLogout={session.endSessionAndLogout}
			/>
		);
	}

	const { currentQuestion } = session;

	return (
		<div className="min-h-screen bg-background text-foreground">
			<CBTTestHeader
				profile={session.profile}
				partLabel={currentQuestion.partLabel}
				timeLeftSeconds={session.timeLeftSeconds}
				answeredCount={session.answeredCount}
				totalQuestions={CBT_WORD_QUESTIONS.length}
				layoutVariant={session.layoutVariant}
				isSimulatedOffline={session.isSimulatedOffline}
				connectionState={session.connectionState}
				onToggleSimulatedOffline={() => {
					if (session.isSimulatedOffline) {
						session.checkAndSync();
					} else {
						session.triggerSimulatedOffline();
					}
				}}
				onToggleLayoutVariant={session.toggleLayoutVariant}
				onOpenSupport={() => setSupportOpen(true)}
				onOpenMobileNavigator={() => setMobileNavOpen(true)}
				onOpenSubmitReview={() => setSubmitReviewOpen(true)}
			/>

			<ExamConnectionBanner
				connectionState={session.connectionState}
				completedCount={session.answeredCount}
				totalQuestions={CBT_WORD_QUESTIONS.length}
				onCheckAndSync={session.checkAndSync}
				onOpenSupport={() => setSupportOpen(true)}
				onDismissRecovered={session.dismissRecoveredNotice}
			/>

			<main className="mx-auto max-w-[1440px] px-3 py-5 md:px-6 lg:py-6">
				<div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_330px] lg:items-start">
					<CBTQuestionStage
						question={currentQuestion}
						totalQuestions={CBT_WORD_QUESTIONS.length}
						selectedOption={session.answers[currentQuestion.id]}
						isFlagged={Boolean(session.flags[currentQuestion.id])}
						layoutVariant={session.layoutVariant}
						onSelectOption={(option) =>
							session.selectAnswer(currentQuestion.id, option)
						}
						onToggleFlag={() => session.toggleFlag(currentQuestion.id)}
						onPrevious={() => session.goToQuestion(session.currentIndex - 1)}
						onNext={() => session.goToQuestion(session.currentIndex + 1)}
						onOpenSubmitReview={() => setSubmitReviewOpen(true)}
					/>

					<aside className="hidden lg:sticky lg:top-24 lg:block">
						<QuestionNavigator
							totalQuestions={CBT_WORD_QUESTIONS.length}
							currentIndex={session.currentIndex}
							answers={session.answers}
							flags={session.flags}
							questions={navigatorQuestions}
							onNavigate={session.goToQuestion}
						/>
					</aside>
				</div>
			</main>

			{/* Mobile Question Navigator Drawer */}
			<Sheet open={mobileNavOpen} onOpenChange={setMobileNavOpen}>
				<SheetContent
					side="right"
					className="w-full max-w-sm overflow-y-auto p-4"
				>
					<SheetHeader className="pb-2">
						<SheetTitle>Danh sách câu hỏi</SheetTitle>
						<SheetDescription>
							Chạm vào số câu để di chuyển hoặc dùng bộ lọc câu chưa làm.
						</SheetDescription>
					</SheetHeader>
					<div className="mt-2">
						<QuestionNavigator
							hideTitle
							totalQuestions={CBT_WORD_QUESTIONS.length}
							currentIndex={session.currentIndex}
							answers={session.answers}
							flags={session.flags}
							questions={navigatorQuestions}
							onNavigate={(index) => {
								session.goToQuestion(index);
								setMobileNavOpen(false);
							}}
						/>
					</div>
				</SheetContent>
			</Sheet>

			<ExamIncidentSupportDialog
				open={supportOpen}
				onOpenChange={setSupportOpen}
				attemptId={session.profile.sessionId}
				examId="CBT-READY-HMD26-011"
				completedCount={session.answeredCount}
				totalQuestions={CBT_WORD_QUESTIONS.length}
				connectionState={session.connectionState}
				onCheckAndSync={session.checkAndSync}
			/>

			<CBTSubmitReviewDialog
				open={submitReviewOpen}
				onOpenChange={setSubmitReviewOpen}
				answeredCount={session.answeredCount}
				totalQuestions={CBT_WORD_QUESTIONS.length}
				flaggedCount={session.flaggedCount}
				firstUnansweredIndex={session.firstUnansweredIndex}
				onReviewUnanswered={(index) => session.goToQuestion(index)}
				onConfirmSubmit={session.submitExam}
			/>
		</div>
	);
};

export default CBTReadyTestPage;
