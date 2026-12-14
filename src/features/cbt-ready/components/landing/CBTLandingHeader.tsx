import { Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, GraduationCap } from "lucide-react";
import {
	CBT_PROJECT_META,
	getRealPracticeUrl,
} from "@/features/cbt-ready/data/cbt-project-content";
import { Button } from "@/shared/components/ui/button";

export const CBTLandingHeader = () => {
	const realPracticeUrl = getRealPracticeUrl();

	return (
		<header className="sticky top-0 z-40 border-b border-border/70 bg-background/95 backdrop-blur-md">
			<div className="container mx-auto flex h-15 items-center justify-between gap-2 px-3 sm:h-16 sm:gap-3 sm:px-4 md:px-8">
				<Link
					to="/cbt"
					className="flex min-w-0 flex-1 items-center gap-2.5 py-1 text-foreground transition-opacity hover:opacity-90 md:flex-initial"
				>
					<span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-2xs">
						<GraduationCap className="size-5" />
					</span>
					<span className="min-w-0 leading-tight">
						<span className="block font-display text-sm font-extrabold tracking-tight sm:text-base">
							CBT-Ready
						</span>
						<span className="block truncate text-[11px] font-medium text-muted-foreground">
							{CBT_PROJECT_META.code} • An Giang
						</span>
					</span>
				</Link>

				<nav
					aria-label="Điều hướng giới thiệu CBT-Ready"
					className="hidden items-center gap-5 text-sm font-semibold text-muted-foreground md:flex"
				>
					<a
						href="#tong-quan"
						className="inline-flex min-h-11 items-center transition-colors hover:text-foreground"
					>
						Tổng quan
					</a>
					<a
						href="#cbt-guide"
						className="inline-flex min-h-11 items-center transition-colors hover:text-foreground"
					>
						CBT-Guide
					</a>
					<a
						href="#cau-truc-de"
						className="inline-flex min-h-11 items-center transition-colors hover:text-foreground"
					>
						Cấu trúc đề
					</a>
					<a
						href={realPracticeUrl}
						className="inline-flex min-h-11 items-center gap-1.5 text-foreground/85 transition-colors hover:text-primary"
					>
						<BookOpen className="size-3.5 text-primary" />
						<span>Luyện đề thật</span>
					</a>
				</nav>

				<div className="flex shrink-0 items-center gap-2">
					<Button
						asChild
						variant="ghost"
						size="sm"
						className="hidden min-h-10 gap-1.5 rounded-xl px-3 text-xs font-semibold text-muted-foreground hover:text-foreground sm:inline-flex md:hidden"
					>
						<a href={realPracticeUrl}>
							<BookOpen className="size-3.5 text-primary" />
							<span>Luyện đề thật</span>
						</a>
					</Button>

					<Button
						asChild
						size="default"
						className="min-h-10 gap-1.5 rounded-xl px-3.5 text-xs font-bold shadow-2xs sm:min-h-11 sm:px-4 sm:text-sm"
					>
						<Link to="/cbt/test">
							<span>Vào thi</span>
							<ArrowRight className="size-4 shrink-0" />
						</Link>
					</Button>
				</div>
			</div>
		</header>
	);
};
