import * as React from "react";
import { cn } from "@/lib/utils";

export interface SectionLabelProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export function SectionLabel({ children, className, ...props }: SectionLabelProps) {
  return (
    <div className={cn("flex items-center gap-4 mb-6", className)} {...props}>
      <span className="text-xs uppercase tracking-[0.2em] font-medium text-accent">
        {children}
      </span>
      <div className="h-[1px] w-12 bg-accent/30" />
    </div>
  );
}
