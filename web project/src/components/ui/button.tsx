import type { ButtonHTMLAttributes } from "react";
import { cn } from "../../lib/utils";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "default" | "secondary" | "ghost";
};

export function Button({ className, variant = "default", ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 font-bold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange disabled:pointer-events-none disabled:opacity-50",
        variant === "default" && "bg-ink text-white shadow-paper hover:-translate-y-0.5 hover:bg-orange",
        variant === "secondary" && "border border-ink/10 bg-white/72 text-ink shadow-paper backdrop-blur-xl hover:-translate-y-0.5 hover:border-orange/40",
        variant === "ghost" && "border border-ink/10 bg-white/48 text-ink/78 backdrop-blur-xl hover:bg-white",
        className
      )}
      {...props}
    />
  );
}
