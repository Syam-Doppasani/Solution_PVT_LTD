"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

export type PuzzleShapeType = "corner" | "bridge" | "hub" | "capstone";

interface ThreePuzzleBlockProps {
  shapeType: PuzzleShapeType;
  accentColor?: string;
  isCardHovered?: boolean;
  className?: string;
}

function createPuzzleShape(type: PuzzleShapeType): THREE.Shape {
  const shape = new THREE.Shape();
  const s = 3.6; // half width/height
  const t = 1.45; // tab protrusion length
  const neck = 0.75; // neck half-width

  // Start at bottom-left (-s, -s)
  shape.moveTo(-s, -s);

  // Bottom edge: (-s, -s) -> (s, -s)
  if (type === "capstone") {
    // Male tab protruding down
    shape.lineTo(-neck, -s);
    shape.bezierCurveTo(-neck, -s - t * 0.45, -t * 0.8, -s - t, 0, -s - t);
    shape.bezierCurveTo(t * 0.8, -s - t, neck, -s - t * 0.45, neck, -s);
    shape.lineTo(s, -s);
  } else {
    shape.lineTo(s, -s);
  }

  // Right edge: (s, -s) -> (s, s)
  if (type === "corner" || type === "bridge" || type === "hub") {
    // Male tab protruding right
    shape.lineTo(s, -neck);
    shape.bezierCurveTo(s + t * 0.45, -neck, s + t, -t * 0.8, s + t, 0);
    shape.bezierCurveTo(s + t, t * 0.8, s + t * 0.45, neck, s, neck);
    shape.lineTo(s, s);
  } else {
    shape.lineTo(s, s);
  }

  // Top edge: (s, s) -> (-s, s)
  if (type === "hub") {
    // Male tab protruding up
    shape.lineTo(neck, s);
    shape.bezierCurveTo(neck, s + t * 0.45, t * 0.8, s + t, 0, s + t);
    shape.bezierCurveTo(-t * 0.8, s + t, -neck, s + t * 0.45, -neck, s);
    shape.lineTo(-s, s);
  } else {
    shape.lineTo(-s, s);
  }

  // Left edge: (-s, s) -> (-s, -s)
  if (type === "bridge" || type === "hub" || type === "capstone") {
    // Female socket indenting inward (to the right)
    shape.lineTo(-s, neck);
    shape.bezierCurveTo(-s + t * 0.45, neck, -s + t, t * 0.8, -s + t, 0);
    shape.bezierCurveTo(-s + t, -t * 0.8, -s + t * 0.45, -neck, -s, -neck);
    shape.lineTo(-s, -s);
  } else {
    shape.lineTo(-s, -s);
  }

  return shape;
}

function createShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    // Rich elliptical ambient occlusion contact shadow with deep core
    const grad = ctx.createRadialGradient(128, 128, 4, 128, 128, 115);
    grad.addColorStop(0, "rgba(8, 12, 22, 0.72)");
    grad.addColorStop(0.2, "rgba(12, 18, 30, 0.52)");
    grad.addColorStop(0.48, "rgba(20, 28, 46, 0.25)");
    grad.addColorStop(0.76, "rgba(30, 41, 59, 0.08)");
    grad.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
  }
  const texture = new THREE.CanvasTexture(canvas);
  return texture;
}

export default function ThreePuzzleBlock({
  shapeType,
  accentColor = "#2563EB",
  isCardHovered = false,
  className = "",
}: ThreePuzzleBlockProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const meshRef = useRef<THREE.Mesh | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const width = container.clientWidth || 200;
    const height = container.clientHeight || 150;

    // 1. Scene & Camera (Static isometric perspective framing)
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 0.25, 16.5);
    cameraRef.current = camera;

    // 2. Renderer
    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    rendererRef.current = renderer;

    // 3. Geometry & Material (Precision extruded jigsaw piece)
    const shape = createPuzzleShape(shapeType);
    const extrudeSettings: THREE.ExtrudeGeometryOptions = {
      depth: 1.65,
      bevelEnabled: true,
      bevelThickness: 0.48,
      bevelSize: 0.38,
      bevelSegments: 4,
    };
    const geometry = new THREE.ExtrudeGeometry(shape, extrudeSettings);
    geometry.center();

    const material = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      roughness: 0.16,
      metalness: 0.04,
      clearcoat: 0.88,
      clearcoatRoughness: 0.1,
      reflectivity: 0.92,
    });

    const mesh = new THREE.Mesh(geometry, material);
    // Static isometric perspective angle (no animation/wobble)
    mesh.rotation.set(0.18, -0.22, 0.04);
    mesh.position.set(0, 0, 0);
    scene.add(mesh);
    meshRef.current = mesh;

    // 4. Contact Shadow Plane directly under the base of the puzzle block
    const shadowTexture = createShadowTexture();
    const shadowGeo = new THREE.PlaneGeometry(13.5, 10.5);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTexture,
      transparent: true,
      opacity: 0.95,
      depthWrite: false,
    });
    const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -3.75;
    scene.add(shadowPlane);

    // 5. Studio Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.95);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.45);
    keyLight.position.set(12, 18, 22);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xf1f5f9, 0.7);
    fillLight.position.set(-16, -10, 14);
    scene.add(fillLight);

    const rimColor = new THREE.Color(accentColor);
    const rimLight = new THREE.PointLight(rimColor, 1.25, 30);
    rimLight.position.set(0, -2, -6);
    scene.add(rimLight);

    // 6. Static Render (No continuous animation loop)
    renderer.render(scene, camera);

    // 7. ResizeObserver
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width: newW, height: newH } = entry.contentRect;
        if (newW > 0 && newH > 0) {
          camera.aspect = newW / newH;
          camera.updateProjectionMatrix();
          renderer.setSize(newW, newH);
          renderer.render(scene, camera);
        }
      }
    });
    resizeObserver.observe(container);

    // Cleanup
    return () => {
      resizeObserver.disconnect();
      geometry.dispose();
      material.dispose();
      shadowGeo.dispose();
      shadowMat.dispose();
      shadowTexture.dispose();
      renderer.dispose();
    };
  }, [shapeType, accentColor]);

  // Handle subtle card hover lift without automatic animation
  useEffect(() => {
    if (meshRef.current && rendererRef.current && sceneRef.current && cameraRef.current) {
      if (isCardHovered) {
        meshRef.current.scale.set(1.05, 1.05, 1.05);
        meshRef.current.position.y = 0.15;
      } else {
        meshRef.current.scale.set(1, 1, 1);
        meshRef.current.position.y = 0;
      }
      rendererRef.current.render(sceneRef.current, cameraRef.current);
    }
  }, [isCardHovered]);

  return (
    <div
      ref={containerRef}
      className={`relative w-full overflow-hidden select-none pointer-events-auto ${className}`}
    >
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
}
