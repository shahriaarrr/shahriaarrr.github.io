"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function ThreeScene() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = canvas?.parentElement;
    if (!canvas || !container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    camera.position.z = 4.7;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: "low-power",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));

    scene.add(new THREE.AmbientLight(0xffffff, 1.1));
    const keyLight = new THREE.DirectionalLight("#d4e5ff", 2);
    keyLight.position.set(2, 3, 4);
    scene.add(keyLight);

    const forms = new THREE.Group();
    forms.position.set(0.15, 0.02, 0);
    scene.add(forms);

    const shell = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.12, 3),
      new THREE.MeshStandardMaterial({
        color: "#4d8ff0",
        metalness: 0.78,
        roughness: 0.23,
        wireframe: true,
        transparent: true,
        opacity: 0.7,
      }),
    );
    forms.add(shell);

    const orbitMaterial = new THREE.MeshStandardMaterial({
      color: "#9bc5ff",
      metalness: 0.62,
      roughness: 0.25,
      transparent: true,
      opacity: 0.62,
    });
    const orbit = new THREE.Mesh(
      new THREE.TorusGeometry(1.48, 0.012, 8, 120),
      orbitMaterial,
    );
    orbit.rotation.set(0.34, 0.2, -0.42);
    forms.add(orbit);

    const outerOrbit = new THREE.Mesh(
      new THREE.TorusGeometry(1.7, 0.008, 8, 120),
      new THREE.MeshStandardMaterial({
        color: "#477fca",
        metalness: 0.56,
        roughness: 0.3,
        transparent: true,
        opacity: 0.45,
      }),
    );
    outerOrbit.rotation.set(-0.5, 0.3, 0.26);
    forms.add(outerOrbit);

    const createAccent = (color, radius, position) => {
      const accent = new THREE.Mesh(
        new THREE.SphereGeometry(radius, 16, 16),
        new THREE.MeshBasicMaterial({ color }),
      );
      accent.position.set(...position);
      forms.add(accent);
    };
    createAccent("#bfd9ff", 0.055, [0.95, 0.82, 0.18]);
    createAccent("#7fb1ff", 0.035, [-1.2, -0.6, 0.35]);

    let frameId;
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = { x: 0, y: 0 };

    const resize = () => {
      const { width, height } = container.getBoundingClientRect();
      if (!width || !height) return;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
      renderer.render(scene, camera);
    };

    const renderFrame = (time) => {
      forms.rotation.y = time * 0.00012 + pointer.x;
      forms.rotation.x = Math.sin(time * 0.00018) * 0.06 + pointer.y;
      renderer.render(scene, camera);
      frameId = window.requestAnimationFrame(renderFrame);
    };

    const syncMotionPreference = () => {
      window.cancelAnimationFrame(frameId);
      if (motionPreference.matches) {
        forms.rotation.set(0, 0, 0);
        renderer.render(scene, camera);
      } else {
        frameId = window.requestAnimationFrame(renderFrame);
      }
    };

    const handlePointerMove = (event) => {
      const bounds = container.getBoundingClientRect();
      pointer.x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 0.18;
      pointer.y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 0.14;
    };
    const resetPointer = () => {
      pointer.x = 0;
      pointer.y = 0;
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);
    container.addEventListener("pointermove", handlePointerMove, { passive: true });
    container.addEventListener("pointerleave", resetPointer);
    motionPreference.addEventListener("change", syncMotionPreference);
    resize();
    syncMotionPreference();

    return () => {
      window.cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      container.removeEventListener("pointermove", handlePointerMove);
      container.removeEventListener("pointerleave", resetPointer);
      motionPreference.removeEventListener("change", syncMotionPreference);
      forms.traverse((object) => {
        if (!object.isMesh) return;
        object.geometry.dispose();
        if (Array.isArray(object.material)) {
          object.material.forEach((material) => material.dispose());
        } else {
          object.material.dispose();
        }
      });
      renderer.dispose();
    };
  }, []);

  return <canvas className="hero-webgl" ref={canvasRef} />;
}
