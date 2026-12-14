export type GraduationQuestionType = "MC" | "TF" | "SA";
export type MCOptionKey = "A" | "B" | "C" | "D";
export type TFStatementKey = "a" | "b" | "c" | "d";

export interface GraduationExamMeta {
	id: string;
	title: string;
	subject: string;
	year: string;
	examCode: string | null;
	durationMinutes: number;
	questionCount: number;
	countsByType: {
		mc: number;
		tf: number;
		sa: number;
	};
}

export interface GraduationPassage {
	id: string;
	title: string;
	content: string;
}

export interface GraduationMCOption {
	key: MCOptionKey;
	content: string;
}

export interface GraduationTFStatement {
	key: TFStatementKey;
	content: string;
	isCorrect: boolean;
}

export interface GraduationQuestion {
	id: string;
	number: number;
	type: GraduationQuestionType;
	content: string;
	solution: string;
	passageId: string | null;
	options?: GraduationMCOption[];
	correctOption?: MCOptionKey;
	statements?: GraduationTFStatement[];
	correctAnswers?: string[];
}

export interface GraduationExamData extends GraduationExamMeta {
	passages: Record<string, GraduationPassage>;
	questions: GraduationQuestion[];
}

export interface GraduationAnswersState {
	mc: Record<string, MCOptionKey>;
	tf: Record<string, Partial<Record<TFStatementKey, boolean>>>;
	sa: Record<string, string>;
}

export interface GraduationPartBreakdown {
	type: GraduationQuestionType;
	label: string;
	earnedPoints: number;
	maxPoints: number;
	correctCount: number;
	totalCount: number;
}

export interface GraduationQuestionGrade {
	questionId: string;
	number: number;
	type: GraduationQuestionType;
	status: "correct" | "partial" | "wrong" | "unanswered";
	earnedPoints: number;
	maxPoints: number;
	tfCorrectStatements?: number;
}

export interface GraduationExamResult {
	score10: number;
	rawEarnedPoints: number;
	rawMaxPoints: number;
	answeredCount: number;
	totalQuestions: number;
	correctCount: number;
	partialCount: number;
	wrongCount: number;
	unansweredCount: number;
	elapsedSeconds: number;
	partBreakdown: GraduationPartBreakdown[];
	questionGrades: Record<string, GraduationQuestionGrade>;
	readinessLabel: string;
}

export interface GraduationHistoryItem {
	examId: string;
	title: string;
	subject: string;
	year: string;
	score10: number;
	correctCount: number;
	totalQuestions: number;
	elapsedSeconds: number;
	completedAt: number;
}
