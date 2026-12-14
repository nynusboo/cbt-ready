import { uiText, useUiLanguage } from "@/shared/lib/i18n";
import {
	Check,
	Copy,
	LifeBuoy,
	Loader2,
	Mail,
	RefreshCw,
	ShieldAlert,
} from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import type { ExamConnectionState } from "@/features/exam/hooks/useExamConnectionMonitor";
import { Button } from "@/shared/components/ui/button";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "@/shared/components/ui/dialog";

interface ExamIncidentSupportDialogProps {
	open: boolean;
	onOpenChange: (open: boolean) => void;
	attemptId: string;
	examId?: string;
	completedCount: number;
	totalQuestions: number;
	connectionState: ExamConnectionState;
	onCheckAndSync: () => void | Promise<unknown>;
}

function formatTimestamp(ts: number | null): string {
	if (!ts) return uiText("Chưa đồng bộ");
	try {
		return new Date(ts).toLocaleTimeString("vi-VN", {
			hour: "2-digit",
			minute: "2-digit",
			second: "2-digit",
		});
	} catch {
		return String(ts);
	}
}

function getSyncLabel(state: ExamConnectionState): string {
	if (!state.isOnline || state.syncStatus === "offline") {
		return uiText("Ngoại tuyến (đã lưu tạm trên máy)");
	}
	if (state.syncStatus === "conflict") {
		return uiText("Xung đột phiên bản bài thi");
	}
	if (state.syncStatus === "error") {
		return uiText("Lỗi đồng bộ máy chủ ({{p0}} lần)", {
			p0: state.consecutiveFailures,
		});
	}
	if (state.syncStatus === "saving") {
		return uiText("Đang đồng bộ...");
	}
	if (state.syncStatus === "saved") {
		return uiText("Đã đồng bộ");
	}
	return uiText("Sẵn sàng");
}

