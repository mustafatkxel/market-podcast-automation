import * as React from "react";
import { cn } from "@/lib/utils";

export const inputClasses =
  "min-h-11 w-full rounded-2xl border border-white/10 bg-white/8 px-3.5 py-2.5 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300/50 focus:ring-2 focus:ring-cyan-300/20";

interface FieldProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  label: string;
  hint?: string;
  children: React.ReactNode;
}

export function Field({ label, hint, children, className, ...props }: FieldProps) {
  return (
    <label className={cn("grid gap-2 text-sm font-medium text-slate-200", className)} {...props}>
      <span>{label}</span>
      {children}
      {hint ? <span className="text-xs font-normal text-slate-500">{hint}</span> : null}
    </label>
  );
}

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => <input ref={ref} className={cn(inputClasses, className)} {...props} />
);
Input.displayName = "Input";

export const Textarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className, ...props }, ref) => (
    <textarea ref={ref} className={cn(inputClasses, "min-h-28 resize-none leading-6", className)} {...props} />
  )
);
Textarea.displayName = "Textarea";
