# 3D character assets

Expected files:

| File | Purpose |
|------|---------|
| **`character.enc`** | AES-CBC encrypted GLB (password in `components/Character/utils/character.ts`, default `MyCharacter12`). |
| **`character.glb`** | Fallback if decrypt fails or `.enc` is missing. |
| **`char_enviorment.hdr`** | RGBE environment map (optional; lighting degrades without it). |

- **Draco** decoders are served from **`/draco/gltf/`** (copied from `three/examples/jsm/libs/draco/gltf`).
- Clip / bone names used by animations: `introAnimation`, `Blink`, `key1`–`key6`, `typing`, `browup`; bones like `eyebrow_L`, `eyebrow_R` — see `data/boneData.ts` and `animationUtils.ts`.
