import { AlertTriangle, CheckCircle2, Eye, Send } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "@/shared/components/ui/dialog";

interface CBTSubmitReviewDialogProps {
	open: boolean;
	onOpenChange: (open: boolean) => void;
	answeredCount: number;
	totalQuestions: number;
	flaggedCount: number;
	firstUnansweredIndex: number | null;
	onReviewUnanswered: (index: number) => void;
	onConfirmSubmit: () => void;
}

export const CBTSubmitReviewDialog = ({
	open,
	onOpenChange,
	answeredCount,
	totalQuestions,
	flaggedCount,
	firstUnansweredIndex,
	onReviewUnanswered,
	onConfirmSubmit,
}: CBTSubmitReviewDialogProps) => {
	const unansweredCount = Math.max(0, totalQuestions - answeredCount);

	return (
		<Dialog open={open} onOpenChange={onOpenChange}>
			<DialogContent className="max-h-[90dvh] max-w-lg overflow-y-auto p-4 sm:p-6">
				<DialogHeader>
					<DialogTitle className="font-display text-xl">
						Rà soát trước khi nộp bài
					</DialogTitle>
					<DialogDescription>
						Kiểm tra nhanh tình trạng bài làm của em trước khi hệ thống chấm điểm
						tổng hợp theo nhóm N1 và N4.
					</DialogDescription>
				</DialogHeader>

				<div className="grid grid-cols-3 gap-2 py-2 sm:gap-2.5">
					<div className="rounded-xl border border-border/80 bg-muted/35 p-2.5 text-center sm:p-3">
						<p className="text-[11px] font-medium whitespace-nowrap text-muted-foreground sm:text-xs">
							Đã làm
						</p>
						<p className="mt-1 font-display text-2xl font-extrabold text-emerald-700">
							{answeredCount}
						</p>
					</div>
					<div className="rounded-xl border border-border/80 bg-muted/35 p-2.5 text-center sm:p-3">
						<p className="text-[11px] font-medium whitespace-nowrap text-muted-foreground sm:text-xs">
							Chưa làm
						</p>
						<p className="mt-1 font-display text-2xl font-extrabold text-destructive">
							{unansweredCount}
						</p>
					</div>
					<div className="rounded-xl border border-border/80 bg-muted/35 p-2.5 text-center sm:p-3">
						<p className="text-[11px] font-medium whitespace-nowrap text-muted-foreground sm:text-xs">
							Đánh dấu
						</p>
						<p className="mt-1 font-display text-2xl font-extrabold text-amber-700">
							{flaggedCount}
						</p>
					</div>
				</div>

				{unansweredCount > 0 ? (
					<div className="flex items-start gap-2.5 rounded-xl border border-amber-300 bg-amber-50 p-3 text-xs text-amber-900">
						<AlertTriangle className="mt-0.5 size-4 shrink-0 text-amber-600" />
						<p className="leading-relaxed">
							Em vẫn còn <strong>{unansweredCount} câu chưa trả lời</strong>. Nên bấm{" "}
							<em>Xem câu chưa trả lời</em> để hoàn thiện trước khi nộp nếu còn thời
							gian.
						</p>
					</div>
				) : (
					<div className="flex items-start gap-2.5 rounded-xl border border-emerald-300 bg-emerald-50 p-3 text-xs text-emerald-900">
						<CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-600" />
						<p className="leading-relaxed">
							Em đã trả lời đủ toàn bộ {totalQuestions} câu hỏi. Em có thể xem lại
							các câu đã đánh dấu hoặc xác nhận nộp bài ngay.
						</p>
					</div>
				)}

				<DialogFooter className="flex-col gap-2 sm:flex-row sm:justify-between">
					{firstUnansweredIndex !== null ? (
						<Button
							type="button"
							variant="outline"
							onClick={() => {
								onOpenChange(false);
								onReviewUnanswered(firstUnansweredIndex);
							}}
							className="min-h-11 gap-1.5"
						>
							<Eye className="size-4" />
							<span>Xem câu chưa trả lời</span>
						</Button>
					) : (
						<Button
							type="button"
							variant="outline"
							onClick={() => onOpenChange(false)}
							className="min-h-11"
						>
							Quay lại rà soát
						</Button>
					)}

					<Button
						type="button"
						onClick={() => {
							onOpenChange(false);
							onConfirmSubmit();
						}}
						className="min-h-11 gap-1.5 font-bold"
					>
						<Send className="size-4" />
						<span>Xác nhận nộp bài</span>
					</Button>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
};
