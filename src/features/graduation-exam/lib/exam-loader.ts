import type {
	GraduationExamData,
	GraduationExamMeta,
} from "@/features/graduation-exam/types";

let indexCache: Promise<GraduationExamMeta[]> | null = null;
const examCache = new Map<string, Promise<GraduationExamData>>();

/**
 * Fetches and caches the official graduation exam catalog (/exams/index.json).
 */
export function fetchExamIndex(): Promise<GraduationExamMeta[]> {
	if (!indexCache) {
		indexCache = fetch("/exams/index.json")
			.then(async (res) => {
				if (!res.ok) throw new Error(`HTTP ${res.status}`);
				return (await res.json()) as GraduationExamMeta[];
			})
			.catch((err) => {
				indexCache = null;
				throw err;
			});
	}
	return indexCache;
}

/**
 * Fetches and caches an individual graduation exam JSON by ID.
 */
export function fetchExamById(examId: string): Promise<GraduationExamData> {
	const existing = examCache.get(examId);
	if (existing) {
		return existing;
	}
	const pending = fetch(`/exams/${encodeURIComponent(examId)}.json`)
		.then(async (res) => {
			if (!res.ok) {
				throw new Error(`Không tìm thấy đề thi (${res.status})`);
			}
			return (await res.json()) as GraduationExamData;
		})
		.catch((err) => {
			examCache.delete(examId);
			throw err;
		});
	examCache.set(examId, pending);
	return pending;
}

/**
 * Warms the cache on hover/focus without propagating network errors.
 */
export function prefetchExamById(examId: string): void {
	if (!examId || examCache.has(examId)) return;
	void fetchExamById(examId).catch(() => undefined);
}
