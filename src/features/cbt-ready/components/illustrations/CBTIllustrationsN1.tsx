import {
	AlertCircle,
	AlertTriangle,
	ArrowDown,
	ArrowLeft,
	ArrowRight,
	Check,
	ListChecks,
	Loader2,
	Lock,
	RefreshCw,
	ShieldAlert,
} from "lucide-react";
import {
	CBTMockupFrame,
	CBTVariantTwoFrame,
	MiniQuestionSidebar,
} from "./CBTMockupFrame";

export const Q3LoginErrorMockup = () => (
	<CBTMockupFrame headerTitle="ĐĂNG NHẬP HỆ THỐNG THI" timerText="--:--">
		<div className="mx-auto max-w-sm space-y-3 py-1">
			<div className="flex items-center justify-center gap-2 text-center">
				<span className="inline-flex size-8 items-center justify-center rounded-full bg-slate-100 text-slate-800">
					<Lock className="size-4" />
				</span>
				<span className="font-display text-sm font-bold text-slate-800 uppercase">
					Đăng nhập
				</span>
			</div>

			<div className="space-y-1">
				<span className="block text-[11px] font-medium text-slate-500">
					Tài khoản / Mã dự thi
				</span>
				<div className="rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 font-mono text-xs font-semibold text-slate-800">
					HS11A_023
				</div>
			</div>

			<div className="space-y-1">
				<span className="block text-[11px] font-medium text-slate-500">
					Mật khẩu
				</span>
				<div className="rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 font-mono text-xs tracking-widest text-slate-700">
					••••••••
				</div>
			</div>

			<div className="flex items-center justify-center gap-2 rounded-lg border border-rose-300 bg-rose-50 px-3 py-2 text-xs font-bold text-rose-700">
				<AlertCircle className="size-4 shrink-0" />
				<span>Thông tin đăng nhập chưa chính xác</span>
			</div>
		</div>
	</CBTMockupFrame>
);

export const Q4LongScrollMockup = () => (
	<CBTMockupFrame
		headerTitle="BÀI THI THỬ TRÊN MÁY TÍNH"
		timerText="16:08"
		sidebar={<MiniQuestionSidebar current={4} />}
	>
		<div className="relative flex gap-3">
			<div className="flex-1 space-y-2.5 text-xs text-slate-700">
				<p className="font-display text-sm font-bold text-slate-800">Câu 4</p>
				<p className="font-medium text-slate-800">
					Đọc tình huống sau và chọn phương án phù hợp:
				</p>
				<div className="space-y-2 rounded-lg border border-slate-100 bg-slate-50/80 p-3 text-slate-600">
					<p>Đoạn nội dung mô phỏng dòng 1...</p>
					<p>Đoạn nội dung mô phỏng dòng 2...</p>
					<p>Đoạn nội dung mô phỏng dòng 3...</p>
					<div className="flex items-center gap-1.5 pt-1 font-semibold text-slate-800">
						<span>Phần lựa chọn còn ở phía dưới màn hình</span>
						<ArrowDown className="size-3.5" />
					</div>
				</div>
				<div className="flex justify-end pt-1">
					<span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-slate-800 ring-1 ring-slate-200">
						<ArrowDown className="size-3" />
						Cuộn xuống để xem tiếp
					</span>
				</div>
			</div>

			{/* Stylized scrollbar visual cue */}
			<div className="flex w-2.5 shrink-0 flex-col items-center rounded-full bg-slate-100 p-0.5">
				<div className="mt-5 h-16 w-full rounded-full bg-slate-700 shadow-2xs" />
			</div>
		</div>
	</CBTMockupFrame>
);

