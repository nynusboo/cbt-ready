import { act, renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { CBT_WORD_QUESTIONS } from "@/features/cbt-ready/data/cbt-word-questions";
import { useCBTTestSession } from "@/features/cbt-ready/hooks/useCBTTestSession";
import {
	CBT_DRAFT_STORAGE_KEY,
	CBT_SESSION_STORAGE_KEY,
} from "@/features/cbt-ready/lib/cbt-storage";
import type { CBTSessionProfile } from "@/features/cbt-ready/types";

vi.mock("sonner", () => ({
	toast: {
		success: vi.fn(),
		info: vi.fn(),
		warning: vi.fn(),
		error: vi.fn(),
	},
}));

const SAMPLE_PROFILE: CBTSessionProfile = {
	candidateCode: "HS11A_023",
	candidateName: "HS11A_023",
	schoolOrClass: "THPT chuyên Huỳnh Mẫn Đạt",
	mode: "adaptive",
	startedAt: Date.now(),
	sessionId: "CBT-TEST-01",
};

describe("useCBTTestSession", () => {
	beforeEach(() => {
		window.localStorage.clear();
		window.sessionStorage.clear();
		Object.defineProperty(window.navigator, "onLine", {
			configurable: true,
			value: true,
		});
	});

	it("supports check-in, navigation Q1 -> Q4 -> Q2, changing answers, flagging, and layout A/B switching", () => {
		const { result } = renderHook(() => useCBTTestSession());

		expect(result.current.phase).toBe("entry");

		act(() => {
			result.current.startSession(SAMPLE_PROFILE);
		});

		expect(result.current.phase).toBe("taking");
		expect(result.current.currentIndex).toBe(0);

		act(() => {
			result.current.selectAnswer("cbt-q1", "A");
			result.current.goToQuestion(3); // Câu 4
			result.current.selectAnswer("cbt-q4", "A");
			result.current.goToQuestion(1); // Câu 2
			result.current.selectAnswer("cbt-q2", "A");
			result.current.selectAnswer("cbt-q2", "B"); // Change answer
			result.current.toggleFlag("cbt-q2");
			result.current.toggleLayoutVariant();
		});

		expect(result.current.currentIndex).toBe(1);
		expect(result.current.answers["cbt-q1"]).toBe("A");
		expect(result.current.answers["cbt-q4"]).toBe("A");
		expect(result.current.answers["cbt-q2"]).toBe("B");
		expect(result.current.flags["cbt-q2"]).toBe(true);
		expect(result.current.answeredCount).toBe(3);
		expect(result.current.flaggedCount).toBe(1);
		expect(result.current.layoutVariant).toBe("B");
	});

	it("handles simulated offline outage and post-incident sync recovery without losing answers", () => {
		const { result } = renderHook(() => useCBTTestSession());

		act(() => {
			result.current.startSession(SAMPLE_PROFILE);
			result.current.selectAnswer("cbt-q1", "A");
			result.current.goToQuestion(10); // Câu 11
			result.current.triggerSimulatedOffline();
		});

		expect(result.current.isSimulatedOffline).toBe(true);
		expect(result.current.connectionState.isOnline).toBe(false);
		expect(result.current.connectionState.syncStatus).toBe("offline");

		act(() => {
			result.current.checkAndSync();
		});

		expect(result.current.isSimulatedOffline).toBe(false);
		expect(result.current.connectionState.isOnline).toBe(true);
		expect(result.current.connectionState.syncStatus).toBe("saved");
		expect(result.current.connectionState.justRecovered).toBe(true);
		expect(result.current.currentIndex).toBe(10);
		expect(result.current.answers["cbt-q1"]).toBe("A");
	});

	it("computes accurate N1 & N4 score breakdown and wipes all CBT storage on logout", () => {
		const { result } = renderHook(() => useCBTTestSession());

		act(() => {
			result.current.startSession(SAMPLE_PROFILE);
			for (const question of CBT_WORD_QUESTIONS) {
				result.current.selectAnswer(question.id, question.correctOption);
			}
			result.current.submitExam();
		});

		expect(result.current.phase).toBe("result");
		expect(result.current.resultSummary.totalCorrect).toBe(20);
		expect(result.current.resultSummary.score10).toBe(10);
		expect(result.current.resultSummary.partBreakdown[0]?.correctCount).toBe(13);
		expect(result.current.resultSummary.partBreakdown[1]?.correctCount).toBe(7);

		expect(window.sessionStorage.getItem(CBT_SESSION_STORAGE_KEY)).not.toBeNull();
		expect(window.localStorage.getItem(CBT_DRAFT_STORAGE_KEY)).not.toBeNull();

		act(() => {
			result.current.endSessionAndLogout();
		});

		expect(result.current.phase).toBe("ended");
		expect(window.sessionStorage.getItem(CBT_SESSION_STORAGE_KEY)).toBeNull();
		expect(window.localStorage.getItem(CBT_DRAFT_STORAGE_KEY)).toBeNull();
	});
});
