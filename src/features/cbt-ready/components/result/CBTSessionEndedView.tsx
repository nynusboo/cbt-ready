import { Link } from "@tanstack/react-router";
import { BookOpen, Home, RotateCcw, ShieldCheck } from "lucide-react";
import {
	CBT_PROJECT_META,
	getRealPracticeUrl,
} from "@/features/cbt-ready/data/cbt-project-content";
import { Button } from "@/shared/components/ui/button";
import { Card, CardContent } from "@/shared/components/ui/card";

interface CBTSessionEndedViewProps {
	onStartNewSession: () => void;
}

export const CBTSessionEndedView = ({
	onStartNewSession,
}: CBTSessionEndedViewProps) => {
	const realPracticeUrl = getRealPracticeUrl();

	return (
		<div className="flex min-h-[100dvh] items-center justify-center bg-background px-4 py-10">
			<Card className="w-full max-w-lg gap-0 rounded-2xl border border-border/80 bg-card py-0 shadow-2xs">
				<CardContent className="flex flex-col items-center gap-4 p-6 text-center sm:p-8">
					<div className="flex size-16 items-center justify-center rounded-full bg-emerald-500/12 text-emerald-700">
						<ShieldCheck className="size-9" />
					</div>

					<div className="space-y-2">
						<p className="font-mono text-xs font-bold tracking-wider text-emerald-700 uppercase">
							An toàn trên máy dùng chung • {CBT_PROJECT_META.code}
						</p>
						<h1 className="font-display text-2xl font-extrabold text-foreground">
							Phiên thi đã kết thúc an toàn
						</h1>
						<p className="text-sm leading-relaxed text-muted-foreground">
							Toàn bộ dữ liệu phiên làm bài tạm thời và bản nháp{" "}
							<code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
								nynus_cbt_*
							</code>{" "}
							đã được xóa sạch khỏi trình duyệt. Em có thể yên tâm rời khỏi máy tính.
						</p>
					</div>

					<div className="flex w-full flex-col gap-2.5 pt-2 sm:flex-row">
						<Button
							type="button"
							onClick={onStartNewSession}
							className="min-h-11 flex-1 gap-1.5 rounded-xl font-bold"
						>
							<RotateCcw className="size-4" />
							<span>Bắt đầu phiên thi mới</span>
						</Button>

						<Button
							asChild
							variant="outline"
							className="min-h-11 flex-1 gap-1.5 rounded-xl font-semibold"
						>
							<Link to="/cbt">
								<Home className="size-4" />
								<span>Về trang dự án</span>
							</Link>
						</Button>
					</div>

					<Button
						asChild
						variant="ghost"
						className="min-h-10 w-full gap-1.5 rounded-xl text-xs font-semibold text-primary hover:bg-primary/10 hover:text-primary"
					>
						<a href={realPracticeUrl}>
							<BookOpen className="size-4" />
							<span>Luyện tập làm đề thật trên StudyNyNus →</span>
						</a>
					</Button>
				</CardContent>
			</Card>
		</div>
	);
};
