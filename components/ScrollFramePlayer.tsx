"use client";

import React, { useEffect, useRef, useCallback } from "react";

interface ScrollFramePlayerProps {
  totalFrames?: number;
  fps?: number;
  className?: string;
}

export default function ScrollFramePlayer({
  totalFrames = 300,
  fps = 30,
  className = "",
}: ScrollFramePlayerProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Store loaded Image elements for all 300 frames
  const imagesRef = useRef<(HTMLImageElement | null)[]>([]);
  const currentFrameRef = useRef<number>(0);

  // Pad frame number e.g., ezgif-frame-001.jpg -> ezgif-frame-300.jpg
  const getFrameUrl = useCallback((index: number) => {
    const frameNum = String(index + 1).padStart(3, "0");
    return `/frames/ezgif-frame-${frameNum}.jpg`;
  }, []);

  // Preload ALL 300 frames directly into memory
  useEffect(() => {
    imagesRef.current = new Array(totalFrames).fill(null);
    let isCancelled = false;

    // Load first frame immediately for initial canvas display
    const firstImg = new Image();
    firstImg.src = getFrameUrl(0);
    firstImg.onload = () => {
      if (isCancelled) return;
      imagesRef.current[0] = firstImg;
      drawCanvasFrame(0);
    };

    // Preload every single frame (0 to 299)
    for (let i = 0; i < totalFrames; i++) {
      const img = new Image();
      img.src = getFrameUrl(i);
      img.onload = () => {
        if (isCancelled) return;
        imagesRef.current[i] = img;
      };
    }

    return () => {
      isCancelled = true;
    };
  }, [totalFrames, getFrameUrl]);

  // Find target image or fallback to nearest loaded frame
  const getNearestLoadedImage = useCallback(
    (targetIdx: number): HTMLImageElement | null => {
      const images = imagesRef.current;
      if (images[targetIdx]) return images[targetIdx];

      for (let delta = 1; delta < totalFrames; delta++) {
        const prev = targetIdx - delta;
        if (prev >= 0 && images[prev]) return images[prev];
        const next = targetIdx + delta;
        if (next < totalFrames && images[next]) return images[next];
      }
      return null;
    },
    [totalFrames]
  );

  // Draw frame onto Canvas with high resolution and crisp centering
  const drawCanvasFrame = useCallback(
    (frameIdx: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const img = getNearestLoadedImage(frameIdx);
      if (!img) return;

      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();

      if (rect.width === 0 || rect.height === 0) return;

      if (
        canvas.width !== Math.round(rect.width * dpr) ||
        canvas.height !== Math.round(rect.height * dpr)
      ) {
        canvas.width = Math.round(rect.width * dpr);
        canvas.height = Math.round(rect.height * dpr);
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";

      ctx.clearRect(0, 0, rect.width, rect.height);

      // Contain scaling to maintain original aspect ratio without distortion
      const imgAspect = img.width / img.height;
      const containerAspect = rect.width / rect.height;

      let drawWidth = rect.width;
      let drawHeight = rect.height;
      let offsetX = 0;
      let offsetY = 0;

      if (containerAspect > imgAspect) {
        drawWidth = rect.height * imgAspect;
        offsetX = (rect.width - drawWidth) / 2;
      } else {
        drawHeight = rect.width / imgAspect;
        offsetY = (rect.height - drawHeight) / 2;
      }

      ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
      ctx.restore();
    },
    [getNearestLoadedImage]
  );

  // Continuous Video Auto-Play Loop (Plays continuously at 30 FPS)
  useEffect(() => {
    let animId: number;
    let lastTime = performance.now();
    const interval = 1000 / fps;

    const loop = (currentTime: number) => {
      const elapsed = currentTime - lastTime;
      if (elapsed >= interval) {
        lastTime = currentTime - (elapsed % interval);
        currentFrameRef.current = (currentFrameRef.current + 1) % totalFrames;
        drawCanvasFrame(Math.floor(currentFrameRef.current));
      }
      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(animId);
    };
  }, [totalFrames, fps, drawCanvasFrame]);

  // Handle Resize
  useEffect(() => {
    const handleResize = () => {
      drawCanvasFrame(Math.floor(currentFrameRef.current));
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [drawCanvasFrame]);

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-full flex items-center justify-center pointer-events-none select-none ${className}`}
      style={{
        // Ultra-deep feather mask: dissolves all rectangular borders, corners, and studio edges into 100% transparency
        WebkitMaskImage:
          "radial-gradient(ellipse 50% 48% at 50% 50%, black 20%, rgba(0,0,0,0.9) 42%, rgba(0,0,0,0.4) 64%, transparent 88%)",
        maskImage:
          "radial-gradient(ellipse 50% 48% at 50% 50%, black 20%, rgba(0,0,0,0.9) 42%, rgba(0,0,0,0.4) 64%, transparent 88%)",
      }}
    >
      <canvas
        ref={canvasRef}
        className="w-full h-full object-contain pointer-events-none"
      />
    </div>
  );
}
