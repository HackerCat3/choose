---
name: anti-ai-craft
description: >-
  Guidelines for keeping Nature: The Opal's Awakening free of AI-sounding writing,
  cluttered SaaS-style UI, emoji soup, and cringe choice prompts. Enforces the
  classic pixel-art RPG visual novel aesthetic, clean plain-text choices, quiet
  optional mechanics, and the author's grounded, earnest YA novel voice. Use
  whenever writing or editing UI, choices, dialogue, side scenes, or new chapters.
---

# Anti-AI Craft — Grounded YA Voice & Classic RPG UI

Keep every screen, choice, and line of text feeling handcrafted for *Nature: The Opal's Awakening* — never like an AI-generated feature dump or Wattpad cliché generator.

## 1. Classic Pixel-Art RPG UI (No SaaS Dashboard Slop)

- **Match the title screen (`start-page.css`):** Use the `--rpg-*` palette (midnight-indigo double-bevel windows, `2px` crisp borders, `3px` corners, Georgia serif for story text, monospace for quiet labels, gold `#f6d365` and ice-blue `#7cc4fa` accents) with a clean light theme counterpart.
- **Avoid generic AI web styling:** Never use dark-slate Tailwind cards (`#0f172a` / `#334155`), `18px` pill radii, purple-cyan radial background glows, or promotional banners/marquees (`ANTIGRAVITY ARCADE`, etc.).
- **Zero emoji soup:** Never put emojis on HUD chips, toolbar buttons, modal titles, tabs, or choice buttons (`🌟`, `🏠`, `🍀`, `📜`, `🎒`, `🔖`, `🗺️`, `♥`, `🔥`, `🎭`, `💢`, `⚡`, `👁️`, `🔒`, etc.). Use plain text and occasional crisp typographic markers (`←`, `▸`, `·`, `×`).
- **Keep chrome quiet:** Let the scene viewport and dialogue window dominate. Hide noisy stat badges (like personality rank titles) from the main HUD, keep vitals slim, and tuck secondary tools under `More`.

## 2. Clean, Natural Choices

- **No loud tags on choices:** Do not prefix story choices with `★ BIG CHOICE`, `♥ ROMANCE`, `🔥 BET`, `🎭 PRANK`, `🔮 HONEST`, or `🍀 Bold Gamble (42%)`. Only show a quiet plain-text tag when a choice genuinely uses an item (`Use Tersen Cloak`), checks a trait, or is locked (`Needs Courage 6`).
- **No parenthetical explanations or spoilers:** Write crisp, natural player actions.
  - Bad: `Snatch the mood ball off the stand (oops—knocking the stand to the floor!)`
  - Good: `Grab the mood ball off its stand`
- **Let story choices breathe:** Never spam auto-injected flirt/prank buttons into the main story choice list. Keep optional character moments tucked neatly inside a single collapsed `Talk to [Name]` drawer.
- **Keep bolted-on mechanics opt-in:** Default skill checks to quiet trait checks (`stat` mode) rather than interrupting the story with `"TESTING YOUR LUCK"` dice popups unless the player enables dice rolls in Settings.

## 3. Grounded YA Novel Voice

Match the author's earnest, direct middle-grade / YA fantasy voice (like the Chapter 1 opening and original ask-out scenes):

- **Banned AI clichés & melodrama:**
  - Never use: `blushing crimson`, `vanishes in a heartbeat`, `smiling/grinning ear-to-ear`, `straight out of a fairytale`, `unstoppable dream team`, `Sorry, not sorry`, `my heart literally skipped a beat`, `electric heartbeat`, `breathless snog`, `I NEED EYE BLEACH`, `SCREAMING!! CRYING!!`, `MY SHIP IS SAILING`.
  - Avoid filler `"literally"` in teen dialogue unless strictly necessary.
- **Punctuation discipline:**
  - Avoid em-dash spam (don't put `—` in every sentence). Use periods and commas so sentences breathe.
  - No `!!`, `?!`, or ALL-CAPS shouting (`FIVE?!`, `ALREADY?!`, `STOP LOOKING AT MY EARS!!`). Reserve a single `!` for genuine surprise.
- **Show, don't over-explain:** Let short, realistic 13-year-old dialogue carry the emotion instead of narrating every heartbeat, blush, and eyebrow twitch.

## 4. Pre-Commit Checklist

Before finishing any UI or narrative edit:
1. Scan changed HTML/JS for stray emojis or AI brand strings.
2. Read every new choice label aloud — does it sound like something a real reader wants to click, without tags or parentheticals?
3. Read every new line of dialogue aloud — does it sound like a real 13-year-old in *Nature*, with zero banned clichés and calm punctuation?
4. Run `node --check` on all modified JS files.
