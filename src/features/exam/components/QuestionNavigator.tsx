import { useUiLanguage, useTranslation } from "@/shared/lib/i18n";
import { memo, useMemo, useState } from "react";
import {
	findNextUnansweredIndex,
	getNavigatorFilterCounts,
	type NavigatorQuestion,
	type QuestionNavigatorFilter,
} from "./question-navigator.helpers";
import {
	QuestionNavigatorFilterBar,
	QuestionNavigatorGrid,
	QuestionNavigatorLegend,
} from "./QuestionNavigator.parts";

interface QuestionNavigatorProps {
	totalQuestions: number;
	currentIndex: number;
	answers: Record<string, string>;
	tfAnswers?: Record<string, Record<string, boolean>>;
	flags: Record<string, boolean>;
	onNavigate: (index: number) => void;
	questions?: NavigatorQuestion[];
	hideTitle?: boolean;
}

export const QuestionNavigator = memo(
	({
		totalQuestions,
		currentIndex,
		answers,
		tfAnswers = {},
		flags,
		onNavigate,
		questions,
		hideTitle = false,
	}: QuestionNavigatorProps) => {
		useUiLanguage();

		const { t } = useTranslation("practice");
		const [filter, setFilter] = useState<QuestionNavigatorFilter>("all");

		const counts = useMemo(
			() =>
				getNavigatorFilterCounts({
					totalQuestions,
					questions,
					answers,
					tfAnswers,
					flags,
				}),
			[answers, flags, questions, tfAnswers, totalQuestions],
		);

		const handleJumpNextUnanswered = () => {
			const nextIndex = findNextUnansweredIndex({
				totalQuestions,
				currentIndex,
				questions,
				answers,
				tfAnswers,
			});
			if (nextIndex !== null) {
				onNavigate(nextIndex);
			}
		};

		const hasPassages = Boolean(questions?.some((q) => Boolean(q.passageId)));

		return (
			<div
				className="bg-card rounded-2xl p-6 shadow-sm border border-border h-full flex flex-col"
				role="navigation"
				aria-label={t("taking_exam.navigator.title")}
			>
				{!hideTitle && (
					<h3 className="font-bold text-foreground mb-4">
						{t("taking_exam.navigator.title")}
					</h3>
				)}

				<QuestionNavigatorFilterBar
					filter={filter}
					counts={counts}
					onFilterChange={setFilter}
					onJumpNextUnanswered={handleJumpNextUnanswered}
				/>
				<QuestionNavigatorLegend hasPassages={hasPassages} />
				<QuestionNavigatorGrid
					answers={answers}
					currentIndex={currentIndex}
					flags={flags}
					onNavigate={onNavigate}
					questions={questions}
					tfAnswers={tfAnswers}
					totalQuestions={totalQuestions}
					filter={filter}
				/>
			</div>
		);
	},
);
