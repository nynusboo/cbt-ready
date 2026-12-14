import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import {
	CBT_DEFAULT_DURATION_SECONDS,
	CBT_WORD_QUESTIONS,
} from "@/features/cbt-ready/data/cbt-word-questions";
import {
	clearAllCBTStorage,
	loadCBTDraft,
	loadCBTSession,
	saveCBTDraft,
	saveCBTSession,
} from "@/features/cbt-ready/lib/cbt-storage";
import type {
	CBTLayoutVariant,
	CBTOptionKey,
	CBTPartScoreBreakdown,
	CBTResultSummary,
	CBTSessionProfile,
	CBTTestPhase,
} from "@/features/cbt-ready/types";
import {
	useExamConnectionMonitor,
	type ExamConnectionState,
} from "@/features/exam/hooks/useExamConnectionMonitor";

function computePartBreakdown(
	part: "N1" | "N4",
	title: string,
	subtitle: string,
	answers: Record<string, CBTOptionKey>,
): CBTPartScoreBreakdown {
	const subset = CBT_WORD_QUESTIONS.filter((question) => question.part === part);
	const correctCount = subset.reduce((acc, question) => {
		return acc + (answers[question.id] === question.correctOption ? 1 : 0);
	}, 0);
	const totalCount = subset.length;
	const percentage =
		totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;

	return {
		part,
		title,
		subtitle,
		correctCount,
		totalCount,
		percentage,
	};
}

function buildResultSummary(
	answers: Record<string, CBTOptionKey>,
	timeLeftSeconds: number,
): CBTResultSummary {
	const totalQuestions = CBT_WORD_QUESTIONS.length;
	const answeredCount = CBT_WORD_QUESTIONS.filter((q) => Boolean(answers[q.id])).length;
	const totalCorrect = CBT_WORD_QUESTIONS.reduce((acc, question) => {
		return acc + (answers[question.id] === question.correctOption ? 1 : 0);
	}, 0);
	const percentage =
		totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0;
	const score10 = Number(((totalCorrect / totalQuestions) * 10).toFixed(2));
	const elapsedSeconds = Math.max(0, CBT_DEFAULT_DURATION_SECONDS - timeLeftSeconds);

	const n1 = computePartBreakdown(
		"N1",
		"Phần A • Tình huống N1",
		"Thao tác hệ thống & xử lý sự cố (TECH)",
		answers,
	);
	const n4 = computePartBreakdown(
		"N4",
		"Phần A • Tình huống N4",
		"An toàn thông tin, tuân thủ & thích ứng (SAFE / AD)",
		answers,
	);

	let readinessLabel = "Sẵn sàng cao với môi trường CBT";
	let readinessTone: CBTResultSummary["readinessTone"] = "high";
	let recommendation =
		"Em nắm vững quy trình thao tác, ứng phó sự cố và bảo mật trên máy dùng chung. Có thể thử thêm Chế độ đổi bố cục A/B để tăng độ linh hoạt.";

	if (percentage < 60) {
		readinessLabel = "Cần ôn lại CBT-Guide & thực hành thêm";
		readinessTone = "practice";
		recommendation =
			"Hãy xem kỹ phần giải thích các câu sai bên dưới, đặc biệt chú ý quy tắc tránh nhấn F5 liên tục khi chậm và luôn đăng xuất trên máy dùng chung.";
	} else if (percentage < 85) {
		readinessLabel = "Nền tảng khá vững — cần củng cố tình huống phát sinh";
		readinessTone = "medium";
		recommendation =
			"Em đã làm chủ các thao tác cơ bản. Hãy rà soát lại các câu sai trong phần đánh giá chi tiết để xử lý bình tĩnh hơn khi gặp gián đoạn kết nối.";
	}

	return {
		totalCorrect,
		totalQuestions,
		answeredCount,
		score10,
		percentage,
		elapsedSeconds,
		partBreakdown: [n1, n4],
		readinessLabel,
		readinessTone,
		recommendation,
	};
}

