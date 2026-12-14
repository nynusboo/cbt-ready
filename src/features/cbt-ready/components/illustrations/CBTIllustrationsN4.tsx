import {
	AlertTriangle,
	ArrowLeft,
	ArrowRight,
	CheckCircle2,
	KeyRound,
	WifiOff,
} from "lucide-react";
import { CBTMockupFrame, CBTVariantTwoFrame } from "./CBTMockupFrame";

export const Q17SharedPasswordMockup = () => (
	<CBTMockupFrame headerTitle="BẢO MẬT TRÊN MÁY DÙNG CHUNG" timerText="--:--">
		<div className="mx-auto flex max-w-md flex-col items-center gap-3 py-3 text-center text-xs">
			<div className="flex size-10 items-center justify-center rounded-full bg-amber-100 text-amber-700">
				<KeyRound className="size-5" />
			</div>
			<p className="font-medium text-slate-500">Trình duyệt hỏi:</p>
			<p className="font-display text-sm font-bold text-slate-800">
				Lưu mật khẩu cho tài khoản thi?
			</p>
			<div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
				<span className="rounded-lg border border-slate-200 bg-slate-100 px-4 py-2 font-semibold text-slate-600">
					Lưu mật khẩu
				</span>
				<span className="rounded-lg bg-slate-800 px-5 py-2 font-bold text-white shadow-2xs">
					Không lưu
				</span>
			</div>
			<p className="text-[11px] text-slate-500">
				Máy tính này được nhiều học sinh sử dụng.
			</p>
		</div>
	</CBTMockupFrame>
);

export const Q18SubmitLogoutMockup = () => (
	<CBTMockupFrame headerTitle="HOÀN TẤT BÀI THI" timerText="00:00">
		<div className="mx-auto flex max-w-md flex-col items-center gap-3 py-3 text-center text-xs">
			<div className="inline-flex items-center gap-1.5 font-display text-sm font-bold text-emerald-700">
				<CheckCircle2 className="size-5" />
				<span>NỘP BÀI THÀNH CÔNG</span>
			</div>
			<p className="text-slate-700">Hệ thống đã ghi nhận bài làm.</p>
			<div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
				<span className="rounded-lg border border-slate-200 bg-slate-100 px-4 py-2 font-semibold text-slate-800">
					Xem trạng thái
				</span>
				<span className="rounded-lg bg-slate-800 px-4 py-2 font-bold text-white shadow-2xs">
					Kết thúc / Đăng xuất
				</span>
			</div>
			<p className="text-[11px] text-slate-500">
				Hãy kết thúc phiên theo hướng dẫn trước khi rời máy.
			</p>
		</div>
	</CBTMockupFrame>
);

export const Q19LayoutVariantBMockup = () => (
	<CBTMockupFrame headerTitle="GIAO DIỆN CBT - PHIÊN BẢN B" timerText="11:22">
		<div className="space-y-3 text-xs">
			<div className="flex flex-wrap items-center justify-between gap-2">
				<p className="font-display text-sm font-bold text-slate-800">Câu 12</p>
				<div className="flex items-center gap-2 rounded-xl border border-amber-300 bg-amber-50/70 p-1">
					<span className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-semibold text-slate-800">
						<ArrowLeft className="size-3" />
						Trước
					</span>
					<span className="inline-flex items-center gap-1 rounded-lg bg-slate-800 px-2.5 py-1 font-semibold text-white">
						Tiếp theo
						<ArrowRight className="size-3" />
					</span>
				</div>
			</div>

			<div className="flex flex-wrap items-center justify-between gap-2 text-slate-600">
				<p>Ở giao diện này, nút chuyển câu được đặt ở phía trên.</p>
				<span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-bold text-amber-800">
					Vị trí nút khác lần luyện trước
				</span>
			</div>

			<div className="space-y-1.5">
				{["Phương án A", "Phương án B", "Phương án C", "Phương án D"].map(
					(label) => (
						<div
							key={label}
							className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-slate-700"
						>
							{label}
						</div>
					),
				)}
			</div>
		</div>
	</CBTMockupFrame>
);

export const Q20CannotLoadMockup = ({
	variant = "primary",
}: {
	variant?: "primary" | "wave2";
}) => {
	if (variant === "wave2") {
		return (
			<CBTVariantTwoFrame timeRemainingText="15:10">
				<div className="mx-auto max-w-md space-y-3 text-xs">
					<p className="font-display text-sm font-bold text-slate-800 uppercase">
						Thông báo kết nối
					</p>
					<div className="flex flex-col items-center gap-2.5 rounded-xl border border-rose-200 bg-rose-50/70 p-4 text-center">
						<div className="flex size-11 items-center justify-center rounded-full bg-rose-100 text-rose-600">
							<WifiOff className="size-6" />
						</div>
						<p className="font-display text-sm font-bold text-rose-600 uppercase">
							Mất kết nối Internet
						</p>
						<p className="text-slate-700">
							Hệ thống đang cố gắng kết nối lại... Vui lòng chờ trong giây lát.
						</p>
						<p className="rounded-full bg-white px-3 py-1 text-[11px] font-medium text-emerald-700 ring-1 ring-emerald-200">
							(Các câu trả lời trước đó đã được lưu)
						</p>
					</div>
				</div>
			</CBTVariantTwoFrame>
		);
	}

	return (
		<CBTMockupFrame headerTitle="BÀI THI THỬ TRÊN MÁY TÍNH" timerText="05:17">
			<div className="mx-auto flex max-w-md flex-col items-center gap-3 py-3 text-center text-xs">
				<div className="inline-flex items-center gap-1.5 font-display text-sm font-bold text-rose-700">
					<AlertTriangle className="size-4" />
					<span>KHÔNG THỂ TẢI CÂU HỎI</span>
				</div>
				<div className="w-full rounded-xl border border-rose-300 bg-rose-50 px-4 py-2.5 font-bold text-rose-700">
					Kết nối hoặc hệ thống đang có dấu hiệu bất thường.
				</div>
				<p className="text-slate-600">Bài thi vẫn còn thời gian.</p>
				<p className="font-bold text-slate-800">
					Ưu tiên: dừng thao tác rủi ro → báo hỗ trợ → làm theo hướng dẫn.
				</p>
			</div>
		</CBTMockupFrame>
	);
};
