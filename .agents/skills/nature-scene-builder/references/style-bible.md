# Author Art Style Bible (*Nature: The Opal's Awakening*)

Reference anchor: [lea_style_ref.png](../resources/lea_style_ref.png)

Every character, prop, background, and full-CG scene MUST strictly match these
rules. If a generated image drifts toward Western cartoon/comic, soft painterly
anime, or realistic storybook illustration, **reject and regenerate it**.

---

## 1. Linework (Non-Negotiable)
- **Bold, clean, thick black ink outlines** (`#121016` / `#000000`) on **BOTH**
  characters AND background architecture/furniture.
- Consistent, slightly organic hand-drawn marker/ink weight—never thin delicate
  anime lines, never lineless shapes, never sketchy cross-hatching.

## 2. Proportions & Silhouette
- **Cute, simplified 2D cartoon-anime proportions**:
  - Slightly oversized rounded head with a soft gently pointed chin.
  - Simple slender limbs, straight legs, small simple shoes, simple mitten/3-finger hands.
  - Wide, flowing bell-shaped cloaks that flare cleanly outward at the bottom with a round/gem clasp at the neck.
- Every character in a scene—including adults, professors, and Lotuses—must use
  this **same** simplified cute proportion system (never mix cute Lea with
  realistic-proportioned Western-comic adults in the same frame!).

## 3. Faces & Eyes (Most Common Source of Drift!)
- **Eyes**: Thick curved black upper lash, short flat lower lash, simple oval
  colored iris, and a crisp white highlight dot.
- **Nose**: **Tiny single dot or tiny flick**—NEVER draw realistic nose bridges,
  nostrils, or shadowed cartoon noses.
- **Mouth & Brows**: Simple clean 1-stroke black curved lines (no shaded lips,
  no realistic teeth, no complex facial wrinkles or cheekbones).

## 4. Coloring & Shading (Flat Cel-Shading Only)
- **Flat 2-tone cel-shading**: clean solid base fill + at most **one** crisp,
  hard-edged flat shadow tone per shape (e.g., soft taupe inner cloak shadow,
  one flat arm/neck shadow).
- **STRICTLY FORBIDDEN**:
  - Soft airbrushed gradients or smooth painterly lighting
  - Glowing lens-flare bloom or hazy neon fog that washes out black ink outlines
  - Realistic wood grain, marble veining, or textured fabric noise
  - 3D rendering, photorealism, or text/speech bubbles

---

## 5. Strict Style-Lock Prompt Prefix (Copy Verbatim Into Every `image-generator` Call)

```text
CRITICAL STYLE LOCK — STRICTLY MATCH THE EXACT HAND-DRAWN STYLE OF
`resources/lea_style_ref.png` FOR EVERY SINGLE ELEMENT (ALL CHARACTERS, FACES,
PROPS, AND BACKGROUND):
- Bold, thick, uniform black ink outlines on EVERY character AND EVERY background
  object/wall/furniture piece (no thin lines, no lineless shapes, no sketching).
- Strict flat 2-tone cel-shading ONLY: solid flat colors with at most ONE crisp
  hard-edged flat shadow tone per shape. NO soft airbrushed gradients, NO painterly
  glow/bloom, NO lens flare, NO realistic wood/marble texture noise.
- ALL characters (kids AND adults) must share the EXACT same cute simplified
  proportions and face style as the reference: slightly oversized rounded heads,
  thick curved black upper lashes, simple oval colored irises with a white highlight
  dot, TINY SINGLE-DOT NOSES (no realistic noses!), and simple single-stroke curved
  mouths (no Western comic faces, no realistic anime shading, no facial wrinkles).
- Clean 4:3 composition, NO text, NO speech bubbles.
```

---

## 6. Mandatory Style-Drift Audit Checklist
Before accepting any generated scene, compare it side-by-side with
`resources/lea_style_ref.png` using `read_file`:
1. **Faces match?** Do ALL characters (including adults) have tiny dot noses and bold-lashed oval eyes?
2. **Line weight consistent?** Are outlines thick, bold, and unbroken across both characters and background?
3. **Flat cel-shading?** Are colors crisp and flat (no airbrushed bloom, soft gradients, or realistic textures)?
4. **Proportions unified?** Do all characters look like they belong to the exact same hand-drawn universe as Lea?

If ANY answer is **No**, reject the image and regenerate with tighter negative constraints on the exact drift observed.

---

## 7. Canonical Main Cast Designs (NEVER Deviate From `assets/*.png`!)
Visual reference sheet: [canonical_cast_sheet.png](../resources/canonical_cast_sheet.png)

- **Lea** (`lea_style_ref.png`): Girl with long flowing opalescent hair (bright pink when blushing/romantic, white/pale-lilac when neutral/surprised), blue-grey tunic with dark belt, dark leggings, **wide white/pale-lilac cape** with soft taupe inner shadow and round pink clasp.
- **Torrence** (`assets/torrence.png`): Boy with short tousled **silver-grey hair and a cobalt-blue front streak**, dark blue eyes, **royal-blue tunic with gold neckline trim, gold belt, and gold hem**, dark pants, **wide light-blue cape with warm gold-yellow lining**.
- **Birkz** (`assets/birkz.png`): Boy with short **olive/golden-brown striped hair**, brown eyes, **warm rust-orange tunic with dark belt and charcoal hem**, dark pants, **wide pale-tan/wheat-gold cape**.
- **Weliem** (`assets/weliem.png`): Boy with messy **pale ice-silver/white hair**, dark eyes, **slate-indigo/charcoal tunic with black belt**, dark pants, **wide dark slate-grey cape**.
- **Ylera** (`assets/ylera.png`): Girl with long **silver-white hair fading to soft purple-lavender tips**, purple eyes, **purple tunic with pale-grey Y-panel**, dark leggings, **wide pale-lavender cape** with purple clasp.
- **Iezen** (`assets/iezen.png`): **Girl** with **shoulder-length dark brown hair**, bright blue eyes, **medium-blue tunic with light sky-blue center panel & trim**, dark leggings, **wide sky-blue cape** with pale grey-purple inner shadow and blue clasp. (NEVER draw Iezen as a boy or with black hair/grey cape!)
