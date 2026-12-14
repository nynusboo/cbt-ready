import { describe, expect, it } from "vitest";
import {
	CBT_EXTERNAL_RESOURCES,
	getRealPracticeUrl,
} from "@/features/cbt-ready/data/cbt-project-content";
import { CBT_WORD_QUESTIONS } from "@/features/cbt-ready/data/cbt-word-questions";

describe("CBT_WORD_QUESTIONS", () => {
	it("contains all 20 sequential Word questions split cleanly into N1 (13) and N4 (7)", () => {
		expect(CBT_WORD_QUESTIONS).toHaveLength(20);
		expect(CBT_WORD_QUESTIONS.map((q) => q.number)).toEqual(
			Array.from({ length: 20 }, (_, i) => i + 1),
		);

		const n1 = CBT_WORD_QUESTIONS.filter((q) => q.part === "N1");
		const n4 = CBT_WORD_QUESTIONS.filter((q) => q.part === "N4");
		expect(n1).toHaveLength(13);
		expect(n4).toHaveLength(7);
	});

	it("ensures every question has 4 A-D options, a valid correctOption, and a non-empty explanation", () => {
		for (const question of CBT_WORD_QUESTIONS) {
			expect(question.options.map((opt) => opt.key)).toEqual([
				"A",
				"B",
				"C",
				"D",
			]);
			expect(
				question.options.some((opt) => opt.key === question.correctOption),
			).toBe(true);
			expect(question.prompt.trim().length).toBeGreaterThan(5);
			expect(question.explanation.trim().length).toBeGreaterThan(10);
		}
	});

	it("maps exact expected answers from the HMD26-011 Word bank", () => {
		const answersByNumber = Object.fromEntries(
			CBT_WORD_QUESTIONS.map((q) => [q.number, q.correctOption]),
		);

		expect(answersByNumber).toEqual({
			1: "A",
			2: "B",
			3: "C",
			4: "A",
			5: "B",
			6: "A",
			7: "A",
			8: "C",
			9: "A",
			10: "B",
			11: "C",
			12: "A",
			13: "C",
			14: "C",
			15: "A",
			16: "C",
			17: "B",
			18: "C",
			19: "B",
			20: "C",
		});
	});
});

describe("getRealPracticeUrl", () => {
	it("always points to https://studynyn.us/practice in standalone deployment", () => {
		expect(getRealPracticeUrl("cbt.studynyn.us")).toBe(
			"https://studynyn.us/practice",
		);
		expect(getRealPracticeUrl("cbt-ready.vercel.app")).toBe(
			"https://studynyn.us/practice",
		);
		expect(getRealPracticeUrl("localhost")).toBe(
			"https://studynyn.us/practice",
		);
	});
});

describe("CBT_EXTERNAL_RESOURCES", () => {
	it("exposes valid HTTPS URLs for CBT-RAT Form, CBT-Guide Flipbook, and Situational Video", () => {
		expect(CBT_EXTERNAL_RESOURCES.cbtRatFormUrl).toMatch(
			/^https:\/\/docs\.google\.com\/forms\//,
		);
		expect(CBT_EXTERNAL_RESOURCES.cbtGuideFlipbookUrl).toBe(
			"https://heyzine.com/flip-book/7a9a62e776.html",
		);
		expect(CBT_EXTERNAL_RESOURCES.situationVideoEmbedUrl).toContain(
			"youtube-nocookie.com/embed/i-duuQ1lBvQ",
		);
		expect(CBT_EXTERNAL_RESOURCES.situationVideoThumbnailUrl).toContain(
			"i.ytimg.com/vi/i-duuQ1lBvQ/",
		);
	});
});
