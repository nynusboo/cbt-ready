import type {
	GraduationAnswersState,
	GraduationExamData,
	GraduationExamResult,
	GraduationPartBreakdown,
	GraduationQuestion,
	GraduationQuestionGrade,
	GraduationTFStatement,
	TFStatementKey,
} from "@/features/graduation-exam/types";

const TF_LADDER: Record<number, number> = {
	0: 0,
	1: 0.1,
	2: 0.25,
	3: 0.5,
	4: 1.0,
};

export function normalizeShortAnswer(input: string): string {
	return input.trim().replace(/\s+/g, "").replace(/,/g, ".").toLowerCase();
}

export function isShortAnswerMatch(userInput: string, accepted: string[]): boolean {
	const normUser = normalizeShortAnswer(userInput);
	if (!normUser) return false;
	const userNum = Number(normUser);
	const userIsNumeric = !Number.isNaN(userNum) && Number.isFinite(userNum);

	for (const candidate of accepted) {
		const normCand = normalizeShortAnswer(candidate);
		if (!normCand) continue;
		if (normUser === normCand) return true;

		if (userIsNumeric) {
			const candNum = Number(normCand);
			if (!Number.isNaN(candNum) && Number.isFinite(candNum)) {
				if (Math.abs(userNum - candNum) <= 1e-6) {
					return true;
				}
			}
		}
	}
	return false;
}

export function scoreTFQuestion(
	statements: GraduationTFStatement[],
	userTf: Partial<Record<TFStatementKey, boolean>> | undefined,
): { earnedPoints: number; correctStatements: number; answeredStatements: number } {
	if (!userTf) {
		return { earnedPoints: 0, correctStatements: 0, answeredStatements: 0 };
	}

	let correctStatements = 0;
	let answeredStatements = 0;

	for (const st of statements) {
		const picked = userTf[st.key];
		if (typeof picked === "boolean") {
			answeredStatements++;
			if (picked === st.isCorrect) {
				correctStatements++;
			}
		}
	}

	const earnedPoints = TF_LADDER[correctStatements] ?? 0;
	return { earnedPoints, correctStatements, answeredStatements };
}

export function isQuestionAnswered(
	q: GraduationQuestion,
	answers: GraduationAnswersState,
): boolean {
	if (q.type === "MC") {
		return Boolean(answers.mc[q.id]);
	}
	if (q.type === "TF") {
		const tf = answers.tf[q.id];
		if (!tf) return false;
		return Object.values(tf).some((v) => typeof v === "boolean");
	}
	return Boolean((answers.sa[q.id] ?? "").trim());
}

export function getSAPointPerQuestion(exam: Pick<GraduationExamData, "subject" | "countsByType">): number {
	// Bộ GD&ĐT 2025: Toán has 6 SA * 0.5 = 3.0 pts (total 12*0.25 + 4*1.0 + 6*0.5 = 10.0)
	// Physics, Chemistry, Biology, Geography have 6 SA * 0.25 = 1.5 pts (total 18*0.25 + 4*1.0 + 6*0.25 = 10.0)
	const { mc, tf, sa } = exam.countsByType;
	if (sa <= 0) return 0;
	if (exam.subject === "Toán" || (mc === 12 && tf === 4 && sa === 6)) {
		return 0.5;
	}
	return 0.25;
}

