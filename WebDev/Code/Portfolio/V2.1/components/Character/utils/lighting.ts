import * as THREE from "three";
import { RGBELoader } from "three-stdlib";
import gsap from "gsap";

type SceneWithEnv = THREE.Scene & {
  environmentIntensity?: number;
  environmentRotation?: THREE.Euler;
};

const setLighting = (scene: THREE.Scene) => {
  const ambient = new THREE.AmbientLight(0xffffff, 0.08);
  scene.add(ambient);

  const directionalLight = new THREE.DirectionalLight(0x5eead4, 0);
  directionalLight.intensity = 0;
  directionalLight.position.set(-0.47, -0.32, -1);
  directionalLight.castShadow = false;
  directionalLight.shadow.mapSize.width = 512;
  directionalLight.shadow.mapSize.height = 512;
  directionalLight.shadow.camera.near = 0.5;
  directionalLight.shadow.camera.far = 50;
  scene.add(directionalLight);

  const pointLight = new THREE.PointLight(0x22d3ee, 0, 100, 3);
  pointLight.position.set(3, 12, 4);
  pointLight.castShadow = false;
  scene.add(pointLight);

  new RGBELoader()
    .setPath("/models/")
    .load(
      "char_enviorment.hdr?v=2",
      (texture) => {
        texture.mapping = THREE.EquirectangularReflectionMapping;
        texture.generateMipmaps = true;
        texture.minFilter = THREE.LinearMipmapLinearFilter;
        texture.magFilter = THREE.LinearFilter;
        scene.environment = texture;
        const s = scene as SceneWithEnv;
        s.environmentIntensity = 0;
        if (!s.environmentRotation) {
          s.environmentRotation = new THREE.Euler();
        }
        /* Values were authored in degrees; Euler expects radians. */
        s.environmentRotation.set(
          THREE.MathUtils.degToRad(5.76),
          THREE.MathUtils.degToRad(85.85),
          THREE.MathUtils.degToRad(1)
        );
      },
      undefined,
      () => {
        /* optional HDR */
      }
    );

  function setPointLight(screenLight: THREE.Object3D | null) {
    if (!screenLight) {
      pointLight.intensity = 0;
      return;
    }
    const mesh = screenLight as THREE.Mesh;
    const mat = mesh.material as THREE.MeshStandardMaterial | undefined;
    if (!mat) {
      pointLight.intensity = 0;
      return;
    }
    if (mat.opacity > 0.9) {
      pointLight.intensity = (mat.emissiveIntensity ?? 0) * 20;
    } else {
      pointLight.intensity = 0;
    }
  }

  const duration = 2;
  const ease = "power2.inOut";

  function turnOnLights() {
    const s = scene as SceneWithEnv;
    gsap.to(s, {
      environmentIntensity: 0.64,
      duration,
      ease,
    });
    gsap.to(directionalLight, {
      intensity: 1,
      duration,
      ease,
    });
    gsap.to(".character-rim", {
      y: "55%",
      opacity: 1,
      delay: 0.2,
      duration: 2,
    });
  }

  return { setPointLight, turnOnLights };
};

export default setLighting;
