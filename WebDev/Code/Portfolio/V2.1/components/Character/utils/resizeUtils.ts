import type { RefObject } from "react";
import * as THREE from "three";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { setCharTimeline, setAllTimeline } from "@/components/utils/GsapScroll";
import { MAX_PIXEL_RATIO } from "@/components/Character/utils/perfConstants";

export default function handleResize(
  renderer: THREE.WebGLRenderer,
  camera: THREE.PerspectiveCamera,
  canvasDiv: RefObject<HTMLDivElement | null>,
  character: THREE.Object3D | null
) {
  if (!canvasDiv.current) return;
  const canvas3d = canvasDiv.current.getBoundingClientRect();
  const width = canvas3d.width;
  const height = canvas3d.height;
  if (width === 0 || height === 0) return;

  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, MAX_PIXEL_RATIO));
  camera.aspect = width / height;
  camera.updateProjectionMatrix();

  const workTrigger = ScrollTrigger.getById("work");
  if (workTrigger) {
    ScrollTrigger.getAll().forEach((trigger) => {
      if (trigger !== workTrigger) {
        trigger.kill();
      }
    });
  } else {
    ScrollTrigger.refresh();
  }

  if (character) {
    setCharTimeline(character, camera);
  }
  setAllTimeline();
}
