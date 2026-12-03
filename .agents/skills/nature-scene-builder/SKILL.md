---
name: nature-scene-builder
description: >-
  End-to-end visual production skill for chapters of Nature: The Opal's Awakening.
  Generates new characters in the author's hand-drawn bold-ink cel-shaded style
  (pixelated to 128x128 transparent PNGs via sprite-pixelator), paints high-detail
  480x360 pixel art backgrounds, and choreographs dynamic scenes with sitting, bed,
  throne, floating, dais, leaning, and excited character poses. Use whenever adding
  or upgrading a chapter's characters, backgrounds, or scene staging.
---

# Nature Scene Builder

Build complete chapter visuals—**full illustrated CG scenes drawn directly in the author's bold-ink cel-shaded style**, matching character sprites, and crisp pixel-art conversion—for *Nature: The Opal's Awakening*.

## Part 1: Full Illustrated CG Scenes (Primary Mode — Strict Style-Lock!)

**Mandatory first step**: Read [style-bible.md](./references/style-bible.md) and
reference the bundled hand-drawn anchor [lea_style_ref.png](./resources/lea_style_ref.png)
before generating any scene or character.

Instead of pasting static standing cutouts onto separate geometric backgrounds,
**draw entire 4:3 visual novel CG scenes directly in the author's exact hand-drawn style**
so characters sit, stand, hug, cast powers, and interact naturally inside rich environments:

1. **Read the chapter script** (`js/story-ch*.js`) and identify every major story beat/location.
2. **Generate 4:3 full-scene illustrations via `image-generator`** using the bundled
   `.agents/skills/nature-scene-builder/resources/lea_style_ref.png` as the style anchor
   and pasting the **Strict Style-Lock Prompt Prefix** from [style-bible.md](./references/style-bible.md)
   verbatim into every prompt:
   - Thick uniform black ink outlines on BOTH characters AND background objects.
   - Strict flat 2-tone cel-shading ONLY (no airbrushed gradients, no hazy bloom/lens-flare, no realistic wood/marble grain).
   - ALL characters (including adults, teachers, and Lotuses) must share the exact same cute proportions, thick curved upper lashes, oval irises with white dot highlights, **tiny single-dot noses**, and 1-stroke curved mouths.
3. **Run the Mandatory Style-Drift Audit** (from `style-bible.md`):
   - Inspect every generated scene with `read_file` alongside `resources/lea_style_ref.png`.
   - Reject and regenerate any scene that drifts into Western comic faces, realistic noses, thin delicate lines, or soft painterly/airbrushed lighting.
4. **Pixelate each approved CG to 240×180** (chunky, unmistakable retro SNES/GBA pixel art that stays razor-sharp when scaled up in the arcade CRT viewport with `image-rendering: pixelated;`) using [SpritePixelator.cs](../../sprite-pixelator/scripts/SpritePixelator.cs):
   ```powershell
   Add-Type -Path '.\.agents\skills\sprite-pixelator\scripts\SpritePixelator.cs' -ReferencedAssemblies System.Drawing
   [SpritePixelator]::PixelateBackground($rawSceneJpg, 'assets\scene_ch<N>_<name>.png', 240, 180)
   ```
5. **Scene-to-Picture Accuracy Rule (CRITICAL)**:
   - **NEVER blindly bulk-replace a location background with a character-filled CG** across unrelated beats!
   - Bind each full-CG scene (`bg: 'assets/scene_ch<N>_<name>.png', stage: []`) **ONLY to the exact node IDs** whose characters, time of day, and action match what is drawn in that picture (e.g., do NOT show a "birthday morning presents" CG during nighttime before the birthday, or an "exploding bubble" CG during a different class period).
   - For all other dialogue/transition beats in the same room (different characters present, different time of day, or before/after the climax), use the clean location background (`bg_*.png`) with the exact characters & poses (`stage: [...]`) so every single node 100% matches its text!
6. **If `image-generator` returns a quota error (`ResourceExhausted` / HTTP 429)**: stop and report the quota reset time to the user rather than silently substituting off-style or geometric placeholders.