export function scoreGraduationExam(
	exam: GraduationExamData,
	answers: GraduationAnswersState,
	elapsedSeconds: number,
): GraduationExamResult {
	const saWeight = getSAPointPerQuestion(exam);
	const questionGrades: Record<string, GraduationQuestionGrade> = {};

	let mcEarned = 0;
	let mcMax = 0;
	let mcCorrect = 0;
	let mcTotal = 0;

	let tfEarned = 0;
	let tfMax = 0;
	let tfFullCorrect = 0;
	let tfTotal = 0;

	let saEarned = 0;
	let saMax = 0;
	let saCorrect = 0;
	let saTotal = 0;

	let answeredCount = 0;
	let correctCount = 0;
	let partialCount = 0;
	let wrongCount = 0;
	let unansweredCount = 0;

	for (const q of exam.questions) {
		const answered = isQuestionAnswered(q, answers);
		if (answered) answeredCount++;

		if (q.type === "MC") {
			mcTotal++;
			mcMax += 0.25;
			const picked = answers.mc[q.id];
			if (!picked) {
				unansweredCount++;
				questionGrades[q.id] = {
					questionId: q.id,
					number: q.number,
					type: "MC",
					status: "unanswered",
					earnedPoints: 0,
					maxPoints: 0.25,
				};
			} else if (picked === q.correctOption) {
				mcCorrect++;
				mcEarned += 0.25;
				correctCount++;
				questionGrades[q.id] = {
					questionId: q.id,
					number: q.number,
					type: "MC",
					status: "correct",
					earnedPoints: 0.25,
					maxPoints: 0.25,
				};
			} else {
				wrongCount++;
				questionGrades[q.id] = {
					questionId: q.id,
					number: q.number,
					type: "MC",
					status: "wrong",
					earnedPoints: 0,
					maxPoints: 0.25,
				};
			}
			continue;
		}

		if (q.type === "TF") {
			tfTotal++;
			tfMax += 1.0;
			const stmts = q.statements ?? [];
			const { earnedPoints, correctStatements, answeredStatements } = scoreTFQuestion(
				stmts,
				answers.tf[q.id],
			);
			tfEarned += earnedPoints;

			let status: GraduationQuestionGrade["status"] = "wrong";
			if (answeredStatements === 0) {
				status = "unanswered";
				unansweredCount++;
			} else if (correctStatements === stmts.length && stmts.length > 0) {
				status = "correct";
				tfFullCorrect++;
				correctCount++;
			} else if (earnedPoints > 0) {
				status = "partial";
				partialCount++;
			} else {
				status = "wrong";
				wrongCount++;
			}

			questionGrades[q.id] = {
				questionId: q.id,
				number: q.number,
				type: "TF",
				status,
				earnedPoints,
				maxPoints: 1.0,
				tfCorrectStatements: correctStatements,
			};
			continue;
		}

		// SA
		saTotal++;
		saMax += saWeight;
		const userVal = answers.sa[q.id] ?? "";
		if (!userVal.trim()) {
			unansweredCount++;
			questionGrades[q.id] = {
				questionId: q.id,
				number: q.number,
				type: "SA",
				status: "unanswered",
				earnedPoints: 0,
				maxPoints: saWeight,
			};
		} else if (isShortAnswerMatch(userVal, q.correctAnswers ?? [])) {
			saCorrect++;
			saEarned += saWeight;
			correctCount++;
			questionGrades[q.id] = {
				questionId: q.id,
				number: q.number,
				type: "SA",
				status: "correct",
				earnedPoints: saWeight,
				maxPoints: saWeight,
			};
		} else {
			wrongCount++;
			questionGrades[q.id] = {
				questionId: q.id,
				number: q.number,
				type: "SA",
				status: "wrong",
				earnedPoints: 0,
				maxPoints: saWeight,
			};
		}
	}

	const rawMaxPoints = Number((mcMax + tfMax + saMax).toFixed(4));
	const rawEarnedPoints = Number((mcEarned + tfEarned + saEarned).toFixed(4));
	const score10 =
		rawMaxPoints > 0
			? Number(((rawEarnedPoints / rawMaxPoints) * 10).toFixed(2))
			: 0;

	const partBreakdown: GraduationPartBreakdown[] = [];
	if (mcTotal > 0) {
		partBreakdown.push({
			type: "MC",
			label: "Phần I • Trắc nghiệm 4 phương án",
			earnedPoints: Number(mcEarned.toFixed(2)),
			maxPoints: Number(mcMax.toFixed(2)),
			correctCount: mcCorrect,
			totalCount: mcTotal,
		});
	}
	if (tfTotal > 0) {
		partBreakdown.push({
			type: "TF",
			label: "Phần II • Trắc nghiệm Đúng/Sai",
			earnedPoints: Number(tfEarned.toFixed(2)),
			maxPoints: Number(tfMax.toFixed(2)),
			correctCount: tfFullCorrect,
			totalCount: tfTotal,
		});
	}
	if (saTotal > 0) {
		partBreakdown.push({
			type: "SA",
			label: "Phần III • Trả lời ngắn",
			earnedPoints: Number(saEarned.toFixed(2)),
			maxPoints: Number(saMax.toFixed(2)),
			correctCount: saCorrect,
			totalCount: saTotal,
		});
	}

	let readinessLabel = "Cần ôn tập thêm kiến thức trọng tâm";
	if (score10 >= 8.5) {
		readinessLabel = "Xuất sắc — Sẵn sàng chinh phục điểm cao";
	} else if (score10 >= 7.0) {
		readinessLabel = "Khá tốt — Cần rà lại các câu sai để bứt phá";
	} else if (score10 >= 5.0) {
		readinessLabel = "Đạt chuẩn — Tiếp tục rèn tốc độ và độ chắc chắn";
	}

	return {
		score10,
		rawEarnedPoints,
		rawMaxPoints,
		answeredCount,
		totalQuestions: exam.questions.length,
		correctCount,
		partialCount,
		wrongCount,
		unansweredCount,
		elapsedSeconds,
		partBreakdown,
		questionGrades,
		readinessLabel,
	};
}
