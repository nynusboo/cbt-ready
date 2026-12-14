import type {
	GraduationAnswersState,
	GraduationHistoryItem,
} from "@/features/graduation-exam/types";

const DRAFT_PREFIX = "cbt_grad_draft_";
const HISTORY_KEY = "cbt_grad_history_v1";

export interface GraduationDraftSnapshot {
	examId: string;
	candidateName: string;
	currentIndex: number;
	answers: GraduationAnswersState;
	flags: Record<string, boolean>;
	timeLeftSeconds: number;
	updatedAt: number;
}

export function loadGraduationDraft(examId: string): GraduationDraftSnapshot | null {
	try {
		const raw = window.localStorage.getItem(`${DRAFT_PREFIX}${examId}`);
		if (!raw) return null;
		const parsed = JSON.parse(raw) as GraduationDraftSnapshot;
		if (parsed && parsed.examId === examId && parsed.answers) {
			return parsed;
		}
		return null;
	} catch {
		return null;
	}
}

export function saveGraduationDraft(snapshot: GraduationDraftSnapshot): void {
	try {
		window.localStorage.setItem(
			`${DRAFT_PREFIX}${snapshot.examId}`,
			JSON.stringify(snapshot),
		);
	} catch {
		// Ignore storage quota errors
	}
}

export function clearGraduationDraft(examId: string): void {
	try {
		window.localStorage.removeItem(`${DRAFT_PREFIX}${examId}`);
	} catch {
		// Ignore
	}
}

export function loadGraduationHistory(): GraduationHistoryItem[] {
	try {
		const raw = window.localStorage.getItem(HISTORY_KEY);
		if (!raw) return [];
		const parsed = JSON.parse(raw);
		return Array.isArray(parsed) ? (parsed as GraduationHistoryItem[]) : [];
	} catch {
		return [];
	}
}

export function appendGraduationHistory(item: GraduationHistoryItem): void {
	try {
		const current = loadGraduationHistory();
		const updated = [item, ...current].slice(0, 60);
		window.localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
	} catch {
		// Ignore
	}
}

export function getBestScoreByExam(
	history: GraduationHistoryItem[],
): Record<string, GraduationHistoryItem> {
	const map: Record<string, GraduationHistoryItem> = {};
	for (const item of history) {
		const prev = map[item.examId];
		if (!prev || item.score10 > prev.score10) {
			map[item.examId] = item;
		}
	}
	return map;
}
