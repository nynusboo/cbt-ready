import { Link } from "@tanstack/react-router";
import {
	ArrowLeft,
	Award,
	BookOpen,
	Clock,
	FileText,
	GraduationCap,
	Play,
	Search,
	ShieldCheck,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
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
	return parts.join(" • ");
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
		setHistory(loadGraduationHistory());
		fetch("/exams/index.json")
			.then(async (res) => {
				if (!res.ok) throw new Error(`HTTP ${res.status}`);
				return (await res.json()) as GraduationExamMeta[];
			})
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
					<div className="flex min-w-0 items-center gap-2.5">
						<Link
							to="/"
							className="inline-flex min-h-10 items-center gap-1.5 rounded-lg px-2 text-sm font-semibold text-muted-foreground hover:bg-muted/60 hover:text-foreground"
						>
							<ArrowLeft className="size-4" />
							<span className="hidden sm:inline">Trang giới thiệu</span>
						</Link>
						<span className="text-border" aria-hidden="true">
							/
						</span>
						<div className="flex items-center gap-2 truncate">
							<GraduationCap className="size-4 shrink-0 text-primary" />
							<span className="truncate font-display text-sm font-extrabold sm:text-base">
								Kho Đề Thi Thật THPT
							</span>
						</div>
					</div>

					<Button asChild variant="outline" size="sm" className="min-h-10 rounded-xl font-semibold">
						<Link to="/cbt/test">
							<ShieldCheck className="mr-1.5 size-4 text-primary" />
							<span>Test kỹ năng CBT (20 câu)</span>
						</Link>
					</Button>
				</div>
			</header>

			<main className="container mx-auto space-y-6 px-4 py-6 md:px-8 md:py-10">
				{/* Intro Banner */}
				<section className="rounded-3xl border border-border/80 bg-card p-6 shadow-xs sm:p-8">
					<div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
						<div className="max-w-2xl space-y-2">
							<Badge variant="outline" className="gap-1.5 font-semibold">
								<BookOpen className="size-3.5 text-primary" />
								<span>Đề chính thức Bộ GD&ĐT • Thi trực tiếp trên hệ thống</span>
							</Badge>
							<h1 className="font-display text-2xl font-extrabold text-foreground sm:text-3xl">
								Thi thử đề Tốt nghiệp THPT các môn (2025 – 2026)
							</h1>
							<p className="text-sm leading-relaxed text-muted-foreground">
								Bộ sưu tập {exams.length || 38} đề thi chính thức của Bộ GD&ĐT thuộc 11 môn đã
								chuẩn hóa trắc nghiệm tự động (Phần I 4 phương án, Phần II Đúng/Sai thang
								lũy tiến, Phần III Trả lời ngắn), tính điểm thang 10 và xem lời giải chi
								tiết ngay sau khi nộp bài.
							</p>
						</div>

						{history.length > 0 && (
							<div className="shrink-0 rounded-2xl border border-primary/25 bg-primary/8 px-4 py-3 text-xs">
								<p className="font-display font-bold text-foreground">
									Đã hoàn thành {history.length} lượt thi
								</p>
								<p className="mt-0.5 text-muted-foreground">
									Gần nhất: {history[0].subject} ({history[0].score10.toFixed(2)}/10)
								</p>
							</div>
						)}
					</div>

					{/* Filters */}
					<div className="mt-6 space-y-4 border-t border-border/60 pt-5">
						<div className="flex flex-col gap-3 sm:flex-row sm:items-center">
							<div className="relative flex-1">
								<Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
								<Input
									value={query}
									onChange={(e) => setQuery(e.target.value)}
									placeholder="Tìm theo môn học, năm hoặc mã đề (ví dụ: Toán 2026, 0223, Hóa)..."
									className="h-11 rounded-xl pl-10"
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
										{year === "Tất cả" ? "Mọi năm" : `Năm ${year}`}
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
										"min-h-9 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors",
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

				{/* States */}
				{loading && (
					<div className="rounded-2xl border border-border/70 bg-card p-10 text-center text-sm text-muted-foreground">
						Đang tải danh sách đề thi chính thức...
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
						<div className="flex items-center justify-between text-xs text-muted-foreground">
							<span>
								Hiển thị <strong className="text-foreground">{filteredExams.length}</strong> /{" "}
								{exams.length} đề thi chính thức
							</span>
						</div>

						<div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
							{filteredExams.map((exam) => {
								const best = bestByExam[exam.id];
								return (
									<Card
										key={exam.id}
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
															Mã {exam.examCode}
														</Badge>
													)}
												</div>
											</div>
											<CardTitle className="line-clamp-2 font-display text-base leading-snug text-foreground">
												{exam.title}
											</CardTitle>
										</CardHeader>

										<CardContent className="space-y-4 px-5 pt-0 pb-5">
											<div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-muted-foreground">
												<span className="inline-flex items-center gap-1">
													<FileText className="size-3.5 text-primary" />
													{exam.questionCount} câu ({formatStructure(exam)})
												</span>
												<span className="inline-flex items-center gap-1">
													<Clock className="size-3.5 text-primary" />
													{exam.durationMinutes} phút
												</span>
											</div>

											{best && (
												<div className="flex items-center gap-1.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-800">
													<Award className="size-3.5 shrink-0" />
													<span>Điểm cao nhất: {best.score10.toFixed(2)}/10</span>
												</div>
											)}

											<Button
												asChild
												className="min-h-11 w-full gap-1.5 rounded-xl font-bold"
											>
												<Link to="/practice/$examId" params={{ examId: exam.id }}>
													<Play className="size-4" />
													<span>{best ? "Thi lại đề này" : "Vào thi thử"}</span>
												</Link>
											</Button>
										</CardContent>
									</Card>
								);
							})}
						</div>

						{filteredExams.length === 0 && (
							<div className="rounded-2xl border border-border/70 bg-card p-10 text-center text-sm text-muted-foreground">
								Không tìm thấy đề phù hợp với bộ lọc hiện tại.
							</div>
						)}
					</>
				)}
			</main>
		</div>
	);
}
