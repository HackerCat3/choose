---
name: sprite-pixelator
description: >-
  Converts hand-drawn character art, layered expression/hair rigs, items, and
  backgrounds into crisp, style-preserving pixel art PNGs with transparent
  backgrounds, bold unbroken ink outlines, and faithful cel-shaded palettes.
  Use whenever the user uploads drawings or artwork and asks to pixelate them,
  convert them into pixel art sprites, or replace game character/item/background
  assets while keeping their hand-drawn style.
---

# Sprite Pixelator

Convert hand-drawn illustrations (PNG or JPG, typically on solid white backgrounds)
into crisp pixel art sprites that preserve the artist's exact bold black outlines,
cel-shaded colors, and expressive details—using built-in Windows `System.Drawing`
with zero external dependencies.

## Key Style Rules

1. **Never use naive nearest-neighbor or bicubic downscaling**:
   - Nearest-neighbor drops thin lines (eyebrows, noses, mouths).
   - Bicubic/bilinear creates muddy anti-aliased gray halos around outlines.
2. **Preserve ink vs. dark colored fills**:
   - True black ink is detected by both low luminance (`lum < 38`) AND low saturation (`sat < 20`), so dark navy/indigo/plum clothing keeps its real color instead of turning black.
   - Non-ink regions use **median RGB** per block (eliminating blurry blended edges).
3. **Exterior flood-fill for transparency**:
   - Flood-fill from the image edges so white/off-white areas *inside* outlines (capes, shirts, white eye highlights) stay 100% opaque.
   - For hand-drawn outline masks (like tintable hair), bridge small outline gaps with a dilated ink barrier before flood-filling so the interior never leaks.
4. **Shared crop for multi-layer rigs**:
   - Compute one **union bounding box** across body + hair + all face layers so every layer aligns pixel-for-pixel.
5. **Default resolutions**:
   - Characters / layered rigs: **128×128** (tightly cropped, bottom-aligned so feet rest on the bottom edge and faces stay ~20–26 px wide and readable).
   - Items / props: **64×64** or **128×128** (centered).
   - Backgrounds: **320×180** (or match existing `assets/bg_*.png` aspect ratio).

---

## Workflow

### Step 1: Classify the Uploaded Images
Inspect the uploaded images and check the project's `assets/` folder to see if they match existing filenames (e.g., `lea_*.png`, `colper.png`, `item_*.png`, `bg_*.png`).
- **Single-layer character / NPC** → `-Mode character`
- **Item / prop / relic** → `-Mode item`
- **Multi-layer character rig** (body + tintable hair + face expressions) → compute shared `-Mode crop`, then run `character` (body), `hair` (hair mask), and `face` (each expression) with the exact same `-CropX -CropY -CropSize`.
- **Background scene** → `-Mode background`

If the resolution or delivery destination (overwrite `assets/` vs. save to a preview folder) isn't obvious from context, ask the user briefly before overwriting project assets.

### Step 2: Run the Pixelator Helper

Load [SpritePixelator.cs](./scripts/SpritePixelator.cs) directly in PowerShell with `Add-Type` (avoids `.ps1` execution policy restrictions on Windows and needs zero external dependencies):

```powershell
Add-Type -Path '.\.agents\skills\sprite-pixelator\scripts\SpritePixelator.cs' -ReferencedAssemblies System.Drawing
```

**Single character sprite (128×128, bottom-aligned):**
```powershell
$crop = [SpritePixelator]::ComputeUnionCrop([string[]]@($src), 128, $true, 12, 238)
[SpritePixelator]::PixelateCharacter($src, 'assets\<name>.png', 128, $crop, 238)
```

**Item / prop sprite (centered, 64×64 or 128×128):**
```powershell
$crop = [SpritePixelator]::ComputeUnionCrop([string[]]@($src), 64, $false, 12, 238)
[SpritePixelator]::PixelateCharacter($src, 'assets\item_<name>.png', 64, $crop, 238)
```

**Multi-layer character rig (shared union crop across body + hair + all faces):**
```powershell
$all = [string[]]@($body, $hair) + $facePaths
$crop = [SpritePixelator]::ComputeUnionCrop($all, 128, $true, 12, 238)
[SpritePixelator]::PixelateCharacter($body, 'assets\<char>_body.png', 128, $crop, 238)
[SpritePixelator]::PixelateHairMask($hair, 'assets\<char>_hair_mask.png', 128, $crop, 18) # adjust gapRadius if outline has wider gap
foreach ($f in $faceMap.GetEnumerator()) {
  [SpritePixelator]::PixelateFace($f.Value, "assets\<char>_face_$($f.Key).png", 128, $crop, 240)
}
```

**Background scene:**
```powershell
[SpritePixelator]::PixelateBackground($src, 'assets\bg_<name>.png', 320, 180)
```

### Step 3: Visually Inspect Before Finalizing (Mandatory)
Generate a 3× nearest-neighbor contact sheet in the conversation `scratch/` directory and inspect it with `read_file`:
```powershell
[SpritePixelator]::MakeContactSheet([string[]]@('out\sprite1.png', 'out\sprite2.png'), '<scratch_dir>\preview_sheet.png', 4, 3)
```
Check the preview carefully for:
- **Leaked flood-fill** (e.g., white cape/shirt or hair interior accidentally turned transparent → increase `-GapRadius` or tighten `-WhiteThresh`).
- **Dark fills turning black** (e.g., navy pants or dark purple hair misclassified as ink).
- **Stray exterior sketch/shadow marks** left floating outside the outline.
- **Face legibility** (eyes, white highlights, tears, blush, brows, and mouth all distinct).

### Step 4: Wire Into the Game (When Replacing Project Assets)
- Copy finalized transparent PNGs into `assets/`.
- Ensure `styles.css` keeps `image-rendering: pixelated;` on character/sprite layers.
- For multi-layer rigs with a back-hair mask, verify stacking order is:
  1. Hair mask + CSS `mix-blend-mode: multiply` tint (`z-index: 1`)
  2. Body (`z-index: 2`)
  3. Face expression (`z-index: 3`)
- Verify every sprite path referenced in `js/moods.js`, `js/story-ch1.js`, `js/engine.js`, and `index.html` exists and loads cleanly.
