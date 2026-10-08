"use client";

import React, { useState, useEffect, useRef } from "react";

interface LazySectionProps {
  children: React.ReactNode;
  minHeight?: string;
  rootMargin?: string;
  id?: string;
  className?: string;
}

export default function LazySection({
  children,
  minHeight = "min-h-[350px]",
  rootMargin = "400px",
  id,
  className = "",
}: LazySectionProps) {
  const [shouldRender, setShouldRender] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // If URL hash matches this section on initial mount, render immediately
    if (id && typeof window !== "undefined" && window.location.hash === `#${id}`) {
      setShouldRender(true);
      return;
    }

    const el = containerRef.current;
    if (!el) return;

    if (shouldRender) return;

    // Listen for anchor click targeting this section to mount instantly
    const handleHashClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (anchor && id) {
        const href = anchor.getAttribute("href");
        if (href === `#${id}`) {
          setShouldRender(true);
        }
      }
    };
    document.addEventListener("click", handleHashClick);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldRender(true);
          observer.disconnect();
        }
      },
      { rootMargin }
    );

    observer.observe(el);

    return () => {
      document.removeEventListener("click", handleHashClick);
      observer.disconnect();
    };
  }, [shouldRender, rootMargin, id]);

  return (
    <div
      ref={containerRef}
      id={id}
      className={`w-full transition-opacity duration-300 ${!shouldRender ? minHeight : ""} ${className}`}
    >
      {shouldRender ? children : null}
    </div>
  );
}