## Part 2: Standalone Character Sprites (128×128 Transparent PNGs)

1. **Read the chapter script** (`js/story-ch*.js`) and list every new entry in `window.CHARACTERS` with its canonical hair, eyes, outfit, cloak, pin/accessories, and personality.
2. **Generate 1024×1024 hand-drawn base illustrations**:
   - **Preferred (when `image-generator` quota is available)**: Invoke `image-generator` subagents in parallel using Lea's composite reference (`scratch/lea_style_ref.png` or any existing 1024×1024 character) with:
     - Thick bold black ink outlines (`#121016`), flat cel-shading (1 shadow tone), cute simplified cartoon/anime proportions, thick upper lashes + white eye highlight dot, tiny dot nose, simple curved mouth.
     - Full-body front-facing standing pose, pure solid flat white background (`#FFFFFF`), no ground shadow or text.
   - **Fallback (when `image-generator` is quota-limited)**: Craft 1024×1024 hand-drawn-style sprites in C# `System.Drawing` by adapting clean male/female base silhouettes (recoloring hair/tips/streaks, eyes, tunic/dress, cloak, pins, and expressions cleanly while preserving the exact ink weight and cel-shading).
3. **Pixelate every character to 128×128** using the sibling [sprite-pixelator](../sprite-pixelator/SKILL.md) skill (`SpritePixelator.cs` → `PixelateCharacter`, bottom-aligned with consistent crop `131, 256, 768` so all characters stand at the same scale on stage).
4. **Visually inspect** a 3× nearest-neighbor contact sheet (`MakeContactSheet`) with `read_file` before copying to `assets/`.

---

## Part 2: High-Detail 480×360 Pixel Art Backgrounds

1. **List every `bg:` path** used in the chapter script (`assets/bg_*.png`).
2. **Load [BgCanvas.cs](./scripts/BgCanvas.cs)** via PowerShell `Add-Type`:
   ```powershell
   Add-Type -Path '.\.agents\skills\nature-scene-builder\scripts\BgCanvas.cs' -ReferencedAssemblies System.Drawing
   ```
3. **Paint each background at 480×360** (4:3 arcade ratio, `SmoothingMode.None`, stepped pixel-art gradients `FillVGrad`, radial glows `DrawGlow`, diagonal sunbeams `DrawSunbeam`, architectural landmarks, canonical props/furniture positioned to match character poses, and subtle `AddPixelGrain`).
4. **Ensure CSS keeps backgrounds crisp**: `.stage-bg` uses `image-rendering: pixelated;`.
5. **Visually inspect** all new backgrounds with `BgCanvas.MakeBgSheet` + `read_file` before finalizing.

---

## Part 3: Dynamic Scene Choreography (`js/story-ch*.js`)

`renderStageCharacters` in `js/engine.js` supports both legacy `{ left, center, right }` objects and rich actor arrays:

```js
stage: [
  { id: 'lea',      x: 36, y: 18, scale: 0.86, pose: 'sit',   z: 6 },
  { id: 'torrence', x: 70, y: 4,  scale: 0.96, pose: 'stand', z: 8 },
]
```

### Supported Poses (`styles.css`)
- `stand` — grounded standing with gentle idle breathing and floor shadow
- `sit` — seated on desk/chair/sofa/bed-edge (legs tucked cleanly at seat line)
- `throne` — seated regally on elevated council thrones (scaled `~0.56–0.62`, `y: 38–40`)
- `bed` — tucked snugly into a bed or infirmary cot with blanket overlay
- `float` — levitating gently with mist aura (Misting, Ylera's teleport, giant bubble lift)
- `dais` — elevated warm-lit prophetic stance
- `excited` — playful happy bounce (celebrations, discoveries, energy bursts)
- `lean` — curious or respectful forward lean/bow

### Verification Checklist
- Confirm every character PNG in `assets/` is `128×128` 32-bit ARGB.
- Confirm every background PNG in `assets/` is `480×360`.
- Run `node --check` on modified `js/*.js` files.
- Visually inspect both character and background contact sheets with `read_file`.
