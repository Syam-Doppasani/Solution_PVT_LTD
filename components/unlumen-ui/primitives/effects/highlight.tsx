"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface HighlightProps extends React.HTMLAttributes<HTMLDivElement> {
  mode?: "parent" | "children";
  controlledItems?: boolean;
  hover?: boolean;
  containerClassName?: string;
}

export const Highlight = React.forwardRef<HTMLDivElement, HighlightProps>(
  ({ className, containerClassName, children, style, ...props }, ref) => {
    return (
      <div className={cn("relative", containerClassName)} ref={ref}>
        {children}
      </div>
    );
  }
);
Highlight.displayName = "Highlight";

interface HighlightItemProps extends React.HTMLAttributes<HTMLDivElement> {
  asChild?: boolean;
}

export const HighlightItem = React.forwardRef<HTMLDivElement, HighlightItemProps>(
  ({ children, asChild, className, ...props }, ref) => {
    if (asChild && React.isValidElement(children)) {
      return React.cloneElement(children as React.ReactElement<any>, {
        className: cn((children.props as any).className, className),
      });
    }
    return (
      <div className={cn("relative", className)} ref={ref} {...props}>
        {children}
      </div>
    );
  }
);
HighlightItem.displayName = "HighlightItem";
