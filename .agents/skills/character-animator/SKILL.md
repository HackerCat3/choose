---
name: character-animator
description: >-
  Smooth, zero-shake CSS and JS character animation system for visual-novel and
  pixel-art web games. Animates characters with feet-planted idle breathing,
  speech-synced talking gestures, mood-shift reaction pops, mist/levitation
  hovering, and one-shot excited hops without sub-pixel jitter. Use whenever
  animating characters, fixing shaky/jittery sprites, or adding new character
  poses and emotional gestures.
---

# Character Animator

Bring 2D visual-novel and pixel-art characters to life with **smooth, expressive, zero-shake animations** that keep characters grounded and readable.

## Why Sprites Shake (The 3 Root Causes)

If characters look like they are vibrating, jumping, or shaking on screen, the causes are:
1. **Dialogue box resizing the stage (BIGGEST culprit!):** If `.dialogue-panel` uses `flex: 0 0 auto`, every time typewriter text wraps to a new line or choice buttons appear, `.stage-viewport` shrinks and every character (`height: 78%`) jumps/shakes! **Fix:** Always lock `.dialogue-panel` to a fixed height (`flex: 0 0 215px; height: 215px; overflow-y: auto;`).
2. **Rapid talking bounces (`0.38s infinite`):** Bouncing a speaking sprite up and down repeatedly while text types looks like shaking. **Fix:** Use a single smooth step-forward transition (`transform: translateY(-6px) scale(1.035)`) on `.stage-actor.speaking .actor-body` instead!
3. **Continuous fractional scaling/rotation on `image-rendering: pixelated` sprites or SVG-filtered layers:** Re-rasterizing pixelated sprites every frame causes visible outline shimmer. **Fix:** Keep idle standing/seated characters rock-solid and use smooth **one-shot** animations (`charEnter`, `charMoodPop`, `charExcitedHop`) plus gentle hover ONLY on floating/Misting poses (`charFloat`).

## The Zero-Shake Animation Rules

1. **Anchor at the feet (`transform-origin: bottom center`):**
   - Use gentle **squash-and-stretch breathing** (`scale3d(0.992, 1.022, 1)`) instead of shifting whole pixels up/down. The character's feet stay 100% planted on the ground with zero jitter.
2. **Use GPU-composited `translate3d` / `scale3d` + `will-change: transform`:**
   - Apply `image-rendering: auto` on animated `.char-sprite` containers (or composite cleanly on GPU layers) so smooth curves never pixel-snap during motion.
3. **Stagger idle rhythms per actor (`--actor-delay`):**
   - Offset each character's breathing animation by `0.85s` per slot (`--actor-delay: 0s`, `0.85s`, `1.70s`) so groups feel alive and organic rather than robotic.
4. **Sync talking motion to active speech (`body.is-typing`):**
   - Toggle `document.body.classList.add('is-typing')` when typewriter text starts and `remove('is-typing')` when it finishes.
   - Only animate `.stage-actor.speaking` with `charTalk` while `body.is-typing` is active—so the speaker gestures naturally while talking and settles calmly the instant they finish!
5. **Use finite counts for high-energy poses:**
   - Excited hops (`pose-excited`) should play `2` hops (`charExcitedHop ... 2`) and then smoothly transition into `charBreathe`, rather than looping endlessly.

---

## Standard Animation Library (`styles.css`)

| Pose / State | CSS Class / Selector | Keyframe | Feel |
| :--- | :--- | :--- | :--- |
| **Entrance** | `.stage-actor` | `charEnter` (`0.35s`) | Soft fade & 10px glide up |
| **Idle Standing** | `.pose-stand .char-sprite` | `charBreathe` (`4.2s infinite`) | Feet-planted gentle breathing |
| **Speaking** | `body.is-typing .speaking .char-sprite` | `charTalk` (`0.38s infinite`) | Lively talking rhythm while text types |
| **Mood Shift** | `.lea-rig.mood-pop` | `charMoodPop` (`0.42s`) | Expressive pop when hair/mood changes |
| **Seated / Throne / Bed** | `.pose-sit`, `.pose-throne`, `.pose-bed` | `charSitBreathe` / `charThroneBreathe` / `charBedBreathe` | Calm seated breathing, zero rotation jitter |
| **Floating / Misting** | `.pose-float .char-sprite` | `charFloat` (`3.2s infinite`) + `mistPulse` | Smooth levitation + pulsing mist aura |
| **Excited** | `.pose-excited .char-sprite` | `charExcitedHop` (`2x`) → `charBreathe` | Two joyful hops, then settles |
| **Curious Lean** | `.pose-lean .char-sprite` | `charLeanBreathe` (`4.2s infinite`) | Slight forward lean + calm breathing |

---

## Engine Integration Pattern (`js/engine.js`)

1. **Stagger actor delays when rendering a scene:**
   ```js
   wrap.style.setProperty('--actor-delay', `${(actorIdx * 0.85).toFixed(2)}s`);
   ```
2. **Sync talking animation to the typewriter:**
   ```js
   // Start typing
   document.body.classList.add('is-typing');
   // Finish typing
   document.body.classList.remove('is-typing');
   ```
3. **Trigger mood-change pop on Lea:**
   ```js
   if (state.mood !== state._lastRenderedMood) {
     leaRig.classList.add('mood-pop');
   }
   state._lastRenderedMood = state.mood;
   ```
4. **Always respect `prefers-reduced-motion: reduce`** in CSS so motion-sensitive players get a calm static view automatically.

---

## Adding New Character Gestures

When adding a new gesture (e.g., `pose-cast`, `pose-shiver`, `pose-bow`):
1. Define a GPU-only keyframe using `transform: translate3d(...) scale3d(...)` anchored at `transform-origin: bottom center`.
2. Keep one-shot dramatic gestures finite (1–2 iterations) followed by `charBreathe` so characters never get stuck looping wildly.
3. Verify in the browser that feet remain grounded and outlines stay crisp with zero sub-pixel shaking.
