import {
	hasAnswerValue,
	hasTfAnswerValue,
} from "@/features/exam/lib/exam-answer-value.helpers";

export type QuestionNavigatorFilter = "all" | "unanswered" | "flagged";

export interface NavigatorQuestion {
	id: string;
	type?: string | number;
	passageId?: string | null;
	groupId?: string | null;
}

export function resolveNavigatorQuestionId(
	index: number,
	questions?: NavigatorQuestion[],
): string {
	return questions?.[index]?.id ?? `q-${index + 1}`;
}

export function getNavigatorQuestionState(
	questionId: string,
	answers: Record<string, string>,
	tfAnswers: Record<string, Record<string, boolean>>,
	flags: Record<string, boolean>,
) {
	return {
		isAnswered:
			hasAnswerValue(answers[questionId]) ||
			hasTfAnswerValue(tfAnswers[questionId]),
		isFlagged: !!flags[questionId],
	};
}

export function findFirstUnansweredIndex({
	totalQuestions,
	questions,
	answers,
	tfAnswers = {},
}: {
	totalQuestions: number;
	questions?: NavigatorQuestion[];
	answers: Record<string, string>;
	tfAnswers?: Record<string, Record<string, boolean>>;
}): number | null {
	const count = questions?.length ?? totalQuestions;
	for (let index = 0; index < count; index++) {
		const questionId = resolveNavigatorQuestionId(index, questions);
		const { isAnswered } = getNavigatorQuestionState(
			questionId,
			answers,
			tfAnswers,
			{},
		);
		if (!isAnswered) return index;
	}
	return null;
}

export function findNextUnansweredIndex({
	totalQuestions,
	currentIndex,
	questions,
	answers,
	tfAnswers = {},
}: {
	totalQuestions: number;
	currentIndex: number;
	questions?: NavigatorQuestion[];
	answers: Record<string, string>;
	tfAnswers?: Record<string, Record<string, boolean>>;
}): number | null {
	const count = questions?.length ?? totalQuestions;
	if (count <= 0) return null;
	const start = currentIndex >= 0 ? (currentIndex + 1) % count : 0;
	for (let offset = 0; offset < count; offset++) {
		const index = (start + offset) % count;
		const questionId = resolveNavigatorQuestionId(index, questions);
		const { isAnswered } = getNavigatorQuestionState(
			questionId,
			answers,
			tfAnswers,
			{},
		);
		if (!isAnswered) return index;
	}
	return null;
}

export function getNavigatorFilterCounts({
	totalQuestions,
	questions,
	answers,
	tfAnswers = {},
	flags,
}: {
	totalQuestions: number;
	questions?: NavigatorQuestion[];
	answers: Record<string, string>;
	tfAnswers?: Record<string, Record<string, boolean>>;
	flags: Record<string, boolean>;
}): { all: number; unanswered: number; flagged: number } {
	const count = questions?.length ?? totalQuestions;
	let unanswered = 0;
	let flagged = 0;
	for (let index = 0; index < count; index++) {
		const questionId = resolveNavigatorQuestionId(index, questions);
		const state = getNavigatorQuestionState(
			questionId,
			answers,
			tfAnswers,
			flags,
		);
		if (!state.isAnswered) unanswered++;
		if (state.isFlagged) flagged++;
	}
	return { all: count, unanswered, flagged };
}

export function matchesNavigatorFilter(
	filter: QuestionNavigatorFilter,
	state: { isAnswered: boolean; isFlagged: boolean },
): boolean {
	if (filter === "unanswered") return !state.isAnswered;
	if (filter === "flagged") return state.isFlagged;
	return true;
}