export const Q5MultiSelectMockup = () => (
	<CBTMockupFrame
		headerTitle="BÀI THI THỬ TRÊN MÁY TÍNH"
		timerText="14:35"
		sidebar={<MiniQuestionSidebar current={5} />}
	>
		<div className="space-y-3 text-xs">
			<div className="flex items-center justify-between gap-2">
				<p className="font-display text-sm font-bold text-slate-800">Câu 5</p>
				<span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-800">
					Đã chọn 1 / 2
				</span>
			</div>

			<div className="flex items-center gap-2 rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 font-bold text-amber-900">
				<ListChecks className="size-4 shrink-0 text-amber-700" />
				<span>Yêu cầu: CHỌN 2 ĐÁP ÁN ĐÚNG</span>
			</div>

			<div className="space-y-1.5">
				{[
					{ label: "Phương án A", checked: false },
					{ label: "Phương án B", checked: true },
					{ label: "Phương án C", checked: false },
					{ label: "Phương án D", checked: false },
				].map((item) => (
					<div
						key={item.label}
						className={
							item.checked
								? "flex items-center gap-2.5 rounded-lg border border-slate-500 bg-slate-100/80 px-3 py-2 font-semibold text-slate-900"
								: "flex items-center gap-2.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-slate-700"
						}
					>
						<span
							className={
								item.checked
									? "flex size-4 items-center justify-center rounded border border-slate-800 bg-slate-800 text-white"
									: "flex size-4 items-center justify-center rounded border border-slate-300 bg-white"
							}
						>
							{item.checked && <Check className="size-3" />}
						</span>
						<span>{item.label}</span>
					</div>
				))}
			</div>
		</div>
	</CBTMockupFrame>
);

export const Q6NavigatorJumpMockup = () => (
	<CBTMockupFrame
		headerTitle="BÀI THI THỬ TRÊN MÁY TÍNH"
		timerText="13:52"
		sidebar={
			<MiniQuestionSidebar
				answered={[1, 2, 3, 4, 5, 6]}
				current={7}
				highlightedTarget={3}
			/>
		}
	>
		<div className="flex h-full flex-col justify-between gap-4 text-xs">
			<div className="space-y-2">
				<p className="font-display text-sm font-bold text-slate-800">Câu 7</p>
				<p className="text-sm font-bold text-slate-900">Em đang ở câu 7.</p>
				<p className="leading-relaxed text-slate-600">
					Muốn quay lại <strong className="text-rose-600">câu 3</strong>, hãy quan
					sát bảng <strong>DANH SÁCH CÂU</strong> ở bên phải.
				</p>
			</div>

			<div className="flex flex-wrap items-center gap-2 pt-2">
				<span className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-100 px-3 py-1.5 font-semibold text-slate-800">
					<ArrowLeft className="size-3.5" />
					Câu trước
				</span>
				<span className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-100 px-3 py-1.5 font-semibold text-slate-800">
					Câu tiếp
					<ArrowRight className="size-3.5" />
				</span>
			</div>
		</div>
	</CBTMockupFrame>
);

export const Q7ChangeAnswerMockup = () => (
	<CBTMockupFrame
		headerTitle="BÀI THI THỬ TRÊN MÁY TÍNH"
		timerText="12:46"
		sidebar={<MiniQuestionSidebar answered={[7]} current={7} />}
	>
		<div className="space-y-3 text-xs">
			<div className="flex items-center justify-between gap-2">
				<p className="font-display text-sm font-bold text-slate-800">
					Câu 7 • Đáp án hiện tại: <span className="text-primary">B</span>
				</p>
			</div>

			<div className="space-y-1.5">
				{[
					{ label: "A. Phương án thứ nhất", state: "normal" },
					{ label: "B. Phương án đang chọn", state: "selected" },
					{ label: "C. Phương án em muốn đổi sang", state: "target" },
					{ label: "D. Phương án thứ tư", state: "normal" },
				].map((opt) => (
					<div
						key={opt.label}
						className={
							opt.state === "selected"
								? "flex items-center gap-2.5 rounded-lg border border-slate-600 bg-slate-100 px-3 py-2 font-semibold text-slate-900"
								: opt.state === "target"
									? "flex items-center gap-2.5 rounded-lg border border-dashed border-amber-500 bg-amber-50/50 px-3 py-2 font-medium text-amber-900"
									: "flex items-center gap-2.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-slate-700"
						}
					>
						<span
							className={
								opt.state === "selected"
									? "flex size-4 items-center justify-center rounded-full border-2 border-slate-800"
									: "flex size-4 items-center justify-center rounded-full border border-slate-300"
							}
						>
							{opt.state === "selected" && (
								<span className="size-2 rounded-full bg-slate-800" />
							)}
						</span>
						<span>{opt.label}</span>
					</div>
				))}
			</div>
		</div>
	</CBTMockupFrame>
);

