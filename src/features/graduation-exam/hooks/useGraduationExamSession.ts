import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import { useExamConnectionMonitor } from "@/features/exam/hooks/useExamConnectionMonitor";
import {
	isQuestionAnswered,
	scoreGraduationExam,
} from "@/features/graduation-exam/lib/scoring";
import {
	appendGraduationHistory,
	clearGraduationDraft,
	loadGraduationDraft,
	saveGraduationDraft,
} from "@/features/graduation-exam/lib/storage";
import type {
	GraduationAnswersState,
	GraduationExamData,
	MCOptionKey,
	TFStatementKey,
} from "@/features/graduation-exam/types";

export type GraduationPhase = "overview" | "taking" | "result";

const EMPTY_ANSWERS: GraduationAnswersState = {
	mc: {},
	tf: {},
	sa: {},
};

export function useGraduationExamSession(examId: string) {
	const [exam, setExam] = useState<GraduationExamData | null>(null);
	const [loading, setLoading] = useState(true);
	const [loadError, setLoadError] = useState<string | null>(null);

	const [phase, setPhase] = useState<GraduationPhase>("overview");
	const [candidateName, setCandidateName] = useState("Thí sinh tự do");
	const [currentIndex, setCurrentIndex] = useState(0);
	const [answers, setAnswers] = useState<GraduationAnswersState>(EMPTY_ANSWERS);
	const [flags, setFlags] = useState<Record<string, boolean>>({});
	const [timeLeftSeconds, setTimeLeftSeconds] = useState(50 * 60);
	const [elapsedOnSubmit, setElapsedOnSubmit] = useState<number | null>(null);

	const {
		connectionState,
		markSaved,
		markDirty,
		markError,
		setVerifying,
		dismissRecoveredNotice,
	} = useExamConnectionMonitor({});

	// Fetch exam JSON from /exams/<examId>.json
	useEffect(() => {
		let cancelled = false;
		setLoading(true);
		setLoadError(null);
		setExam(null);
		setPhase("overview");
		setElapsedOnSubmit(null);

		fetch(`/exams/${encodeURIComponent(examId)}.json`)
			.then(async (res) => {
				if (!res.ok) {
					throw new Error(`Không tìm thấy đề thi (${res.status})`);
				}
				return (await res.json()) as GraduationExamData;
			})
			.then((data) => {
				if (cancelled) return;
				setExam(data);
				const draft = loadGraduationDraft(examId);
				if (draft) {
					setCandidateName(draft.candidateName || "Thí sinh tự do");
					setAnswers(draft.answers ?? EMPTY_ANSWERS);
					setFlags(draft.flags ?? {});
					setCurrentIndex(
						draft.currentIndex >= 0 && draft.currentIndex < data.questions.length
							? draft.currentIndex
							: 0,
					);
					setTimeLeftSeconds(
						draft.timeLeftSeconds > 0
							? draft.timeLeftSeconds
							: data.durationMinutes * 60,
					);
					setPhase("taking");
					markSaved();
					toast.info("Đã khôi phục bài làm dở trước đó từ bộ nhớ trình duyệt.");
				} else {
					setAnswers(EMPTY_ANSWERS);
					setFlags({});
					setCurrentIndex(0);
					setTimeLeftSeconds(data.durationMinutes * 60);
				}
				setLoading(false);
			})
			.catch((err) => {
				if (cancelled) return;
				setLoadError(err instanceof Error ? err.message : "Lỗi tải đề thi.");
				setLoading(false);
			});

		return () => {
			cancelled = true;
		};
	}, [examId, markSaved]);

	const stateRef = useRef({
		exam,
		candidateName,
		currentIndex,
		answers,
		flags,
		timeLeftSeconds,
	});
	useEffect(() => {
		stateRef.current = {
			exam,
			candidateName,
			currentIndex,
			answers,
			flags,
			timeLeftSeconds,
		};
	}, [answers, candidateName, currentIndex, exam, flags, timeLeftSeconds]);

	const persistDraft = useCallback(
		(
			overrides?: Partial<{
				currentIndex: number;
				answers: GraduationAnswersState;
				flags: Record<string, boolean>;
				timeLeftSeconds: number;
			}>,
		) => {
			const snap = stateRef.current;
			if (!snap.exam) return;
			saveGraduationDraft({
				examId: snap.exam.id,
				candidateName: snap.candidateName,
				currentIndex: overrides?.currentIndex ?? snap.currentIndex,
				answers: overrides?.answers ?? snap.answers,
				flags: overrides?.flags ?? snap.flags,
				timeLeftSeconds: overrides?.timeLeftSeconds ?? snap.timeLeftSeconds,
				updatedAt: Date.now(),
			});
		},
		[],
	);

	const finalizeSubmit = useCallback(
		(explicitTimeLeft?: number) => {
			const snap = stateRef.current;
			if (!snap.exam) return;
			const totalSeconds = snap.exam.durationMinutes * 60;
			const left = explicitTimeLeft ?? snap.timeLeftSeconds;
			const elapsed = Math.max(0, totalSeconds - left);
			const summary = scoreGraduationExam(snap.exam, snap.answers, elapsed);

			clearGraduationDraft(snap.exam.id);
			appendGraduationHistory({
				examId: snap.exam.id,
				title: snap.exam.title,
				subject: snap.exam.subject,
				year: snap.exam.year,
				score10: summary.score10,
				correctCount: summary.correctCount,
				totalQuestions: summary.totalQuestions,
				elapsedSeconds: elapsed,
				completedAt: Date.now(),
			});

			setElapsedOnSubmit(elapsed);
			setPhase("result");
			toast.success(`Đã nộp bài! Điểm của bạn: ${summary.score10.toFixed(2)}/10`);
		},
		[],
	);

	// Countdown timer
	useEffect(() => {
		if (phase !== "taking" || !exam) return;
		const timer = setInterval(() => {
			setTimeLeftSeconds((prev) => {
				if (prev <= 1) {
					clearInterval(timer);
					finalizeSubmit(0);
					return 0;
				}
				const next = prev - 1;
				if (next % 5 === 0) {
					persistDraft({ timeLeftSeconds: next });
				}
				return next;
			});
		}, 1000);

		return () => clearInterval(timer);
	}, [exam, finalizeSubmit, persistDraft, phase]);

	const startExam = useCallback(
		(nameInput?: string) => {
			if (!exam) return;
			const cleanName = nameInput?.trim() || candidateName.trim() || "Thí sinh tự do";
			clearGraduationDraft(exam.id);
			const initialSeconds = exam.durationMinutes * 60;
			setCandidateName(cleanName);
			setAnswers(EMPTY_ANSWERS);
			setFlags({});
			setCurrentIndex(0);
			setTimeLeftSeconds(initialSeconds);
			setElapsedOnSubmit(null);
			setPhase("taking");
			saveGraduationDraft({
				examId: exam.id,
				candidateName: cleanName,
				currentIndex: 0,
				answers: EMPTY_ANSWERS,
				flags: {},
				timeLeftSeconds: initialSeconds,
				updatedAt: Date.now(),
			});
			markSaved();
		},
		[candidateName, exam, markSaved],
	);

	const selectMC = useCallback(
		(questionId: string, option: MCOptionKey) => {
			setAnswers((prev) => {
				const next: GraduationAnswersState = {
					...prev,
					mc: { ...prev.mc, [questionId]: option },
				};
				persistDraft({ answers: next });
				return next;
			});
			if (connectionState.isOnline) markSaved();
			else markDirty();
		},
		[connectionState.isOnline, markDirty, markSaved, persistDraft],
	);

	const selectTF = useCallback(
		(questionId: string, stmtKey: TFStatementKey, value: boolean) => {
			setAnswers((prev) => {
				const next: GraduationAnswersState = {
					...prev,
					tf: {
						...prev.tf,
						[questionId]: {
							...(prev.tf[questionId] ?? {}),
							[stmtKey]: value,
						},
					},
				};
				persistDraft({ answers: next });
				return next;
			});
			if (connectionState.isOnline) markSaved();
			else markDirty();
		},
		[connectionState.isOnline, markDirty, markSaved, persistDraft],
	);

	const changeSA = useCallback(
		(questionId: string, value: string) => {
			setAnswers((prev) => {
				const next: GraduationAnswersState = {
					...prev,
					sa: { ...prev.sa, [questionId]: value },
				};
				persistDraft({ answers: next });
				return next;
			});
			if (connectionState.isOnline) markSaved();
			else markDirty();
		},
		[connectionState.isOnline, markDirty, markSaved, persistDraft],
	);

	const toggleFlag = useCallback(
		(questionId: string) => {
			setFlags((prev) => {
				const next = { ...prev, [questionId]: !prev[questionId] };
				persistDraft({ flags: next });
				return next;
			});
		},
		[persistDraft],
	);

	const goToQuestion = useCallback(
		(index: number) => {
			if (!exam || index < 0 || index >= exam.questions.length) return;
			setCurrentIndex(index);
			persistDraft({ currentIndex: index });
		},
		[exam, persistDraft],
	);

	const checkAndSync = useCallback(() => {
		setVerifying(true);
		const online = typeof navigator === "undefined" ? true : navigator.onLine;
		if (!online) {
			markError("Thiết bị vẫn đang ngoại tuyến — bài làm vẫn được lưu tạm cục bộ.");
			setVerifying(false);
			return;
		}
		persistDraft();
		markSaved();
		setVerifying(false);
		toast.success("Đã lưu và đồng bộ bài làm hiện tại.");
	}, [markError, markSaved, persistDraft, setVerifying]);

	const answeredCount = useMemo(() => {
		if (!exam) return 0;
		return exam.questions.filter((q) => isQuestionAnswered(q, answers)).length;
	}, [answers, exam]);

	const flaggedCount = useMemo(() => {
		if (!exam) return 0;
		return exam.questions.filter((q) => Boolean(flags[q.id])).length;
	}, [exam, flags]);

	const firstUnansweredIndex = useMemo(() => {
		if (!exam) return null;
		const idx = exam.questions.findIndex((q) => !isQuestionAnswered(q, answers));
		return idx >= 0 ? idx : null;
	}, [answers, exam]);

	const navigatorAnswers = useMemo(
		() => ({ ...answers.mc, ...answers.sa }),
		[answers.mc, answers.sa],
	);

	const navigatorTfAnswers = useMemo(
		() => answers.tf as Record<string, Record<string, boolean>>,
		[answers.tf],
	);

	const result = useMemo(() => {
		if (!exam || phase !== "result") return null;
		const elapsed =
			elapsedOnSubmit ?? Math.max(0, exam.durationMinutes * 60 - timeLeftSeconds);
		return scoreGraduationExam(exam, answers, elapsed);
	}, [answers, elapsedOnSubmit, exam, phase, timeLeftSeconds]);

	return {
		exam,
		loading,
		loadError,
		phase,
		candidateName,
		setCandidateName,
		currentIndex,
		currentQuestion: exam?.questions[currentIndex] ?? null,
		answers,
		flags,
		timeLeftSeconds,
		answeredCount,
		flaggedCount,
		firstUnansweredIndex,
		navigatorAnswers,
		navigatorTfAnswers,
		connectionState,
		result,
		startExam,
		selectMC,
		selectTF,
		changeSA,
		toggleFlag,
		goToQuestion,
		submitExam: () => finalizeSubmit(),
		restartExam: () => startExam(candidateName),
		checkAndSync,
		dismissRecoveredNotice,
	};
}
