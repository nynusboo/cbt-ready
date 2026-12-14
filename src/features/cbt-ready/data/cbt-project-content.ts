import type { CBTGuideStepId } from "@/features/cbt-ready/types";

export const CBT_PROJECT_META = {
	code: "HMD26-011",
	title:
		"Năng lực số và khả năng thích ứng của học sinh trung học phổ thông trước lộ trình triển khai hình thức thi trên máy tính",
	shortTitle: "Năng lực số & Khả năng thích ứng trước hình thức thi trên máy tính (CBT)",
	field: "Khoa học xã hội và hành vi",
	school: "Trường THPT chuyên Huỳnh Mẫn Đạt — Sở GD&ĐT An Giang",
	year: "Năm học 2026 – 2027",
	students: ["Đinh Trần Uyên Thư", "Trần Nguyễn Anh Thư"],
	advisor: "Hồ Thủy Triều",
	coreMessage:
		"Chuẩn bị cho học sinh thi trên máy tính không chỉ dừng lại ở việc “biết thao tác” mà cần hướng đến “biết ứng phó, tuân thủ và chủ động thích ứng” với môi trường thi số.",
};

export const CBT_EXTERNAL_RESOURCES = {
	cbtRatFormUrl:
		"https://docs.google.com/forms/d/e/1FAIpQLSewZR0LbirOcD2P2h_eSsb3yWjEEarqGCJI0zw9eWL4vbxzzQ/viewform",
	cbtGuideFlipbookUrl: "https://heyzine.com/flip-book/7a9a62e776.html",
	situationVideoId: "i-duuQ1lBvQ",
	situationVideoUrl: "https://www.youtube.com/watch?v=i-duuQ1lBvQ",
	situationVideoEmbedUrl:
		"https://www.youtube-nocookie.com/embed/i-duuQ1lBvQ?rel=0&autoplay=1",
	situationVideoThumbnailUrl:
		"https://i.ytimg.com/vi/i-duuQ1lBvQ/hqdefault.jpg",
	situationVideoTitle:
		"Video xử lý tình huống khi thi trên máy tính - CBT guide",
} as const;

export function getRealPracticeUrl(_hostname?: string): string {
	return "https://studynyn.us/practice";
}

export interface CBTWorkflowStep {
	stepNumber: string;
	code: string;
	title: string;
	description: string;
	accent: "neutral" | "coral";
	isActive?: boolean;
}

export const CBT_WORKFLOW_STEPS: CBTWorkflowStep[] = [
	{
		stepNumber: "01",
		code: "CBT-RAT",
		title: "Đánh giá mức độ chuẩn bị",
		description: "Thang đo 26 biến quan sát đo lường AD, TECH và SAFE.",
		accent: "neutral",
	},
	{
		stepNumber: "02",
		code: "CBT-Guide",
		title: "Hướng dẫn & chuẩn hóa kỹ năng",
		description: "Chuẩn hóa quy trình trước khi thi, trong khi thi và khi gặp sự cố.",
		accent: "neutral",
	},
	{
		stepNumber: "03",
		code: "CBT-Ready",
		title: "Thực hành & xử lý tình huống",
		description: "Phòng thi mô phỏng kết hợp tình huống sự cố và đổi bố cục giao diện.",
		accent: "coral",
		isActive: true,
	},
	{
		stepNumber: "04",
		code: "Đánh giá lại",
		title: "Đo lường thay đổi & phản hồi",
		description: "Kiểm chứng mức cải thiện kỹ năng, sự tự tin và khả năng thích ứng.",
		accent: "neutral",
	},
];

export interface CBTResearchMetric {
	value: string;
	label: string;
	detail: string;
}

export const CBT_RESEARCH_HIGHLIGHTS: CBTResearchMetric[] = [
	{
		value: "319",
		label: "Học sinh khảo sát tại 3 địa bàn An Giang",
		detail:
			"THPT chuyên Huỳnh Mẫn Đạt (đô thị), THCS & THPT Thới Quản (xã) và THCS & THPT Kiên Hải (hải đảo).",
	},
	{
		value: "g = 1,37 – 1,49",
		label: "Mức cải thiện nổi bật ở nhóm thực nghiệm (n = 180)",
		detail:
			"Nhóm tiếp cận CBT-Guide & CBT-Ready cải thiện vượt trội về Thích ứng (AD g = 1,37), Kỹ thuật (TECH g = 1,49) và An toàn (SAFE g = 0,80).",
	},
	{
		value: "46,7% → 36,7%",
		label: "Sự cố kỹ thuật là rào cản lớn nhất và đã được tháo gỡ",
		detail:
			"46,7% học sinh từng lúng túng trước sự cố; sau trải nghiệm, 36,7% biết cách ứng phó an toàn và 31,1% sử dụng thành thạo chức năng thi.",
	},
];

