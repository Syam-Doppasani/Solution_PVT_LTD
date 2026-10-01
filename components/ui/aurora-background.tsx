"use client";
import { cn } from "@/lib/utils";
import React, { ReactNode } from "react";

interface AuroraBackgroundProps extends React.HTMLProps<HTMLDivElement> {
  children?: ReactNode;
  showRadialGradient?: boolean;
}

export const AuroraBackground = ({
  className,
  children,
  showRadialGradient = true,
  ...props
}: AuroraBackgroundProps) => {
  return (
    <div
      className={cn(
        "relative flex flex-col items-center justify-center bg-[#FAFAF9] text-[#111827] transition-bg",
        className
      )}
      {...props}
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className={cn(
            `
          [--light-gradient:repeating-linear-gradient(100deg,rgba(255,255,255,0.7)_0%,rgba(255,255,255,0.7)_7%,transparent_10%,transparent_12%,rgba(255,255,255,0.7)_16%)]
          [--aurora:repeating-linear-gradient(100deg,#3b82f6_10%,#a5b4fc_15%,#93c5fd_20%,#ddd6fe_25%,#60a5fa_30%)]
          [background-image:var(--light-gradient),var(--aurora)]
          [background-size:300%,_200%]
          [background-position:50%_50%,50%_50%]
          filter blur-[24px]
          after:content-[""] after:absolute after:inset-0 after:[background-image:var(--light-gradient),var(--aurora)] 
          after:[background-size:200%,_100%] 
          after:animate-aurora after:[background-attachment:fixed] after:mix-blend-multiply
          pointer-events-none
          absolute -inset-[10px] opacity-30 will-change-transform`,

            showRadialGradient &&
              `[mask-image:radial-gradient(ellipse_at_50%_40%,black_30%,transparent_85%)]`
          )}
        ></div>
      </div>
      {children}
    </div>
  );
};

