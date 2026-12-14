import { uiText, useUiLanguage, useTranslation } from "@/shared/lib/i18n";

import { SkipForward } from "lucide-react";
import {
	getNavigatorQuestionState,
	matchesNavigatorFilter,
	resolveNavigatorQuestionId,
	type NavigatorQuestion,
	type QuestionNavigatorFilter,
} from "@/features/exam/components/question-navigator.helpers";
import { cn } from "@/shared/lib/utils";

interface QuestionNavigatorGridProps {
	totalQuestions: number;
	currentIndex: number;
	answers: Record<string, string>;
	tfAnswers: Record<string, Record<string, boolean>>;
	flags: Record<string, boolean>;
	onNavigate: (index: number) => void;
	questions?: NavigatorQuestion[];
	filter?: QuestionNavigatorFilter;
}

interface QuestionNavigatorButtonProps {
	index: number;
	currentIndex: number;
	questionId: string;
	hasPassage?: boolean;
	answers: Record<string, string>;
	tfAnswers: Record<string, Record<string, boolean>>;
	flags: Record<string, boolean>;
	onNavigate: (index: number) => void;
}

function getQuestionGroups(questions: NavigatorQuestion[]) {
	const groups: Record<string, number[]> = {
		MC: [],
		TF: [],
		SA: [],
		ES: [],
		MA: [],
		OTHER: [],
	};

	questions.forEach((question, index) => {
		const type = String(question.type || "OTHER");
		if (groups[type]) groups[type].push(index);
		else groups.OTHER.push(index);
	});

	return groups;
}

function getQuestionStatusClass({
	isCurrent,
	isAnswered,
	isFlagged,
}: {
	isCurrent: boolean;
	isAnswered: boolean;
	isFlagged: boolean;
}) {
	if (isCurrent) {
		return "border-destructive text-destructive font-bold bg-background ring-1 ring-destructive/30";
	}
	if (isAnswered) {
		return isFlagged
			? "bg-chart-2/10 text-chart-2 border-amber-500 font-medium ring-1 ring-amber-500/50"
			: "bg-chart-2/10 text-chart-2 border-chart-2/40 font-medium";
	}
	if (isFlagged) {
		return "bg-amber-500/20 border-amber-500 text-amber-800 dark:text-amber-200 font-medium";
	}
	return "bg-card border-border text-muted-foreground hover:border-primary/30";
}

function QuestionNavigatorButton({
	index,
	currentIndex,
	questionId,
	hasPassage,
	answers,
	tfAnswers,
	flags,
	onNavigate,
}: QuestionNavigatorButtonProps) {
  useUiLanguage();

	const { t } = useTranslation("practice");
	const isCurrent = currentIndex === index;
	const { isAnswered, isFlagged } = getNavigatorQuestionState(
		questionId,
		answers,
		tfAnswers,
		flags,
	);
	const answerLabel = isAnswered
		? t("taking_exam.navigator.answered").toLowerCase()
		: t("taking_exam.navigator.unanswered").toLowerCase();
	const flagLabel = isFlagged
		? ` - ${t("taking_exam.navigator.flagged").toLowerCase()}`
		: "";

	return (
		<button
			type="button"
			aria-current={isCurrent ? "true" : undefined}
			aria-label={`${t("taking_exam.navigator.title")} ${index + 1} - ${answerLabel}${flagLabel}${hasPassage ? uiText(" - Có bài đọc") : ""}`}
			className={cn(
				"relative aspect-square rounded-lg flex items-center justify-center text-xs border transition-all",
				getQuestionStatusClass({ isCurrent, isAnswered, isFlagged }),
			)}
			onClick={() => onNavigate(index)}
		>
			{isFlagged && (
				<span
					className="absolute top-1 left-1 w-2 h-2 rounded-full bg-amber-500 ring-1 ring-background"
					title={uiText("Câu hỏi đã đánh dấu để xem lại")}
				/>
			)}
			{hasPassage && (
				<span
					className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-primary"
					title={uiText("Câu hỏi có bài đọc")}
				/>
			)}
			{index + 1}
		</button>
	);
}

function NavigatorFilteredEmptyState({
	filter,
}: {
	filter: QuestionNavigatorFilter;
}) {
	useUiLanguage();

	return (
		<div className="rounded-xl border border-dashed border-border bg-muted/40 px-3 py-5 text-center text-xs text-muted-foreground">
			{filter === "unanswered"
				? uiText("Tất cả câu hỏi đã được trả lời.")
				: uiText("Chưa có câu hỏi nào được đánh dấu.")}
		</div>
	);
}

function FlatQuestionGrid(props: QuestionNavigatorGridProps) {
  useUiLanguage();

	const filter = props.filter ?? "all";
	const indices = Array.from({ length: props.totalQuestions }, (_, index) => index).filter(
		(index) => {
			const questionId = resolveNavigatorQuestionId(index, props.questions);
			const state = getNavigatorQuestionState(
				questionId,
				props.answers,
				props.tfAnswers,
				props.flags,
			);
			return matchesNavigatorFilter(filter, state);
		},
	);

	if (indices.length === 0) {
		return <NavigatorFilteredEmptyState filter={filter} />;
	}

	return (
		<div className="grid grid-cols-5 gap-2 overflow-y-auto pr-1">
			{indices.map((index) => (
				<QuestionNavigatorButton
					key={index}
					{...props}
					index={index}
					questionId={resolveNavigatorQuestionId(index, props.questions)}
				/>
			))}
		</div>
	);
}