export const Q8TimeStrategyMockup = () => (
	<CBTMockupFrame
		headerTitle="BÀI THI THỬ TRÊN MÁY TÍNH"
		timerText="03:00"
		sidebar={
			<MiniQuestionSidebar
				answered={[1, 2, 4, 6, 9, 10]}
				flagged={[3, 5, 7]}
				current={8}
			/>
		}
	>
		<div className="space-y-3 text-xs">
			<p className="font-display text-sm font-bold text-slate-800 uppercase">
				Tổng quan tiến độ
			</p>
			<div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
				<div className="rounded-xl border border-rose-200 bg-rose-50/80 p-3 text-center">
					<p className="text-[10px] font-bold tracking-wide text-rose-700 uppercase">
						Còn lại
					</p>
					<p className="mt-1 font-mono text-lg font-extrabold text-rose-700">
						03:00
					</p>
				</div>
				<div className="rounded-xl border border-amber-200 bg-amber-50/90 p-3 text-center">
					<p className="text-[10px] font-bold tracking-wide text-amber-800 uppercase">
						Chưa trả lời
					</p>
					<p className="mt-1 font-display text-lg font-extrabold text-slate-800">
						2 câu
					</p>
				</div>
				<div className="rounded-xl border border-slate-200 bg-slate-100/90 p-3 text-center">
					<p className="text-[10px] font-bold tracking-wide text-slate-700 uppercase">
						Đánh dấu xem lại
					</p>
					<p className="mt-1 font-display text-lg font-extrabold text-slate-800">
						3 câu
					</p>
				</div>
			</div>
		</div>
	</CBTMockupFrame>
);

export const Q9PreSubmitReviewMockup = () => (
	<CBTMockupFrame headerTitle="RÀ SOÁT TRƯỚC KHI NỘP" timerText="02:14">
		<div className="mx-auto max-w-lg space-y-4 text-xs">
			<p className="font-display text-sm font-bold text-slate-800">
				Tình trạng bài làm
			</p>

			<div className="grid grid-cols-3 gap-2 sm:gap-2.5">
				<div className="rounded-xl border border-emerald-200 bg-emerald-50 p-2 text-center sm:p-3">
					<p className="text-[11px] font-medium whitespace-nowrap text-emerald-800">
						Đã trả lời
					</p>
					<p className="mt-1 font-display text-xl font-extrabold text-emerald-900">
						27
					</p>
				</div>
				<div className="rounded-xl border border-rose-200 bg-rose-50 p-2 text-center sm:p-3">
					<p className="text-[11px] font-medium whitespace-nowrap text-rose-800">
						Chưa làm
					</p>
					<p className="mt-1 font-display text-xl font-extrabold text-rose-700">
						1
					</p>
				</div>
				<div className="rounded-xl border border-amber-200 bg-amber-50 p-2 text-center sm:p-3">
					<p className="text-[11px] font-medium whitespace-nowrap text-amber-800">
						Đánh dấu
					</p>
					<p className="mt-1 font-display text-xl font-extrabold text-amber-900">
						2
					</p>
				</div>
			</div>

			<div className="flex flex-wrap items-center justify-between gap-2 pt-1">
				<span className="rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 font-semibold text-slate-800 sm:px-3.5">
					Xem câu chưa trả lời
				</span>
				<span className="rounded-lg bg-slate-800 px-4 py-2 font-semibold text-white shadow-2xs sm:px-5">
					Nộp bài
				</span>
			</div>
		</div>
	</CBTMockupFrame>
);

export const Q10LoadingHangMockup = () => (
	<CBTMockupFrame headerTitle="BÀI THI THỬ TRÊN MÁY TÍNH" timerText="09:28">
		<div className="mx-auto flex max-w-md flex-col items-center gap-3 py-4 text-center text-xs">
			<p className="font-display text-base font-bold text-slate-800">
				Câu hỏi đang tải...
			</p>
			<div className="flex size-12 items-center justify-center rounded-full bg-slate-100 text-slate-700 ring-1 ring-slate-200">
				<Loader2 className="size-6 animate-spin" />
			</div>
			<p className="text-slate-600">
				Hệ thống chưa phản hồi sau một khoảng thời gian bất thường.
			</p>
			<div className="rounded-lg border border-amber-200 bg-amber-50 px-3.5 py-2 font-bold text-amber-800">
				Không thao tác liên tục nếu chưa rõ trạng thái.
			</div>
		</div>
	</CBTMockupFrame>
);

