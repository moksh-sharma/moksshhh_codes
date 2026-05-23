"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import setCharacter from "./utils/character";
import setLighting from "./utils/lighting";
import handleResize from "./utils/resizeUtils";
import {
  handleMouseMove,
  handleTouchEnd,
  handleHeadRotation,
  handleTouchMove,
} from "./utils/mouseUtils";
import setAnimations from "./utils/animationUtils";
import { createSceneProgress } from "./utils/sceneProgress";
import { MAX_PIXEL_RATIO } from "./utils/perfConstants";

export default function Scene() {
  const canvasDiv = useRef<HTMLDivElement | null>(null);
  const hoverDivRef = useRef<HTMLDivElement | null>(null);
  const sceneRef = useRef(new THREE.Scene());
  const hoverCleanupRef = useRef<(() => void) | null>(null);
  const characterRef = useRef<THREE.Object3D | null>(null);

  useEffect(() => {
    const el = canvasDiv.current;
    if (!el) return;

    const scene = sceneRef.current;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      depth: true,
      stencil: false,
      powerPreference: "high-performance",
      logarithmicDepthBuffer: true,
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, MAX_PIXEL_RATIO));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1;
    renderer.shadowMap.enabled = false;
    el.appendChild(renderer.domElement);

    const rect = el.getBoundingClientRect();
    const aspect = rect.width / Math.max(rect.height, 1);
    const camera = new THREE.PerspectiveCamera(14.5, aspect, 0.1, 1000);
    camera.position.set(0, 13.1, 24.7);
    camera.zoom = 1.1;
    camera.updateProjectionMatrix();

    renderer.setSize(rect.width, rect.height);

    let headBone: THREE.Object3D | null = null;
    let screenLight: THREE.Object3D | null = null;
    let mixer: THREE.AnimationMixer | undefined;

    const clock = new THREE.Clock();
    const light = setLighting(scene);
    const { loadCharacter } = setCharacter(renderer, scene, camera);
    const progress = createSceneProgress();

    let mouse = { x: 0, y: 0 };
    let interpolation = { x: 0.1, y: 0.2 };
    let pendingMouse = { x: 0, y: 0 };
    let mouseRaf = 0;

    const onResize = () => {
      handleResize(renderer, camera, canvasDiv, characterRef.current);
    };
    window.addEventListener("resize", onResize);
    onResize();

    const onMouseMove = (event: MouseEvent) => {
      handleMouseMove(event, (x, y) => {
        pendingMouse = { x, y };
        if (mouseRaf) return;
        mouseRaf = requestAnimationFrame(() => {
          mouseRaf = 0;
          mouse = pendingMouse;
        });
      });
    };

    let debounce: ReturnType<typeof setTimeout> | undefined;

    const onTouchStart = (event: TouchEvent) => {
      const element = event.target as HTMLElement;
      debounce = setTimeout(() => {
        element?.addEventListener("touchmove", (e: TouchEvent) =>
          handleTouchMove(e, (x, y) => {
            mouse = { x, y };
          })
        );
      }, 200);
    };

    const onTouchEnd = () => {
      handleTouchEnd((x, y, interpolationX, interpolationY) => {
        mouse = { x, y };
        interpolation = { x: interpolationX, y: interpolationY };
      });
    };

    document.addEventListener("mousemove", onMouseMove, { passive: true });
    const landingDiv = document.getElementById("landingDiv");
    if (landingDiv) {
      landingDiv.addEventListener("touchstart", onTouchStart);
      landingDiv.addEventListener("touchend", onTouchEnd);
    }

    let rafId = 0;
    let visible = !document.hidden;

    const onVisibility = () => {
      visible = !document.hidden;
    };
    document.addEventListener("visibilitychange", onVisibility);

    loadCharacter().then((gltf) => {
      if (!gltf) return;
      const animations = setAnimations(gltf);
      if (hoverDivRef.current) {
        hoverCleanupRef.current = animations.hover(gltf, hoverDivRef.current);
      }
      mixer = animations.mixer;
      const character = gltf.scene;
      characterRef.current = character;
      headBone =
        character.getObjectByName("spine006") ||
        character.getObjectByName("Spine006") ||
        null;
      screenLight =
        character.getObjectByName("screenlight") ||
        character.getObjectByName("screenLight") ||
        null;
      progress.loaded().then(() => {
        setTimeout(() => {
          light.turnOnLights();
          animations.startIntro();
        }, 2500);
      });
    });

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const delta = Math.min(clock.getDelta(), 0.05);
      if (!visible) return;

      if (headBone) {
        handleHeadRotation(
          headBone,
          mouse.x,
          mouse.y,
          interpolation.x,
          interpolation.y,
          THREE.MathUtils.lerp
        );
      }
      /* Screen fill light must run even if spine006 is missing or renamed. */
      light.setPointLight(screenLight);
      if (mixer) mixer.update(delta);
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      cancelAnimationFrame(rafId);
      clearTimeout(debounce);
      hoverCleanupRef.current?.();
      hoverCleanupRef.current = null;
      characterRef.current = null;
      window.removeEventListener("resize", onResize);
      document.removeEventListener("mousemove", onMouseMove);
      if (landingDiv) {
        landingDiv.removeEventListener("touchstart", onTouchStart);
        landingDiv.removeEventListener("touchend", onTouchEnd);
      }
      scene.clear();
      mixer?.stopAllAction();
      renderer.dispose();
      if (el.contains(renderer.domElement)) {
        el.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="character-container">
      <div className="character-model" ref={canvasDiv}>
        <div className="character-rim" aria-hidden />
        <div className="character-hover" ref={hoverDivRef} />
      </div>
    </div>
  );
}
