import katex from "katex";
import "katex/dist/katex.min.css";
import { Fragment, memo, useMemo } from "react";
import { cn } from "@/shared/lib/utils";

interface RichMathContentProps {
	content: string | null | undefined;
	className?: string;
}

type ContentSegment =
	| { kind: "text"; value: string }
	| { kind: "math"; tex: string; display: boolean }
	| { kind: "image"; src: string; alt: string }
	| { kind: "break" };

const TOKEN_REGEX =
	/(\$\$[\s\S]+?\$\$|\\\[[\s\S]+?\\\]|\\\([\s\S]+?\\\)|\$(?:\\.|[^$\\])+\$|\\includegraphics(?:\[[^\]]*\])?\{[^}]+\}|!\[[^\]]*\]\([^)]+\)|\\\\)/g;

function normalizeProseText(raw: string): string {
	let text = raw;
	text = text.replace(/\\begin\{center\}/g, "").replace(/\\end\{center\}/g, "");
	text = text.replace(/\\textbf\{([^}]*)\}/g, "$1");
	text = text.replace(/\\textit\{([^}]*)\}/g, "$1");
	text = text.replace(/\\emph\{([^}]*)\}/g, "$1");
	text = text.replace(/\\underline\{([^}]*)\}/g, "$1");
	text = text.replace(/\\text\{([^}]*)\}/g, "$1");
	text = text.replace(/\\newline/g, "\n");
	text = text.replace(/\\&/g, "&");
	text = text.replace(/\\%/g, "%");
	text = text.replace(/\\_/g, "_");
	return text;
}

function parseSegments(rawInput: string): ContentSegment[] {
	const segments: ContentSegment[] = [];
	const input = rawInput.replace(/\r\n/g, "\n");
	let lastIndex = 0;

	for (const match of input.matchAll(TOKEN_REGEX)) {
		const idx = match.index ?? 0;
		if (idx > lastIndex) {
			const prose = normalizeProseText(input.slice(lastIndex, idx));
			if (prose) {
				segments.push({ kind: "text", value: prose });
			}
		}

		const token = match[0];
		if (token === "\\\\") {
			segments.push({ kind: "break" });
		} else if (token.startsWith("$$") && token.endsWith("$$")) {
			segments.push({ kind: "math", tex: token.slice(2, -2).trim(), display: true });
		} else if (token.startsWith("\\[") && token.endsWith("\\]")) {
			segments.push({ kind: "math", tex: token.slice(2, -2).trim(), display: true });
		} else if (token.startsWith("\\(") && token.endsWith("\\)")) {
			segments.push({ kind: "math", tex: token.slice(2, -2).trim(), display: false });
		} else if (token.startsWith("$") && token.endsWith("$")) {
			segments.push({ kind: "math", tex: token.slice(1, -1).trim(), display: false });
		} else if (token.startsWith("\\includegraphics")) {
			const urlMatch = token.match(/\{([^}]+)\}/);
			if (urlMatch?.[1]) {
				segments.push({
					kind: "image",
					src: urlMatch[1].trim(),
					alt: "Hình minh họa câu hỏi",
				});
			}
		} else if (token.startsWith("![")) {
			const mdMatch = token.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
			if (mdMatch?.[2]) {
				segments.push({
					kind: "image",
					src: mdMatch[2].trim(),
					alt: mdMatch[1]?.trim() || "Hình minh họa câu hỏi",
				});
			}
		}

		lastIndex = idx + token.length;
	}

	if (lastIndex < input.length) {
		const prose = normalizeProseText(input.slice(lastIndex));
		if (prose) {
			segments.push({ kind: "text", value: prose });
		}
	}

	return segments;
}

const mathHtmlCache = new Map<string, string>();

function renderMathHtml(tex: string, displayMode: boolean): string {
	const cacheKey = `${displayMode ? "1" : "0"}:${tex}`;
	const cached = mathHtmlCache.get(cacheKey);
	if (cached !== undefined) {
		return cached;
	}
	try {
		const html = katex.renderToString(tex, {
			displayMode,
			throwOnError: false,
			strict: false,
			output: "htmlAndMathml",
		});
		mathHtmlCache.set(cacheKey, html);
		return html;
	} catch {
		return tex;
	}
}

export const RichMathContent = memo(({ content, className }: RichMathContentProps) => {
	const segments = useMemo(() => {
		if (!content) return [];
		return parseSegments(content);
	}, [content]);

	if (!content) return null;

	return (
		<div className={cn("rich-math-content leading-relaxed text-foreground", className)}>
			{segments.map((seg, idx) => {
				if (seg.kind === "break") {
					return <br key={idx} />;
				}

				if (seg.kind === "image") {
					return (
						<figure key={idx} className="my-3 overflow-hidden rounded-xl border border-border/70 bg-background p-2">
							<img
								src={seg.src}
								alt={seg.alt}
								loading="lazy"
								decoding="async"
								className="mx-auto max-h-80 w-auto max-w-full rounded-lg object-contain"
							/>
						</figure>
					);
				}

				if (seg.kind === "math") {
					const html = renderMathHtml(seg.tex, seg.display);
					if (seg.display) {
						return (
							<div
								key={idx}
								className="my-2 overflow-x-auto py-1 text-center"
								dangerouslySetInnerHTML={{ __html: html }}
							/>
						);
					}
					return (
						<span
							key={idx}
							className="inline-block align-middle"
							dangerouslySetInnerHTML={{ __html: html }}
						/>
					);
				}

				const lines = seg.value.split("\n");
				return (
					<Fragment key={idx}>
						{lines.map((line, lineIdx) => (
							<Fragment key={lineIdx}>
								{lineIdx > 0 && <br />}
								<span className="whitespace-pre-wrap">{line}</span>
							</Fragment>
						))}
					</Fragment>
				);
			})}
		</div>
	);
});
