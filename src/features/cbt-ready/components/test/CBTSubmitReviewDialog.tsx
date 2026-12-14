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
			<DialogContent className="max-h-[90dvh] max-w-md overflow-y-auto p-5 sm:p-6">
				<DialogHeader>
					<DialogTitle className="font-display text-lg sm:text-xl">
						Xác nhận nộp bài
					</DialogTitle>
					<DialogDescription className="sr-only">
						Kiểm tra số câu đã làm, chưa làm và đánh dấu trước khi nộp bài
					</DialogDescription>
				</DialogHeader>

				<div className="grid grid-cols-3 gap-2 py-1 sm:gap-2.5">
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
					<div className="flex items-center gap-2.5 rounded-xl border border-amber-300 bg-amber-50 p-3 text-xs text-amber-900">
						<AlertTriangle className="size-4 shrink-0 text-amber-600" />
						<p>
							Còn <strong>{unansweredCount} câu chưa trả lời</strong>.
						</p>
					</div>
				) : (
					<div className="flex items-center gap-2.5 rounded-xl border border-emerald-300 bg-emerald-50 p-3 text-xs text-emerald-900">
						<CheckCircle2 className="size-4 shrink-0 text-emerald-600" />
						<p>Đã trả lời đủ {totalQuestions} câu.</p>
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
							<span>Xem câu trống</span>
						</Button>
					) : (
						<Button
							type="button"
							variant="outline"
							onClick={() => onOpenChange(false)}
							className="min-h-11"
						>
							Quay lại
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
						<span>Nộp bài</span>
					</Button>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
};