function GroupedQuestionGrid(props: QuestionNavigatorGridProps) {
  useUiLanguage();

	const filter = props.filter ?? "all";
	const groups = getQuestionGroups(props.questions ?? []);
	const labels: Record<string, string> = {
		MC: uiText("Trắc nghiệm"),
		TF: uiText("Đúng/Sai"),
		SA: uiText("Trả lời ngắn"),
		ES: uiText("Tự luận"),
		MA: uiText("Nhiều đáp án"),
		OTHER: uiText("Khác"),
	};

	const visibleGroups = Object.entries(groups)
		.map(([type, indices]) => {
			const filtered = indices.filter((index) => {
				const questionId = resolveNavigatorQuestionId(index, props.questions);
				const state = getNavigatorQuestionState(
					questionId,
					props.answers,
					props.tfAnswers,
					props.flags,
				);
				return matchesNavigatorFilter(filter, state);
			});
			return [type, filtered] as const;
		})
		.filter(([, indices]) => indices.length > 0);

	if (visibleGroups.length === 0) {
		return <NavigatorFilteredEmptyState filter={filter} />;
	}

	return (
		<div className="overflow-y-auto pr-1 space-y-4 max-h-[calc(100vh-360px)]">
			{visibleGroups.map(([type, indices]) => (
				<div key={type}>
					<h4 className="text-xs font-semibold text-muted-foreground uppercase mb-2 tracking-wider">
						{labels[type] || type}
					</h4>
					<div className="grid grid-cols-5 gap-2">
						{indices.map((index) => (
							<QuestionNavigatorButton
								key={index}
								{...props}
								index={index}
								questionId={resolveNavigatorQuestionId(index, props.questions)}
								hasPassage={Boolean(props.questions?.[index]?.passageId)}
							/>
						))}
					</div>
				</div>
			))}
		</div>
	);
}

export function QuestionNavigatorFilterBar({
	filter,
	counts,
	onFilterChange,
	onJumpNextUnanswered,
}: {
	filter: QuestionNavigatorFilter;
	counts: { all: number; unanswered: number; flagged: number };
	onFilterChange: (filter: QuestionNavigatorFilter) => void;
	onJumpNextUnanswered: () => void;
}) {
	useUiLanguage();

	const options: { key: QuestionNavigatorFilter; label: string }[] = [
		{ key: "all", label: `${uiText("Tất cả")} (${counts.all})` },
		{ key: "unanswered", label: `${uiText("Chưa làm")} (${counts.unanswered})` },
		{ key: "flagged", label: `${uiText("Đánh dấu")} (${counts.flagged})` },
	];

	return (
		<div className="mb-4 space-y-2">
			<div
				className="grid grid-cols-3 gap-1.5"
				role="group"
				aria-label={uiText("Lọc danh sách câu hỏi")}
			>
				{options.map((option) => {
					const active = filter === option.key;
					return (
						<button
							key={option.key}
							type="button"
							aria-pressed={active}
							onClick={() => onFilterChange(option.key)}
							className={cn(
								"min-h-11 rounded-lg border px-1.5 py-1 text-[11px] font-semibold transition-colors",
								active
									? "border-primary bg-primary text-primary-foreground shadow-xs"
									: "border-border bg-muted/40 text-muted-foreground hover:bg-muted hover:text-foreground",
							)}
						>
							{option.label}
						</button>
					);
				})}
			</div>
			<button
				type="button"
				disabled={counts.unanswered === 0}
				onClick={onJumpNextUnanswered}
				className={cn(
					"flex w-full min-h-11 items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition-colors",
					counts.unanswered > 0
						? "border-primary/35 bg-primary/10 text-primary hover:bg-primary/15"
						: "border-border bg-muted/40 text-muted-foreground opacity-60 cursor-not-allowed",
				)}
			>
				<SkipForward className="h-3.5 w-3.5 shrink-0" />
				<span>
					{counts.unanswered > 0
						? uiText("Câu chưa làm")
						: uiText("Đã trả lời hết")}
				</span>
			</button>
		</div>
	);
}

export function QuestionNavigatorGrid(props: QuestionNavigatorGridProps) {
  useUiLanguage();

	if (!props.questions || props.questions.length === 0) {
		return <FlatQuestionGrid {...props} />;
	}

	return <GroupedQuestionGrid {...props} />;
}

export function QuestionNavigatorLegend({
	hasPassages = false,
}: {
	hasPassages?: boolean;
}) {
  useUiLanguage();

	const { t } = useTranslation("practice");

	return (
		<div className="grid grid-cols-2 gap-2.5 mb-5 text-xs text-muted-foreground">
			<div className="flex items-center gap-2">
				<div className="w-2.5 h-2.5 rounded-full border border-destructive" aria-hidden="true" />
				<span>{t("taking_exam.navigator.current")}</span>
			</div>
			<div className="flex items-center gap-2">
				<div className="w-2.5 h-2.5 rounded-full bg-chart-2/30" aria-hidden="true" />
				<span>{t("taking_exam.navigator.answered")}</span>
			</div>
			<div className="flex items-center gap-2">
				<div className="w-2.5 h-2.5 rounded-full bg-amber-500 border border-amber-600/40" aria-hidden="true" />
				<span>{t("taking_exam.navigator.flagged")}</span>
			</div>
			<div className="flex items-center gap-2">
				<div className="w-2.5 h-2.5 rounded-full border border-border" aria-hidden="true" />
				<span>{t("taking_exam.navigator.unanswered")}</span>
			</div>
			{hasPassages && (
				<div className="flex items-center gap-2 col-span-2 pt-1 border-t border-border/50">
					<div className="w-2 h-2 rounded-full bg-primary" aria-hidden="true" />
					<span>{uiText("Có bài đọc")}</span>
				</div>
			)}
		</div>
	);
}