export const Q11SessionInterruptedMockup = ({
	variant = "primary",
}: {
	variant?: "primary" | "wave2";
}) => {
	if (variant === "wave2") {
		return (
			<CBTVariantTwoFrame timeRemainingText="12:05">
				<div className="mx-auto max-w-md space-y-3 text-xs">
					<p className="font-display text-sm font-bold text-slate-800 uppercase">
						Phiên làm bài bị gián đoạn
					</p>
					<div className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-3">
						<ShieldAlert className="mt-0.5 size-5 shrink-0 text-amber-600" />
						<div>
							<p className="font-bold text-slate-900">
								Phiên làm bài đã kết thúc hoặc hết hạn.
							</p>
							<p className="mt-0.5 text-slate-600">
								Vui lòng liên hệ giám thị trước khi đăng nhập lại để tiếp tục.
							</p>
						</div>
					</div>
					<div className="space-y-2">
						<div>
							<span className="mb-1 block text-[11px] font-semibold text-slate-700">
								Tên đăng nhập
							</span>
							<div className="h-8 rounded-lg border border-slate-300 bg-slate-50" />
						</div>
						<div>
							<span className="mb-1 block text-[11px] font-semibold text-slate-700">
								Mật khẩu
							</span>
							<div className="h-8 rounded-lg border border-slate-300 bg-slate-50" />
						</div>
						<div className="rounded-lg bg-slate-800 py-2 text-center font-bold text-white">
							Đăng nhập
						</div>
					</div>
				</div>
			</CBTVariantTwoFrame>
		);
	}

	return (
		<CBTMockupFrame headerTitle="PHIÊN THI BỊ GIÁN ĐOẠN" timerText="08:56">
			<div className="mx-auto flex max-w-md flex-col items-center gap-3 py-3 text-center text-xs">
				<p className="font-display text-sm font-bold text-slate-800">
					Phiên đăng nhập cần được xác minh
				</p>
				<div className="w-full rounded-xl border border-rose-300 bg-rose-50 px-4 py-2.5 font-bold text-rose-700">
					Bạn đã được chuyển về màn hình đăng nhập.
				</div>
				<p className="text-slate-600">
					Không tự ý chuyển máy hoặc dùng tài khoản khác.
				</p>
				<p className="font-bold text-slate-800">
					Hãy thực hiện theo hướng dẫn của giám thị/người hỗ trợ.
				</p>
			</div>
		</CBTMockupFrame>
	);
};

export const Q13SlowSavingMockup = () => (
	<CBTMockupFrame
		headerTitle="BÀI THI THỬ TRÊN MÁY TÍNH"
		timerText="07:41"
		sidebar={<MiniQuestionSidebar current={9} />}
	>
		<div className="space-y-3 text-xs">
			<p className="font-display text-sm font-bold text-slate-800">Câu 9</p>
			<p className="text-sm font-bold text-slate-900">Đang lưu đáp án...</p>
			<div className="flex items-center justify-center gap-2 rounded-xl border border-amber-300 bg-amber-50 px-3 py-2.5 font-bold text-amber-800">
				<AlertTriangle className="size-4 shrink-0" />
				<span>Hệ thống phản hồi chậm • Vui lòng chờ</span>
			</div>
			<div className="flex flex-wrap items-center gap-2 pt-1">
				<span className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-slate-600">
					<RefreshCw className="size-3" />
					Tải lại trang
				</span>
				<span className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-slate-600">
					Đóng trình duyệt
				</span>
				<span className="rounded-lg border border-slate-300 bg-slate-100 px-3 py-1.5 font-semibold text-slate-800">
					Chờ / báo hỗ trợ
				</span>
			</div>
		</div>
	</CBTMockupFrame>
);
