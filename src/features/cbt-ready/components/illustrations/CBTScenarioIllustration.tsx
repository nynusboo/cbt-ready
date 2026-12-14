import { Maximize2, MonitorSmartphone } from "lucide-react";
import { useState } from "react";
import type { CBTIllustrationId } from "@/features/cbt-ready/types";
import { Button } from "@/shared/components/ui/button";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
} from "@/shared/components/ui/dialog";
import { cn } from "@/shared/lib/utils";
import {
	Q3LoginErrorMockup,
	Q4LongScrollMockup,
	Q5MultiSelectMockup,
	Q6NavigatorJumpMockup,
	Q7ChangeAnswerMockup,
	Q8TimeStrategyMockup,
	Q9PreSubmitReviewMockup,
	Q10LoadingHangMockup,
	Q11SessionInterruptedMockup,
	Q13SlowSavingMockup,
} from "./CBTIllustrationsN1";
import {
	Q17SharedPasswordMockup,
	Q18SubmitLogoutMockup,
	Q19LayoutVariantBMockup,
	Q20CannotLoadMockup,
} from "./CBTIllustrationsN4";

interface CBTScenarioIllustrationProps {
	illustrationId: CBTIllustrationId;
	compact?: boolean;
	className?: string;
}

const DUAL_VARIANT_IDS = new Set<CBTIllustrationId>([
	"q11-session-interrupted",
	"q20-cannot-load",
]);

function renderIllustrationById(
	illustrationId: CBTIllustrationId,
	variant: "primary" | "wave2",
) {
	switch (illustrationId) {
		case "q3-login-error":
			return <Q3LoginErrorMockup />;
		case "q4-long-scroll":
			return <Q4LongScrollMockup />;
		case "q5-multi-select":
			return <Q5MultiSelectMockup />;
		case "q6-navigator-jump":
			return <Q6NavigatorJumpMockup />;
		case "q7-change-answer":
			return <Q7ChangeAnswerMockup />;
		case "q8-time-strategy":
			return <Q8TimeStrategyMockup />;
		case "q9-pre-submit-review":
			return <Q9PreSubmitReviewMockup />;
		case "q10-loading-hang":
			return <Q10LoadingHangMockup />;
		case "q11-session-interrupted":
			return <Q11SessionInterruptedMockup variant={variant} />;
		case "q13-slow-saving":
			return <Q13SlowSavingMockup />;
		case "q17-shared-password":
			return <Q17SharedPasswordMockup />;
		case "q18-submit-logout":
			return <Q18SubmitLogoutMockup />;
		case "q19-layout-variant-b":
			return <Q19LayoutVariantBMockup />;
		case "q20-cannot-load":
			return <Q20CannotLoadMockup variant={variant} />;
	}
}

export const CBTScenarioIllustration = ({
	illustrationId,
	compact = false,
	className,
}: CBTScenarioIllustrationProps) => {
	const [variant, setVariant] = useState<"primary" | "wave2">("primary");
	const [zoomOpen, setZoomOpen] = useState(false);
	const hasDualVariant = DUAL_VARIANT_IDS.has(illustrationId);

	return (
		<div className={cn("space-y-2", className)}>
			<div className="flex flex-wrap items-center justify-between gap-2">
				<div className="inline-flex min-w-0 items-center gap-1.5 text-xs font-semibold text-muted-foreground">
					<MonitorSmartphone className="size-3.5 shrink-0 text-primary" />
					<span className="truncate">Minh họa CBT</span>
				</div>

				<div className="flex flex-wrap items-center gap-1.5">
					{hasDualVariant && (
						<div
							role="tablist"
							aria-label="Chọn mẫu giao diện minh họa"
							className="inline-flex rounded-lg border border-border bg-muted/60 p-0.5 text-[11px]"
						>
							<button
								type="button"
								role="tab"
								aria-selected={variant === "primary"}
								onClick={() => setVariant("primary")}
								className={cn(
									"min-h-10 rounded-md px-3 py-1 font-semibold transition-colors",
									variant === "primary"
										? "bg-background text-foreground shadow-2xs"
										: "text-muted-foreground hover:text-foreground",
								)}
							>
								Mẫu 1
							</button>
							<button
								type="button"
								role="tab"
								aria-selected={variant === "wave2"}
								onClick={() => setVariant("wave2")}
								className={cn(
									"min-h-10 rounded-md px-3 py-1 font-semibold transition-colors",
									variant === "wave2"
										? "bg-background text-foreground shadow-2xs"
										: "text-muted-foreground hover:text-foreground",
								)}
							>
								Mẫu 2
							</button>
						</div>
					)}

					<Button
						type="button"
						size="sm"
						variant="outline"
						onClick={() => setZoomOpen(true)}
						className="h-10 shrink-0 gap-1 px-2.5 text-xs"
					>
						<Maximize2 className="size-3.5" />
						<span>Phóng to</span>
					</Button>
				</div>
			</div>

			<div className={cn(compact && "origin-top scale-[0.98]")}>
				{renderIllustrationById(illustrationId, variant)}
			</div>

			<Dialog open={zoomOpen} onOpenChange={setZoomOpen}>
				<DialogContent className="max-h-[90dvh] max-w-3xl overflow-y-auto p-4 sm:p-6">
					<DialogHeader>
						<DialogTitle>Chi tiết màn hình CBT mô phỏng</DialogTitle>
						<DialogDescription>
							Quan sát kỹ bố cục, trạng thái đồng hồ và thông báo trên giao diện
							trước khi chọn phương án xử lý.
						</DialogDescription>
					</DialogHeader>
					{renderIllustrationById(illustrationId, variant)}
				</DialogContent>
			</Dialog>
		</div>
	);
};
