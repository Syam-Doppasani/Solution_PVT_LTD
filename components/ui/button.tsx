import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline" | "secondary" | "ghost";
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center rounded-full font-medium text-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
          variant === "default" &&
            "bg-gradient-to-b from-[#2C2C31] via-[#1B1B1E] to-[#0A0A0C] border border-white/20 text-white shadow-md hover:shadow-lg hover:-translate-y-0.5 active:scale-[0.98] py-3 px-6",
          variant === "outline" &&
            "border border-neutral-300 bg-white/80 hover:bg-neutral-100 text-neutral-800 py-3 px-6",
          variant === "secondary" &&
            "bg-neutral-100 text-neutral-900 hover:bg-neutral-200 py-3 px-6",
          variant === "ghost" && "hover:bg-neutral-100 text-neutral-700 py-2 px-4",
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button };
