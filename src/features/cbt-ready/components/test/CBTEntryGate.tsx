import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useState, type FormEvent } from "react";
import { getRealPracticeUrl } from "@/features/cbt-ready/data/cbt-project-content";
import type { CBTSessionProfile } from "@/features/cbt-ready/types";
import { Button } from "@/shared/components/ui/button";
import { Card } from "@/shared/components/ui/card";
import { Input } from "@/shared/components/ui/input";
import { Label } from "@/shared/components/ui/label";
import { cn } from "@/shared/lib/utils";

interface CBTEntryGateProps {
	isOnline: boolean;
	onStart: (profile: CBTSessionProfile) => void;
}

export const CBTEntryGate = ({ isOnline, onStart }: CBTEntryGateProps) => {
	const [candidateCode, setCandidateCode] = useState("");
	const [schoolOrClass, setSchoolOrClass] = useState("");
	const [validationError, setValidationError] = useState<string | null>(null);
	const realPracticeUrl = getRealPracticeUrl();

	const handleFillSample = () => {
		setCandidateCode("HS11A_023");
		if (!schoolOrClass.trim()) {
			setSchoolOrClass("THPT chuyên Huỳnh Mẫn Đạt");
		}
		setValidationError(null);
	};

	const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		const normalizedCode = candidateCode.trim();
		if (!normalizedCode) {
			setValidationError("Vui lòng nhập họ và tên (hoặc bấm Điền mẫu).");
			return;
		}

		setValidationError(null);
		onStart({
			candidateCode: normalizedCode,
			candidateName: normalizedCode,
			schoolOrClass: schoolOrClass.trim() || "Thí sinh trải nghiệm CBT-Ready",
			mode: "adaptive",
			startedAt: Date.now(),
			sessionId: `CBT-${Date.now().toString(36).toUpperCase()}`,
		});
	};

	return (
		<div className="flex min-h-[100dvh] flex-col items-center justify-center bg-background px-4 py-6">
			<div className="w-full max-w-md space-y-3">
				<div className="flex items-center justify-between gap-2">
					<Button
						asChild
						variant="ghost"
						size="sm"
						className="min-h-11 gap-1.5 px-2.5 text-muted-foreground hover:text-foreground"
					>
						<Link to="/cbt">
							<ArrowLeft className="size-4" />
							<span>Quay lại giới thiệu</span>
						</Link>
					</Button>

					<span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
						<span
							aria-hidden="true"
							className={cn(
								"size-2 rounded-full",
								isOnline ? "bg-emerald-500" : "bg-amber-500",
							)}
						/>
						<span>{isOnline ? "Trực tuyến" : "Ngoại tuyến"}</span>
					</span>
				</div>

				<motion.div
					initial={{ opacity: 0, y: 10 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.18 }}
				>
					<Card className="gap-0 rounded-2xl border border-border/80 bg-card p-5 shadow-2xs sm:p-7">
						<div className="mb-5 space-y-1">
							<h1 className="font-display text-xl font-extrabold tracking-tight text-foreground sm:text-2xl">
								Nhập thông tin thí sinh
							</h1>
							<p className="text-xs text-muted-foreground sm:text-sm">
								Bài test CBT-Ready • 20 câu • 15 phút
							</p>
						</div>

						<form
							onSubmit={handleSubmit}
							autoComplete="off"
							className="space-y-4"
						>
							<div className="space-y-1.5">
								<div className="flex items-center justify-between gap-2">
									<Label
										htmlFor="cbt-candidate-code"
										className="text-sm font-semibold"
									>
										Họ và tên <span className="text-destructive">*</span>
									</Label>
									<button
										type="button"
										onClick={handleFillSample}
										className="inline-flex min-h-9 shrink-0 items-center whitespace-nowrap rounded-lg px-2 text-xs font-semibold text-primary transition-colors hover:bg-primary/10"
									>
										Điền mẫu
									</button>
								</div>
								<Input
									id="cbt-candidate-code"
									name="cbt_candidate_code"
									value={candidateCode}
									onChange={(event) => {
										setCandidateCode(event.target.value);
										if (validationError) setValidationError(null);
									}}
									placeholder="VD: Nguyễn Hoài Linh hoặc HS11A_023"
									autoComplete="off"
									data-lpignore="true"
									autoFocus
									className="h-11 rounded-xl"
								/>
							</div>

							<div className="space-y-1.5">
								<Label
									htmlFor="cbt-school-class"
									className="text-sm font-semibold"
								>
									Trường / Lớp{" "}
									<span className="font-normal text-muted-foreground">
										(không bắt buộc)
									</span>
								</Label>
								<Input
									id="cbt-school-class"
									name="cbt_school_class"
									value={schoolOrClass}
									onChange={(event) => setSchoolOrClass(event.target.value)}
									placeholder="VD: 11A1 - THPT chuyên Huỳnh Mẫn Đạt"
									autoComplete="off"
									data-lpignore="true"
									className="h-11 rounded-xl"
								/>
							</div>

							{validationError && (
								<p role="alert" className="text-sm font-medium text-destructive">
									{validationError}
								</p>
							)}

							<Button
								type="submit"
								size="lg"
								className="min-h-12 w-full gap-2 rounded-xl text-base font-bold shadow-2xs"
							>
								<span>Bắt đầu làm bài</span>
								<ArrowRight className="size-4" />
							</Button>

							<div className="space-y-1 text-center text-[11px] text-muted-foreground">
								<p>Không cần tài khoản • Tự xóa dữ liệu tạm khi đăng xuất.</p>
								<p>
									Muốn làm đề thi thật?{" "}
									<a
										href={realPracticeUrl}
										className="font-semibold text-primary hover:underline"
									>
										Sang trang Luyện tập →
									</a>
								</p>
							</div>
						</form>
					</Card>
				</motion.div>
			</div>
		</div>
	);
};
