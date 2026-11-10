"use client";

import { useRef } from "react";
import { BrainCircuit, Boxes, Workflow } from "lucide-react";

export default function HeroVisual() {
  const stageRef = useRef<HTMLDivElement>(null);

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse" || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    const scene = stageRef.current.querySelector<HTMLElement>(".hero-scene");
    if (!scene) return;
    scene.style.setProperty("--pointer-x", (x * 7).toFixed(2) + "deg");
    scene.style.setProperty("--pointer-y", (-y * 5).toFixed(2) + "deg");
  }

  function resetPointer() {
    const scene = stageRef.current?.querySelector<HTMLElement>(".hero-scene");
    scene?.style.setProperty("--pointer-x", "0deg");
    scene?.style.setProperty("--pointer-y", "0deg");
  }

  return (
    <div ref={stageRef} className="hero-stage" onPointerMove={handlePointerMove} onPointerLeave={resetPointer} aria-label="Abstract visualization of connected digital systems">
      <div className="hero-scene" aria-hidden="true">
        <div className="orbit" />
        <div className="orbit orbit-two" />
        <div className="orb-core" />
        <div className="scene-line l1" />
        <div className="scene-line l2" />
        <span className="scene-node n1" />
        <span className="scene-node n2" />
        <span className="scene-node n3" />
        <span className="scene-node n4" />
        <div className="scene-panel one">
          <div className="flex items-center gap-2 text-xs font-semibold"><BrainCircuit size={15} className="text-[#376BCE]" /> Intelligent systems</div>
          <p className="mt-1 text-[10px] text-[#777]">AI that works with your business</p>
        </div>
        <div className="scene-panel two">
          <div className="flex items-center gap-2 text-xs font-semibold"><Workflow size={15} className="text-[#376BCE]" /> Connected workflows</div>
          <p className="mt-1 text-[10px] text-[#777]">From process to progress</p>
        </div>
        <div className="scene-panel three">
          <div className="flex items-center gap-2 text-xs font-semibold"><Boxes size={15} /> Engineered to scale</div>
        </div>
      </div>
      <div className="absolute bottom-5 left-5 z-10 text-[9px] font-semibold uppercase tracking-[.18em] text-[#737B84] sm:bottom-7 sm:left-7">A connected digital ecosystem</div>
    </div>
  );
}
