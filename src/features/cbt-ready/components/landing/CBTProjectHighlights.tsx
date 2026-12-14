import { Link } from "@tanstack/react-router";
import {
	ArrowRight,
	BarChart3,
	BookOpen,
	BookOpenText,
	CheckCircle2,
	ClipboardCheck,
	Clock,
	ExternalLink,
	FileText,
	Layers,
	Play,
	ShieldCheck,
} from "lucide-react";
import { useState } from "react";
import {
	CBT_EXTERNAL_RESOURCES,
	CBT_GUIDE_SECTIONS,
	CBT_PROJECT_META,
	CBT_READY_LEVELS,
	CBT_RESEARCH_HIGHLIGHTS,
	getRealPracticeUrl,
} from "@/features/cbt-ready/data/cbt-project-content";
import { Badge } from "@/shared/components/ui/badge";
import { Button } from "@/shared/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/components/ui/card";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
} from "@/shared/components/ui/dialog";
import {
	Tabs,
	TabsContent,
	TabsList,
	TabsTrigger,
} from "@/shared/components/ui/tabs";

export const CBTProjectHighlights = () => {
	const [isVideoPlaying, setIsVideoPlaying] = useState(false);
	const [flipbookOpen, setFlipbookOpen] = useState(false);
	const realPracticeUrl = getRealPracticeUrl();

	return (
		<>
			{/* Research Findings Strip */}
			<section className="border-b border-border/60 bg-card/40 py-10 lg:py-14">
				<div className="container mx-auto px-4 md:px-8">
					<div className="mb-8 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
						<div>
							<Badge variant="outline" className="mb-2 gap-1.5 font-semibold">
								<BarChart3 className="size-3.5 text-primary" />
								<span>Kết quả nghiên cứu nổi bật</span>
							</Badge>
							<h2 className="font-display text-2xl font-extrabold text-foreground sm:text-3xl">
								Cơ sở thực tiễn từ 3 trường THPT tại An Giang
							</h2>
						</div>
						<p className="max-w-md text-sm text-muted-foreground">
							Đánh giá đồng thời năng lực số phục vụ CBT (TECH, SAFE) và khả năng
							thích ứng (AD) qua bộ công cụ CBT-RAT & thực nghiệm có đối chứng.
						</p>
					</div>

					<div className="grid gap-4 md:grid-cols-3">
						{CBT_RESEARCH_HIGHLIGHTS.map((item) => (
							<Card
								key={item.value}
								className="gap-0 rounded-2xl border border-border/80 bg-card py-0 shadow-2xs"
							>
								<CardHeader className="px-5 pt-5 pb-2">
									<p className="font-display text-3xl font-extrabold text-primary">
										{item.value}
									</p>
									<CardTitle className="text-base leading-snug text-foreground">
										{item.label}
									</CardTitle>
								</CardHeader>
								<CardContent className="px-5 pt-0 pb-5">
									<p className="text-sm leading-relaxed text-muted-foreground">
										{item.detail}
									</p>
								</CardContent>
							</Card>
						))}
					</div>
				</div>
			</section>

			{/* Quick CBT-Guide Section */}
			<section id="cbt-guide" className="py-12 lg:py-16">
				<div className="container mx-auto px-4 md:px-8">
					<div className="mx-auto max-w-4xl">
						<div className="mb-6 text-center">
							<Badge
								variant="secondary"
								className="mb-2 border border-border/60 bg-muted/60 font-bold text-foreground"
							>
								CBT-GUIDE • ĐỌC NHANH TRONG 30 GIÂY
							</Badge>
							<h2 className="font-display text-2xl font-extrabold text-foreground sm:text-3xl">
								Chuẩn hóa kỹ năng trước khi vào bài test
							</h2>
							<p className="mt-2 text-sm text-muted-foreground sm:text-base">
								Ghi nhớ 3 giai đoạn cốt lõi để xử lý chuẩn xác toàn bộ 20 tình huống
								trong bài thi mô phỏng.
							</p>
						</div>

						<Tabs defaultValue="before" className="space-y-4">
							<TabsList className="grid h-auto w-full grid-cols-1 gap-1.5 rounded-2xl border border-border/60 bg-muted/60 p-1.5 sm:grid-cols-3">
								{CBT_GUIDE_SECTIONS.map((section) => (
									<TabsTrigger
										key={section.id}
										value={section.id}
										className="min-h-11 rounded-xl font-display text-sm font-bold"
									>
										{section.title}
									</TabsTrigger>
								))}
							</TabsList>

							{CBT_GUIDE_SECTIONS.map((section) => (
								<TabsContent key={section.id} value={section.id}>
									<Card className="gap-0 rounded-2xl border border-border/80 bg-card py-0 shadow-2xs">
										<CardHeader className="border-b border-border/60 px-5 py-4 sm:px-6">
											<div className="flex flex-wrap items-center justify-between gap-2">
												<CardTitle className="font-display text-lg sm:text-xl">
													{section.title}
												</CardTitle>
												<Badge variant="outline" className="font-semibold">
													{section.badge}
												</Badge>
											</div>
											<p className="text-sm text-muted-foreground">
												{section.subtitle}
											</p>
										</CardHeader>
										<CardContent className="divide-y divide-border/60 px-5 py-1 sm:px-6">
											{section.checklist.map((line) => (
												<div
													key={line}
													className="flex items-start gap-2.5 py-3.5 text-sm"
												>
													<CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-600" />
													<span className="leading-relaxed text-foreground">
														{line}
													</span>
												</div>
											))}
										</CardContent>
									</Card>
								</TabsContent>
							))}
						</Tabs>

						{/* Supplementary Resources from Thực nghiệm CBT (Video + Flipbook + CBT-RAT) */}
						<div className="mt-6 grid gap-4 md:grid-cols-2">
							{/* Video xử lý tình huống */}
							<div className="flex flex-col justify-between gap-3 rounded-2xl border border-border/80 bg-card p-4 shadow-2xs sm:p-5">
								<div className="space-y-1">
									<p className="font-mono text-[11px] font-bold tracking-wider text-primary uppercase">
										Video hướng dẫn
									</p>
									<h3 className="font-display text-base font-bold text-foreground">
										{CBT_EXTERNAL_RESOURCES.situationVideoTitle}
									</h3>
								</div>

								<div className="relative aspect-video overflow-hidden rounded-xl border border-border/70 bg-muted/40">
									{!isVideoPlaying ? (
										<button
											type="button"
											onClick={() => setIsVideoPlaying(true)}
											aria-label="Phát video xử lý tình huống khi thi trên máy tính"
											className="group relative flex size-full items-center justify-center text-left"
										>
											<img
												src={CBT_EXTERNAL_RESOURCES.situationVideoThumbnailUrl}
												alt={CBT_EXTERNAL_RESOURCES.situationVideoTitle}
												loading="lazy"
												className="absolute inset-0 size-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
											/>
											<span
												aria-hidden="true"
												className="absolute inset-0 bg-black/30 transition-colors group-hover:bg-black/20"
											/>
											<span className="relative z-10 inline-flex items-center gap-2 rounded-full bg-card/95 px-4 py-2 text-xs font-bold whitespace-nowrap text-foreground shadow-sm">
												<Play className="size-4 fill-primary text-primary" />
												<span>Phát video hướng dẫn</span>
											</span>
										</button>
									) : (
										<iframe
											src={CBT_EXTERNAL_RESOURCES.situationVideoEmbedUrl}
											title={CBT_EXTERNAL_RESOURCES.situationVideoTitle}
											className="size-full border-0"
											allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
											allowFullScreen
										/>
									)}
								</div>

								<div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
									<span>Xem nhanh tình huống thực tế trước khi làm bài</span>
									<a
										href={CBT_EXTERNAL_RESOURCES.situationVideoUrl}
										target="_blank"
										rel="noopener noreferrer"
										className="inline-flex shrink-0 items-center gap-1 font-semibold text-primary hover:underline"
									>
										<span>Mở trên YouTube</span>
										<ExternalLink className="size-3" />
									</a>
								</div>
							</div>

							{/* Cẩm nang CBT-Guide Flipbook + Khảo sát CBT-RAT */}
							<div className="flex flex-col justify-between gap-4 rounded-2xl border border-border/80 bg-card p-4 shadow-2xs sm:p-5">
								<div className="space-y-2.5">
									<p className="font-mono text-[11px] font-bold tracking-wider text-primary uppercase">
										Cẩm nang lật trang • Flipbook
									</p>
									<h3 className="font-display text-base font-bold text-foreground">
										Cẩm nang chinh phục kì thi trên máy tính
									</h3>
									<p className="text-xs leading-relaxed text-muted-foreground">
										Xem bản CBT-Guide đầy đủ với minh họa trực quan do nhóm
										HMD26-011 biên soạn.
									</p>
									<div className="flex flex-wrap gap-2 pt-0.5">
										<Button
											type="button"
											size="sm"
											onClick={() => setFlipbookOpen(true)}
											className="min-h-10 gap-1.5 rounded-xl font-bold shadow-2xs"
										>
											<BookOpenText className="size-4" />
											<span>Xem bản lật trang</span>
										</Button>
										<Button
											asChild
											type="button"
											size="sm"
											variant="outline"
											className="min-h-10 gap-1.5 rounded-xl"
										>
											<a
												href={CBT_EXTERNAL_RESOURCES.cbtGuideFlipbookUrl}
												target="_blank"
												rel="noopener noreferrer"
											>
												<span>Mở toàn màn hình</span>
												<ExternalLink className="size-3.5" />
											</a>
										</Button>
									</div>
								</div>

								<div className="space-y-2.5 border-t border-border/60 pt-4">
									<p className="font-mono text-[11px] font-bold tracking-wider text-muted-foreground uppercase">
										Khảo sát chuẩn bị • CBT-RAT
									</p>
									<p className="text-xs leading-relaxed text-muted-foreground">
										Đánh giá mức độ sẵn sàng năng lực số & thích ứng CBT trước và
										sau thực hành.
									</p>
									<Button
										asChild
										variant="outline"
										size="sm"
										className="min-h-10 w-full gap-1.5 rounded-xl font-semibold"
									>
										<a
											href={CBT_EXTERNAL_RESOURCES.cbtRatFormUrl}
											target="_blank"
											rel="noopener noreferrer"
										>
											<ClipboardCheck className="size-4 text-primary" />
											<span>Làm khảo sát CBT-RAT (Google Form)</span>
											<ExternalLink className="size-3.5 text-muted-foreground" />
										</a>
									</Button>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* Flipbook Lightbox Modal */}
			<Dialog open={flipbookOpen} onOpenChange={setFlipbookOpen}>
				<DialogContent className="max-h-[92dvh] max-w-5xl overflow-hidden p-4 sm:p-6">
					<DialogHeader className="pr-8">
						<div className="flex flex-wrap items-center justify-between gap-2">
							<DialogTitle className="font-display text-lg">
								Cẩm nang CBT-Guide (Bản lật trang)
							</DialogTitle>
							<a
								href={CBT_EXTERNAL_RESOURCES.cbtGuideFlipbookUrl}
								target="_blank"
								rel="noopener noreferrer"
								className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
							>
								<span>Mở trên Heyzine</span>
								<ExternalLink className="size-3.5" />
							</a>
						</div>
						<DialogDescription className="text-xs">
							Cẩm nang chinh phục kì thi trên máy tính — Dự án HMD26-011.
						</DialogDescription>
					</DialogHeader>
					{flipbookOpen && (
						<div className="relative h-[70dvh] w-full overflow-hidden rounded-xl border border-border/70 bg-muted/30">
							<div className="absolute inset-0 flex items-center justify-center text-xs text-muted-foreground">
								Đang tải bản lật trang CBT-Guide...
							</div>
							<iframe
								src={CBT_EXTERNAL_RESOURCES.cbtGuideFlipbookUrl}
								title="Cẩm nang CBT-Guide Flipbook"
								className="relative z-10 size-full border-0"
								allowFullScreen
							/>
						</div>
					)}
				</DialogContent>
			</Dialog>

			{/* CBT-Ready 20-Question Structure & CTA */}
			<section
				id="cau-truc-de"
				className="border-t border-border/60 bg-card/35 py-12 lg:py-16"
			>
				<div className="container mx-auto px-4 md:px-8">
					<div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-center">
						<div className="space-y-4">
							<Badge variant="outline" className="gap-1.5 font-semibold">
								<Layers className="size-3.5 text-primary" />
								<span>3 mức độ thực hành trong CBT-Ready</span>
							</Badge>
							<h2 className="font-display text-2xl font-extrabold text-foreground sm:text-3xl">
								Cấu trúc bài test tình huống CBT (20 câu)
							</h2>
							<p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
								Bộ đề gồm 20 câu hỏi tình huống kèm 15 hình minh họa giao diện CBT
								được thiết kế lại sắc nét, chia theo 2 nhóm năng lực chính của dự án:
							</p>

							<div className="grid gap-3 sm:grid-cols-2">
								<div className="rounded-2xl border border-border/80 bg-card p-4 shadow-2xs">
									<span className="inline-flex rounded-full bg-primary/12 px-2.5 py-0.5 font-mono text-[11px] font-bold text-foreground">
										PHẦN A • TÌNH HUỐNG N1
									</span>
									<p className="mt-2 font-display text-lg font-extrabold text-foreground">
										Câu 1 – 13 (13 câu)
									</p>
									<p className="mt-1 text-xs leading-relaxed text-muted-foreground">
										Thao tác chọn/đổi đáp án, cuộn trang, điều hướng bảng câu hỏi,
										quản lý thời gian, nhận diện và tránh thao tác rủi ro khi gặp sự
										cố.
									</p>
								</div>
								<div className="rounded-2xl border border-border/80 bg-card p-4 shadow-2xs">
									<span className="inline-flex rounded-full bg-muted px-2.5 py-0.5 font-mono text-[11px] font-bold text-foreground">
										PHẦN A • TÌNH HUỐNG N4
									</span>
									<p className="mt-2 font-display text-lg font-extrabold text-foreground">
										Câu 14 – 20 (7 câu)
									</p>
									<p className="mt-1 text-xs leading-relaxed text-muted-foreground">
										Bảo mật tài khoản trên máy dùng chung, tuân thủ quy chế phòng thi,
										đăng xuất an toàn và thích ứng khi bố cục giao diện thay đổi.
									</p>
								</div>
							</div>
						</div>

						<Card className="gap-0 rounded-2xl border border-border/80 bg-card py-0 shadow-2xs">
							<CardHeader className="px-5 pt-5 pb-3 sm:px-6 sm:pt-6">
								<CardTitle className="font-display text-xl">
									Lộ trình rèn luyện 3 mức độ (Bảng 4)
								</CardTitle>
							</CardHeader>
							<CardContent className="space-y-4 px-5 pt-0 pb-5 sm:px-6 sm:pb-6">
								<div className="space-y-2.5">
									{CBT_READY_LEVELS.map((item) => (
										<div
											key={item.level}
											className="rounded-xl border border-border/70 bg-background/80 p-3.5"
										>
											<div className="flex flex-wrap items-center justify-between gap-2">
												<span className="font-display text-sm font-bold text-foreground">
													{item.level}: {item.title}
												</span>
												<Badge variant="secondary" className="text-[11px] font-semibold">
													{item.goal}
												</Badge>
											</div>
											<p className="mt-1 text-xs leading-relaxed text-muted-foreground">
												{item.activity}
											</p>
										</div>
									))}
								</div>

								<div className="flex flex-wrap items-center gap-4 rounded-xl border border-border/60 bg-muted/40 px-3.5 py-2.5 text-xs font-semibold text-foreground">
									<span className="inline-flex items-center gap-1.5">
										<FileText className="size-4 text-primary" />
										20 câu trắc nghiệm
									</span>
									<span className="inline-flex items-center gap-1.5">
										<Clock className="size-4 text-primary" />
										15 phút mô phỏng
									</span>
									<span className="inline-flex items-center gap-1.5">
										<ShieldCheck className="size-4 text-emerald-600" />
										Không cần tài khoản
									</span>
								</div>

								<div className="flex flex-col gap-2.5 sm:flex-row">
									<Button
										asChild
										size="lg"
										className="min-h-12 flex-1 gap-2 rounded-xl text-sm font-bold shadow-2xs sm:text-base"
									>
										<Link to="/cbt/test">
											<span>Vào thi ngay</span>
											<ArrowRight className="size-4" />
										</Link>
									</Button>

									<Button
										asChild
										variant="outline"
										size="lg"
										className="min-h-12 flex-1 gap-2 rounded-xl border-border/80 bg-background text-sm font-semibold sm:text-base"
									>
										<a href={realPracticeUrl}>
											<BookOpen className="size-4 text-primary" />
											<span>Luyện đề thật</span>
										</a>
									</Button>
								</div>
							</CardContent>
						</Card>
					</div>
				</div>
			</section>

			{/* Minimal Project Footer */}
			<footer className="border-t border-border/70 bg-card/50 py-6">
				<div className="container mx-auto flex flex-col items-center justify-between gap-2 px-4 text-center text-xs text-muted-foreground md:flex-row md:px-8 md:text-left">
					<p>
						Dự án KHKT <strong className="text-foreground">{CBT_PROJECT_META.code}</strong>{" "}
						• {CBT_PROJECT_META.school} ({CBT_PROJECT_META.year})
					</p>
					<div className="flex flex-wrap items-center justify-center gap-3">
						<a
							href={realPracticeUrl}
							className="font-semibold text-foreground hover:text-primary hover:underline"
						>
							Luyện đề thật trên StudyNyNus
						</a>
						<span aria-hidden="true">•</span>
						<a
							href="https://studynyn.us"
							className="font-semibold text-primary hover:underline"
						>
							Trang chủ StudyNyNus
						</a>
					</div>
				</div>
			</footer>
		</>
	);
};
