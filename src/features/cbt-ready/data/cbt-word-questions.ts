import type { CBTQuestion } from "@/features/cbt-ready/types";

export const CBT_DEFAULT_DURATION_SECONDS = 15 * 60;

export const CBT_WORD_QUESTIONS: CBTQuestion[] = [
	{
		id: "cbt-q1",
		number: 1,
		part: "N1",
		partLabel: "Phần A • Tình huống N1",
		competencyTag: "Thao tác chọn đáp án",
		prompt:
			"Em cần chọn đúng một phương án trên màn hình. Cách thao tác phù hợp nhất là gì?",
		options: [
			{
				key: "A",
				text: "Di chuyển con trỏ đến đúng phương án và nhấp một lần, sau đó quan sát trạng thái chọn.",
			},
			{
				key: "B",
				text: "Nhấp liên tục vào nhiều vị trí để chắc chắn.",
			},
			{
				key: "C",
				text: "Dùng phím F5 trước khi chọn.",
			},
			{
				key: "D",
				text: "Đóng trình duyệt rồi mở lại.",
			},
		],
		correctOption: "A",
		explanation:
			"Nhấp dứt khoát một lần vào phương án mong muốn và quan sát trạng thái đánh dấu giúp tránh chọn nhầm hoặc gây thao tác thừa không cần thiết.",
		guideStep: "during",
	},
	{
		id: "cbt-q2",
		number: 2,
		part: "N1",
		partLabel: "Phần A • Tình huống N1",
		competencyTag: "Nhập & sửa dữ liệu bàn phím",
		prompt:
			"Khi nhập mã dự thi bằng bàn phím, em phát hiện gõ sai một ký tự. Em nên:",
		options: [
			{
				key: "A",
				text: "Nộp luôn vì hệ thống sẽ tự sửa.",
			},
			{
				key: "B",
				text: "Dùng thao tác sửa phù hợp, nhập lại chính xác và kiểm tra trước khi tiếp tục.",
			},
			{
				key: "C",
				text: "Khởi động lại máy.",
			},
			{
				key: "D",
				text: "Nhờ bạn nhập hộ.",
			},
		],
		correctOption: "B",
		explanation:
			"Người dự thi cần tự kiểm tra và sửa ký tự sai trực tiếp bằng bàn phím ngay tại ô nhập liệu thay vì bỏ qua hoặc nhờ người khác thao tác hộ.",
		guideStep: "before",
	},
	{
		id: "cbt-q3",
		number: 3,
		part: "N1",
		partLabel: "Phần A • Tình huống N1",
		competencyTag: "Xử lý lỗi đăng nhập",
		prompt:
			"Em nhập tài khoản được cấp nhưng hệ thống báo sai thông tin đăng nhập. Sau khi kiểm tra và nhập lại chính xác một lần vẫn không được, em nên:",
		options: [
			{
				key: "A",
				text: "Thử thật nhiều mật khẩu khác nhau.",
			},
			{
				key: "B",
				text: "Dùng tài khoản của bạn.",
			},
			{
				key: "C",
				text: "Báo giám thị/người hỗ trợ theo quy định.",
			},
			{
				key: "D",
				text: "Tắt máy ngay.",
			},
		],
		correctOption: "C",
		illustrationId: "q3-login-error",
		explanation:
			"Thử sai liên tiếp có thể khiến tài khoản bị tạm khóa hoặc mất thời gian làm bài; báo giám thị ngay là cách xử lý chuẩn xác và an toàn nhất.",
		guideStep: "before",
	},
	{
		id: "cbt-q4",
		number: 4,
		part: "N1",
		partLabel: "Phần A • Tình huống N1",
		competencyTag: "Cuộn xem nội dung dài",
		prompt:
			"Một câu hỏi dài hơn màn hình và phần lựa chọn ở phía dưới chưa hiển thị. Em nên:",
		options: [
			{
				key: "A",
				text: "Cuộn màn hình theo hướng phù hợp để xem đầy đủ nội dung và các lựa chọn.",
			},
			{
				key: "B",
				text: "Nhấn nộp bài.",
			},
			{
				key: "C",
				text: "Thu nhỏ cửa sổ tùy ý đến mức khó đọc.",
			},
			{
				key: "D",
				text: "Bỏ qua câu hỏi vì không thấy hết.",
			},
		],
		correctOption: "A",
		illustrationId: "q4-long-scroll",
		explanation:
			"Luôn dùng thanh cuộn hoặc con lăn chuột cuộn xuống kiểm tra hết phần dẫn và các phương án trả lời trước khi quyết định chọn.",
		guideStep: "during",
	},
	{
		id: "cbt-q5",
		number: 5,
		part: "N1",
		partLabel: "Phần A • Tình huống N1",
		competencyTag: "Đọc kỹ yêu cầu câu hỏi",
		prompt:
			"Hướng dẫn của câu hỏi ghi “Chọn 2 đáp án đúng”. Em mới chọn 1 đáp án. Cách xử lý phù hợp là:",
		options: [
			{
				key: "A",
				text: "Chuyển câu ngay.",
			},
			{
				key: "B",
				text: "Đọc lại yêu cầu và chọn đủ số phương án phù hợp trước khi chuyển câu.",
			},
			{
				key: "C",
				text: "Chọn tất cả đáp án.",
			},
			{
				key: "D",
				text: "Nộp bài.",
			},
		],
		correctOption: "B",
		illustrationId: "q5-multi-select",
		explanation:
			"Cần đọc kỹ chỉ dẫn định dạng của từng câu (chọn 1 hay nhiều đáp án) để bảo đảm chọn đủ số lượng phương án trước khi chuyển sang câu khác.",
		guideStep: "during",
	},
	{
		id: "cbt-q6",
		number: 6,
		part: "N1",
		partLabel: "Phần A • Tình huống N1",
		competencyTag: "Điều hướng bảng câu hỏi",
		prompt:
			"Em đang ở câu 7 và muốn quay lại câu 3 bằng bảng điều hướng. Cách phù hợp nhất là:",
		options: [
			{
				key: "A",
				text: "Dùng chức năng điều hướng đến câu 3 theo hệ thống.",
			},
			{
				key: "B",
				text: "Đóng trình duyệt và mở lại.",
			},
			{
				key: "C",
				text: "Nhấn F5 nhiều lần.",
			},
			{
				key: "D",
				text: "Đăng xuất rồi đăng nhập lại.",
			},
		],
		correctOption: "A",
		illustrationId: "q6-navigator-jump",
		explanation:
			"Bảng Danh sách câu cho phép chuyển trực tiếp đến bất kỳ câu nào trong một cú nhấp mà không làm gián đoạn phiên làm bài.",
		guideStep: "during",
	},
	{
		id: "cbt-q7",
		number: 7,
		part: "N1",
		partLabel: "Phần A • Tình huống N1",
		competencyTag: "Sửa đáp án đã chọn",
		prompt:
			"Em muốn đổi đáp án đã chọn trước khi nộp bài. Em nên:",
		options: [
			{
				key: "A",
				text: "Dùng chức năng hệ thống cho phép để chọn đáp án mới và kiểm tra trạng thái đã ghi nhận.",
			},
			{
				key: "B",
				text: "Tắt máy để xóa đáp án cũ.",
			},
			{
				key: "C",
				text: "Mở một tab khác.",
			},
			{
				key: "D",
				text: "Nhờ bạn sửa giúp.",
			},
		],
		correctOption: "A",
		illustrationId: "q7-change-answer",
		explanation:
			"Trước khi nộp bài, em có thể nhấp chọn trực tiếp phương án mới và kiểm tra lại trạng thái đã cập nhật trên thẻ câu hỏi cũng như bảng điều hướng.",
		guideStep: "during",
	},
	{
		id: "cbt-q8",
		number: 8,
		part: "N1",
		partLabel: "Phần A • Tình huống N1",
		competencyTag: "Quản lý thời gian & ưu tiên",
		prompt:
			"Còn 3 phút, em còn 2 câu chưa trả lời và 3 câu đã đánh dấu xem lại. Chiến lược hợp lý là:",
		options: [
			{
				key: "A",
				text: "Rà soát 3 câu đã làm trước.",
			},
			{
				key: "B",
				text: "Nộp ngay.",
			},
			{
				key: "C",
				text: "Ưu tiên hoàn thành 2 câu chưa trả lời, sau đó xem lại nếu còn thời gian.",
			},
			{
				key: "D",
				text: "Dành toàn bộ thời gian cho một câu khó.",
			},
		],
		correctOption: "C",
		illustrationId: "q8-time-strategy",
		explanation:
			"Không để trống câu chưa trả lời sẽ bảo toàn cơ hội ghi điểm; chỉ sau khi hoàn tất các câu bỏ trống mới rà soát tiếp các câu đã gắn cờ.",
		guideStep: "during",
	},
	{
		id: "cbt-q9",
		number: 9,
		part: "N1",
		partLabel: "Phần A • Tình huống N1",
		competencyTag: "Rà soát trước khi nộp bài",
		prompt:
			"Trước khi nộp, màn hình rà soát cho biết còn 1 câu chưa trả lời. Em nên:",
		options: [
			{
				key: "A",
				text: "Kiểm tra và quay lại câu chưa trả lời nếu thời gian cho phép.",
			},
			{
				key: "B",
				text: "Nộp ngay mà không xem.",
			},
			{
				key: "C",
				text: "Đóng trình duyệt.",
			},
			{
				key: "D",
				text: "Đăng xuất.",
			},
		],
		correctOption: "A",
		illustrationId: "q9-pre-submit-review",
		explanation:
			"Màn hình rà soát giúp phát hiện nhanh câu bị bỏ sót; hãy bấm “Xem câu chưa trả lời” để hoàn thiện trước khi xác nhận nộp bài.",
		guideStep: "during",
	},
	{
		id: "cbt-q10",
		number: 10,
		part: "N1",
		partLabel: "Phần A • Tình huống N1",
		competencyTag: "Nhận diện sự cố kỹ thuật",
		prompt:
			"Dấu hiệu nào dưới đây cho thấy hệ thống có thể đang gặp sự cố kỹ thuật?",
		options: [
			{
				key: "A",
				text: "Câu hỏi hiển thị bình thường và đồng hồ vẫn chạy.",
			},
			{
				key: "B",
				text: "Sau khi thao tác hợp lệ, màn hình đứng lâu và hệ thống không phản hồi.",
			},
			{
				key: "C",
				text: "Em thấy câu hỏi khó.",
			},
			{
				key: "D",
				text: "Em muốn đổi đáp án.",
			},
		],
		correctOption: "B",
		illustrationId: "q10-loading-hang",
		explanation:
			"Khi đã thao tác đúng nhưng màn hình tải kéo dài bất thường và hệ thống không phản hồi, cần dừng thao tác liên tục để tránh xung đột phiên.",
		guideStep: "incident",
	},
	{
		id: "cbt-q11",
		number: 11,
		part: "N1",
		partLabel: "Phần A • Tình huống N1",
		competencyTag: "Ứng phó gián đoạn phiên thi",
		prompt:
			"Trong lúc thi, màn hình bất ngờ quay về trang đăng nhập. Em nên:",
		options: [
			{
				key: "A",
				text: "Đăng nhập đi đăng nhập lại liên tục.",
			},
			{
				key: "B",
				text: "Nhờ bạn đăng nhập giúp.",
			},
			{
				key: "C",
				text: "Báo ngay giám thị/người hỗ trợ và làm theo hướng dẫn.",
			},
			{
				key: "D",
				text: "Tự chuyển sang máy khác.",
			},
		],
		correctOption: "C",
		illustrationId: "q11-session-interrupted",
		explanation:
			"Việc tự ý đổi máy hoặc đăng nhập lặp lại có thể làm phiên thi bị ghi nhận bất thường; báo giám thị ngay giúp khôi phục phiên đúng quy trình.",
		guideStep: "incident",
	},
	{
		id: "cbt-q12",
		number: 12,
		part: "N1",
		partLabel: "Phần A • Tình huống N1",
		competencyTag: "Khôi phục sau sự cố",
		prompt:
			"Sau khi cán bộ kỹ thuật xử lý xong sự cố và xác nhận em có thể tiếp tục, việc phù hợp nhất là:",
		options: [
			{
				key: "A",
				text: "Kiểm tra trạng thái bài thi/câu đang làm và tiếp tục theo trạng thái hệ thống cho phép.",
			},
			{
				key: "B",
				text: "Bắt đầu lại toàn bộ bài dù không được yêu cầu.",
			},
			{
				key: "C",
				text: "Đóng trình duyệt.",
			},
			{
				key: "D",
				text: "Đổi tài khoản.",
			},
		],
		correctOption: "A",
		explanation:
			"Các hệ thống CBT chuẩn đều lưu nháp tiến độ; em chỉ cần kiểm tra các câu đã lưu và làm tiếp từ vị trí hiện tại mà không làm lại từ đầu.",
		guideStep: "incident",
	},
	{
		id: "cbt-q13",
		number: 13,
		part: "N1",
		partLabel: "Phần A • Tình huống N1",
		competencyTag: "Tránh thao tác rủi ro",
		prompt:
			"Khi hệ thống phản hồi rất chậm, hành động nào nên tránh nếu chưa được hướng dẫn?",
		options: [
			{
				key: "A",
				text: "Báo giám thị nếu tình trạng kéo dài.",
			},
			{
				key: "B",
				text: "Chờ phản hồi của hệ thống.",
			},
			{
				key: "C",
				text: "Tự ý tắt máy/khởi động lại hoặc tải lại trang liên tục.",
			},
			{
				key: "D",
				text: "Giữ nguyên trạng thái trong khi chờ hỗ trợ.",
			},
		],
		correctOption: "C",
		illustrationId: "q13-slow-saving",
		explanation:
			"Nhấn F5 liên tục hoặc tắt máy đột ngột khi hệ thống đang lưu đáp án có thể làm mất dữ liệu tạm thời chưa kịp đồng bộ.",
		guideStep: "incident",
	},
	{
		id: "cbt-q14",
		number: 14,
		part: "N4",
		partLabel: "Phần A • Tình huống N4",
		competencyTag: "Bảo mật tài khoản dự thi",
		prompt:
			"Bạn bên cạnh xin mật khẩu tài khoản thi của em để thử đăng nhập. Em nên:",
		options: [
			{
				key: "A",
				text: "Cho bạn mượn vì cùng lớp.",
			},
			{
				key: "B",
				text: "Đọc mật khẩu nhỏ cho bạn.",
			},
			{
				key: "C",
				text: "Không chia sẻ; đề nghị bạn báo người phụ trách để được hỗ trợ.",
			},
			{
				key: "D",
				text: "Đăng nhập tài khoản của mình trên máy bạn.",
			},
		],
		correctOption: "C",
		explanation:
			"Tài khoản dự thi gắn trực tiếp với bài làm và danh tính cá nhân, tuyệt đối không chia sẻ cho bất kỳ ai kể cả bạn cùng lớp.",
		guideStep: "before",
	},
	{
		id: "cbt-q15",
		number: 15,
		part: "N4",
		partLabel: "Phần A • Tình huống N4",
		competencyTag: "Tuân thủ cấu hình máy thi",
		prompt:
			"Trong kỳ thi, giám thị yêu cầu không tự ý thay đổi cài đặt máy. Em nên:",
		options: [
			{
				key: "A",
				text: "Tuân thủ hướng dẫn; nếu có vấn đề thì báo giám thị.",
			},
			{
				key: "B",
				text: "Tự đổi độ phân giải vì thấy dễ nhìn hơn.",
			},
			{
				key: "C",
				text: "Cài thêm phần mềm hỗ trợ.",
			},
			{
				key: "D",
				text: "Đổi mạng cá nhân mà không xin phép.",
			},
		],
		correctOption: "A",
		explanation:
			"Máy phòng thi đã được cấu hình đồng bộ cho phần mềm thi; mọi điều chỉnh cần thực hiện qua giám thị hoặc cán bộ kỹ thuật.",
		guideStep: "before",
	},
	{
		id: "cbt-q16",
		number: 16,
		part: "N4",
		partLabel: "Phần A • Tình huống N4",
		competencyTag: "Trung thực trong môi trường số",
		prompt:
			"Hành vi nào dưới đây không phù hợp khi kỳ thi không cho phép dùng tài liệu/Internet?",
		options: [
			{
				key: "A",
				text: "Chỉ mở trang thi được cung cấp.",
			},
			{
				key: "B",
				text: "Sử dụng chức năng được phép của hệ thống.",
			},
			{
				key: "C",
				text: "Tìm kiếm đáp án trên Internet.",
			},
			{
				key: "D",
				text: "Làm theo hướng dẫn của cán bộ coi thi.",
			},
		],
		correctOption: "C",
		explanation:
			"Tìm kiếm đáp án trực tuyến khi không được phép là hành vi vi phạm quy chế thi và tính trung thực học thuật.",
		guideStep: "during",
	},
	{
		id: "cbt-q17",
		number: 17,
		part: "N4",
		partLabel: "Phần A • Tình huống N4",
		competencyTag: "An toàn trên máy dùng chung",
		prompt:
			"Khi sử dụng máy tính dùng chung, cách nào phù hợp hơn để bảo vệ thông tin cá nhân?",
		options: [
			{
				key: "A",
				text: "Cho trình duyệt lưu mật khẩu để lần sau nhanh hơn.",
			},
			{
				key: "B",
				text: "Không lưu mật khẩu; tránh để lộ thông tin và làm theo hướng dẫn bảo mật.",
			},
			{
				key: "C",
				text: "Chụp ảnh tài khoản gửi cho bạn.",
			},
			{
				key: "D",
				text: "Để nguyên phiên đăng nhập sau khi rời máy.",
			},
		],
		correctOption: "B",
		illustrationId: "q17-shared-password",
		explanation:
			"Trên máy phòng thực hành dùng chung, việc cho trình duyệt lưu mật khẩu dễ khiến người thi ca sau truy cập nhầm vào tài khoản của em.",
		guideStep: "before",
	},
	{
		id: "cbt-q18",
		number: 18,
		part: "N4",
		partLabel: "Phần A • Tình huống N4",
		competencyTag: "Kết thúc phiên & đăng xuất",
		prompt:
			"Sau khi nộp bài thành công trên máy dùng chung, em nên:",
		options: [
			{
				key: "A",
				text: "Để nguyên tài khoản đăng nhập.",
			},
			{
				key: "B",
				text: "Lưu mật khẩu vào trình duyệt.",
			},
			{
				key: "C",
				text: "Kết thúc/đăng xuất theo hướng dẫn và kiểm tra phiên đã kết thúc nếu hệ thống yêu cầu.",
			},
			{
				key: "D",
				text: "Cho bạn khác dùng tài khoản.",
			},
		],
		correctOption: "C",
		illustrationId: "q18-submit-logout",
		explanation:
			"Luôn bấm Kết thúc phiên / Đăng xuất và kiểm tra màn hình xác nhận trước khi rời khỏi máy dùng chung.",
		guideStep: "incident",
	},
	{
		id: "cbt-q19",
		number: 19,
		part: "N4",
		partLabel: "Phần A • Tình huống N4",
		competencyTag: "Thích ứng giao diện thay đổi",
		prompt:
			"Trong buổi thi thử, giao diện nút “Câu tiếp theo” nằm ở vị trí khác so với lần luyện trước. Em nên:",
		options: [
			{
				key: "A",
				text: "Dừng làm vì giao diện không giống hệt.",
			},
			{
				key: "B",
				text: "Đọc nhãn/hướng dẫn của giao diện hiện tại, xác định lại chức năng và tiếp tục.",
			},
			{
				key: "C",
				text: "Nhấn ngẫu nhiên đến khi đúng.",
			},
			{
				key: "D",
				text: "Thoát bài thi.",
			},
		],
		correctOption: "B",
		illustrationId: "q19-layout-variant-b",
		explanation:
			"Thay vì nhớ máy móc vị trí nút, học sinh có khả năng thích ứng tốt sẽ đọc nhãn chức năng trên giao diện mới để định vị lại ngay và tiếp tục.",
		guideStep: "during",
	},
	{
		id: "cbt-q20",
		number: 20,
		part: "N4",
		partLabel: "Phần A • Tình huống N4",
		competencyTag: "Điều chỉnh tâm lý & ứng phó",
		prompt:
			"Đang làm bài thì câu hỏi không tải. Em cảm thấy lo nhưng vẫn còn thời gian. Cách phản ứng phù hợp nhất là:",
		options: [
			{
				key: "A",
				text: "Nhấn tải lại liên tục.",
			},
			{
				key: "B",
				text: "Tự khởi động lại máy.",
			},
			{
				key: "C",
				text: "Dừng thao tác rủi ro, báo giám thị/người hỗ trợ, làm theo hướng dẫn và tiếp tục khi được xác nhận.",
			},
			{
				key: "D",
				text: "Bỏ thi ngay.",
			},
		],
		correctOption: "C",
		illustrationId: "q20-cannot-load",
		explanation:
			"Giữ bình tĩnh giúp tránh thao tác gây mất dữ liệu; các đáp án trước đó vẫn được lưu tạm trong lúc chờ giám thị kiểm tra và khôi phục kết nối.",
		guideStep: "incident",
	},
];
