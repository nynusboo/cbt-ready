import type * as React from "react";
import { cn } from "@/shared/lib/utils";

export type CardProps = React.ComponentProps<"div">;

export function Card({ className, ...props }: CardProps) {
	return (
		<div
			className={cn(
				"bg-card text-card-foreground flex flex-col gap-6 rounded-xl border border-border py-6 shadow-2xs",
				className,
			)}
			{...props}
		/>
	);
}

export function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
	return (
		<div className={cn("grid auto-rows-min gap-1.5 px-6", className)} {...props} />
	);
}

export function CardTitle({ className, ...props }: React.ComponentProps<"div">) {
	return (
		<div
			className={cn("leading-none font-semibold", className)}
			{...props}
		/>
	);
}

export function CardDescription({
	className,
	...props
}: React.ComponentProps<"div">) {
	return (
		<div
			className={cn("text-muted-foreground text-sm", className)}
			{...props}
		/>
	);
}

export function CardContent({
	className,
	...props
}: React.ComponentProps<"div">) {
	return <div className={cn("px-6", className)} {...props} />;
}

export function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
	return (
		<div
			className={cn("flex items-center px-6", className)}
			{...props}
		/>
	);
}