export interface CBTGuideSectionContent {
	id: CBTGuideStepId;
	title: string;
	subtitle: string;
	badge: string;
	checklist: string[];
}

export const CBT_GUIDE_SECTIONS: CBTGuideSectionContent[] = [
	{
		id: "before",
		title: "Trước khi thi",
		subtitle: "Ổn định thiết bị và đăng nhập đúng quy trình",
		badge: "Chuẩn bị an toàn",
		checklist: [
			"Kiểm tra màn hình, chuột, bàn phím và trạng thái kết nối mạng của máy thi.",
			"Nhập chính xác tài khoản/mã dự thi; nếu gõ sai hãy xóa và sửa lại đúng trước khi tiếp tục.",
			"Nếu hệ thống báo sai thông tin sau khi đã kiểm tra kỹ 1 lần, tuyệt đối không thử bừa — báo ngay giám thị.",
			"Từ chối mọi lời nhắc “Lưu mật khẩu” của trình duyệt trên máy tính dùng chung.",
		],
	},
	{
		id: "during",
		title: "Trong khi thi",
		subtitle: "Thao tác chính xác, quản lý thời gian và rà soát kỹ",
		badge: "Làm chủ giao diện",
		checklist: [
			"Nhấp chọn dứt khoát một lần và quan sát trạng thái đã ghi nhận; đọc kỹ yêu cầu số lượng đáp án.",
			"Cuộn màn hình đầy đủ khi đề bài dài để không bỏ sót các lựa chọn nằm phía dưới.",
			"Dùng bảng Danh sách câu để nhảy nhanh (VD: câu 1 → câu 4 → câu 2), đổi đáp án đúng chức năng và gắn cờ xem lại.",
			"Khi sắp hết giờ, ưu tiên hoàn tất các câu chưa trả lời trước rồi mới rà soát lại các câu đã đánh dấu.",
		],
	},
	{
		id: "incident",
		title: "Khi xảy ra sự cố",
		subtitle: "Bình tĩnh nhận diện, báo hỗ trợ và tránh thao tác rủi ro",
		badge: "Ứng phó chuẩn mực",
		checklist: [
			"Nhận biết dấu hiệu bất thường: màn hình treo lâu, lưu bài chậm, mất mạng hoặc văng về trang đăng nhập.",
			"Dừng các thao tác rủi ro: KHÔNG nhấn F5 liên tục, KHÔNG đóng trình duyệt hay tự ý tắt/khởi động lại máy.",
			"Thông báo ngay cho giám thị hoặc cán bộ kỹ thuật và cung cấp mã phiên chẩn đoán nếu được yêu cầu.",
			"Sau khi được xác nhận đã xử lý sự cố, kiểm tra trạng thái câu đang làm và tiếp tục làm bài đúng tiến độ, không làm lại từ đầu.",
		],
	},
];

export interface CBTReadyLevelItem {
	level: string;
	title: string;
	activity: string;
	goal: string;
}

export const CBT_READY_LEVELS: CBTReadyLevelItem[] = [
	{
		level: "Mức độ 1",
		title: "Làm quen",
		activity: "Đăng nhập, cuộn xem đề, thao tác chọn/sửa câu hỏi, đánh dấu, lọc câu chưa làm và nộp bài.",
		goal: "Hình thành kỹ năng thao tác cơ bản",
	},
	{
		level: "Mức độ 2",
		title: "Xử lý tình huống",
		activity: "Thực hành phản ứng an toàn khi giả lập gián đoạn kết nối, hệ thống phản hồi chậm hoặc báo hỗ trợ.",
		goal: "Củng cố quy trình ứng phó an toàn",
	},
	{
		level: "Mức độ 3",
		title: "Thích ứng",
		activity: "Chuyển đổi linh hoạt giữa giao diện Phiên bản A và Phiên bản B khi vị trí nút điều hướng thay đổi.",
		goal: "Rèn luyện khả năng vận dụng trong tình huống mới",
	},
];
