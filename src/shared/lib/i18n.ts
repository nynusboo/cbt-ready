export function uiText(
	template: string,
	params?: Record<string, string | number>,
): string {
	if (!params) return template;
	return template.replace(/\{\{(\w+)\}\}/g, (_match, key: string) =>
		key in params ? String(params[key]) : "",
	);
}

export function useUiLanguage() {
	return "vi" as const;
}

const PRACTICE_TRANSLATIONS: Record<string, string> = {
	"taking_exam.navigator.title": "Danh sách câu hỏi",
	"taking_exam.navigator.current": "Hiện tại",
	"taking_exam.navigator.answered": "Đã trả lời",
	"taking_exam.navigator.flagged": "Đánh dấu",
	"taking_exam.navigator.unanswered": "Chưa trả lời",
};

export function useTranslation(_namespace?: string) {
	return {
		t: (key: string) => PRACTICE_TRANSLATIONS[key] ?? key,
	};
}
