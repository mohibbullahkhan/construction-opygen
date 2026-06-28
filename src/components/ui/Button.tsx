"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline";
  showArrow?: boolean;
  href?: string;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", showArrow, href, children, ...props }, ref) => {
    
    const baseStyles = "inline-flex items-center justify-center gap-2 px-6 py-3 font-semibold tracking-wide text-sm transition-all rounded-md group";
    
    const variants = {
      primary: "bg-accent text-white hover:bg-orange-700 shadow-sm hover:shadow",
      secondary: "bg-ink text-white hover:bg-slate-700 shadow-sm hover:shadow",
      outline: "border border-line text-ink hover:bg-surface hover:border-slate-300",
    };

    const content = (
      <>
        <span>{children}</span>
        {showArrow && (
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        )}
      </>
    );

    if (href) {
      return (
        <Link href={href} className={cn(baseStyles, variants[variant], className)}>
          {content}
        </Link>
      );
    }

    return (
      <button
        ref={ref}
        className={cn(baseStyles, variants[variant], className)}
        {...props}
      >
        {content}
      </button>
    );
  }
);

Button.displayName = "Button";
