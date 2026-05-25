"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-2xl border text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/70 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]",
  {
    variants: {
      variant: {
        primary:
          "border-white/10 bg-gradient-to-r from-cyan-300 via-fuchsia-400 to-emerald-300 px-4 py-2.5 text-slate-950 shadow-[0_0_30px_rgba(34,211,238,0.22)] hover:-translate-y-0.5 hover:shadow-[0_0_42px_rgba(236,72,153,0.26)]",
        secondary:
          "border-white/10 bg-white/8 px-4 py-2.5 text-white backdrop-blur-xl hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/12",
        ghost:
          "border-transparent bg-transparent px-3 py-2 text-slate-300 hover:bg-white/8 hover:text-white",
        danger:
          "border-rose-300/25 bg-rose-500/15 px-4 py-2.5 text-rose-100 hover:-translate-y-0.5 hover:bg-rose-500/25",
        success:
          "border-emerald-300/25 bg-emerald-400/15 px-4 py-2.5 text-emerald-100 hover:-translate-y-0.5 hover:bg-emerald-400/25",
        icon:
          "h-10 w-10 border-white/10 bg-white/8 p-0 text-slate-200 hover:-translate-y-0.5 hover:bg-white/12",
        pill:
          "rounded-full border-white/10 bg-white/8 px-4 py-2 text-slate-200 hover:bg-white/12",
        cta:
          "border-white/10 bg-gradient-to-r from-cyan-300 via-fuchsia-400 to-amber-200 px-6 py-3 text-base text-slate-950 shadow-[0_0_44px_rgba(34,211,238,0.26)] hover:-translate-y-0.5 hover:shadow-[0_0_56px_rgba(236,72,153,0.3)]"
      },
      size: {
        sm: "min-h-9 text-xs",
        md: "min-h-10",
        lg: "min-h-12 text-base"
      }
    },
    defaultVariants: {
      variant: "secondary",
      size: "md"
    }
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  loading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, loading, children, disabled, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";

    if (asChild) {
      return (
        <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props}>
          {children}
        </Comp>
      );
    }

    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        disabled={disabled || loading}
        {...props}
      >
        {loading ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : null}
        {children}
      </Comp>
    );
  }
);
Button.displayName = "Button";

export { buttonVariants };
