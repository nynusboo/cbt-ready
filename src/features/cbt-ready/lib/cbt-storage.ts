import type { CBTDraftSnapshot, CBTSessionProfile } from "@/features/cbt-ready/types";

export const CBT_SESSION_STORAGE_KEY = "nynus_cbt_session_v1";
export const CBT_DRAFT_STORAGE_KEY = "nynus_cbt_draft_v1";
export const CBT_STORAGE_PREFIX = "nynus_cbt_";

export function saveCBTSession(profile: CBTSessionProfile): void {
	if (typeof window === "undefined") return;
	try {
		window.sessionStorage.setItem(
			CBT_SESSION_STORAGE_KEY,
			JSON.stringify(profile),
		);
	} catch {
		// Ignore storage quota / private mode failures
	}
}

export function loadCBTSession(): CBTSessionProfile | null {
	if (typeof window === "undefined") return null;
	try {
		const raw = window.sessionStorage.getItem(CBT_SESSION_STORAGE_KEY);
		if (!raw) return null;
		const parsed = JSON.parse(raw) as CBTSessionProfile;
		if (!parsed?.sessionId || !parsed?.candidateCode) return null;
		return parsed;
	} catch {
		return null;
	}
}

export function saveCBTDraft(draft: CBTDraftSnapshot): void {
	if (typeof window === "undefined") return;
	try {
		window.localStorage.setItem(CBT_DRAFT_STORAGE_KEY, JSON.stringify(draft));
	} catch {
		// Ignore storage quota failures
	}
}

export function loadCBTDraft(): CBTDraftSnapshot | null {
	if (typeof window === "undefined") return null;
	try {
		const raw = window.localStorage.getItem(CBT_DRAFT_STORAGE_KEY);
		if (!raw) return null;
		const parsed = JSON.parse(raw) as CBTDraftSnapshot;
		if (!parsed?.profile?.sessionId) return null;
		return parsed;
	} catch {
		return null;
	}
}

function clearPrefixedKeys(storage: Storage | undefined, prefix: string): void {
	if (!storage) return;
	try {
		const keysToRemove: string[] = [];
		for (let i = 0; i < storage.length; i += 1) {
			const key = storage.key(i);
			if (key && key.startsWith(prefix)) {
				keysToRemove.push(key);
			}
		}
		for (const key of keysToRemove) {
			storage.removeItem(key);
		}
	} catch {
		// Ignore storage access restrictions
	}
}

export function clearAllCBTStorage(): void {
	if (typeof window === "undefined") return;
	clearPrefixedKeys(window.sessionStorage, CBT_STORAGE_PREFIX);
	clearPrefixedKeys(window.localStorage, CBT_STORAGE_PREFIX);
}
