export type CBTPartId = "N1" | "N4";

export type CBTOptionKey = "A" | "B" | "C" | "D";

export type CBTIllustrationId =
	| "q3-login-error"
	| "q4-long-scroll"
	| "q5-multi-select"
	| "q6-navigator-jump"
	| "q7-change-answer"
	| "q8-time-strategy"
	| "q9-pre-submit-review"
	| "q10-loading-hang"
	| "q11-session-interrupted"
	| "q13-slow-saving"
	| "q17-shared-password"
	| "q18-submit-logout"
	| "q19-layout-variant-b"
	| "q20-cannot-load";

export type CBTGuideStepId = "before" | "during" | "incident";

export interface CBTQuestionOption {
	key: CBTOptionKey;
	text: string;
}

export interface CBTQuestion {
	id: string;
	number: number;
	part: CBTPartId;
	partLabel: string;
	competencyTag: string;
	prompt: string;
	options: CBTQuestionOption[];
	correctOption: CBTOptionKey;
	illustrationId?: CBTIllustrationId;
	explanation: string;
	guideStep: CBTGuideStepId;
}

export type CBTSimulationMode = "standard" | "adaptive";

export type CBTLayoutVariant = "A" | "B";

export type CBTTestPhase = "entry" | "taking" | "result" | "ended";

export interface CBTSessionProfile {
	candidateCode: string;
	candidateName: string;
	schoolOrClass: string;
	mode: CBTSimulationMode;
	startedAt: number;
	sessionId: string;
}

export interface CBTDraftSnapshot {
	profile: CBTSessionProfile;
	currentIndex: number;
	answers: Record<string, CBTOptionKey>;
	flags: Record<string, boolean>;
	timeLeftSeconds: number;
	layoutVariant: CBTLayoutVariant;
	updatedAt: number;
}

export interface CBTPartScoreBreakdown {
	part: CBTPartId;
	title: string;
	subtitle: string;
	correctCount: number;
	totalCount: number;
	percentage: number;
}

export interface CBTResultSummary {
	totalCorrect: number;
	totalQuestions: number;
	answeredCount: number;
	score10: number;
	percentage: number;
	elapsedSeconds: number;
	partBreakdown: CBTPartScoreBreakdown[];
	readinessLabel: string;
	readinessTone: "high" | "medium" | "practice";
	recommendation: string;
}
