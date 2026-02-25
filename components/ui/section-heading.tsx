import type { PropsWithChildren } from "react";
import { cn } from "@/lib/utils";

type SectionHeadingProps = PropsWithChildren<{
  overline?: string;
  title: string;
  align?: "left" | "center";
}>;

export function SectionHeading({
  overline,
  title,
  align = "center",
  children
}: SectionHeadingProps) {
  return (
    <header className={cn("section-heading", align === "left" ? "left" : "center")}>
      {overline ? <span>{overline}</span> : null}
      <h2>{title}</h2>
      {children}
    </header>
  );
}