export function useCBTTestSession() {
	const [phase, setPhase] = useState<CBTTestPhase>(() => {
		const session = loadCBTSession();
		const draft = loadCBTDraft();
		if (session && draft && draft.profile.sessionId === session.sessionId) {
			return "taking";
		}
		return "entry";
	});
	const [profile, setProfile] = useState<CBTSessionProfile | null>(() => {
		const session = loadCBTSession();
		const draft = loadCBTDraft();
		if (session && draft && draft.profile.sessionId === session.sessionId) {
			return session;
		}
		return null;
	});
	const [currentIndex, setCurrentIndex] = useState<number>(() => {
		const session = loadCBTSession();
		const draft = loadCBTDraft();
		if (session && draft && draft.profile.sessionId === session.sessionId) {
			const idx = draft.currentIndex;
			return idx >= 0 && idx < CBT_WORD_QUESTIONS.length ? idx : 0;
		}
		return 0;
	});
	const [answers, setAnswers] = useState<Record<string, CBTOptionKey>>(() => {
		const session = loadCBTSession();
		const draft = loadCBTDraft();
		if (session && draft && draft.profile.sessionId === session.sessionId) {
			return draft.answers ?? {};
		}
		return {};
	});
	const [flags, setFlags] = useState<Record<string, boolean>>(() => {
		const session = loadCBTSession();
		const draft = loadCBTDraft();
		if (session && draft && draft.profile.sessionId === session.sessionId) {
			return draft.flags ?? {};
		}
		return {};
	});
	const [timeLeftSeconds, setTimeLeftSeconds] = useState<number>(() => {
		const session = loadCBTSession();
		const draft = loadCBTDraft();
		if (
			session &&
			draft &&
			draft.profile.sessionId === session.sessionId &&
			typeof draft.timeLeftSeconds === "number" &&
			draft.timeLeftSeconds > 0
		) {
			return draft.timeLeftSeconds;
		}
		return CBT_DEFAULT_DURATION_SECONDS;
	});
	const [layoutVariant, setLayoutVariant] = useState<CBTLayoutVariant>(() => {
		const session = loadCBTSession();
		const draft = loadCBTDraft();
		if (session && draft && draft.profile.sessionId === session.sessionId) {
			return draft.layoutVariant === "B" ? "B" : "A";
		}
		return "A";
	});
	const [isSimulatedOffline, setIsSimulatedOffline] = useState(false);

	const reconnectHandlerRef = useRef<() => void>(() => {});
	const handleOnlineReconnect = useCallback(() => {
		reconnectHandlerRef.current();
	}, []);

	const connectionMonitor = useExamConnectionMonitor({
		onOnlineReconnect: handleOnlineReconnect,
	});
	const {
		markSaved,
		markError,
		markDirty,
		setVerifying,
		dismissRecoveredNotice,
	} = connectionMonitor;

	const currentStateRef = useRef({
		profile,
		currentIndex,
		answers,
		flags,
		timeLeftSeconds,
		layoutVariant,
		isSimulatedOffline,
	});
	useEffect(() => {
		currentStateRef.current = {
			profile,
			currentIndex,
			answers,
			flags,
			timeLeftSeconds,
			layoutVariant,
			isSimulatedOffline,
		};
	}, [
		answers,
		currentIndex,
		flags,
		isSimulatedOffline,
		layoutVariant,
		profile,
		timeLeftSeconds,
	]);

	useEffect(() => {
		reconnectHandlerRef.current = () => {
			const snap = currentStateRef.current;
			if (!snap.isSimulatedOffline && snap.profile) {
				saveCBTDraft({
					profile: snap.profile,
					currentIndex: snap.currentIndex,
					answers: snap.answers,
					flags: snap.flags,
					timeLeftSeconds: snap.timeLeftSeconds,
					layoutVariant: snap.layoutVariant,
					updatedAt: Date.now(),
				});
				markSaved();
			}
		};
	}, [markSaved]);

	const persistDraftSnapshot = useCallback(
		(overrides?: Partial<{
			currentIndex: number;
			answers: Record<string, CBTOptionKey>;
			flags: Record<string, boolean>;
			timeLeftSeconds: number;
			layoutVariant: CBTLayoutVariant;
		}>) => {
			const snap = currentStateRef.current;
			if (!snap.profile) return;
			saveCBTDraft({
				profile: snap.profile,
				currentIndex: overrides?.currentIndex ?? snap.currentIndex,
				answers: overrides?.answers ?? snap.answers,
				flags: overrides?.flags ?? snap.flags,
				timeLeftSeconds: overrides?.timeLeftSeconds ?? snap.timeLeftSeconds,
				layoutVariant: overrides?.layoutVariant ?? snap.layoutVariant,
				updatedAt: Date.now(),
			});
		},
		[],
	);

	// Persist periodically and warn once if browser detects real reload restoration
	useEffect(() => {
		if (phase !== "taking" || !profile) return;
		const timer = setInterval(() => {
			setTimeLeftSeconds((prev) => {
				if (prev <= 1) {
					clearInterval(timer);
					setPhase("result");
					toast.info("Đã hết thời gian làm bài — hệ thống tự động nộp bài.");
					return 0;
				}
				const next = prev - 1;
				if (next % 5 === 0) {
					persistDraftSnapshot({ timeLeftSeconds: next });
				}
				return next;
			});
		}, 1000);

		return () => clearInterval(timer);
	}, [persistDraftSnapshot, phase, profile]);

	const startSession = useCallback(
		(newProfile: CBTSessionProfile) => {
			clearAllCBTStorage();
			saveCBTSession(newProfile);
			saveCBTDraft({
				profile: newProfile,
				currentIndex: 0,
				answers: {},
				flags: {},
				timeLeftSeconds: CBT_DEFAULT_DURATION_SECONDS,
				layoutVariant: "A",
				updatedAt: Date.now(),
			});

			setProfile(newProfile);
			setCurrentIndex(0);
			setAnswers({});
			setFlags({});
			setTimeLeftSeconds(CBT_DEFAULT_DURATION_SECONDS);
			setLayoutVariant("A");
			setIsSimulatedOffline(false);
			setPhase("taking");
			markSaved();
			toast.success(
				`Đã mở phiên thi CBT-Ready cho ${newProfile.candidateCode}.`,
			);
		},
		[markSaved],
	);

	const selectAnswer = useCallback(
		(questionId: string, option: CBTOptionKey) => {
			setAnswers((prev) => {
				const next = { ...prev, [questionId]: option };
				persistDraftSnapshot({ answers: next });
				return next;
			});
			if (isSimulatedOffline || !connectionMonitor.connectionState.isOnline) {
				markDirty();
			} else {
				markSaved();
			}
		},
		[
			connectionMonitor.connectionState.isOnline,
			isSimulatedOffline,
			markDirty,
			markSaved,
			persistDraftSnapshot,
		],
	);

	const toggleFlag = useCallback(
		(questionId: string) => {
			setFlags((prev) => {
				const next = { ...prev, [questionId]: !prev[questionId] };
				persistDraftSnapshot({ flags: next });
				return next;
			});
		},
		[persistDraftSnapshot],
	);

	const goToQuestion = useCallback(
		(index: number) => {
			if (index < 0 || index >= CBT_WORD_QUESTIONS.length) return;
			setCurrentIndex(index);
			persistDraftSnapshot({ currentIndex: index });
		},
		[persistDraftSnapshot],
	);

	const toggleLayoutVariant = useCallback(() => {
		setLayoutVariant((prev) => {
			const next: CBTLayoutVariant = prev === "A" ? "B" : "A";
			persistDraftSnapshot({ layoutVariant: next });
			toast.info(
				next === "B"
					? "Đã chuyển sang Giao diện Phiên bản B (nút chuyển câu đặt phía trên)."
					: "Đã quay lại Giao diện Phiên bản A (nút chuyển câu đặt phía dưới).",
			);
			return next;
		});
	}, [persistDraftSnapshot]);

	const triggerSimulatedOffline = useCallback(() => {
		setIsSimulatedOffline(true);
		markError("Đang mô phỏng tình huống mất kết nối mạng (CBT-Ready Mức 2).");
		toast.warning(
			"Đã kích hoạt giả lập mất kết nối — hãy quan sát cảnh báo an toàn và tránh nhấn F5.",
		);
	}, [markError]);

	const checkAndSync = useCallback(() => {
		setVerifying(true);
		const realOffline =
			typeof navigator !== "undefined" && navigator.onLine === false;

		if (realOffline) {
			markError("Thiết bị vẫn đang mất kết nối Internet.");
			setVerifying(false);
			toast.error(
				"Mạng thật vẫn chưa kết nối lại. Dữ liệu làm bài của em vẫn an toàn trên máy.",
			);
			return;
		}

		setIsSimulatedOffline(false);
		persistDraftSnapshot();
		markSaved();
		setVerifying(false);

		const snap = currentStateRef.current;
		const completed = Object.keys(snap.answers).length;
		toast.success(
			`Đã xác minh trạng thái: ${completed}/${CBT_WORD_QUESTIONS.length} câu vẫn nguyên vẹn — tiếp tục tại Câu ${snap.currentIndex + 1}.`,
		);
	}, [markError, markSaved, persistDraftSnapshot, setVerifying]);

	const submitExam = useCallback(() => {
		persistDraftSnapshot();
		setIsSimulatedOffline(false);
		setPhase("result");
		toast.success("Đã nộp bài thi CBT-Ready thành công.");
	}, [persistDraftSnapshot]);

	const restartTest = useCallback(() => {
		const activeProfile = currentStateRef.current.profile;
		if (!activeProfile) {
			setPhase("entry");
			return;
		}
		startSession({
			...activeProfile,
			startedAt: Date.now(),
			sessionId: `CBT-${Date.now().toString(36).toUpperCase()}`,
		});
	}, [startSession]);

	const endSessionAndLogout = useCallback(() => {
		clearAllCBTStorage();
		setProfile(null);
		setAnswers({});
		setFlags({});
		setCurrentIndex(0);
		setIsSimulatedOffline(false);
		setTimeLeftSeconds(CBT_DEFAULT_DURATION_SECONDS);
		setLayoutVariant("A");
		setPhase("ended");
		toast.success("Đã kết thúc phiên và xóa sạch dữ liệu tạm trên trình duyệt.");
	}, []);

	const resetToEntry = useCallback(() => {
		clearAllCBTStorage();
		setProfile(null);
		setAnswers({});
		setFlags({});
		setCurrentIndex(0);
		setIsSimulatedOffline(false);
		setTimeLeftSeconds(CBT_DEFAULT_DURATION_SECONDS);
		setLayoutVariant("A");
		setPhase("entry");
	}, []);

	const effectiveConnectionState: ExamConnectionState = useMemo(() => {
		if (!isSimulatedOffline) {
			return connectionMonitor.connectionState;
		}
		return {
			...connectionMonitor.connectionState,
			isOnline: false,
			syncStatus: "offline",
			justRecovered: false,
			lastErrorMessage:
				"Đang chạy chế độ mô phỏng mất kết nối (CBT-Ready Mức độ 2).",
		};
	}, [connectionMonitor.connectionState, isSimulatedOffline]);

	const answeredCount = useMemo(
		() => CBT_WORD_QUESTIONS.filter((q) => Boolean(answers[q.id])).length,
		[answers],
	);
	const flaggedCount = useMemo(
		() => CBT_WORD_QUESTIONS.filter((q) => Boolean(flags[q.id])).length,
		[flags],
	);
	const firstUnansweredIndex = useMemo(() => {
		const idx = CBT_WORD_QUESTIONS.findIndex((q) => !answers[q.id]);
		return idx >= 0 ? idx : null;
	}, [answers]);

	const resultSummary = useMemo(
		() => buildResultSummary(answers, timeLeftSeconds),
		[answers, timeLeftSeconds],
	);

	return {
		phase,
		profile,
		currentIndex,
		currentQuestion: CBT_WORD_QUESTIONS[currentIndex] ?? CBT_WORD_QUESTIONS[0],
		answers,
		flags,
		answeredCount,
		flaggedCount,
		firstUnansweredIndex,
		timeLeftSeconds,
		layoutVariant,
		isSimulatedOffline,
		connectionState: effectiveConnectionState,
		resultSummary,
		startSession,
		selectAnswer,
		toggleFlag,
		goToQuestion,
		toggleLayoutVariant,
		triggerSimulatedOffline,
		checkAndSync,
		dismissRecoveredNotice,
		submitExam,
		restartTest,
		endSessionAndLogout,
		resetToEntry,
	};
}
