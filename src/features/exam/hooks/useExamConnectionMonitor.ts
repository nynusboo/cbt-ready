import { useCallback, useEffect, useRef, useState } from "react";

export type ExamSyncStatus =
	| "idle"
	| "saving"
	| "saved"
	| "offline"
	| "error"
	| "conflict";

export interface ExamConnectionState {
	isOnline: boolean;
	syncStatus: ExamSyncStatus;
	lastSyncedAt: number | null;
	consecutiveFailures: number;
	hasUnsyncedChanges: boolean;
	lastErrorMessage: string | null;
	justRecovered: boolean;
	isVerifying: boolean;
}

interface UseExamConnectionMonitorOptions {
	onOnlineReconnect?: () => void | Promise<unknown>;
	reconnectDebounceMs?: number;
	recoveredBannerDurationMs?: number;
}

function getInitialOnlineStatus(): boolean {
	if (typeof navigator === "undefined") return true;
	return navigator.onLine !== false;
}

function extractErrorMessage(error: unknown): string {
	if (error instanceof Error && error.message.trim()) {
		return error.message.trim();
	}
	if (typeof error === "string" && error.trim()) {
		return error.trim();
	}
	return "Không thể kết nối tới máy chủ.";
}

export function useExamConnectionMonitor(
	options?: UseExamConnectionMonitorOptions,
) {
	const reconnectDebounceMs = options?.reconnectDebounceMs ?? 800;
	const recoveredBannerDurationMs =
		options?.recoveredBannerDurationMs ?? 12000;

	const [state, setState] = useState<ExamConnectionState>(() => {
		const isOnline = getInitialOnlineStatus();
		return {
			isOnline,
			syncStatus: isOnline ? "idle" : "offline",
			lastSyncedAt: null,
			consecutiveFailures: 0,
			hasUnsyncedChanges: false,
			lastErrorMessage: null,
			justRecovered: false,
			isVerifying: false,
		};
	});

	const stateRef = useRef(state);
	const hadOutageRef = useRef(!getInitialOnlineStatus());
	const onOnlineReconnectRef = useRef(options?.onOnlineReconnect);
	const reconnectTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
	const recoveredTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

	useEffect(() => {
		stateRef.current = state;
	}, [state]);

	useEffect(() => {
		onOnlineReconnectRef.current = options?.onOnlineReconnect;
	}, [options?.onOnlineReconnect]);

	const clearRecoveredTimer = useCallback(() => {
		if (recoveredTimerRef.current) {
			clearTimeout(recoveredTimerRef.current);
			recoveredTimerRef.current = null;
		}
	}, []);

	const scheduleRecoveredDismiss = useCallback(() => {
		clearRecoveredTimer();
		recoveredTimerRef.current = setTimeout(() => {
			setState((prev) =>
				prev.justRecovered ? { ...prev, justRecovered: false } : prev,
			);
		}, recoveredBannerDurationMs);
	}, [clearRecoveredTimer, recoveredBannerDurationMs]);

	const markDirty = useCallback(() => {
		setState((prev) => ({
			...prev,
			hasUnsyncedChanges: true,
			syncStatus: !prev.isOnline ? "offline" : prev.syncStatus,
		}));
	}, []);

	const markSaving = useCallback(() => {
		setState((prev) => ({
			...prev,
			syncStatus: prev.isOnline ? "saving" : "offline",
		}));
	}, []);

	const markSaved = useCallback(() => {
		const recovered = hadOutageRef.current;
		hadOutageRef.current = false;
		setState((prev) => ({
			...prev,
			isOnline: getInitialOnlineStatus(),
			syncStatus: "saved",
			lastSyncedAt: Date.now(),
			consecutiveFailures: 0,
			hasUnsyncedChanges: false,
			lastErrorMessage: null,
			justRecovered: recovered,
		}));
		if (recovered) {
			scheduleRecoveredDismiss();
		}
	}, [scheduleRecoveredDismiss]);

	const markError = useCallback(
		(error: unknown, isConflict = false) => {
			clearRecoveredTimer();
			const online = getInitialOnlineStatus();
			hadOutageRef.current = true;
			setState((prev) => ({
				...prev,
				isOnline: online,
				syncStatus: isConflict ? "conflict" : online ? "error" : "offline",
				consecutiveFailures: prev.consecutiveFailures + 1,
				hasUnsyncedChanges: true,
				lastErrorMessage: extractErrorMessage(error),
				justRecovered: false,
			}));
		},
		[clearRecoveredTimer],
	);

	const dismissRecoveredNotice = useCallback(() => {
		clearRecoveredTimer();
		setState((prev) =>
			prev.justRecovered ? { ...prev, justRecovered: false } : prev,
		);
	}, [clearRecoveredTimer]);

	const setVerifying = useCallback((isVerifying: boolean) => {
		setState((prev) =>
			prev.isVerifying === isVerifying ? prev : { ...prev, isVerifying },
		);
	}, []);

	useEffect(() => {
		if (typeof window === "undefined") return;

		const handleOffline = () => {
			if (reconnectTimerRef.current) {
				clearTimeout(reconnectTimerRef.current);
				reconnectTimerRef.current = null;
			}
			clearRecoveredTimer();
			hadOutageRef.current = true;
			setState((prev) => ({
				...prev,
				isOnline: false,
				syncStatus: "offline",
				justRecovered: false,
			}));
		};

		const handleOnline = () => {
			const snapshot = stateRef.current;
			const needsReconnectSync =
				snapshot.hasUnsyncedChanges ||
				snapshot.syncStatus === "offline" ||
				snapshot.syncStatus === "error";

			setState((prev) => ({
				...prev,
				isOnline: true,
				syncStatus:
					prev.syncStatus === "offline"
						? needsReconnectSync
							? "saving"
							: "idle"
						: prev.syncStatus,
			}));

			if (needsReconnectSync && onOnlineReconnectRef.current) {
				if (reconnectTimerRef.current) {
					clearTimeout(reconnectTimerRef.current);
				}
				reconnectTimerRef.current = setTimeout(() => {
					reconnectTimerRef.current = null;
					void onOnlineReconnectRef.current?.();
				}, reconnectDebounceMs);
			}
		};

		window.addEventListener("offline", handleOffline);
		window.addEventListener("online", handleOnline);

		return () => {
			window.removeEventListener("offline", handleOffline);
			window.removeEventListener("online", handleOnline);
			if (reconnectTimerRef.current) {
				clearTimeout(reconnectTimerRef.current);
				reconnectTimerRef.current = null;
			}
			clearRecoveredTimer();
		};
	}, [clearRecoveredTimer, reconnectDebounceMs]);

	return {
		connectionState: state,
		markDirty,
		markSaving,
		markSaved,
		markError,
		dismissRecoveredNotice,
		setVerifying,
	};
}
