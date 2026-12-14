import { describe, expect, it } from "vitest";
import {
	isShortAnswerMatch,
	scoreGraduationExam,
	scoreTFQuestion,
} from "@/features/graduation-exam/lib/scoring";
import type {
	GraduationAnswersState,
	GraduationExamData,
	GraduationTFStatement,
} from "@/features/graduation-exam/types";

describe("isShortAnswerMatch", () => {
	it("matches Vietnamese comma decimals and dot decimals equivalently", () => {
		expect(isShortAnswerMatch("7,35", ["7.35"])).toBe(true);
		expect(isShortAnswerMatch(" 7.35 ", ["7,35"])).toBe(true);
		expect(isShortAnswerMatch("-12,50", ["-12.5"])).toBe(true);
		expect(isShortAnswerMatch("2520", ["2520"])).toBe(true);
		expect(isShortAnswerMatch("2521", ["2520"])).toBe(false);
		expect(isShortAnswerMatch("", ["2520"])).toBe(false);
	});
});

describe("scoreTFQuestion", () => {
	const stmts: GraduationTFStatement[] = [
		{ key: "a", content: "1", isCorrect: true },
		{ key: "b", content: "2", isCorrect: true },
		{ key: "c", content: "3", isCorrect: false },
		{ key: "d", content: "4", isCorrect: false },
	];

	it("applies exact Bộ GD&ĐT 2025 TF scoring ladder (0 / 0.1 / 0.25 / 0.5 / 1.0)", () => {
		expect(scoreTFQuestion(stmts, { a: false, b: false, c: true, d: true }).earnedPoints).toBe(0);
		expect(scoreTFQuestion(stmts, { a: true, b: false, c: true, d: true }).earnedPoints).toBe(0.1);
		expect(scoreTFQuestion(stmts, { a: true, b: true, c: true, d: true }).earnedPoints).toBe(0.25);
		expect(scoreTFQuestion(stmts, { a: true, b: true, c: false, d: true }).earnedPoints).toBe(0.5);
		expect(scoreTFQuestion(stmts, { a: true, b: true, c: false, d: false }).earnedPoints).toBe(1.0);
	});
});

describe("scoreGraduationExam", () => {
	it("computes 10.00 max score for Toán 22-question structure (12 MC + 4 TF + 6 SA)", () => {
		const questions = [
			...Array.from({ length: 12 }, (_, i) => ({
				id: `mc-${i + 1}`,
				number: i + 1,
				type: "MC" as const,
				content: `MC ${i + 1}`,
				solution: "",
				passageId: null,
				correctOption: "A" as const,
			})),
			...Array.from({ length: 4 }, (_, i) => ({
				id: `tf-${i + 1}`,
				number: 13 + i,
				type: "TF" as const,
				content: `TF ${i + 1}`,
				solution: "",
				passageId: null,
				statements: [
					{ key: "a" as const, content: "s1", isCorrect: true },
					{ key: "b" as const, content: "s2", isCorrect: false },
					{ key: "c" as const, content: "s3", isCorrect: true },
					{ key: "d" as const, content: "s4", isCorrect: false },
				],
			})),
			...Array.from({ length: 6 }, (_, i) => ({
				id: `sa-${i + 1}`,
				number: 17 + i,
				type: "SA" as const,
				content: `SA ${i + 1}`,
				solution: "",
				passageId: null,
				correctAnswers: ["10,5"],
			})),
		];

		const exam: GraduationExamData = {
			id: "toan-sample",
			title: "Toán 2026",
			subject: "Toán",
			year: "2026",
			examCode: null,
			durationMinutes: 90,
			questionCount: 22,
			countsByType: { mc: 12, tf: 4, sa: 6 },
			passages: {},
			questions,
		};

		const allCorrect: GraduationAnswersState = {
			mc: Object.fromEntries(Array.from({ length: 12 }, (_, i) => [`mc-${i + 1}`, "A" as const])),
			tf: Object.fromEntries(
				Array.from({ length: 4 }, (_, i) => [
					`tf-${i + 1}`,
					{ a: true, b: false, c: true, d: false },
				]),
			),
			sa: Object.fromEntries(Array.from({ length: 6 }, (_, i) => [`sa-${i + 1}`, "10.5"])),
		};

		const fullResult = scoreGraduationExam(exam, allCorrect, 600);
		expect(fullResult.score10).toBe(10);
		expect(fullResult.rawMaxPoints).toBe(10);
		expect(fullResult.correctCount).toBe(22);

		// Partial check: 10 MC (2.5) + 4 TF * 3-of-4 (2.0) + 2 SA (1.0) = 5.5
		const partialAnswers: GraduationAnswersState = {
			mc: Object.fromEntries(Array.from({ length: 10 }, (_, i) => [`mc-${i + 1}`, "A" as const])),
			tf: Object.fromEntries(
				Array.from({ length: 4 }, (_, i) => [
					`tf-${i + 1}`,
					{ a: true, b: false, c: true, d: true },
				]),
			),
			sa: { "sa-1": "10,5", "sa-2": "10.5" },
		};
		const partialResult = scoreGraduationExam(exam, partialAnswers, 900);
		expect(partialResult.score10).toBe(5.5);
		expect(partialResult.partialCount).toBe(4);
	});

	it("scales non-10 raw totals cleanly (e.g., Tin học 24 MC + 6 TF = 12 raw -> 10.00)", () => {
		const exam: GraduationExamData = {
			id: "tin-sample",
			title: "Tin học 2026",
			subject: "Tin học",
			year: "2026",
			examCode: "0525",
			durationMinutes: 50,
			questionCount: 30,
			countsByType: { mc: 24, tf: 6, sa: 0 },
			passages: {},
			questions: [
				...Array.from({ length: 24 }, (_, i) => ({
					id: `mc-${i + 1}`,
					number: i + 1,
					type: "MC" as const,
					content: "MC",
					solution: "",
					passageId: null,
					correctOption: "B" as const,
				})),
				...Array.from({ length: 6 }, (_, i) => ({
					id: `tf-${i + 1}`,
					number: 25 + i,
					type: "TF" as const,
					content: "TF",
					solution: "",
					passageId: null,
					statements: [
						{ key: "a" as const, content: "1", isCorrect: true },
						{ key: "b" as const, content: "2", isCorrect: true },
						{ key: "c" as const, content: "3", isCorrect: false },
						{ key: "d" as const, content: "4", isCorrect: false },
					],
				})),
			],
		};

		const fullAnswers: GraduationAnswersState = {
			mc: Object.fromEntries(Array.from({ length: 24 }, (_, i) => [`mc-${i + 1}`, "B" as const])),
			tf: Object.fromEntries(
				Array.from({ length: 6 }, (_, i) => [
					`tf-${i + 1}`,
					{ a: true, b: true, c: false, d: false },
				]),
			),
			sa: {},
		};
		const res = scoreGraduationExam(exam, fullAnswers, 300);
		expect(res.rawMaxPoints).toBe(12);
		expect(res.score10).toBe(10);
	});
});
