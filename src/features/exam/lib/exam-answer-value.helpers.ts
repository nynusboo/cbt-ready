export function hasAnswerValue(value: unknown): boolean {
	if (value == null) return false;
	if (typeof value === "string") return value.trim().length > 0;
	if (typeof value === "number" || typeof value === "boolean") return true;
	if (Array.isArray(value)) return value.some(hasAnswerValue);
	if (typeof value !== "object") return String(value).trim().length > 0;

	return Object.values(value as Record<string, unknown>).some(hasAnswerValue);
}

export function hasTfAnswerValue(
	value: Record<string, boolean> | undefined,
): boolean {
	return !!value && Object.keys(value).length > 0;
}
