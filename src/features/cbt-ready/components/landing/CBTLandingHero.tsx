import { Link } from "@tanstack/react-router";
import {
	ArrowRight,
	BookOpen,
	ExternalLink,
	Hand,
	ShieldAlert,
	Sparkles,
	Target,
} from "lucide-react";
import {
	CBT_EXTERNAL_RESOURCES,
	CBT_PROJECT_META,
	CBT_WORKFLOW_STEPS,
	type CBTWorkflowStep,
} from "@/features/cbt-ready/data/cbt-project-content";
import { Badge } from "@/shared/components/ui/badge";
import { Button } from "@/shared/components/ui/button";
import { cn } from "@/shared/lib/utils";

const STEP_ACCENT_CLASSES: Record<CBTWorkflowStep["accent"], string> = {
	neutral: "border-border/80 bg-background text-foreground",
	coral:
		"border-primary/40 bg-primary/[0.06] text-foreground ring-1 ring-primary/20",
};

const STEP_BADGE_CLASSES: Record<CBTWorkflowStep["accent"], string> = {
	neutral: "bg-muted text-foreground",
	coral: "bg-primary text-primary-foreground",
};

function renderStepAction(code: string) {
	switch (code) {
		case "CBT-RAT":
			return (
				<a
					href={CBT_EXTERNAL_RESOURCES.cbtRatFormUrl}
					target="_blank"
					rel="noopener noreferrer"
					className="inline-flex items-center gap-1 pt-2 text-[11px] font-semibold text-primary hover:underline"
				>
					<span>Khảo sát</span>
					<ExternalLink className="size-3" />
				</a>
			);
		case "CBT-Guide":
			return (
				<a
					href="#cbt-guide"
					className="inline-flex items-center gap-1 pt-2 text-[11px] font-semibold text-primary hover:underline"
				>
					<span>Cẩm nang</span>
					<ArrowRight className="size-3" />
				</a>
			);
		case "CBT-Ready":
			return (
				<Link
					to="/cbt/test"
					className="inline-flex items-center gap-1 pt-2 text-[11px] font-bold text-primary hover:underline"
				>
					<span>Vào thi</span>
					<ArrowRight className="size-3" />
				</Link>
			);
		default:
			return (
				<a
					href={CBT_EXTERNAL_RESOURCES.cbtRatFormUrl}
					target="_blank"
					rel="noopener noreferrer"
					className="inline-flex items-center gap-1 pt-2 text-[11px] font-semibold text-primary hover:underline"
				>
					<span>Đánh giá lại</span>
					<ExternalLink className="size-3" />
				</a>
			);
	}
}

export const CBTLandingHero = () => {
	return (
		<section
			id="tong-quan"
			className="relative overflow-hidden border-b border-border/60 bg-background py-8 sm:py-12 lg:py-16"
		>
			<div className="container mx-auto px-4 md:px-8">
				<div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,1.06fr)_minmax(0,0.94fr)] lg:gap-12">
					<div className="animate-fade-up min-w-0 space-y-5">
						<Badge
							variant="secondary"
							className="inline-flex h-auto max-w-full items-center gap-1.5 rounded-full border border-border/60 bg-muted/60 px-3 py-1 text-left text-xs font-semibold whitespace-normal text-foreground"
						>
							<Sparkles className="size-3.5 shrink-0 text-primary" />
							<span className="min-w-0">
								Dự án KHKT {CBT_PROJECT_META.code} • THPT chuyên Huỳnh Mẫn Đạt
							</span>
						</Badge>

						<h1 className="font-display text-3xl leading-[1.18] font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
							Chuẩn bị thi trên máy tính:{" "}
							<span className="text-primary">Chủ động thích ứng</span> mọi tình
							huống
						</h1>

						<p className="max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base lg:text-lg">
							Thực hành thao tác thi số, xử lý sự cố và rèn luyện đề tốt nghiệp
							THPT chính thức.
						</p>

						<p className="border-l-2 border-primary/40 pl-3.5 text-xs font-semibold text-muted-foreground sm:text-sm">
							THPT chuyên Huỳnh Mẫn Đạt • An Giang • 2026–2027
						</p>

						<div className="flex flex-col gap-2.5 pt-1 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
							<Button
								asChild
								size="lg"
								className="min-h-12 w-full gap-2 rounded-xl px-5 text-sm font-bold shadow-2xs sm:w-auto sm:text-base"
							>
								<Link to="/cbt/test">
									<span>Vào thi</span>
									<ArrowRight className="size-4 shrink-0" />
								</Link>
							</Button>

							<Button
								asChild
								variant="outline"
								size="lg"
								className="min-h-12 w-full gap-2 rounded-xl border-border/80 bg-card px-5 text-sm font-semibold shadow-2xs sm:w-auto sm:text-base"
							>
								<Link to="/practice">
									<BookOpen className="size-4 shrink-0 text-primary" />
									<span>Luyện đề thật</span>
								</Link>
							</Button>
						</div>
					</div>

					{/* Minimalist 4-Step Integrated Support Process */}
					<div
						className="animate-fade-up min-w-0 rounded-2xl border border-border/80 bg-card p-4 shadow-2xs sm:p-6"
						style={{ animationDelay: "50ms" }}
					>
						<div className="mb-4">
							<p className="font-display text-[11px] font-bold tracking-wider text-primary uppercase">
								Quy trình tích hợp
							</p>
							<h2 className="font-display text-base font-extrabold text-foreground sm:text-xl">
								4 bước thích ứng thi trên máy tính
							</h2>
						</div>

						<div className="grid gap-2.5 sm:grid-cols-2 sm:gap-3">
							{CBT_WORKFLOW_STEPS.map((step) => (
								<div
									key={step.code}
									className={cn(
										"relative flex flex-col justify-between rounded-xl border p-3.5 transition-colors",
										STEP_ACCENT_CLASSES[step.accent],
									)}
								>
									<div className="space-y-1.5">
										<span
											className={cn(
												"inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-0.5 font-mono text-[11px] font-bold",
												STEP_BADGE_CLASSES[step.accent],
											)}
										>
											{step.stepNumber} • {step.code}
										</span>
										<h3 className="font-display text-sm font-bold">
											{step.title}
										</h3>
										<p className="text-xs leading-relaxed text-muted-foreground">
											{step.description}
										</p>
									</div>
									{renderStepAction(step.code)}
								</div>
							))}
						</div>

						{/* Bottom Capability Progression Strip */}
						<div className="mt-3.5 flex flex-wrap items-center justify-center gap-2 rounded-xl border border-border/70 bg-muted/35 px-3 py-2.5 text-xs font-semibold text-foreground sm:justify-between sm:px-4">
							<span className="inline-flex items-center gap-1.5 text-muted-foreground">
								<Hand className="size-3.5" />
								Thao tác
							</span>
							<ArrowRight className="size-3.5 text-muted-foreground/70" />
							<span className="inline-flex items-center gap-1.5 text-muted-foreground">
								<ShieldAlert className="size-3.5" />
								Ứng phó
							</span>
							<ArrowRight className="size-3.5 text-muted-foreground/70" />
							<span className="inline-flex items-center gap-1.5 font-bold text-primary">
								<Target className="size-3.5" />
								Thích ứng
							</span>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
};
