import { Link } from "@tanstack/react-router";
import {
	ArrowLeft,
	Award,
	Clock,
	FileText,
	GraduationCap,
	Play,
	Search,
	ShieldCheck,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import {
	fetchExamIndex,
	prefetchExamById,
} from "@/features/graduation-exam/lib/exam-loader";
import {
	getBestScoreByExam,
	loadGraduationHistory,
} from "@/features/graduation-exam/lib/storage";
import type {
	GraduationExamMeta,
	GraduationHistoryItem,
} from "@/features/graduation-exam/types";
import { Badge } from "@/shared/components/ui/badge";
import { Button } from "@/shared/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/components/ui/card";
import { Input } from "@/shared/components/ui/input";
import { cn } from "@/shared/lib/utils";

function formatStructure(meta: GraduationExamMeta): string {
	const parts: string[] = [];
	if (meta.countsByType.mc > 0) parts.push(`${meta.countsByType.mc} TN`);
	if (meta.countsByType.tf > 0) parts.push(`${meta.countsByType.tf} Đ/S`);
	if (meta.countsByType.sa > 0) parts.push(`${meta.countsByType.sa} TLN`);
	return parts.join(" · ");
}

export default function GraduationExamListPage() {
	const [exams, setExams] = useState<GraduationExamMeta[]>([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);
	const [selectedSubject, setSelectedSubject] = useState("Tất cả");
	const [selectedYear, setSelectedYear] = useState("Tất cả");
	const [query, setQuery] = useState("");
	const [history, setHistory] = useState<GraduationHistoryItem[]>([]);

	useEffect(() => {
		document.title = "Kho đề THPT • CBT-Ready";
		setHistory(loadGraduationHistory());
		fetchExamIndex()
			.then((data) => {
				setExams(data);
				setLoading(false);
			})
			.catch((err) => {
				setError(err instanceof Error ? err.message : "Không thể tải danh sách đề.");
				setLoading(false);
			});
	}, []);

	const subjects = useMemo(() => {
		const uniq = Array.from(new Set(exams.map((e) => e.subject))).sort((a, b) =>
			a.localeCompare(b, "vi"),
		);
		return ["Tất cả", ...uniq];
	}, [exams]);

	const years = useMemo(() => {
		const uniq = Array.from(new Set(exams.map((e) => e.year))).sort(
			(a, b) => Number(b) - Number(a),
		);
		return ["Tất cả", ...uniq];
	}, [exams]);

	const bestByExam = useMemo(() => getBestScoreByExam(history), [history]);

	const filteredExams = useMemo(() => {
		const q = query.trim().toLowerCase();
		return exams.filter((e) => {
			if (selectedSubject !== "Tất cả" && e.subject !== selectedSubject) return false;
			if (selectedYear !== "Tất cả" && e.year !== selectedYear) return false;
			if (q) {
				const hay = `${e.title} ${e.subject} ${e.year} ${e.examCode ?? ""}`.toLowerCase();
				if (!hay.includes(q)) return false;
			}
			return true;
		});
	}, [exams, query, selectedSubject, selectedYear]);

	return (
		<div className="min-h-screen bg-background text-foreground">
			{/* Top Navigation */}
			<header className="sticky top-0 z-30 border-b border-border/70 bg-background/95 backdrop-blur">
				<div className="container mx-auto flex h-14 items-center justify-between gap-3 px-4 md:px-8">
					<div className="flex min-w-0 items-center gap-2">
						<Link
							to="/"
							aria-label="Trang chủ"
							title="Trang chủ"
							className="inline-flex size-9 shrink-0 items-center justify-center rounded-xl text-muted-foreground hover:bg-muted/60 hover:text-foreground"
						>
							<ArrowLeft className="size-4" />
						</Link>
						<div className="flex items-center gap-2 truncate">
							<GraduationCap className="size-4 shrink-0 text-primary" />
							<span className="truncate font-display text-sm font-extrabold sm:text-base">
								Kho đề THPT
							</span>
						</div>
					</div>

					<Button asChild variant="outline" size="sm" className="min-h-9 rounded-xl font-semibold">
						<Link to="/cbt/test">
							<ShieldCheck className="mr-1.5 size-4 text-primary" />
							<span>Test CBT</span>
						</Link>
					</Button>
				</div>
			</header>

			<main className="container mx-auto space-y-5 px-4 py-6 md:px-8 md:py-8">
				{/* Compact Header & Filters */}
				<section className="rounded-2xl border border-border/80 bg-card p-5 shadow-2xs sm:p-6">
					<div className="flex flex-wrap items-center justify-between gap-3">
						<div className="flex flex-wrap items-center gap-2.5">
							<h1 className="font-display text-xl font-extrabold text-foreground sm:text-2xl">
								Đề tốt nghiệp THPT
							</h1>
							<Badge variant="secondary" className="font-mono text-xs font-semibold">
								{exams.length || 38} đề • {Math.max(subjects.length - 1, 11)} môn
							</Badge>
						</div>

						{history.length > 0 && (
							<div className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/8 px-3 py-1 text-xs font-semibold text-foreground">
								<span>{history.length} lượt thi</span>
								<span aria-hidden="true" className="text-muted-foreground">•</span>
								<span className="text-primary">
									{history[0].subject} {history[0].score10.toFixed(2)}đ
								</span>
							</div>
						)}
					</div>

					<div className="mt-4 space-y-3 border-t border-border/60 pt-4">
						<div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
							<div className="relative flex-1">
								<Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
								<Input
									value={query}
									onChange={(e) => setQuery(e.target.value)}
									placeholder="Tìm môn, năm, mã đề..."
									className="h-10 rounded-xl pl-10"
								/>
							</div>

							<div className="flex flex-wrap items-center gap-1.5">
								{years.map((year) => (
									<Button
										key={year}
										type="button"
										size="sm"
										variant={selectedYear === year ? "default" : "outline"}
										onClick={() => setSelectedYear(year)}
										className="min-h-10 rounded-xl font-semibold"
									>
										{year}
									</Button>
								))}
							</div>
						</div>

						<div className="flex flex-wrap gap-1.5">
							{subjects.map((subj) => (
								<button
									key={subj}
									type="button"
									onClick={() => setSelectedSubject(subj)}
									className={cn(
										"min-h-9 rounded-full border px-3 py-1 text-xs font-semibold transition-colors",
										selectedSubject === subj
											? "border-primary bg-primary text-primary-foreground"
											: "border-border/80 bg-background text-foreground hover:bg-muted/60",
									)}
								>
									{subj}
								</button>
							))}
						</div>
					</div>
				</section>

				{/* Skeleton Loading State */}
				{loading && (
					<div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3" aria-label="Đang tải danh sách đề">
						{Array.from({ length: 6 }).map((_, idx) => (
							<div
								key={idx}
								className="h-44 animate-pulse rounded-2xl border border-border/70 bg-card/70 p-5"
							/>
						))}
					</div>
				)}

				{error && (
					<div className="rounded-2xl border border-destructive/40 bg-destructive/10 p-6 text-center text-sm text-destructive">
						{error}
					</div>
				)}

				{/* Exam Grid */}
				{!loading && !error && (
					<>
						<p className="text-xs text-muted-foreground">
							<strong className="text-foreground">{filteredExams.length}</strong>/{exams.length} đề
						</p>

						<div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
							{filteredExams.map((exam) => {
								const best = bestByExam[exam.id];
								return (
									<Card
										key={exam.id}
										onMouseEnter={() => prefetchExamById(exam.id)}
										onFocus={() => prefetchExamById(exam.id)}
										className="flex flex-col justify-between gap-0 rounded-2xl border border-border/80 bg-card py-0 shadow-2xs transition-shadow hover:shadow-sm"
									>
										<CardHeader className="space-y-2 px-5 pt-5 pb-3">
											<div className="flex flex-wrap items-center justify-between gap-2">
												<Badge variant="secondary" className="font-bold">
													{exam.subject}
												</Badge>
												<div className="flex items-center gap-1.5">
													<Badge variant="outline" className="font-mono text-[11px]">
														{exam.year}
													</Badge>
													{exam.examCode && (
														<Badge variant="outline" className="font-mono text-[11px]">
															{exam.examCode}
														</Badge>
													)}
												</div>
											</div>
											<CardTitle className="line-clamp-2 font-display text-base leading-snug text-foreground">
												{exam.title}
											</CardTitle>
										</CardHeader>

										<CardContent className="space-y-3.5 px-5 pt-0 pb-5">
											<div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
												<span className="inline-flex items-center gap-1">
													<FileText className="size-3.5 text-primary" />
													{exam.questionCount} câu ({formatStructure(exam)})
												</span>
												<span className="inline-flex items-center gap-1">
													<Clock className="size-3.5 text-primary" />
													{exam.durationMinutes}p
												</span>
											</div>

											{best && (
												<div className="flex items-center gap-1.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-800">
													<Award className="size-3.5 shrink-0" />
													<span>Cao nhất: {best.score10.toFixed(2)}/10</span>
												</div>
											)}

											<Button
												asChild
												className="min-h-11 w-full gap-1.5 rounded-xl font-bold"
											>
												<Link to="/practice/$examId" params={{ examId: exam.id }}>
													<Play className="size-4" />
													<span>{best ? "Thi lại" : "Vào thi"}</span>
												</Link>
											</Button>
										</CardContent>
									</Card>
								);
							})}
						</div>

						{filteredExams.length === 0 && (
							<div className="rounded-2xl border border-border/70 bg-card p-10 text-center text-sm text-muted-foreground">
								Không tìm thấy đề phù hợp.
							</div>
						)}
					</>
				)}
			</main>
		</div>
	);
}
