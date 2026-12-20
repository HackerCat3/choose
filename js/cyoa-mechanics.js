// ============================================================================
// Nature: The Opal's Awakening — Classic & Modern CYOA Mechanics Engine
// Adds authentic Choose-Your-Own-Adventure systems:
//  1. Satchel / Inventory with usable consumables, clues & passive relics
//  2. Stat-Gated Choices & Opal Fate Dice Rolls (2d6 + Stat + Relic vs DC)
//  3. Timed Crisis Choices with accessible pause/opt-out
//  4. "Turn Back the Page" Undo/Rewind Stack & Ironman toggle
//  5. Multi-Slot Bookmarks (6 Slots + F5 Quick-Save / F9 Quick-Load)
//  6. Dynamic Visual Branching Story Flowchart & Path Discovery %
//  7. Collectible 18-Ending CYOA Codex & Chapter-End Choice Recaps
//  8. "Will Remember That" Consequence Feed, Story Log, Auto-Play & Skip-Read
// ============================================================================
(function () {
  const BOOKMARKS_KEY = 'nature_cyoa_bookmarks_v1';
  const DISCOVERY_KEY = 'nature_cyoa_discovery_v1';
  const PREFS_KEY = 'nature_cyoa_prefs_v2';
  const MAX_UNDO_STEPS = 30;
  const MAX_LOG_ENTRIES = 140;
  const MAX_CONSEQUENCE_LOG = 80;
  const BOOKMARK_SLOT_COUNT = 4;

  // ==========================================================================
  // 1. ITEM & RELIC CATALOG
  // ==========================================================================
  const ITEM_CATALOG = {
    shimmery_cloak: {
      id: 'shimmery_cloak',
      name: 'Shimmery Tersen Cloak & "T" Pin',
      shortName: 'Tersen Cloak',
      category: 'relic',
      img: 'assets/item_pendant_opal.png',
      desc: 'A color-shifting Natural cloak fastened with a light pinkish opal "T" pin for Tersen.',
      bonusText: '+1 to Courage & Stealth rolls',
      passiveStats: { courage: 1 },
    },
    hevenzen_white: {
      id: 'hevenzen_white',
      name: 'Hevenzen Pendant (White)',
      shortName: 'White Pendant',
      category: 'key',
      img: 'assets/item_pendant_white.png',
      desc: 'A plain white circle pendant waiting to record your Testing score.',
      bonusText: 'Awaits your Testing score',
    },
    opal_pendant: {
      id: 'opal_pendant',
      name: 'Opal Sphere Pendant (1000)',
      shortName: 'Opal Pendant',
      category: 'relic',
      img: 'assets/item_pendant_opal.png',
      desc: 'Transformed into a luminous opalescent sphere after breaking the Testing scale at 1000.',
      bonusText: '+1 to Courage, Patience & Tidal/Power rolls',
      passiveStats: { courage: 1, patience: 1 },
    },
    navy_ball: {
      id: 'navy_ball',
      name: 'Sealed Navy Liquid Ball',
      shortName: 'Navy Testing Ball',
      category: 'key',
      img: 'assets/item_testing_ball.png',
      desc: 'A squishy navy sphere sealed with paper-thin film. "Don’t break the seal until The Testing."',
      bonusText: 'Used during The Testing',
    },
    crystal_bird: {
      id: 'crystal_bird',
      name: 'Personal Crystal Bird',
      shortName: 'Crystal Bird',
      category: 'relic',
      img: 'assets/item_bird.png',
      desc: 'Thumbprint-locked crystal device for Hooting, Misting, and holographic projections.',
      bonusText: '+1 to Honesty & Investigation rolls',
      passiveStats: { honesty: 1 },
    },
    mood_ball: {
      id: 'mood_ball',
      name: 'Tersen Mood Ball',
      shortName: 'Mood Ball',
      category: 'relic',
      img: 'assets/item_mood_ball.png',
      desc: 'A glowing crystal orb on your bedside stand that mirrors and steadies your emotions.',
      bonusText: 'Usable once/chapter: Steadying Focus (+10 Confidence)',
      usableRelic: true,
      passiveStats: { patience: 1 },
    },
    dimpleberry_muffin: {
      id: 'dimpleberry_muffin',
      name: 'Spicy Dimpleberry Muffin',
      shortName: 'Dimpleberry Muffin',
      category: 'consumable',
      img: 'assets/item_treat.png',
      desc: 'Savory, cheesy Nature muffin baked by Ylera with tomato-like eraz petals.',
      bonusText: 'Use: +15 ♥ Health, +5 ★ Confidence',
      useEffect: { health: 15, confidence: 5, mood: 'happy', msg: 'You bite into a warm, cheesy Dimpleberry Muffin! (+15 Health, +5 Confidence)' },
    },
    welmelut_smoothie: {
      id: 'welmelut_smoothie',
      name: 'Welmelut Smoothie',
      shortName: 'Welmelut Smoothie',
      category: 'consumable',
      img: 'assets/item_treat.png',
      desc: 'Sweet sparkling Nature smoothie that lifts your spirits immediately.',
      bonusText: 'Use: +10 ♥ Health, +12 ★ Confidence',
      useEffect: { health: 10, confidence: 12, mood: 'relaxed', msg: 'You sip the chilled Welmelut Smoothie—your nerves settle right away! (+10 Health, +12 Confidence)' },
    },
    energy_bottle: {
      id: 'energy_bottle',
      name: 'Infirmary Energy Bottle',
      shortName: 'Energy Bottle',
      category: 'consumable',
      img: 'assets/item_energy_bottle.png',
      desc: 'Concentrated Natural recovery elixir prescribed by Doctor Leazi.',
      bonusText: 'Use: +25 ♥ Health, +15 ★ Confidence',
      useEffect: { health: 25, confidence: 15, mood: 'happy', msg: 'Warm Natural energy surges through your veins from Doctor Leazi’s elixir! (+25 Health, +15 Confidence)' },
    },
    petal_necklace: {
      id: 'petal_necklace',
      name: 'Birkz’s Purple Petal Necklace',
      shortName: 'Petal Necklace',
      category: 'relic',
      img: 'assets/item_petal_necklace.png',
      desc: 'A shimmering gold string threaded with a purple-tree petal, given to you in the woods.',
      bonusText: '+1 to Compassion & Charm rolls',
      passiveStats: { compassion: 1, charm: 1 },
    },
    rockus_clue: {
      id: 'rockus_clue',
      name: 'Clue: Rockus "Will Not Say"',
      shortName: 'Rockus Clue',
      category: 'clue',
      img: 'assets/item_bird.png',
      desc: 'Professor Rockus didn’t say he didn’t know about Jezzy—he said he wouldn’t say. Huge lead!',
      bonusText: '+1 to Loyalty & Persuasion rolls in Ch 7',
      passiveStats: { loyalty: 1 },
    },
  };

  // Automatic item grants when arriving at key canonical nodes
  const NODE_ITEM_GRANTS = {
    present_cloak: [{ id: 'shimmery_cloak', qty: 1 }],
    present_hevenzen: [{ id: 'hevenzen_white', qty: 1 }],
    present_navy_ball: [{ id: 'navy_ball', qty: 1 }],
    bird_shop: [{ id: 'crystal_bird', qty: 1 }],
    testing_1000: [{ id: 'opal_pendant', qty: 1, replace: ['hevenzen_white', 'navy_ball'] }],
    bedroom_morning: [{ id: 'mood_ball', qty: 1 }],
    ylera_treats_choice: [{ id: 'dimpleberry_muffin', qty: 1 }, { id: 'welmelut_smoothie', qty: 1 }],
    ch2_infirmary_wake: [{ id: 'energy_bottle', qty: 2 }],
    ch3_food_room: [{ id: 'welmelut_smoothie', qty: 1 }],
    ch3_petal_necklace: [{ id: 'petal_necklace', qty: 1 }],
    ch7_torrence_idea: [{ id: 'rockus_clue', qty: 1 }],
  };

  // Canon starting satchel when jumping directly to Chapters 2–7 or POV stories
  const CHAPTER_ITEM_SEEDS = {
    1: [],
    2: ['shimmery_cloak', 'opal_pendant', 'crystal_bird', 'mood_ball', 'dimpleberry_muffin', 'welmelut_smoothie'],
    3: ['shimmery_cloak', 'opal_pendant', 'crystal_bird', 'mood_ball', 'energy_bottle', 'dimpleberry_muffin'],
    4: ['shimmery_cloak', 'opal_pendant', 'crystal_bird', 'mood_ball', 'petal_necklace', 'energy_bottle', 'welmelut_smoothie'],
    5: ['shimmery_cloak', 'opal_pendant', 'crystal_bird', 'mood_ball', 'petal_necklace', 'energy_bottle', 'dimpleberry_muffin'],
    6: ['shimmery_cloak', 'opal_pendant', 'crystal_bird', 'mood_ball', 'petal_necklace', 'energy_bottle', 'welmelut_smoothie'],
    7: ['shimmery_cloak', 'opal_pendant', 'crystal_bird', 'mood_ball', 'petal_necklace', 'energy_bottle', 'dimpleberry_muffin'],
  };

  // ==========================================================================
  // 2. COLLECTIBLE CYOA ENDINGS CODEX (18 Endings & Outcomes)
  // ==========================================================================
  const ENDINGS_CATALOG = [
    {
      id: 'end_ch1_opal_awakens',
      num: 1,
      chapter: 1,
      rarity: 'canon',
      title: 'The Opal Awakens',
      subtitle: 'Chapter 1 Complete • Superstar Rank',
      hint: 'Complete Chapter 1 and reveal your 8 Superstar Achievements on your Crystal Bird.',
      epilogue: 'In a single unforgettable birthday, you crossed into Nature, scored an impossible 1000, and unlocked three legendary powers.',
    },
    {
      id: 'end_ch1_unbroken',
      num: 2,
      chapter: 1,
      rarity: 'secret',
      title: 'Unbroken Before the Lotuses',
      subtitle: 'Chapter 1 Secret Mastery',
      hint: 'Pass the Courage Fate Roll or Patience Mastery check during Lotus Rokunze’s illusion.',
      epilogue: 'Not only did you withstand Rokunze’s needle-leaf illusion—you shattered it with raw Opal grit, earning stunned respect from all five immortal Lotuses.',
    },
    {
      id: 'end_ch1_prophecy',
      num: 3,
      chapter: 1,
      rarity: 'branch',
      title: 'The Prophecier’s Whisper',
      subtitle: 'Chapter 1 Honesty Branch',
      hint: 'Use Honesty 6+ in Inde’s Towering Hall to ask what "the right mistakes" truly means.',
      epilogue: 'Inde lowered her voice and gave you a cryptic key: even the mistakes ahead are stepping stones to someone who needs saving.',
    },
    {
      id: 'end_ch2_infirmary',
      num: 4,
      chapter: 2,
      rarity: 'canon',
      title: 'Five Bottles of Energy',
      subtitle: 'Chapter 2 Canon Route',
      hint: 'Push past your limits in Synergy Lab and wake up in Linnet Infirmary.',
      epilogue: 'Over-draining yourself landed you in Doctor Leazi’s care—with Birkz and Torrence both refusing to let go of your hands.',
    },
    {
      id: 'end_ch2_synergy_mastery',
      num: 5,
      chapter: 2,
      rarity: 'branch',
      title: 'First-Day Synergy Mastery',
      subtitle: 'Chapter 2 Alternate Route',
      hint: 'Trust Birkz—or pass the Opal Hover Fate Roll—to land the giant bubble without blacking out!',
      epilogue: 'You and Birkz pulled off a flawless Bubble-Gravity glide on day one, leaving Coach Semenaia cheering and Iezen glaring in shock.',
    },
    {
      id: 'end_ch2_storm_truce',
      num: 6,
      chapter: 2,
      rarity: 'secret',
      title: 'Truced With the Storm',
      subtitle: 'Chapter 2 Charm Secret',
      hint: 'Use Charm 6+ during Iezen’s hallway confrontation in the Synergy Triumph route.',
      epilogue: 'Your effortless wit turned Iezen’s sizzling rainstorm into a reluctant smirk—planting the seeds of an early alliance.',
    },
    {
      id: 'end_ch3_petals',
      num: 7,
      chapter: 3,
      rarity: 'canon',
      title: 'Purple Petals & Secret Powers',
      subtitle: 'Chapter 3 Complete',
      hint: 'Finish all three Power Studies and receive Birkz’s Petal Necklace in the clearing.',
      epilogue: 'Between Tidal secrets, unpoppable bubbles, and four elements, a purple petal on a gold string marked the close of your wildest first day.',
    },
    {
      id: 'end_ch3_gravity_sync',
      num: 8,
      chapter: 3,
      rarity: 'branch',
      title: 'Dancing With Gravity',
      subtitle: 'Chapter 3 Skill Branch',
      hint: 'Pass the Courage Fate Roll in the Purple-Flower Woods Clearing with Birkz.',
      epilogue: 'You hovered sparkling water droplets around Birkz’s floating petals in perfect harmony—proving your powers answer to calm intuition.',
    },
    {
      id: 'end_ch4_mothers_truth',
      num: 9,
      chapter: 4,
      rarity: 'canon',
      title: 'A Mother’s Promise',
      subtitle: 'Chapter 4 Complete',
      hint: 'Complete your Monday evening heart-to-heart with Lezel.',
      epilogue: 'Hearing the raw terror in Lezel’s voice about losing another child changed everything—there is a deeper secret hidden in the Tersen house.',
    },
    {
      id: 'end_ch4_healed_grief',
      num: 10,
      chapter: 4,
      rarity: 'secret',
      title: 'Unspoken Grief Healed',
      subtitle: 'Chapter 4 Compassion Secret',
      hint: 'Use Compassion 6+ when Lezel winces at the mention of Normal Land pollution.',
      epilogue: 'You sensed Lezel’s hidden pain before she spoke a word, earning deep family trust that will echo through the coming storm.',
    },
    {
      id: 'end_ch5_woods_secret',
      num: 11,
      chapter: 5,
      rarity: 'canon',
      title: 'Shadows in the Woods',
      subtitle: 'Chapter 5 Canon Route',
      hint: 'Meet Weliem and Birkz in the woods and finish Chapter 5 in Bloom Plaza.',
      epilogue: 'Now you know the truth: you have a missing younger brother, and the Normal Land’s pollution is somehow tied to his disappearance.',
    },
    {
      id: 'end_ch5_cold_shoulder',
      num: 12,
      chapter: 5,
      rarity: 'branch',
      title: 'Cold Shoulder, Loyal Friend',
      subtitle: 'Chapter 5 Alternate Route',
      hint: 'Refuse Weliem’s woods invite in the hallway so Birkz tracks you down alone.',
      epilogue: 'Even after turning Weliem away cold, Birkz refused to leave you in the dark—chasing you down at the gates with the secret of your brother.',
    },
    {
      id: 'end_ch6_team_jezzy',
      num: 13,
      chapter: 6,
      rarity: 'canon',
      title: 'Team Jezzy Assembled',
      subtitle: 'Chapter 6 Canon Route',
      hint: 'Recruit Torrence and Ylera at Bloom Plaza and launch the hunt for the Techies.',
      epilogue: 'With Jezzy’s name finally spoken aloud and every Crystal Bird chiming at once, Team Jezzy stood united to bring your brother home.',
    },
    {
      id: 'end_ch6_tight_circle',
      num: 14,
      chapter: 6,
      rarity: 'branch',
      title: 'The Tight Circle',
      subtitle: 'Chapter 6 Alternate Route',
      hint: 'Choose to keep the investigation strictly between you, Birkz, and Weliem in Chapter 6.',
      epilogue: 'Skipping Bloom Plaza kept your circle small, quiet, and focused—zero leaks, zero distractions, straight toward the Techies.',
    },
    {
      id: 'end_ch7_master_operation',
      num: 15,
      chapter: 7,
      rarity: 'heroic',
      title: 'Master of Operation Rockus',
      subtitle: 'Chapter 7 True Heroic Ending',
      hint: 'Finish Chapter 7 having recruited Iezen to the investigation (or uncovered Rockus’s slip-up clue!).',
      epilogue: 'With Iezen’s sharp mind on your side and Professor Rockus’s secret practically cracking open, Operation Rockus is poised for total breakthrough!',
    },
    {
      id: 'end_ch7_lone_detective',
      num: 16,
      chapter: 7,
      rarity: 'branch',
      title: 'Bold Path Without Iezen',
      subtitle: 'Chapter 7 Alternate Ending',
      hint: 'Complete Chapter 7 without recruiting Iezen to the investigation.',
      epilogue: 'You didn’t need Iezen to crack the mystery—armed with grit, loyal friends, and Tidal mastery, you’re taking on Professor Rockus on your own terms.',
    },
    {
      id: 'end_detour_overloaded',
      num: 17,
      chapter: 0,
      rarity: 'detour',
      title: 'Overloaded Current (Wrong Turn)',
      subtitle: 'Classic CYOA Bad Ending',
      hint: 'Push your Health or Confidence all the way to 0 during a dangerous moment.',
      epilogue: 'Every great Choose-Your-Own-Adventure book has a perilous wrong turn—keep your finger on the page and turn back to rewrite your fate!',
    },
    {
      id: 'end_pov_another_eyes',
      num: 18,
      chapter: 0,
      rarity: 'secret',
      title: 'Through Another’s Eyes',
      subtitle: 'POV Adventure Milestone',
      hint: 'Play through a chapter from another character’s POV (Torrence, Birkz, Weliem, Ylera, Iezen, or Custom).',
      epilogue: 'Stepping into another Natural’s shoes revealed hidden loyalties, secret thoughts, and new dimensions to the world of Nature.',
    },
  ];

  const ENDING_MAP = Object.fromEntries(ENDINGS_CATALOG.map((e) => [e.id, e]));

  // Map chapter numbers to root entry nodes for Flowchart graph building
  const CHAPTER_ROOTS = {
    1: 'start',
    2: 'ch2_start',
    3: 'ch3_start',
    4: 'ch4_start',
    5: 'ch5_start',
    6: 'ch6_start',
    7: 'ch7_start',
  };

  // ==========================================================================
  // 3. RUNTIME STATE & PERSISTENCE
  // ==========================================================================
  let boundGetState = null;
  let boundSetState = null;
  let boundSaveState = null;
  let boundApi = null;

  let undoStack = [];
  let autoMode = false;
  let skipMode = false;
  let autoTimer = null;
  let timedState = null;
  let activeJournalTab = 'flowchart';
  let activeFlowchartChapter = 1;
  let activeLogSubtab = 'transcript';
  let diceResolvePending = null;
  let reducedMotionQuery = null;

  function isReducedMotion() {
    if (!reducedMotionQuery && window.matchMedia) {
      reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    }
    return Boolean(reducedMotionQuery && reducedMotionQuery.matches);
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function loadPrefs() {
    try {
      const raw = localStorage.getItem(PREFS_KEY);
      if (raw) {
        const p = JSON.parse(raw);
        return {
          timedChoices: p.timedChoices === false ? false : true,
          skillCheckMode: p.skillCheckMode === 'dice' ? 'dice' : 'stat',
          ironman: Boolean(p.ironman),
        };
      }
    } catch (_) {}
    return { timedChoices: true, skillCheckMode: 'stat', ironman: false };
  }

  let prefs = loadPrefs();

  function savePrefs() {
    try { localStorage.setItem(PREFS_KEY, JSON.stringify(prefs)); } catch (_) {}
  }

  function defaultDiscovery() {
    return {
      visitedNodes: {},
      chosenKeys: {},
      endings: {},
      stats: { choicesMade: 0, rollsWon: 0, rollsLost: 0, rewinds: 0 },
    };
  }

  function loadDiscovery() {
    try {
      const raw = localStorage.getItem(DISCOVERY_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        const base = defaultDiscovery();
        return {
          visitedNodes: { ...base.visitedNodes, ...(parsed.visitedNodes || {}) },
          chosenKeys: { ...base.chosenKeys, ...(parsed.chosenKeys || {}) },
          endings: { ...base.endings, ...(parsed.endings || {}) },
          stats: { ...base.stats, ...(parsed.stats || {}) },
        };
      }
    } catch (_) {}
    return defaultDiscovery();
  }

  let discovery = loadDiscovery();

  function saveDiscovery() {
    try { localStorage.setItem(DISCOVERY_KEY, JSON.stringify(discovery)); } catch (_) {}
  }

  function loadBookmarks() {
    try {
      const raw = localStorage.getItem(BOOKMARKS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        const slots = Array.isArray(parsed.slots) ? parsed.slots.slice(0, BOOKMARK_SLOT_COUNT) : [];
        while (slots.length < BOOKMARK_SLOT_COUNT) slots.push(null);
        return { quick: parsed.quick || null, slots };
      }
    } catch (_) {}
    return { quick: null, slots: Array(BOOKMARK_SLOT_COUNT).fill(null) };
  }

  let bookmarks = loadBookmarks();

  function saveBookmarks() {
    try { localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(bookmarks)); } catch (_) {}
  }

  function getState() {
    return typeof boundGetState === 'function' ? boundGetState() : null;
  }

  function ensureStateFields(st) {
    const s = st || getState();
    if (!s) return null;
    if (!Array.isArray(s.inventory)) s.inventory = [];
    if (!Array.isArray(s.dialogueLog)) s.dialogueLog = [];
    if (!Array.isArray(s.consequenceLog)) s.consequenceLog = [];
    if (!s.moodBallUsedCh || typeof s.moodBallUsedCh !== 'object') s.moodBallUsedCh = {};
    if (!s.cyoaUnlockedEndings || typeof s.cyoaUnlockedEndings !== 'object') s.cyoaUnlockedEndings = {};
    return s;
  }

  function anyModalOpen() {
    const dialogs = document.querySelectorAll('dialog[open]');
    return dialogs.length > 0;
  }

  function announceStatus(msg) {
    if (!msg) return;
    const statusEl = document.getElementById('cyoa-toolbar-status');
    if (statusEl) statusEl.textContent = msg;
    const liveEl = document.getElementById('cyoa-live-region');
    if (typeof document.ariaNotify === 'function') {
      try {
        document.ariaNotify(msg);
        return;
      } catch (_) {}
    }
    if (liveEl) {
      liveEl.textContent = '';
      requestAnimationFrame(() => {
        liveEl.textContent = msg;
      });
    }
  }

  // ==========================================================================
  // 4. SATCHEL / INVENTORY MECHANICS
  // ==========================================================================
  function seedInventoryForChapter(chapterNum) {
    const s = ensureStateFields();
    if (!s) return;
    const seedIds = CHAPTER_ITEM_SEEDS[chapterNum] || [];
    s.inventory = [];
    for (const id of seedIds) {
      if (ITEM_CATALOG[id]) {
        s.inventory.push({ id, qty: 1, acquiredAt: Date.now() });
      }
    }
    updateToolbarUI();
  }

  function hasItem(itemId) {
    const s = ensureStateFields();
    if (!s || !itemId) return false;
    return s.inventory.some((entry) => entry && entry.id === itemId && (entry.qty || 1) > 0);
  }

  function getItemCount() {
    const s = ensureStateFields();
    if (!s) return 0;
    return s.inventory.reduce((sum, entry) => sum + Math.max(0, entry.qty || 0), 0);
  }

  function addItem(itemId, qty = 1, opts = {}) {
    const s = ensureStateFields();
    const def = ITEM_CATALOG[itemId];
    if (!s || !def) return false;
    if (Array.isArray(opts.replace)) {
      s.inventory = s.inventory.filter((e) => !opts.replace.includes(e.id));
    }
    const existing = s.inventory.find((e) => e.id === itemId);
    if (existing) {
      if (def.category === 'consumable') {
        existing.qty = Math.min(9, (existing.qty || 1) + qty);
      } else {
        return false; // unique relic/key already owned
      }
    } else {
      s.inventory.push({ id: itemId, qty: Math.max(1, qty), acquiredAt: Date.now() });
    }
    if (!opts.silent) {
      pushConsequence(`Added to Satchel: ${def.shortName}`, 'item', def.bonusText);
    }
    updateToolbarUI();
    if (typeof boundSaveState === 'function') boundSaveState();
    return true;
  }

  function consumeItem(itemId, qty = 1) {
    const s = ensureStateFields();
    if (!s) return false;
    const idx = s.inventory.findIndex((e) => e.id === itemId);
    if (idx === -1) return false;
    const cur = s.inventory[idx].qty || 1;
    if (cur <= qty) {
      s.inventory.splice(idx, 1);
    } else {
      s.inventory[idx].qty = cur - qty;
    }
    updateToolbarUI();
    if (typeof boundSaveState === 'function') boundSaveState();
    return true;
  }

  function useItemFromSatchel(itemId) {
    const s = ensureStateFields();
    const def = ITEM_CATALOG[itemId];
    if (!s || !def || !hasItem(itemId)) return;

    if (itemId === 'mood_ball') {
      const ch = s.chapter || 1;
      if (s.moodBallUsedCh[ch]) {
        announceStatus('Mood Ball already focused once this chapter.');
        return;
      }
      s.moodBallUsedCh[ch] = true;
      s.mood = 'relaxed';
      if (boundApi && boundApi.applyVitalsDelta) boundApi.applyVitalsDelta(0, 10);
      if (window.ArcadeAudio) window.ArcadeAudio.sparkle();
      pushConsequence('Mood Ball calmed your mind (+10 ★ Confidence)', 'item', `Used in Chapter ${ch}`);
      if (typeof boundSaveState === 'function') boundSaveState();
      renderJournalTab('inventory');
      return;
    }

    if (def.category === 'consumable' && def.useEffect) {
      consumeItem(itemId, 1);
      if (def.useEffect.mood) s.mood = def.useEffect.mood;
      if (boundApi && boundApi.applyVitalsDelta) {
        boundApi.applyVitalsDelta(def.useEffect.health || 0, def.useEffect.confidence || 0);
      }
      if (window.ArcadeAudio) window.ArcadeAudio.chime();
      pushConsequence(def.useEffect.msg, 'item', `Used ${def.shortName}`);
      if (typeof boundSaveState === 'function') boundSaveState();
      renderJournalTab('inventory');
      return;
    }

    if (itemId === 'crystal_bird' && boundApi && boundApi.openBirdModal) {
      const modal = document.getElementById('cyoa-journal-modal');
      if (modal && modal.open) modal.close();
      boundApi.openBirdModal('achievements');
    }
  }

  function getItemRollBonus(statId, preferredItemId = null) {
    const s = ensureStateFields();
    if (!s) return { bonus: 0, item: null };
    if (preferredItemId && hasItem(preferredItemId) && ITEM_CATALOG[preferredItemId]) {
      return { bonus: 2, item: ITEM_CATALOG[preferredItemId] };
    }
    let totalBonus = 0;
    let firstItem = null;
    for (const entry of s.inventory) {
      const def = ITEM_CATALOG[entry.id];
      if (def && def.passiveStats && def.passiveStats[statId]) {
        totalBonus += def.passiveStats[statId];
        if (!firstItem) firstItem = def;
      }
    }
    return { bonus: totalBonus, item: firstItem };
  }

  // ==========================================================================
  // 5. STAT CHECKS & OPAL FATE DICE ROLLS
  // ==========================================================================
  const STAT_META = {
    compassion: { label: 'Compassion', icon: '💛', color: '#fb7185' },
    loyalty: { label: 'Loyalty', icon: '🛡️', color: '#10b981' },
    honesty: { label: 'Honesty', icon: '💎', color: '#38bdf8' },
    courage: { label: 'Courage', icon: '🔥', color: '#f59e0b' },
    charm: { label: 'Charm', icon: '✨', color: '#c084fc' },
    patience: { label: 'Patience', icon: '🌊', color: '#6366f1' },
    confidence: { label: 'Confidence', icon: '★', color: '#38bdf8' },
    health: { label: 'Health', icon: '♥', color: '#4ade80' },
  };

  function getStatValue(statId) {
    const s = getState();
    if (!s) return 5;
    if (statId === 'confidence') return Math.round(s.confidence ?? 75);
    if (statId === 'health') return Math.round(s.health ?? 100);
    if (window.PersonalitySystem && typeof window.PersonalitySystem.getPoints === 'function') {
      const povId = (boundApi && boundApi.getActivePovId) ? boundApi.getActivePovId() : (s.povId || 'lea');
      const pts = window.PersonalitySystem.getPoints(povId);
      if (pts && typeof pts[statId] === 'number') return pts[statId];
    }
    return 5;
  }

  function evaluateStatReq(statReq) {
    if (!statReq) return { met: true };
    const statId = statReq.stat;
    const minVal = Number(statReq.min || 6);
    const meta = STAT_META[statId] || { label: statId, icon: '✦', color: '#7dd3fc' };
    const baseVal = getStatValue(statId);
    const relic = getItemRollBonus(statId, statReq.itemBonus);
    const effective = baseVal + (statId === 'confidence' || statId === 'health' ? 0 : relic.bonus);
    return {
      met: effective >= minVal,
      current: effective,
      baseVal,
      relicBonus: relic.bonus,
      relicItem: relic.item,
      required: minVal,
      statId,
      meta,
    };
  }

  function computeSkillCheckOdds(skillCheck) {
    const statId = skillCheck.stat || 'courage';
    const dc = Number(skillCheck.dc || 12);
    const meta = STAT_META[statId] || { label: statId, icon: '🎲', color: '#7dd3fc' };
    const statVal = getStatValue(statId);
    const relic = getItemRollBonus(statId, skillCheck.itemBonus);
    const totalBonus = statVal + relic.bonus;

    if (prefs.skillCheckMode === 'stat') {
      // Deterministic Choice-of-Games mode: pass if totalBonus >= (dc - 7)
      const needed = Math.max(1, dc - 7);
      const passes = totalBonus >= needed;
      return {
        mode: 'stat',
        pct: passes ? 100 : 0,
        passesDeterministic: passes,
        neededStat: needed,
        dc,
        statVal,
        relicBonus: relic.bonus,
        relicItem: relic.item,
        totalBonus,
        meta,
        tier: passes ? 'high' : 'low',
      };
    }

    // Exact 2d6 probability (36 equally likely pairs)
    let successes = 0;
    for (let d1 = 1; d1 <= 6; d1++) {
      for (let d2 = 1; d2 <= 6; d2++) {
        if ((d1 === 6 && d2 === 6) || (!(d1 === 1 && d2 === 1) && d1 + d2 + totalBonus >= dc)) {
          successes += 1;
        }
      }
    }
    const pct = Math.round((successes / 36) * 100);
    const tier = pct >= 72 ? 'high' : pct >= 45 ? 'mid' : 'low';
    return {
      mode: 'dice',
      pct,
      dc,
      statVal,
      relicBonus: relic.bonus,
      relicItem: relic.item,
      totalBonus,
      meta,
      tier,
    };
  }

  function runSkillCheck(skillCheck, choice, onComplete) {
    cancelTimedChoice();
    const odds = computeSkillCheckOdds(skillCheck);
    const overlay = document.getElementById('cyoa-dice-overlay');

    // Pure-Stat deterministic mode (no RNG)
    if (odds.mode === 'stat') {
      const passed = odds.passesDeterministic;
      if (passed) {
        discovery.stats.rollsWon += 1;
        if (window.ArcadeAudio) window.ArcadeAudio.sparkle();
      } else {
        discovery.stats.rollsLost += 1;
        if (window.ArcadeAudio) window.ArcadeAudio.fail();
      }
      saveDiscovery();
      recordChoiceMade(
        `${choice.label} [${odds.meta.label} ${odds.totalBonus}/${odds.neededStat} → ${passed ? 'PASS' : 'FAIL'}]`,
        getState() ? getState().nodeId : '',
        passed ? 'roll-pass' : 'roll-fail'
      );
      if (onComplete) onComplete({ passed, isCrit: false, total: odds.totalBonus, dc: odds.neededStat, mode: 'stat' });
      return;
    }

    // Classic CYOA 2d6 Opal Fate Roll
    const d1 = Math.floor(Math.random() * 6) + 1;
    const d2 = Math.floor(Math.random() * 6) + 1;
    const isCrit = d1 === 6 && d2 === 6;
    const isNatTwo = d1 === 1 && d2 === 1;
    const total = d1 + d2 + odds.totalBonus;
    const passed = isCrit || (!isNatTwo && total >= odds.dc);

    if (passed) discovery.stats.rollsWon += 1;
    else discovery.stats.rollsLost += 1;
    saveDiscovery();

    if (!overlay) {
      if (onComplete) onComplete({ passed, isCrit, total, d1, d2, dc: odds.dc, mode: 'dice' });
      return;
    }

    const titleEl = document.getElementById('cyoa-dice-title');
    const dcEl = document.getElementById('cyoa-dice-dc');
    const die1El = document.getElementById('cyoa-die-1');
    const die2El = document.getElementById('cyoa-die-2');
    const mathEl = document.getElementById('cyoa-dice-math');
    const resultEl = document.getElementById('cyoa-dice-result');
    const continueBtn = document.getElementById('btn-cyoa-dice-continue');

    if (titleEl) titleEl.textContent = `${odds.meta.icon} TESTING YOUR ${odds.meta.label.toUpperCase()}`;
    if (dcEl) {
      const boostTxt = odds.relicBonus > 0 && odds.relicItem
        ? ` • Boosted by ${odds.relicItem.shortName}`
        : '';
      dcEl.textContent = `${odds.pct}% chance to succeed${boostTxt}`;
    }
    if (resultEl) {
      resultEl.textContent = 'Seeing how it goes…';
      resultEl.className = 'cyoa-dice-result rolling';
    }
    if (mathEl) {
      mathEl.textContent = `Your ${odds.meta.label} (${odds.statVal}/10) guides this move`;
    }
    if (continueBtn) continueBtn.classList.add('hidden');
    overlay.classList.remove('hidden');

    if (window.ArcadeAudio) window.ArcadeAudio.dice();

    let settled = false;
    cancelDiceRoll();

    const finalizeRoll = () => {
      if (settled) return;
      settled = true;
      if (activeRollInterval) { clearInterval(activeRollInterval); activeRollInterval = null; }
      if (die1El) { die1El.textContent = String(d1); die1El.classList.remove('tumbling'); }
      if (die2El) { die2El.textContent = String(d2); die2El.classList.remove('tumbling'); }
      if (mathEl) {
        if (isCrit) {
          mathEl.textContent = `Double sixes! Your ${odds.meta.label} shined brightly!`;
        } else if (passed) {
          mathEl.textContent = `Your ${odds.meta.label}${odds.relicItem ? ` & ${odds.relicItem.shortName}` : ''} came through!`;
        } else {
          mathEl.textContent = `Tough break — higher ${odds.meta.label} improves your odds!`;
        }
      }
      if (resultEl) {
        if (isCrit) {
          resultEl.textContent = '🌟 AMAZING SUCCESS!';
          resultEl.className = 'cyoa-dice-result crit';
          if (window.ArcadeAudio) window.ArcadeAudio.fanfare();
        } else if (passed) {
          resultEl.textContent = '✓ IT WORKED!';
          resultEl.className = 'cyoa-dice-result pass';
          if (window.ArcadeAudio) window.ArcadeAudio.sparkle();
        } else {
          resultEl.textContent = '✕ OH NO — IT SLIPPED!';
          resultEl.className = 'cyoa-dice-result fail';
          if (window.ArcadeAudio) window.ArcadeAudio.fail();
        }
      }
      if (continueBtn) {
        continueBtn.classList.remove('hidden');
        continueBtn.focus();
      }
      recordChoiceMade(
        `${choice.label} (${odds.meta.label} check: ${isCrit ? 'Amazing Success!' : passed ? 'It worked!' : 'Didn’t work'})`,
        getState() ? getState().nodeId : '',
        passed ? 'roll-pass' : 'roll-fail'
      );
      pushConsequence(
        isCrit
          ? `🌟 Amazing ${odds.meta.label} success!`
          : passed
            ? `✓ Your ${odds.meta.label} paid off!`
            : `✕ That risky ${odds.meta.label} move slipped!`,
        passed ? 'success' : 'warning'
      );
    };

    const finishAndClose = () => {
      if (!settled) {
        finalizeRoll();
        return;
      }
      overlay.classList.add('hidden');
      diceResolvePending = null;
      if (onComplete) onComplete({ passed, isCrit, total, d1, d2, dc: odds.dc, mode: 'dice' });
    };

    diceResolvePending = finishAndClose;

    if (isReducedMotion()) {
      finalizeRoll();
    } else {
      if (die1El) die1El.classList.add('tumbling');
      if (die2El) die2El.classList.add('tumbling');
      let ticks = 0;
      activeRollInterval = setInterval(() => {
        ticks += 1;
        if (die1El) die1El.textContent = String((Math.floor(Math.random() * 6) + 1));
        if (die2El) die2El.textContent = String((Math.floor(Math.random() * 6) + 1));
        if (ticks >= 10) finalizeRoll();
      }, 60);
    }
  }

  let activeRollInterval = null;
  function cancelDiceRoll() {
    if (activeRollInterval) {
      clearInterval(activeRollInterval);
      activeRollInterval = null;
    }
    diceResolvePending = null;
    const diceOv = document.getElementById('cyoa-dice-overlay');
    if (diceOv) diceOv.classList.add('hidden');
  }

  // ==========================================================================
  // 6. TIMED CRISIS DECISIONS
  // ==========================================================================
  function cancelTimedChoice() {
    if (timedState && timedState.rafId) {
      cancelAnimationFrame(timedState.rafId);
    }
    timedState = null;
    const bar = document.getElementById('cyoa-timed-bar');
    if (bar) {
      bar.classList.add('hidden');
      bar.classList.remove('urgent', 'paused');
    }
  }

  function startTimedChoice(timedSpec, onTimeout) {
    cancelTimedChoice();
    if (!timedSpec || !timedSpec.seconds) return;
    const bar = document.getElementById('cyoa-timed-bar');
    const fill = document.getElementById('cyoa-timed-fill');
    const label = document.getElementById('cyoa-timed-label');
    if (!bar || !fill || !label) return;

    if (!prefs.timedChoices) {
      // Keep the screen completely calm and unhurried when Timed Pressure is OFF!
      bar.classList.add('hidden');
      return;
    }

    const totalMs = Math.max(4, Number(timedSpec.seconds)) * 1000;
    timedState = {
      totalMs,
      remainingMs: totalMs,
      lastTs: performance.now(),
      lastWholeSec: Math.ceil(totalMs / 1000),
      prompt: timedSpec.prompt || 'DECIDE FAST!',
      onTimeout,
      rafId: null,
    };

    bar.classList.remove('hidden', 'paused', 'urgent');
    fill.style.width = '100%';
    label.textContent = `${timedState.prompt} — ${timedState.lastWholeSec}s`;

    const tick = (now) => {
      if (!timedState) return;
      const dt = Math.min(250, Math.max(0, now - timedState.lastTs));
      timedState.lastTs = now;

      // Pause cleanly whenever any modal is open, tab is hidden, or dice roll is open
      const diceOpen = document.getElementById('cyoa-dice-overlay') && !document.getElementById('cyoa-dice-overlay').classList.contains('hidden');
      if (anyModalOpen() || document.hidden || diceOpen) {
        bar.classList.add('paused');
        timedState.rafId = requestAnimationFrame(tick);
        return;
      }
      bar.classList.remove('paused');

      timedState.remainingMs = Math.max(0, timedState.remainingMs - dt);
      const ratio = timedState.remainingMs / timedState.totalMs;
      const wholeSec = Math.ceil(timedState.remainingMs / 1000);
      fill.style.width = `${(ratio * 100).toFixed(1)}%`;

      if (wholeSec !== timedState.lastWholeSec) {
        timedState.lastWholeSec = wholeSec;
        label.textContent = `${timedState.prompt} — ${wholeSec}s`;
        if (wholeSec <= 4 && wholeSec > 0) {
          bar.classList.add('urgent');
          if (window.ArcadeAudio) window.ArcadeAudio.tick();
        }
      }

      if (timedState.remainingMs <= 0) {
        const cb = timedState.onTimeout;
        cancelTimedChoice();
        pushConsequence('Time ran out — you hesitated in the moment.', 'warning');
        if (typeof cb === 'function') cb();
        return;
      }

      timedState.rafId = requestAnimationFrame(tick);
    };

    timedState.rafId = requestAnimationFrame(tick);
  }

  // ==========================================================================
  // 7. UNDO / REWIND ("TURN BACK THE PAGE")
  // ==========================================================================
  function cloneStateSafe(st) {
    if (!st) return null;
    try {
      const copy = JSON.parse(JSON.stringify(st));
      // Keep undo snapshots nimble by trimming log arrays inside older snapshots
      if (Array.isArray(copy.dialogueLog) && copy.dialogueLog.length > 45) {
        copy.dialogueLog = copy.dialogueLog.slice(-45);
      }
      return copy;
    } catch (_) {
      return null;
    }
  }

  function pushUndoSnapshot(choiceLabel = null) {
    const s = getState();
    if (!s || !s.nodeId) return;
    const snap = cloneStateSafe(s);
    if (!snap) return;
    const top = undoStack[undoStack.length - 1];
    if (top && top.nodeId === s.nodeId && !choiceLabel) return;
    undoStack.push({
      nodeId: s.nodeId,
      lineIdx: s.lineIdx || 0,
      locationLabel: s.locationLabel || 'NATURE',
      chapter: s.chapter || 1,
      choiceLabel,
      state: snap,
    });
    if (undoStack.length > MAX_UNDO_STEPS) undoStack.shift();
    updateToolbarUI();
  }

  function canUndo() {
    return !prefs.ironman && undoStack.length > 0;
  }

  function undoLastStep() {
    if (prefs.ironman) {
      announceStatus('Ironman Mode is ON — choices cannot be undone.');
      pushConsequence('⚔️ Ironman Mode active: Rewind is disabled', 'warning');
      return false;
    }
    if (undoStack.length === 0) {
      announceStatus('Nothing to rewind yet.');
      return false;
    }
    stopAutoAndSkip();
    cancelTimedChoice();
    cancelDiceRoll();
    const prev = undoStack.pop();
    if (!prev || !prev.state || typeof boundSetState !== 'function') return false;

    const restored = cloneStateSafe(prev.state);
    if (window.WardrobeSystem && window.WardrobeSystem.setSelectedChar) {
      window.WardrobeSystem.setSelectedChar(restored.povId || 'lea');
    }
    boundSetState(restored);
    discovery.stats.rewinds += 1;
    saveDiscovery();
    if (window.ArcadeAudio) window.ArcadeAudio.pageTurn();

    // Close Game Over modal if rewinding from a Bad Ending!
    const goMod = document.getElementById('gameover-modal');
    if (goMod && goMod.open) goMod.close();

    if (boundApi && boundApi.goToNode) {
      boundApi.goToNode(prev.nodeId, { isResume: true, restoreLineIdx: prev.lineIdx || 0, skipUndoPush: true });
    }
    if (typeof boundSaveState === 'function') boundSaveState();
    pushConsequence(`↶ Turned back the page → ${prev.locationLabel}`, 'info');
    announceStatus(`Rewound to ${prev.locationLabel}`);
    updateToolbarUI();
    return true;
  }

  function clearUndoStack() {
    undoStack = [];
    updateToolbarUI();
  }

  // ==========================================================================
  // 8. AUTO-ADVANCE & SKIP PREVIOUSLY-READ TEXT
  // ==========================================================================
  function clearAutoTimer() {
    if (autoTimer !== null) {
      clearTimeout(autoTimer);
      autoTimer = null;
    }
  }

  function stopAutoAndSkip() {
    clearAutoTimer();
    const changed = autoMode || skipMode;
    autoMode = false;
    skipMode = false;
    if (changed) updateToolbarUI();
  }

  function toggleAuto() {
    if (autoMode) {
      autoMode = false;
      clearAutoTimer();
      announceStatus('Auto-advance off');
    } else {
      skipMode = false;
      autoMode = true;
      announceStatus('Auto-advance on');
      scheduleAutoOrSkipIfReady();
    }
    updateToolbarUI();
  }

  function toggleSkip() {
    if (skipMode) {
      skipMode = false;
      clearAutoTimer();
      announceStatus('Skip read text off');
    } else {
      autoMode = false;
      skipMode = true;
      announceStatus('Skipping previously read text');
      scheduleAutoOrSkipIfReady();
    }
    updateToolbarUI();
  }

  function scheduleAutoOrSkipIfReady() {
    clearAutoTimer();
    if (!autoMode && !skipMode) return;
    if (anyModalOpen()) return;
    const titleOv = document.getElementById('title-overlay');
    if (titleOv && !titleOv.classList.contains('hidden')) return;
    const s = getState();
    const node = s && window.STORY_CH1 && window.STORY_CH1[s.nodeId];
    if (!node) return;
    const hasChoices = Array.isArray(node.choices) && node.choices.length > 0;
    const hasMoreLines = boundApi && boundApi.hasMoreLines ? boundApi.hasMoreLines() : false;

    if (!hasMoreLines && hasChoices) {
      // Stop cleanly at decisions!
      if (skipMode) {
        skipMode = false;
        updateToolbarUI();
        announceStatus('Stopped at story choice');
      }
      return;
    }

    if (skipMode) {
      const wasPreviouslyVisited = Boolean(discovery.visitedNodes[s.nodeId] && discovery.visitedNodes[s.nodeId] > 1);
      if (!wasPreviouslyVisited) {
        skipMode = false;
        updateToolbarUI();
        pushConsequence('⏩ Reached unread story — Skip paused', 'info');
        return;
      }
      autoTimer = setTimeout(() => {
        if (skipMode && !anyModalOpen() && boundApi && boundApi.advanceDialogue) {
          boundApi.advanceDialogue();
        }
      }, 105);
      return;
    }

    if (autoMode) {
      const textEl = document.getElementById('dialogue-text');
      const len = textEl ? (textEl.textContent || '').length : 60;
      const delay = Math.max(1300, Math.min(4200, 900 + len * 32));
      autoTimer = setTimeout(() => {
        if (autoMode && !anyModalOpen() && boundApi && boundApi.advanceDialogue) {
          boundApi.advanceDialogue();
        }
      }, delay);
    }
  }

  // ==========================================================================
  // 9. "WILL REMEMBER THAT" CONSEQUENCE FEED & STORY LOG
  // ==========================================================================
  function recordDialogueLine(speakerLabel, text, mood, locationLabel, chapter) {
    const s = ensureStateFields();
    if (!s || !text) return;
    const last = s.dialogueLog[s.dialogueLog.length - 1];
    if (last && last.type === 'line' && last.text === text && last.speaker === speakerLabel) return;
    s.dialogueLog.push({
      type: 'line',
      speaker: speakerLabel || 'NARRATOR',
      text,
      mood: mood || s.mood || 'relaxed',
      location: locationLabel || s.locationLabel || 'NATURE',
      chapter: chapter || s.chapter || 1,
      ts: Date.now(),
    });
    if (s.dialogueLog.length > MAX_LOG_ENTRIES) {
      s.dialogueLog.splice(0, s.dialogueLog.length - MAX_LOG_ENTRIES);
    }
  }

  function recordChoiceMade(choiceLabel, nodeId, kind = 'choice') {
    const s = ensureStateFields();
    if (!s || !choiceLabel) return;
    s.dialogueLog.push({
      type: 'choice',
      kind,
      text: choiceLabel,
      nodeId: nodeId || s.nodeId,
      location: s.locationLabel || 'NATURE',
      chapter: s.chapter || 1,
      ts: Date.now(),
    });
    if (s.dialogueLog.length > MAX_LOG_ENTRIES) {
      s.dialogueLog.splice(0, s.dialogueLog.length - MAX_LOG_ENTRIES);
    }
  }

  function pushConsequence(text, kind = 'memory', detail = '') {
    if (!text) return;
    const s = ensureStateFields();
    if (s) {
      s.consequenceLog.push({
        text,
        kind,
        detail: detail || '',
        chapter: s.chapter || 1,
        location: s.locationLabel || 'NATURE',
        nodeId: s.nodeId || '',
        ts: Date.now(),
      });
      if (s.consequenceLog.length > MAX_CONSEQUENCE_LOG) {
        s.consequenceLog.splice(0, s.consequenceLog.length - MAX_CONSEQUENCE_LOG);
      }
    }

    // Per Modern Web Guidance: suppress floating banners while a modal dialog is open
    if (anyModalOpen()) return;
    const stack = document.getElementById('cyoa-consequence-stack');
    if (!stack) return;

    const item = document.createElement('div');
    item.className = `cyoa-consequence-card kind-${kind}`;
    item.innerHTML = `<span class="cyoa-cons-text">${escapeHtml(text)}</span>${detail ? `<small class="cyoa-cons-detail">${escapeHtml(detail)}</small>` : ''}`;
    stack.appendChild(item);

    // Cap visible banners to 2 at once so the scene stays calm and uncluttered
    while (stack.children.length > 2) {
      stack.firstElementChild.remove();
    }

    announceStatus(text);

    const dismissMs = kind === 'ending' ? 4800 : 3400;
    setTimeout(() => {
      item.classList.add('leaving');
      setTimeout(() => {
        if (item.parentNode) item.remove();
      }, isReducedMotion() ? 20 : 280);
    }, dismissMs);
  }

  function analyzeChoiceConsequences(choice, nodeId) {
    if (!choice) return;
    // Mark choice as explored persistently across runs!
    const cKey = `${nodeId || ''}|${choice.label || ''}`;
    discovery.chosenKeys[cKey] = true;
    discovery.stats.choicesMade += 1;
    saveDiscovery();

    // Quiet memory & consequence notes
    if (choice.rememberBy) {
      pushConsequence(`${choice.rememberBy} will remember that.`, 'memory', choice.rememberNote || '');
    }

    // Check relationship shifts
    const loveMap = choice.boyLove || choice.love || {};
    for (const [charId, delta] of Object.entries(loveMap)) {
      if (Math.abs(delta) >= 5 && window.CHARACTERS && window.CHARACTERS[charId]) {
        const shortN = window.CHARACTERS[charId].name.split(' ')[0];
        if (!choice.rememberBy) {
          pushConsequence(
            delta > 0
              ? `${shortN} appreciated that.`
              : `${shortN} noticed that.`,
            delta > 0 ? 'memory' : 'warning'
          );
        }
        break;
      }
    }

    // Show vitals change only when it's a big shift (6+ points) so minor choices stay calm
    if ((choice.health && Math.abs(choice.health) >= 6) || (choice.confidence && Math.abs(choice.confidence) >= 6)) {
      const parts = [];
      if (choice.health) parts.push(`Health ${choice.health > 0 ? '+' : ''}${choice.health}`);
      if (choice.confidence) parts.push(`Confidence ${choice.confidence > 0 ? '+' : ''}${choice.confidence}`);
      pushConsequence(parts.join(' · '), (choice.health < 0 || choice.confidence < 0) ? 'warning' : 'success');
    }

    // Item grant / consumption attached to choice
    if (choice.grantItem) addItem(choice.grantItem, 1);
    if (choice.consumeItem) {
      const def = ITEM_CATALOG[choice.consumeItem];
      if (consumeItem(choice.consumeItem, 1) && def) {
        pushConsequence(`Used ${def.shortName}`, 'item');
      }
    }
    if (choice.unlockEnding) unlockEnding(choice.unlockEnding);
  }

  // ==========================================================================
  // 10. ENDINGS CODEX & CHAPTER RECAP
  // ==========================================================================
  function unlockEnding(endingId, opts = {}) {
    const def = ENDING_MAP[endingId];
    if (!def) return false;
    const s = ensureStateFields();
    const isFirstTime = !discovery.endings[endingId];
    discovery.endings[endingId] = { unlockedAt: Date.now(), count: ((discovery.endings[endingId] && discovery.endings[endingId].count) || 0) + 1 };
    saveDiscovery();
    if (s) s.cyoaUnlockedEndings[endingId] = true;

    if (isFirstTime && !opts.silent) {
      const numStr = String(def.num).padStart(2, '0');
      pushConsequence(`🏆 ENDING #${numStr} UNLOCKED: ${def.title}`, 'ending', def.subtitle);
      if (window.ArcadeAudio) window.ArcadeAudio.fanfare();
    }
    updateToolbarUI();
    return isFirstTime;
  }

  function evaluateNodeTriggers(nodeId, node, isResume = false) {
    if (!nodeId || !node) return;
    const s = ensureStateFields();

    // Track visited node count persistently (1 = first time, 2+ = seen in replay -> enables Skip Read!)
    discovery.visitedNodes[nodeId] = (discovery.visitedNodes[nodeId] || 0) + 1;
    saveDiscovery();

    // Auto-collect canonical items for this node
    if (!isResume && NODE_ITEM_GRANTS[nodeId]) {
      NODE_ITEM_GRANTS[nodeId].forEach((grant) => {
        addItem(grant.id, grant.qty || 1, { replace: grant.replace });
      });
    }
    if (!isResume && node.grantItem) {
      addItem(node.grantItem, 1);
    }

    // Check Ending triggers!
    if (node.endingId) unlockEnding(node.endingId);
    if (nodeId === 'chapter1_finale') unlockEnding('end_ch1_opal_awakens');
    if (nodeId === 'rokunze_opal_shatter' || (s && s.flags && s.flags.rokunzeMastered)) unlockEnding('end_ch1_unbroken');
    if (s && s.flags && s.flags.indeProphecyClue) unlockEnding('end_ch1_prophecy');
    if (nodeId === 'ch2_lunch_finale') unlockEnding('end_ch2_infirmary');
    if (nodeId === 'ch2_triumph_end_torrence' || nodeId === 'ch2_triumph_end_birkz' || nodeId === 'ch2_triumph_end_all') {
      unlockEnding('end_ch2_synergy_mastery');
    }
    if (s && s.flags && s.flags.iezenEarlyTruce) unlockEnding('end_ch2_storm_truce');
    if (nodeId === 'ch3_finale') unlockEnding('end_ch3_petals');
    if (s && s.flags && s.flags.woodsGravitySync) unlockEnding('end_ch3_gravity_sync');
    if (nodeId === 'ch4_goodnight') unlockEnding('end_ch4_mothers_truth');
    if (s && s.flags && s.flags.lezelDeepTrust) unlockEnding('end_ch4_healed_grief');
    if (nodeId === 'ch5_end_torrence_only' || nodeId === 'ch5_end_torrence_both' || nodeId === 'ch5_end_friendly') {
      if (s && s.flags && s.flags.weliemRefused) unlockEnding('end_ch5_cold_shoulder');
      else unlockEnding('end_ch5_woods_secret');
    }
    if (nodeId === 'ch5_birkz_catches_up') {
      if (s) s.flags = { ...(s.flags || {}), weliemRefused: true };
      unlockEnding('end_ch5_cold_shoulder');
    }
    if (nodeId === 'ch6_tight_circle') unlockEnding('end_ch6_tight_circle');
    if (nodeId === 'ch6_finale') {
      if (s && s.flags && s.flags.ch6TightCircle) unlockEnding('end_ch6_tight_circle');
      else unlockEnding('end_ch6_team_jezzy');
    }
    if (nodeId === 'ch7_finale') {
      const recruitedIezen = Boolean(s && s.flags && (s.flags.iezenJoinedInvestigation || s.flags.iezenJoined || s.flags.rockusSlipClue || Number(s.flags.ch7IezenPts || 0) >= 7));
      if (recruitedIezen) unlockEnding('end_ch7_master_operation');
      else unlockEnding('end_ch7_lone_detective');
    }
    if (node.pov && node.pov !== 'lea' && /finale|end|climax|shadow_oath|_ch6_team/i.test(nodeId)) {
      unlockEnding('end_pov_another_eyes');
    }

    // Active flowchart defaults to current chapter
    if (node.chapter && node.chapter >= 1 && node.chapter <= 7) {
      activeFlowchartChapter = node.chapter;
    }
    updateToolbarUI();
  }

  function isChapterFinaleNode(nodeId) {
    return /^(chapter1_finale|ch2_triumph_end_|ch2_lunch_finale|ch3_finale|ch4_goodnight|ch5_end_|ch6_finale|ch7_finale)/.test(nodeId || '');
  }

  function buildChapterRecapHtml(nodeId) {
    const s = ensureStateFields();
    if (!s || !isChapterFinaleNode(nodeId)) return '';
    const ch = s.chapter || 1;
    const stats = getChapterDiscoveryStats(ch);
    const chDecisions = (s.consequenceLog || []).filter((c) => c.chapter === ch).slice(-4);
    const unlockedCount = Object.keys(discovery.endings || {}).length;
    const arch = (window.PersonalitySystem && window.PersonalitySystem.getArchetype)
      ? window.PersonalitySystem.getArchetype((boundApi && boundApi.getActivePovId) ? boundApi.getActivePovId() : 'lea')
      : { title: 'The Opal' };

    const decList = chDecisions.length
      ? chDecisions.map((d) => `<li>${escapeHtml(d.text)}</li>`).join('')
      : '<li>Completed the chapter’s main story path.</li>';

    return `
      <div class="cyoa-recap-banner" id="cyoa-recap-banner">
        <div class="cyoa-recap-head">
          <span class="cyoa-recap-kicker">✦ CHAPTER ${ch} COMPLETE!</span>
          <span class="cyoa-recap-pill">🏆 ${unlockedCount} of ${ENDINGS_CATALOG.length} Endings Found</span>
        </div>
        <div class="cyoa-recap-meta">
          <span><strong>Your Style:</strong> ${escapeHtml(arch.title || 'The Opal')}</span>
          <span><strong>Chapter Explored:</strong> ${stats.pct}%</span>
        </div>
        <ul class="cyoa-recap-list">${decList}</ul>
        <div class="cyoa-recap-actions">
          <button type="button" class="cyoa-mini-btn" data-cyoa-open="flowchart">🗺️ Replay a Choice</button>
          <button type="button" class="cyoa-mini-btn" data-cyoa-open="endings">🏆 View Endings</button>
          <button type="button" class="cyoa-mini-btn" data-cyoa-open="bookmarks">🔖 Save Progress</button>
        </div>
      </div>
    `;
  }

  // ==========================================================================
  // 11. DYNAMIC BRANCHING FLOWCHART GRAPH BUILDER
  // ==========================================================================
  function isTempNodeId(id) {
    return !id || /^(crush_date_|crush_interlude_|rom_scene_|dance_|walkin_|sw_walkin_|mend_|ex_apol_|momdad_|awk_|enemy_mean_|secret_dd_|rival_fight_|spont_boy_|boys_fight_|too_rom_|boy_date_ask_|dress_shop_|locker_snog_|fam_|pers_)/.test(id);
  }

  function extractOutEdges(node) {
    if (!node) return [];
    const edges = [];
    const seen = new Set();
    const pushEdge = (to, label, kind = 'next') => {
      if (!to || isTempNodeId(to) || seen.has(`${to}|${label}`)) return;
      seen.add(`${to}|${label}`);
      edges.push({ to, label, kind });
    };
    if (typeof node.next === 'string') pushEdge(node.next, '', 'next');
    if (Array.isArray(node.nextIf)) {
      node.nextIf.forEach((r) => { if (r && r.next) pushEdge(r.next, r.flag || 'Branch', 'branch'); });
    }
    if (node.nextByLoveChart) {
      Object.entries(node.nextByLoveChart).forEach(([k, v]) => {
        if (typeof v === 'string') pushEdge(v, k.replace(/_/g, ' '), 'branch');
      });
    }
    if (node.nextByFlagPoints) {
      if (node.nextByFlagPoints.pass) pushEdge(node.nextByFlagPoints.pass, 'Pass', 'pass');
      if (node.nextByFlagPoints.fail) pushEdge(node.nextByFlagPoints.fail, 'Fail', 'fail');
    }
    if (Array.isArray(node.choices)) {
      node.choices.forEach((c) => {
        if (!c) return;
        const shortLbl = (c.label || '').slice(0, 44);
        if (typeof c.next === 'string') pushEdge(c.next, shortLbl, c.major ? 'major' : 'choice');
        if (c.skillCheck) {
          if (c.skillCheck.passNext) pushEdge(c.skillCheck.passNext, `${shortLbl} (Pass)`, 'pass');
          if (c.skillCheck.failNext) pushEdge(c.skillCheck.failNext, `${shortLbl} (Fail)`, 'fail');
        }
        if (Array.isArray(c.nextIf)) {
          c.nextIf.forEach((r) => { if (r && r.next) pushEdge(r.next, shortLbl, 'branch'); });
        }
      });
    }
    return edges;
  }

  function buildChapterGraph(chapterNum) {
    const story = window.STORY_CH1 || {};
    const rootId = CHAPTER_ROOTS[chapterNum];
    if (!rootId || !story[rootId]) {
      return { nodes: [], total: 0, visited: 0, pct: 0, missingModule: true };
    }
    const visitedInGraph = new Map(); // nodeId -> { id, depth, node, edges, parents }
    const queue = [{ id: rootId, depth: 0 }];
    visitedInGraph.set(rootId, { id: rootId, depth: 0, node: story[rootId], edges: [], parents: [] });

    while (queue.length > 0 && visitedInGraph.size < 140) {
      const cur = queue.shift();
      const entry = visitedInGraph.get(cur.id);
      const rawEdges = extractOutEdges(entry.node);
      for (const e of rawEdges) {
        const target = story[e.to];
        if (!target) continue;
        const targetCh = target.chapter || 1;
        // Stop at next chapter boundary
        if (targetCh !== chapterNum) continue;
        entry.edges.push(e);
        if (!visitedInGraph.has(e.to)) {
          const nextEntry = { id: e.to, depth: cur.depth + 1, node: target, edges: [], parents: [cur.id] };
          visitedInGraph.set(e.to, nextEntry);
          queue.push({ id: e.to, depth: cur.depth + 1 });
        } else {
          const existing = visitedInGraph.get(e.to);
          if (!existing.parents.includes(cur.id)) existing.parents.push(cur.id);
        }
      }
    }

    const nodes = Array.from(visitedInGraph.values());
    let visitedCount = 0;
    nodes.forEach((n) => {
      if (discovery.visitedNodes[n.id]) visitedCount += 1;
    });
    const total = nodes.length;
    const pct = total > 0 ? Math.round((visitedCount / total) * 100) : 0;
    return { nodes, total, visited: visitedCount, pct, missingModule: false };
  }

  function getChapterDiscoveryStats(chapterNum) {
    const g = buildChapterGraph(chapterNum);
    return { total: g.total, visited: g.visited, pct: g.pct };
  }

  function getOverallDiscoveryPct() {
    let total = 0;
    let visited = 0;
    for (let ch = 1; ch <= 7; ch++) {
      const g = buildChapterGraph(ch);
      if (!g.missingModule) {
        total += g.total;
        visited += g.visited;
      }
    }
    return total > 0 ? Math.round((visited / total) * 100) : 0;
  }

  // ==========================================================================
  // 12. MULTI-SLOT BOOKMARKS (SAVE / LOAD / QUICK-SAVE / QUICK-LOAD)
  // ==========================================================================
  function createBookmarkPayload(customLabel = '') {
    const s = getState();
    if (!s) return null;
    const povId = (boundApi && boundApi.getActivePovId) ? boundApi.getActivePovId() : (s.povId || 'lea');
    const cObj = window.CHARACTERS && window.CHARACTERS[povId];
    const charName = cObj ? cObj.name.split(' ')[0] : 'Lea';
    const wardrobe = window.WardrobeSystem && window.WardrobeSystem.getOutfit ? window.WardrobeSystem.getOutfit() : null;
    return {
      savedAt: Date.now(),
      label: customLabel.trim() || `Ch ${s.chapter || 1} • ${s.locationLabel || 'Nature'}`,
      povId,
      charName,
      chapter: s.chapter || 1,
      nodeId: s.nodeId || 'start',
      lineIdx: s.lineIdx || 0,
      locationLabel: s.locationLabel || 'NATURE',
      health: s.health ?? 100,
      confidence: s.confidence ?? 75,
      itemCount: getItemCount(),
      wardrobe,
      state: cloneStateSafe(s),
    };
  }

  function saveToBookmarkSlot(slotKey, customLabel = '') {
    const payload = createBookmarkPayload(customLabel);
    if (!payload) return false;
    if (slotKey === 'quick') {
      bookmarks.quick = payload;
    } else {
      const idx = Number(slotKey);
      if (Number.isNaN(idx) || idx < 0 || idx >= BOOKMARK_SLOT_COUNT) return false;
      bookmarks.slots[idx] = payload;
    }
    saveBookmarks();
    if (window.ArcadeAudio) window.ArcadeAudio.chime();
    const slotTitle = slotKey === 'quick' ? 'Quick-Save' : `Bookmark #${Number(slotKey) + 1}`;
    pushConsequence(`🔖 Saved to ${slotTitle}`, 'success', payload.label);
    announceStatus(`Saved game to ${slotTitle}`);
    syncStartPageBookmarksButton();
    renderJournalTab('bookmarks');
    return true;
  }

  async function loadFromBookmarkSlot(slotKey) {
    const entry = slotKey === 'quick' ? bookmarks.quick : bookmarks.slots[Number(slotKey)];
    if (!entry || !entry.state || typeof boundSetState !== 'function') {
      announceStatus('Bookmark slot is empty.');
      return false;
    }
    stopAutoAndSkip();
    cancelTimedChoice();
    cancelDiceRoll();
    if (window.ScriptLoader) {
      const tasks = [window.ScriptLoader.ensureForNode(entry.nodeId)];
      if (entry.povId && entry.povId !== 'lea') tasks.push(window.ScriptLoader.ensurePov(entry.povId));
      await Promise.all(tasks);
    }
    const restored = cloneStateSafe(entry.state);
    if (!restored) return false;

    // Validate restored node exists (e.g. bookmark saved on a temp scene or deleted custom char!)
    const story = window.STORY_CH1 || {};
    if (!restored.nodeId || !story[restored.nodeId]) {
      const povStart = window.POV_START_NODES && window.POV_START_NODES[entry.povId || restored.povId];
      const safeFallback =
        (restored.dateReturnNodeId && story[restored.dateReturnNodeId] && restored.dateReturnNodeId) ||
        (restored.lastStoryNodeId && story[restored.lastStoryNodeId] && restored.lastStoryNodeId) ||
        (povStart && story[povStart] && povStart) ||
        'start';
      restored.nodeId = safeFallback;
      restored.lineIdx = 0;
    }

    const titleOvCheck = document.getElementById('title-overlay');
    if (!titleOvCheck || titleOvCheck.classList.contains('hidden')) {
      pushUndoSnapshot('Before loading bookmark');
    }
    const targetPov = (story[restored.nodeId] && story[restored.nodeId].pov) || entry.povId || 'lea';
    if (window.WardrobeSystem && window.WardrobeSystem.setSelectedChar) {
      window.WardrobeSystem.setSelectedChar(targetPov);
    }
    if (entry.wardrobe && window.WardrobeSystem && window.WardrobeSystem.applyOutfitPreset) {
      window.WardrobeSystem.applyOutfitPreset(entry.wardrobe);
    }
    boundSetState(restored);
    if (typeof boundSaveState === 'function') boundSaveState(true);

    const modal = document.getElementById('cyoa-journal-modal');
    if (modal && modal.open) modal.close();
    const titleOv = document.getElementById('title-overlay');
    if (titleOv) titleOv.classList.add('hidden');
    const goMod = document.getElementById('gameover-modal');
    if (goMod && goMod.open) goMod.close();

    if (window.ArcadeAudio) window.ArcadeAudio.mist();
    if (boundApi && boundApi.goToNode) {
      boundApi.goToNode(restored.nodeId, { isResume: true, restoreLineIdx: restored.lineIdx || 0, skipUndoPush: true });
    }
    pushConsequence(`🔖 Loaded Bookmark: ${entry.label}`, 'info');
    announceStatus(`Loaded bookmark ${entry.label}`);
    updateToolbarUI();
    return true;
  }

  function deleteBookmarkSlot(slotKey) {
    if (slotKey === 'quick') bookmarks.quick = null;
    else {
      const idx = Number(slotKey);
      if (!Number.isNaN(idx) && idx >= 0 && idx < BOOKMARK_SLOT_COUNT) bookmarks.slots[idx] = null;
    }
    saveBookmarks();
    if (window.ArcadeAudio) window.ArcadeAudio.click();
    syncStartPageBookmarksButton();
    renderJournalTab('bookmarks');
  }

  function hasAnyBookmark() {
    return Boolean(bookmarks.quick || bookmarks.slots.some(Boolean));
  }

  function syncStartPageBookmarksButton() {
    const btn = document.getElementById('btn-open-bookmarks-start');
    if (!btn) return;
    const count = (bookmarks.quick ? 1 : 0) + bookmarks.slots.filter(Boolean).length;
    if (count > 0) {
      btn.textContent = `Bookmarks (${count})`;
      btn.classList.remove('hidden');
    } else {
      btn.classList.add('hidden');
    }
  }

  // ==========================================================================
  // 13. JOURNAL MODAL RENDERING (FLOWCHART, ENDINGS, SATCHEL, BOOKMARKS, LOG)
  // ==========================================================================
  function formatTimeAgo(ts) {
    if (!ts) return '';
    try {
      const d = new Date(ts);
      return d.toLocaleString(undefined, { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
    } catch (_) {
      return '';
    }
  }

  function renderFlowchartPanel(container) {
    const s = getState();
    const curNodeId = s ? s.nodeId : 'start';
    const g = buildChapterGraph(activeFlowchartChapter);

    const chTabsHtml = [1, 2, 3, 4, 5, 6, 7].map((num) => {
      const active = num === activeFlowchartChapter ? 'active' : '';
      return `<button type="button" class="cyoa-ch-pill ${active}" data-flow-ch="${num}">Ch ${num}</button>`;
    }).join('');

    if (g.missingModule) {
      container.innerHTML = `
        <div class="cyoa-flow-top">
          <div class="cyoa-ch-pills">${chTabsHtml}</div>
        </div>
        <div class="cyoa-empty-card">
          <p>Loading Chapter ${activeFlowchartChapter} story paths…</p>
          <button type="button" class="arcade-btn secondary" id="btn-cyoa-load-chapters">Load All Chapter Paths</button>
        </div>
      `;
      const loadBtn = container.querySelector('#btn-cyoa-load-chapters');
      if (loadBtn) {
        loadBtn.addEventListener('click', async () => {
          if (window.ScriptLoader) await window.ScriptLoader.ensureGameplayModules();
          renderFlowchartPanel(container);
        });
      }
      wireFlowChButtons(container);
      return;
    }

    // Show a clean, easy-to-scan timeline of key moments the player has actually reached!
    const keyNodes = g.nodes.filter((entry, idx) => {
      const n = entry.node;
      const isDecision = Array.isArray(n.choices) && n.choices.length > 0;
      const isFinale = isChapterFinaleNode(entry.id);
      const isVisited = Boolean(discovery.visitedNodes[entry.id]);
      return (isVisited || entry.id === curNodeId) && (idx === 0 || isDecision || Boolean(n.locationKey) || isFinale || entry.id === curNodeId);
    });

    if (keyNodes.length === 0) {
      container.innerHTML = `
        <div class="cyoa-flow-top">
          <div class="cyoa-ch-pills">${chTabsHtml}</div>
        </div>
        <div class="cyoa-empty-card">
          <p><strong>Chapter ${activeFlowchartChapter} hasn’t been played yet!</strong></p>
          <p class="panel-intro" style="margin-top:6px;">As you play through Chapter ${activeFlowchartChapter}, every big choice will appear here so you can jump back and try different paths.</p>
        </div>
      `;
      wireFlowChButtons(container);
      return;
    }

    const timelineHtml = keyNodes.map((entry) => {
      const isCurrent = entry.id === curNodeId;
      const isDecision = Array.isArray(entry.node.choices) && entry.node.choices.length > 0;
      const isFinale = isChapterFinaleNode(entry.id);

      // Count unexplored branches right off this decision point (no spoilers!)
      const unvisitedBranchCount = entry.edges.filter((e) => !discovery.visitedNodes[e.to]).length;
      const altHint = unvisitedBranchCount > 0
        ? `<div class="cyoa-timeline-alt">✨ ${unvisitedBranchCount} other ${unvisitedBranchCount === 1 ? 'path' : 'paths'} to try from here</div>`
        : '';

      const statusBadge = isCurrent
        ? '<span class="cyoa-node-badge current">★ You are here</span>'
        : isFinale
          ? '<span class="cyoa-node-badge ending">🏆 Chapter Ending</span>'
          : isDecision
            ? '<span class="cyoa-node-badge decision">✦ Choice Point</span>'
            : '<span class="cyoa-node-badge">Story Scene</span>';

      const titleText = entry.node.locationLabel || entry.id;
      return `
        <button type="button" class="cyoa-timeline-card ${isCurrent ? 'is-current' : ''} ${isFinale ? 'is-finale' : ''}" data-jump-node="${escapeHtml(entry.id)}">
          <div class="cyoa-timeline-top">
            ${statusBadge}
            <span class="cyoa-timeline-cta">${isCurrent ? 'Current spot' : 'Replay from here ▸'}</span>
          </div>
          <div class="cyoa-node-title">${escapeHtml(titleText)}</div>
          ${altHint}
        </button>
      `;
    }).join('');

    container.innerHTML = `
      <div class="cyoa-flow-top">
        <div class="cyoa-ch-pills">${chTabsHtml}</div>
        <div class="cyoa-flow-meter">
          <span>Chapter ${activeFlowchartChapter} Explored: <strong>${g.pct}%</strong></span>
          <div class="cyoa-meter-track"><div class="cyoa-meter-fill" style="width:${g.pct}%"></div></div>
        </div>
      </div>
      <p class="panel-intro">Tap any scene you’ve reached to jump straight back and try a different choice.</p>
      <div class="cyoa-timeline-list">${timelineHtml}</div>
    `;

    wireFlowChButtons(container);
    container.querySelectorAll('[data-jump-node]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetId = btn.getAttribute('data-jump-node');
        if (!targetId || !window.STORY_CH1[targetId]) return;
        if (prefs.ironman) {
          pushConsequence('⚔️ Ironman Mode active: Flowchart jumping disabled', 'warning');
          return;
        }
        pushUndoSnapshot('Before Flowchart jump');
        const targetNode = window.STORY_CH1[targetId];
        if (window.WardrobeSystem && window.WardrobeSystem.setSelectedChar && targetNode) {
          window.WardrobeSystem.setSelectedChar(targetNode.pov || 'lea');
        }
        const modal = document.getElementById('cyoa-journal-modal');
        if (modal && modal.open) modal.close();
        const titleOv = document.getElementById('title-overlay');
        if (titleOv) titleOv.classList.add('hidden');
        if (window.ArcadeAudio) window.ArcadeAudio.mist();
        if (boundApi && boundApi.goToNode) boundApi.goToNode(targetId);
      });
    });
  }

  function wireFlowChButtons(container) {
    container.querySelectorAll('[data-flow-ch]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const ch = Number(btn.getAttribute('data-flow-ch')) || 1;
        activeFlowchartChapter = ch;
        if (window.ArcadeAudio) window.ArcadeAudio.click();
        if (ch > 1 && window.ScriptLoader) {
          await window.ScriptLoader.ensureGameplayModules();
        }
        renderFlowchartPanel(container);
      });
    });
  }

  function renderEndingsPanel(container) {
    const unlockedIds = Object.keys(discovery.endings || {});
    const pct = Math.round((unlockedIds.length / ENDINGS_CATALOG.length) * 100);
    const rarityLabels = {
      canon: 'Main Story',
      branch: 'Alternate Path',
      secret: 'Secret',
      heroic: 'Best Ending',
      detour: 'Bad Ending',
    };

    const cards = ENDINGS_CATALOG.map((end) => {
      const unlocked = Boolean(discovery.endings[end.id]);
      const numStr = String(end.num).padStart(2, '0');
      const rLbl = rarityLabels[end.rarity] || 'ENDING';
      if (!unlocked) {
        return `
          <article class="cyoa-ending-card locked rarity-${end.rarity}">
            <div class="cyoa-ending-top">
              <span class="cyoa-ending-num">ENDING #${numStr}</span>
              <span class="cyoa-rarity-pill rarity-${end.rarity}">${rLbl}</span>
            </div>
            <h3 class="cyoa-ending-title">🔒 ???</h3>
            <p class="cyoa-ending-hint"><strong>Hint:</strong> ${escapeHtml(end.hint)}</p>
          </article>
        `;
      }
      return `
        <article class="cyoa-ending-card unlocked rarity-${end.rarity}">
          <div class="cyoa-ending-top">
            <span class="cyoa-ending-num">ENDING #${numStr} ✓</span>
            <span class="cyoa-rarity-pill rarity-${end.rarity}">${rLbl}</span>
          </div>
          <h3 class="cyoa-ending-title">${escapeHtml(end.title)}</h3>
          <p class="cyoa-ending-sub">${escapeHtml(end.subtitle)}</p>
          <p class="cyoa-ending-epilogue">${escapeHtml(end.epilogue)}</p>
        </article>
      `;
    }).join('');

    container.innerHTML = `
      <div class="cyoa-endings-summary">
        <div>
          <strong>🏆 ${unlockedIds.length} of ${ENDINGS_CATALOG.length} Endings Found (${pct}%)</strong>
          <p class="panel-intro" style="margin:4px 0 0;">Try different choices, traits, and items to discover every ending!</p>
        </div>
        <div class="cyoa-meter-track" style="max-width:200px;width:100%"><div class="cyoa-meter-fill" style="width:${pct}%"></div></div>
      </div>
      <div class="cyoa-endings-grid">${cards}</div>
    `;
  }

  function renderInventoryPanel(container) {
    const s = ensureStateFields();
    const inv = s ? s.inventory : [];
    const ch = s ? (s.chapter || 1) : 1;

    if (!inv || inv.length === 0) {
      container.innerHTML = `
        <div class="cyoa-empty-card">
          <p>🎒 Your CYOA Satchel is currently empty.</p>
          <p class="panel-intro">Relics, treats, clues, and energy bottles you discover in Nature appear here automatically—giving passive bonuses on Skill Checks or restoring Health &amp; Confidence!</p>
        </div>
      `;
      return;
    }

    const cards = inv.map((entry) => {
      const def = ITEM_CATALOG[entry.id];
      if (!def) return '';
      const qtyBadge = entry.qty > 1 ? `<span class="cyoa-item-qty">×${entry.qty}</span>` : '';
      let actionHtml = '';
      if (def.category === 'consumable') {
        actionHtml = `<button type="button" class="arcade-btn primary cyoa-use-item-btn" data-use-item="${escapeHtml(def.id)}">Use Now</button>`;
      } else if (def.id === 'mood_ball') {
        const used = Boolean(s.moodBallUsedCh && s.moodBallUsedCh[ch]);
        actionHtml = used
          ? `<span class="cyoa-item-used-tag">Used in Ch ${ch}</span>`
          : `<button type="button" class="arcade-btn secondary cyoa-use-item-btn" data-use-item="mood_ball">Focus (+10 ★)</button>`;
      } else if (def.id === 'crystal_bird') {
        actionHtml = `<button type="button" class="arcade-btn secondary cyoa-use-item-btn" data-use-item="crystal_bird">Open Bird</button>`;
      } else {
        actionHtml = `<span class="cyoa-item-passive-tag">Active Relic</span>`;
      }

      return `
        <article class="cyoa-item-card cat-${def.category}">
          <div class="cyoa-item-icon-wrap">
            <img src="${escapeHtml(def.img)}" alt="" loading="lazy" decoding="async">
            ${qtyBadge}
          </div>
          <div class="cyoa-item-body">
            <div class="cyoa-item-top">
              <strong>${escapeHtml(def.name)}</strong>
              <span class="cyoa-item-cat">${escapeHtml(def.category.toUpperCase())}</span>
            </div>
            <p class="cyoa-item-desc">${escapeHtml(def.desc)}</p>
            <div class="cyoa-item-foot">
              <span class="cyoa-item-bonus">✦ ${escapeHtml(def.bonusText)}</span>
              ${actionHtml}
            </div>
          </div>
        </article>
      `;
    }).join('');

    container.innerHTML = `
      <p class="panel-intro">Your keepsakes automatically boost matching risky choices and unlock special item options. Tap snacks or elixirs anytime to recover Health &amp; Confidence!</p>
      <div class="cyoa-items-grid">${cards}</div>
    `;

    container.querySelectorAll('[data-use-item]').forEach((btn) => {
      btn.addEventListener('click', () => {
        useItemFromSatchel(btn.getAttribute('data-use-item'));
      });
    });
  }

  function renderBookmarksPanel(container) {
    const titleOv = document.getElementById('title-overlay');
    const inGame = titleOv ? titleOv.classList.contains('hidden') : true;

    const renderSlot = (slotKey, title, entry) => {
      if (!entry) {
        return `
          <div class="cyoa-slot-card empty">
            <div class="cyoa-slot-info">
              <strong>${escapeHtml(title)}</strong>
              <span class="cyoa-slot-meta">Empty Bookmark Slot</span>
            </div>
            <div class="cyoa-slot-actions">
              ${inGame ? `<button type="button" class="arcade-btn primary cyoa-slot-btn" data-bm-save="${slotKey}">🔖 Save Here</button>` : '<span class="cyoa-slot-meta">Start a chapter to save</span>'}
            </div>
          </div>
        `;
      }
      return `
        <div class="cyoa-slot-card filled">
          <div class="cyoa-slot-info">
            <div class="cyoa-slot-title-row">
              <strong>${escapeHtml(title)}</strong>
              <span class="cyoa-slot-time">${escapeHtml(formatTimeAgo(entry.savedAt))}</span>
            </div>
            <div class="cyoa-slot-label">${escapeHtml(entry.label)}</div>
            <div class="cyoa-slot-meta">${escapeHtml(entry.charName)} • Ch ${entry.chapter} • ♥ ${entry.health} • ★ ${entry.confidence} • 🎒 ${entry.itemCount || 0}</div>
          </div>
          <div class="cyoa-slot-actions">
            <button type="button" class="arcade-btn primary cyoa-slot-btn" data-bm-load="${slotKey}">▶ Load</button>
            ${inGame ? `<button type="button" class="arcade-btn secondary cyoa-slot-btn" data-bm-save="${slotKey}">Overwrite</button>` : ''}
            <button type="button" class="cyoa-slot-del-btn" data-bm-del="${slotKey}" aria-label="Delete ${escapeHtml(title)}" title="Delete Bookmark">✕</button>
          </div>
        </div>
      `;
    };

    const customNoteHtml = inGame
      ? `
        <div class="cyoa-bm-note-row">
          <input type="text" id="cyoa-bm-custom-note" class="dev-input" maxlength="54" placeholder="Optional label (e.g. Before choosing Torrence or Birkz)…">
          <button type="button" class="arcade-btn primary cyoa-slot-btn" data-bm-save="quick">💾 Quick Save Now</button>
        </div>
      `
      : '';

    const slotsHtml = [
      renderSlot('quick', '⚡ Quick Save', bookmarks.quick),
      ...bookmarks.slots.map((slot, i) => renderSlot(String(i), `🔖 Save Slot ${i + 1}`, slot)),
    ].join('');

    container.innerHTML = `
      <p class="panel-intro">Save your place before a big decision so you can easily come back and try another path later.</p>
      ${customNoteHtml}
      <div class="cyoa-slots-list">${slotsHtml}</div>
    `;

    container.querySelectorAll('[data-bm-save]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const noteEl = container.querySelector('#cyoa-bm-custom-note');
        const note = noteEl ? noteEl.value : '';
        saveToBookmarkSlot(btn.getAttribute('data-bm-save'), note);
      });
    });
    container.querySelectorAll('[data-bm-load]').forEach((btn) => {
      btn.addEventListener('click', () => {
        loadFromBookmarkSlot(btn.getAttribute('data-bm-load'));
      });
    });
    container.querySelectorAll('[data-bm-del]').forEach((btn) => {
      btn.addEventListener('click', () => {
        deleteBookmarkSlot(btn.getAttribute('data-bm-del'));
      });
    });
  }

  function renderLogPanel(container) {
    const s = ensureStateFields();
    const transcript = s ? [...s.dialogueLog] : [];
    const consequences = s ? [...s.consequenceLog].map((c) => ({ ...c, type: 'consequence' })) : [];
    const combined = [...transcript, ...consequences]
      .sort((a, b) => (b.ts || 0) - (a.ts || 0))
      .slice(0, 100);

    if (combined.length === 0) {
      container.innerHTML = '<div class="cyoa-empty-card"><p>Your recent story lines, choices, and memories will appear here as you play.</p></div>';
      return;
    }

    const listHtml = combined.map((item) => {
      if (item.type === 'choice') {
        return `
          <div class="cyoa-log-entry is-choice kind-${escapeHtml(item.kind || 'choice')}">
            <span class="cyoa-log-speaker">▸ You chose (Ch ${item.chapter})</span>
            <p>${escapeHtml(item.text)}</p>
          </div>
        `;
      }
      if (item.type === 'consequence') {
        return `
          <div class="cyoa-log-entry is-consequence kind-${escapeHtml(item.kind || 'memory')}">
            <div class="cyoa-log-meta">
              <span class="cyoa-log-speaker">${escapeHtml(item.text)}</span>
              <span class="cyoa-log-loc">Ch ${item.chapter}</span>
            </div>
            ${item.detail ? `<p>${escapeHtml(item.detail)}</p>` : ''}
          </div>
        `;
      }
      return `
        <div class="cyoa-log-entry">
          <div class="cyoa-log-meta">
            <span class="cyoa-log-speaker">${escapeHtml(item.speaker)}</span>
            <span class="cyoa-log-loc">${escapeHtml(item.location)}</span>
          </div>
          <p>${escapeHtml(item.text)}</p>
        </div>
      `;
    }).join('');

    container.innerHTML = `
      <p class="panel-intro">Everything that just happened in your story — newest first.</p>
      <div class="cyoa-log-list">${listHtml}</div>
    `;
  }

  function renderJournalTab(tabId) {
    activeJournalTab = tabId || activeJournalTab || 'flowchart';
    const modal = document.getElementById('cyoa-journal-modal');
    if (!modal) return;
    modal.querySelectorAll('.cyoa-jtab').forEach((btn) => {
      const isAct = btn.dataset.jtab === activeJournalTab;
      btn.classList.toggle('active', isAct);
      btn.setAttribute('aria-selected', String(isAct));
    });
    modal.querySelectorAll('.cyoa-jpanel').forEach((panel) => {
      const isAct = panel.dataset.jpanel === activeJournalTab;
      panel.classList.toggle('active', isAct);
      panel.hidden = !isAct;
      if (isAct) {
        if (activeJournalTab === 'flowchart') renderFlowchartPanel(panel);
        else if (activeJournalTab === 'endings') renderEndingsPanel(panel);
        else if (activeJournalTab === 'inventory') renderInventoryPanel(panel);
        else if (activeJournalTab === 'bookmarks') renderBookmarksPanel(panel);
        else if (activeJournalTab === 'log') renderLogPanel(panel);
      }
    });
  }

  async function openJournalModal(tabId = 'flowchart') {
    const modal = document.getElementById('cyoa-journal-modal');
    if (!modal) return;
    stopAutoAndSkip();
    if (window.ArcadeAudio) window.ArcadeAudio.click();
    if ((tabId === 'flowchart' || tabId === 'endings') && window.ScriptLoader) {
      await window.ScriptLoader.ensureGameplayModules().catch(() => {});
    }
    const s = getState();
    if (s && s.chapter >= 1 && s.chapter <= 7) {
      activeFlowchartChapter = s.chapter;
    }
    renderJournalTab(tabId);
    if (!modal.open && typeof modal.showModal === 'function') {
      modal.returnValue = '';
      modal.showModal();
    }
  }

  // ==========================================================================
  // 14. TOOLBAR & SETTINGS UI SYNC
  // ==========================================================================
  function updateToolbarUI() {
    const btnUndo = document.getElementById('btn-cyoa-undo');
    const btnAuto = document.getElementById('btn-cyoa-auto');
    const btnSkip = document.getElementById('btn-cyoa-skip');
    const bagBadge = document.getElementById('cyoa-bag-badge');
    const mapBadge = document.getElementById('cyoa-map-badge');
    const goUndoBtn = document.getElementById('btn-gameover-undo');

    if (btnUndo) {
      const disabled = !canUndo();
      btnUndo.setAttribute('aria-disabled', String(disabled));
      btnUndo.title = prefs.ironman
        ? 'Undo disabled in Ironman Mode'
        : disabled
          ? 'No previous page to turn back to'
          : `Turn back the page (${undoStack.length} saved) [Z]`;
    }
    if (goUndoBtn) {
      goUndoBtn.classList.toggle('hidden', !canUndo());
    }
    if (btnAuto) {
      btnAuto.textContent = autoMode ? 'ON' : 'OFF';
      btnAuto.setAttribute('aria-pressed', String(autoMode));
      btnAuto.classList.toggle('is-off', !autoMode);
    }
    if (btnSkip) {
      btnSkip.textContent = skipMode ? 'ON' : 'OFF';
      btnSkip.setAttribute('aria-pressed', String(skipMode));
      btnSkip.classList.toggle('is-off', !skipMode);
    }
    if (bagBadge) {
      bagBadge.textContent = String(getItemCount());
    }
    syncCyoaSettingsUI();
  }

  function syncCyoaSettingsUI() {
    const btnTimed = document.getElementById('settings-btn-timed');
    const btnSkillMode = document.getElementById('settings-btn-skillmode');
    const btnIronman = document.getElementById('settings-btn-ironman');
    if (btnTimed) {
      btnTimed.textContent = prefs.timedChoices ? 'ON' : 'OFF';
      btnTimed.setAttribute('aria-pressed', String(prefs.timedChoices));
      btnTimed.classList.toggle('is-off', !prefs.timedChoices);
    }
    if (btnSkillMode) {
      btnSkillMode.textContent = prefs.skillCheckMode === 'dice' ? '🍀 Lucky Roll' : '✦ Trait Threshold';
    }
    if (btnIronman) {
      btnIronman.textContent = prefs.ironman ? 'ON' : 'OFF';
      btnIronman.setAttribute('aria-pressed', String(prefs.ironman));
      btnIronman.classList.toggle('is-off', !prefs.ironman);
    }
  }

  // ==========================================================================
  // 15. ACCESSIBLE TOOLBAR FOCUSGROUP FALLBACK & DIALOG LIGHT-DISMISS FALLBACK
  // ==========================================================================
  function wireModernWebPatterns() {
    // 1. Focusgroup roving-tabindex fallback ONLY when native focusgroup is unsupported
    const toolbar = document.getElementById('cyoa-toolbar');
    if (toolbar && !('focusGroup' in HTMLElement.prototype)) {
      const items = Array.from(toolbar.querySelectorAll('button'));
      items.forEach((b, i) => { b.tabIndex = i === 0 ? 0 : -1; });
      toolbar.addEventListener('focusin', ({ target }) => {
        if (items.includes(target)) {
          items.forEach((b) => { b.tabIndex = b === target ? 0 : -1; });
        }
      });
      toolbar.addEventListener('keydown', (e) => {
        const idx = items.indexOf(document.activeElement);
        if (idx === -1) return;
        const rtl = getComputedStyle(toolbar).direction === 'rtl';
        let nextIdx = -1;
        if (e.key === 'ArrowRight') nextIdx = (idx + (rtl ? -1 : 1) + items.length) % items.length;
        else if (e.key === 'ArrowLeft') nextIdx = (idx + (rtl ? 1 : -1) + items.length) % items.length;
        else if (e.key === 'Home') nextIdx = 0;
        else if (e.key === 'End') nextIdx = items.length - 1;
        if (nextIdx !== -1) {
          e.preventDefault();
          items[nextIdx].focus();
        }
      });
    }

    // 2. Light-dismiss fallback for <dialog closedby="any"> when closedBy is unsupported
    const journalModal = document.getElementById('cyoa-journal-modal');
    if (journalModal) {
      journalModal.addEventListener('close', () => {
        journalModal.returnValue = '';
      });
      if (!('closedBy' in HTMLDialogElement.prototype)) {
        const isOutside = (e, dlg) => {
          const r = dlg.getBoundingClientRect();
          return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
        };
        let pressedOutside = false;
        journalModal.addEventListener('pointerdown', (e) => { pressedOutside = isOutside(e, journalModal); });
        journalModal.addEventListener('pointerup', (e) => {
          if (pressedOutside && isOutside(e, journalModal)) journalModal.close();
          pressedOutside = false;
        });
      }
    }
  }

  function wireDomControls() {
    const btnUndo = document.getElementById('btn-cyoa-undo');
    const btnLog = document.getElementById('btn-cyoa-log');
    const btnAuto = document.getElementById('btn-cyoa-auto');
    const btnSkip = document.getElementById('btn-cyoa-skip');
    const btnBag = document.getElementById('btn-cyoa-bag');
    const btnSaves = document.getElementById('btn-cyoa-saves');
    const btnPaths = document.getElementById('btn-cyoa-paths');
    const btnCloseJournal = document.getElementById('btn-close-cyoa-journal');
    const btnStartBookmarks = document.getElementById('btn-open-bookmarks-start');
    const btnGameoverUndo = document.getElementById('btn-gameover-undo');
    const diceContinueBtn = document.getElementById('btn-cyoa-dice-continue');
    const diceOverlay = document.getElementById('cyoa-dice-overlay');

    if (btnUndo) {
      btnUndo.addEventListener('click', () => {
        if (btnUndo.getAttribute('aria-disabled') === 'true') return;
        undoLastStep();
      });
    }
    if (btnLog) btnLog.addEventListener('click', () => openJournalModal('log'));
    if (btnAuto) btnAuto.addEventListener('click', () => { if (window.ArcadeAudio) window.ArcadeAudio.click(); toggleAuto(); });
    if (btnSkip) btnSkip.addEventListener('click', () => { if (window.ArcadeAudio) window.ArcadeAudio.click(); toggleSkip(); });
    if (btnBag) btnBag.addEventListener('click', () => openJournalModal('inventory'));
    if (btnSaves) btnSaves.addEventListener('click', () => openJournalModal('bookmarks'));
    if (btnPaths) btnPaths.addEventListener('click', () => openJournalModal('flowchart'));
    if (btnStartBookmarks) btnStartBookmarks.addEventListener('click', () => openJournalModal('bookmarks'));
    if (btnGameoverUndo) btnGameoverUndo.addEventListener('click', () => undoLastStep());

    if (btnCloseJournal) {
      btnCloseJournal.addEventListener('click', () => {
        const modal = document.getElementById('cyoa-journal-modal');
        if (modal && modal.open) modal.close();
      });
    }

    const journalModal = document.getElementById('cyoa-journal-modal');
    if (journalModal) {
      journalModal.querySelectorAll('.cyoa-jtab').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (window.ArcadeAudio) window.ArcadeAudio.click();
          renderJournalTab(btn.dataset.jtab);
        });
      });
    }

    if (diceContinueBtn) {
      diceContinueBtn.addEventListener('click', () => {
        if (typeof diceResolvePending === 'function') diceResolvePending();
      });
    }
    if (diceOverlay) {
      diceOverlay.addEventListener('click', (e) => {
        if (e.target === diceOverlay || e.target.closest('.cyoa-dice-card')) {
          if (typeof diceResolvePending === 'function') diceResolvePending();
        }
      });
    }

    // Settings controls
    const btnTimed = document.getElementById('settings-btn-timed');
    const btnSkillMode = document.getElementById('settings-btn-skillmode');
    const btnIronman = document.getElementById('settings-btn-ironman');

    if (btnTimed) {
      btnTimed.addEventListener('click', () => {
        prefs.timedChoices = !prefs.timedChoices;
        savePrefs();
        if (window.ArcadeAudio) window.ArcadeAudio.click();
        syncCyoaSettingsUI();
      });
    }
    if (btnSkillMode) {
      btnSkillMode.addEventListener('click', () => {
        prefs.skillCheckMode = prefs.skillCheckMode === 'dice' ? 'stat' : 'dice';
        savePrefs();
        if (window.ArcadeAudio) window.ArcadeAudio.click();
        syncCyoaSettingsUI();
      });
    }
    if (btnIronman) {
      btnIronman.addEventListener('click', () => {
        prefs.ironman = !prefs.ironman;
        savePrefs();
        if (window.ArcadeAudio) window.ArcadeAudio.click();
        updateToolbarUI();
      });
    }

    // Global CYOA hotkeys (respects inputs & open dialogs)
    document.addEventListener('keydown', (e) => {
      const tag = document.activeElement && document.activeElement.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      // Dice overlay Enter/Space confirm
      if (typeof diceResolvePending === 'function' && (e.key === ' ' || e.key === 'Enter')) {
        e.preventDefault();
        diceResolvePending();
        return;
      }

      if (e.key === 'F5') {
        const titleOv = document.getElementById('title-overlay');
        if (titleOv && titleOv.classList.contains('hidden')) {
          e.preventDefault();
          saveToBookmarkSlot('quick');
        }
        return;
      }
      if (e.key === 'F9') {
        if (bookmarks.quick) {
          e.preventDefault();
          loadFromBookmarkSlot('quick');
        }
        return;
      }

      const journalModalEl = document.getElementById('cyoa-journal-modal');
      if (anyModalOpen()) {
        if (journalModalEl && journalModalEl.open) {
          if (e.key === 'm' || e.key === 'M' || e.key === 'i' || e.key === 'I' || e.key === 'l' || e.key === 'L') {
            journalModalEl.close();
          }
        }
        return;
      }

      const titleOv = document.getElementById('title-overlay');
      if (titleOv && !titleOv.classList.contains('hidden')) return;

      if (e.key === 'z' || e.key === 'Z' || e.key === 'Backspace') {
        if (canUndo()) {
          e.preventDefault();
          undoLastStep();
        }
      } else if (e.key === 'l' || e.key === 'L') {
        openJournalModal('log');
      } else if (e.key === 'i' || e.key === 'I') {
        openJournalModal('inventory');
      } else if (e.key === 'm' || e.key === 'M') {
        openJournalModal('flowchart');
      } else if (e.key === 'a' || e.key === 'A') {
        toggleAuto();
      } else if (e.key === 's' || e.key === 'S') {
        toggleSkip();
      }
    });

    // Close the footer "⋯ More" menu cleanly whenever one of its actions or outside is clicked
    const moreMenu = document.getElementById('deck-more-menu');
    if (moreMenu) {
      moreMenu.querySelectorAll('button').forEach((b) => {
        b.addEventListener('click', () => { moreMenu.open = false; });
      });
      document.addEventListener('click', (e) => {
        if (moreMenu.open && !moreMenu.contains(e.target)) moreMenu.open = false;
      });
    }

    wireModernWebPatterns();
    syncStartPageBookmarksButton();
    updateToolbarUI();
  }

  function resetAllProgress() {
    stopAutoAndSkip();
    cancelTimedChoice();
    cancelDiceRoll();
    clearUndoStack();
    bookmarks = { quick: null, slots: Array(BOOKMARK_SLOT_COUNT).fill(null) };
    discovery = defaultDiscovery();
    try {
      localStorage.removeItem(BOOKMARKS_KEY);
      localStorage.removeItem(DISCOVERY_KEY);
    } catch (_) {}
    const stack = document.getElementById('cyoa-consequence-stack');
    if (stack) stack.replaceChildren();
    const diceOv = document.getElementById('cyoa-dice-overlay');
    if (diceOv) diceOv.classList.add('hidden');
    diceResolvePending = null;
    syncStartPageBookmarksButton();
    updateToolbarUI();
  }

  function init(cfg) {
    boundGetState = cfg.getState;
    boundSetState = cfg.setState;
    boundSaveState = cfg.saveState;
    boundApi = cfg.api || {};
    wireDomControls();
  }

  window.CYOAMechanics = {
    init,
    ITEM_CATALOG,
    ENDINGS_CATALOG,
    // Inventory
    seedInventoryForChapter,
    hasItem,
    addItem,
    consumeItem,
    useItemFromSatchel,
    getItemCount,
    getItemRollBonus,
    // Stat Checks & Dice Rolls
    STAT_META,
    getStatValue,
    evaluateStatReq,
    computeSkillCheckOdds,
    runSkillCheck,
    isDiceOverlayOpen: () => typeof diceResolvePending === 'function',
    // Timed Choices
    startTimedChoice,
    cancelTimedChoice,
    // Undo & Reading Controls
    pushUndoSnapshot,
    canUndo,
    undoLastStep,
    clearUndoStack,
    toggleAuto,
    toggleSkip,
    stopAutoAndSkip,
    scheduleAutoOrSkipIfReady,
    // Consequences, Log & Discovery
    recordDialogueLine,
    recordChoiceMade,
    pushConsequence,
    analyzeChoiceConsequences,
    isChoicePreviouslySeen: (nodeId, label) => Boolean(discovery.chosenKeys[`${nodeId || ''}|${label || ''}`]),
    evaluateNodeTriggers,
    unlockEnding,
    isChapterFinaleNode,
    buildChapterRecapHtml,
    getOverallDiscoveryPct,
    // Bookmarks & Modal
    saveToBookmarkSlot,
    loadFromBookmarkSlot,
    hasAnyBookmark,
    syncStartPageBookmarksButton,
    openJournalModal,
    updateToolbarUI,
    syncCyoaSettingsUI,
    resetAllProgress,
    getPrefs: () => ({ ...prefs }),
  };
})();
