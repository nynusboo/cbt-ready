import { uiText, useUiLanguage } from "@/shared/lib/i18n";
import {
	AlertTriangle,
	CheckCircle2,
	LifeBuoy,
	Loader2,
	RefreshCw,
	WifiOff,
	X,
} from "lucide-react";
import type { ExamConnectionState } from "@/features/exam/hooks/useExamConnectionMonitor";
import { Button } from "@/shared/components/ui/button";

interface ExamConnectionBannerProps {
	connectionState: ExamConnectionState;
	completedCount: number;
	totalQuestions: number;
	onCheckAndSync: () => void;
	onOpenSupport: () => void;
	onDismissRecovered: () => void;
}

function formatSyncTime(timestamp: number | null): string {
	if (!timestamp) return uiText("vừa xong");
	try {
		return new Date(timestamp).toLocaleTimeString("vi-VN", {
			hour: "2-digit",
			minute: "2-digit",
			second: "2-digit",
		});
	} catch {
		return uiText("vừa xong");
	}
}

export function ExamConnectionBanner({
	connectionState,
	completedCount,
	totalQuestions,
	onCheckAndSync,
	onOpenSupport,
	onDismissRecovered,
}: ExamConnectionBannerProps) {
	useUiLanguage();

	const { isOnline, syncStatus, lastSyncedAt, justRecovered, isVerifying } =
		connectionState;

	const isDisrupted =
		!isOnline ||
		syncStatus === "offline" ||
		syncStatus === "error" ||
		syncStatus === "conflict";

	if (isDisrupted) {
		const isConflict = syncStatus === "conflict";
		const headline = isConflict
			? uiText(
					"Phát hiện thay đổi bài làm từ phiên khác — Bản nháp của bạn đã được giữ lại để đối chiếu.",
				)
			: !isOnline || syncStatus === "offline"
				? uiText(
						"Mất kết nối mạng — Đáp án của bạn đang được lưu tạm an toàn trên máy.",
					)
				: uiText(
						"Hệ thống chưa phản hồi — Không thể đồng bộ tiến độ lên máy chủ lúc này.",
					);

		return (
			<div
				role="alert"
				aria-live="assertive"
				data-testid="exam-connection-alert-banner"
				className="border-b border-destructive/30 bg-destructive/10 px-3 py-3 md:px-6"
			>
				<div className="mx-auto flex max-w-[1440px] flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
					<div className="flex items-start gap-2.5 min-w-0">
						{!isOnline || syncStatus === "offline" ? (
							<WifiOff className="mt-0.5 h-5 w-5 shrink-0 text-destructive" />
						) : (
							<AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-destructive" />
						)}
						<div className="min-w-0 space-y-1">
							<p className="text-sm font-bold text-foreground">{headline}</p>
							<p className="text-xs text-muted-foreground">
								{uiText(
									"Lưu ý an toàn: Không đóng tab/trình duyệt, không nhấn F5 liên tục, không xóa dữ liệu trình duyệt hoặc mở bài thi ở cửa sổ khác.",
								)}
							</p>
						</div>
					</div>
					<div className="flex flex-wrap items-center gap-2 shrink-0">
						<Button
							type="button"
							size="sm"
							variant="default"
							disabled={isVerifying || syncStatus === "saving"}
							onClick={onCheckAndSync}
							className="min-h-11 gap-1.5 font-semibold"
						>
							{isVerifying || syncStatus === "saving" ? (
								<Loader2 className="h-4 w-4 animate-spin" />
							) : (
								<RefreshCw className="h-4 w-4" />
							)}
							{uiText("Kiểm tra kết nối & đồng bộ")}
						</Button>
						<Button
							type="button"
							size="sm"
							variant="outline"
							onClick={onOpenSupport}
							className="min-h-11 gap-1.5 font-semibold bg-background"
						>
							<LifeBuoy className="h-4 w-4" />
							{uiText("Báo sự cố / Hỗ trợ")}
						</Button>
					</div>
				</div>
			</div>
		);
	}

	if (justRecovered && isOnline && syncStatus === "saved") {
		return (
			<div
				role="status"
				aria-live="polite"
				data-testid="exam-connection-recovered-banner"
				className="border-b border-emerald-500/35 bg-emerald-500/10 px-3 py-2.5 md:px-6"
			>
				<div className="mx-auto flex max-w-[1440px] items-center justify-between gap-3">
					<div className="flex items-center gap-2.5 min-w-0">
						<CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
						<p className="text-sm font-medium text-foreground">
							{uiText(
								"Đã khôi phục kết nối — Đã đồng bộ {{p0}}/{{p1}} câu lúc {{p2}}. Bạn có thể tiếp tục làm bài bình thường.",
								{
									p0: completedCount,
									p1: totalQuestions,
									p2: formatSyncTime(lastSyncedAt),
								},
							)}
						</p>
					</div>
					<Button
						type="button"
						variant="ghost"
						size="icon"
						onClick={onDismissRecovered}
						aria-label={uiText("Đóng thông báo")}
						className="min-h-11 min-w-11 shrink-0 text-muted-foreground hover:text-foreground"
					>
						<X className="h-4 w-4" />
					</Button>
				</div>
			</div>
		);
	}

	return null;
}
