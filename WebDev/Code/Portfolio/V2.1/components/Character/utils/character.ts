import * as THREE from "three";
import { DRACOLoader, GLTFLoader } from "three-stdlib";
import type { GLTF } from "three-stdlib";
import { setCharTimeline, setAllTimeline } from "@/components/utils/GsapScroll";
import { decryptFile } from "./decrypt";

const setCharacter = (
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene,
  camera: THREE.PerspectiveCamera
) => {
  const loader = new GLTFLoader();
  const dracoLoader = new DRACOLoader();
  dracoLoader.setDecoderPath("/draco/gltf/");
  loader.setDRACOLoader(dracoLoader);

  async function processGltf(gltf: GLTF) {
    const character = gltf.scene;
    scene.add(character);
    if (typeof renderer.compileAsync === "function") {
      await renderer.compileAsync(scene, camera);
    }
    const maxAniso = Math.min(4, renderer.capabilities.getMaxAnisotropy());
    character.traverse((child: THREE.Object3D) => {
      if (child instanceof THREE.Mesh) {
        const mesh = child;
        if (mesh.material) {
          if (mesh.name === "BODY.SHIRT") {
            const newMat = (mesh.material as THREE.Material).clone() as THREE.MeshStandardMaterial;
            newMat.color = new THREE.Color("#8B4513");
            mesh.material = newMat;
          } else if (mesh.name === "Pant") {
            const newMat = (mesh.material as THREE.Material).clone() as THREE.MeshStandardMaterial;
            newMat.color = new THREE.Color("#000000");
            mesh.material = newMat;
          }
        }
        mesh.castShadow = false;
        mesh.receiveShadow = false;
        mesh.frustumCulled = true;
        if (mesh.material) {
          const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
          mats.forEach((mat) => {
            if (!mat || typeof mat !== "object") return;
            const m = mat as THREE.MeshStandardMaterial;
            const mapKeys = ["map", "normalMap", "roughnessMap", "metalnessMap", "emissiveMap"] as const;
            mapKeys.forEach((key) => {
              const tex = m[key];
              if (tex && "anisotropy" in tex) {
                (tex as THREE.Texture).anisotropy = maxAniso;
              }
            });
          });
        }
      }
    });
    const footR = character.getObjectByName("footR");
    const footL = character.getObjectByName("footL");
    if (footR) footR.position.y = 3.36;
    if (footL) footL.position.y = 3.36;
    setCharTimeline(character, camera);
    setAllTimeline();
  }

  async function loadCharacter(): Promise<GLTF | null> {
    let blobUrl: string | null = null;
    try {
      const encryptedBlob = await decryptFile(
        "/models/character.enc?v=2",
        "MyCharacter12"
      );
      blobUrl = URL.createObjectURL(new Blob([encryptedBlob]));
      const gltf = await loader.loadAsync(blobUrl);
      await processGltf(gltf);
      return gltf;
    } catch {
      try {
        const gltf = await loader.loadAsync("/models/character.glb");
        await processGltf(gltf);
        return gltf;
      } catch {
        setAllTimeline();
        return null;
      }
    } finally {
      if (blobUrl) URL.revokeObjectURL(blobUrl);
      dracoLoader.dispose();
    }
  }

  return { loadCharacter };
};

export default setCharacter;
