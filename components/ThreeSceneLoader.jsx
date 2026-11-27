"use client";

import dynamic from "next/dynamic";

const ThreeScene = dynamic(() => import("@/components/ThreeScene"), {
  ssr: false,
});

export default function ThreeSceneLoader() {
  return (
    <div className="hero-canvas" aria-hidden="true">
      <ThreeScene />
    </div>
  );
}