export function ExamIncidentSupportDialog({
	open,
	onOpenChange,
	attemptId,
	examId,
	completedCount,
	totalQuestions,
	connectionState,
	onCheckAndSync,
}: ExamIncidentSupportDialogProps) {
	useUiLanguage();

	const [copied, setCopied] = useState(false);

	const diagnosticText = useMemo(() => {
		return [
			`[CBT-Ready An Giang Exam Incident Report]`,
			`Attempt ID: ${attemptId || "practice/local"}`,
			`Exam ID: ${examId || "unknown"}`,
			`Progress: ${completedCount}/${totalQuestions}`,
			`Network: ${connectionState.isOnline ? "Online" : "Offline"}`,
			`Sync Status: ${connectionState.syncStatus}`,
			`Last Synced: ${connectionState.lastSyncedAt ? new Date(connectionState.lastSyncedAt).toISOString() : "none"}`,
			`Failures: ${connectionState.consecutiveFailures}`,
			`Reported At: ${new Date().toISOString()}`,
		].join("\n");
	}, [
		attemptId,
		completedCount,
		connectionState.consecutiveFailures,
		connectionState.isOnline,
		connectionState.lastSyncedAt,
		connectionState.syncStatus,
		examId,
		totalQuestions,
	]);

	const handleCopyDiagnostics = async () => {
		try {
			if (navigator.clipboard?.writeText) {
				await navigator.clipboard.writeText(diagnosticText);
				setCopied(true);
				toast.success(uiText("Đã sao chép thông tin sự cố."));
				setTimeout(() => setCopied(false), 2500);
				return;
			}
		} catch {
			// Fallback handled below
		}
		toast.info(
			uiText("Không thể tự sao chép. Vui lòng đọc hoặc chụp lại mã lượt thi."),
		);
	};

	const isBusy =
		connectionState.isVerifying || connectionState.syncStatus === "saving";

	return (
		<Dialog open={open} onOpenChange={onOpenChange}>
			<DialogContent className="sm:max-w-lg">
				<DialogHeader>
					<DialogTitle className="flex items-center gap-2 text-lg font-bold">
						<LifeBuoy className="h-5 w-5 text-primary" />
						{uiText("Báo sự cố & Hỗ trợ phòng thi")}
					</DialogTitle>
					<DialogDescription>
						{uiText(
							"Thông tin bên dưới chỉ gồm mã kỹ thuật để giám thị/hỗ trợ viên kiểm tra (không chứa nội dung câu hỏi hay đáp án).",
						)}
					</DialogDescription>
				</DialogHeader>

				<div className="space-y-4">
					<div className="rounded-xl border border-border bg-muted/40 p-3.5 text-xs space-y-1.5">
						<div className="flex items-center justify-between gap-2">
							<span className="text-muted-foreground">{uiText("Mã lượt thi:")}</span>
							<span className="font-mono font-bold text-foreground break-all">
								{attemptId || uiText("Chế độ luyện tập cục bộ")}
							</span>
						</div>
						<div className="flex items-center justify-between gap-2">
							<span className="text-muted-foreground">{uiText("Mã đề thi:")}</span>
							<span className="font-mono font-semibold text-foreground break-all">
								{examId || "—"}
							</span>
						</div>
						<div className="flex items-center justify-between gap-2">
							<span className="text-muted-foreground">{uiText("Tiến độ:")}</span>
							<span className="font-semibold text-foreground">
								{completedCount}/{totalQuestions} {uiText("câu")}
							</span>
						</div>
						<div className="flex items-center justify-between gap-2">
							<span className="text-muted-foreground">{uiText("Trạng thái:")}</span>
							<span className="font-semibold text-foreground">
								{getSyncLabel(connectionState)}
							</span>
						</div>
						<div className="flex items-center justify-between gap-2">
							<span className="text-muted-foreground">
								{uiText("Đồng bộ gần nhất:")}
							</span>
							<span className="font-mono text-foreground">
								{formatTimestamp(connectionState.lastSyncedAt)}
							</span>
						</div>
					</div>

					<div className="rounded-xl border border-amber-500/35 bg-amber-500/10 p-3.5 text-xs space-y-1.5">
						<p className="flex items-center gap-1.5 font-bold text-amber-900 dark:text-amber-200">
							<ShieldAlert className="h-4 w-4 shrink-0" />
							{uiText("Hướng dẫn an toàn khi chờ xử lý")}
						</p>
						<ol className="list-decimal pl-4 space-y-1 text-foreground/90">
							<li>
								{uiText(
									"Giữ nguyên tab bài thi hiện tại; không đóng trình duyệt, không nhấn F5 liên tục.",
								)}
							</li>
							<li>
								{uiText(
									"Sao chép mã chẩn đoán bên dưới và báo ngay cho giám thị hoặc bộ phận hỗ trợ.",
								)}
							</li>
							<li>
								{uiText(
									"Khi được thông báo sự cố đã xử lý, bấm \"Kiểm tra kết nối & đồng bộ\" để tiếp tục đúng vị trí đang làm.",
								)}
							</li>
						</ol>
					</div>

					<div className="flex flex-wrap items-center gap-2">
						<Button
							type="button"
							variant="outline"
							onClick={() => void handleCopyDiagnostics()}
							className="min-h-11 flex-1 gap-2 font-semibold"
						>
							{copied ? (
								<Check className="h-4 w-4 text-emerald-600" />
							) : (
								<Copy className="h-4 w-4" />
							)}
							{copied
								? uiText("Đã sao chép mã chẩn đoán")
								: uiText("Sao chép mã chẩn đoán")}
						</Button>
						<Button type="button" variant="outline" asChild className="min-h-11 gap-2">
							<a
								href={`mailto:nynus.boo@gmail.com?subject=${encodeURIComponent(
									`[Sự cố thi thử] ${attemptId || examId || "CBT-Ready An Giang"}`,
								)}&body=${encodeURIComponent(diagnosticText)}`}
							>
								<Mail className="h-4 w-4" />
								{uiText("Gửi email hỗ trợ")}
							</a>
						</Button>
					</div>
				</div>

				<DialogFooter className="flex-col-reverse gap-2 sm:flex-row sm:justify-between">
					<Button
						type="button"
						variant="ghost"
						onClick={() => onOpenChange(false)}
						className="min-h-11"
					>
						{uiText("Đóng")}
					</Button>
					<Button
						type="button"
						disabled={isBusy}
						onClick={() => void onCheckAndSync()}
						className="min-h-11 gap-2 font-semibold"
					>
						{isBusy ? (
							<Loader2 className="h-4 w-4 animate-spin" />
						) : (
							<RefreshCw className="h-4 w-4" />
						)}
						{uiText("Kiểm tra & đồng bộ ngay")}
					</Button>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
}
