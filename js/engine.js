// Core CYOA Visual Novel Engine for Nature: The Opal's Awakening
(() => {
  const SAVE_KEY = 'nature_arcade_ch1_save_v1';
  const WARDROBE_STORAGE_KEY = 'nature_wardrobe_v1';
  const CUSTOM_CHARS_KEY = 'nature_custom_chars_v1';
  const BIRD_CALLS_KEY = 'nature_bird_calls_v1';
  const DANCE_THEME_KEY = 'nature_last_dance_theme';
  const PROGRESS_STORAGE_KEYS = [
    SAVE_KEY,
    WARDROBE_STORAGE_KEY,
    CUSTOM_CHARS_KEY,
    BIRD_CALLS_KEY,
    DANCE_THEME_KEY,
    'nature_crush_pref',
  ];
  const CRT_KEY = 'nature_crt_v1';
  const SFX_KEY = 'nature_sfx_v1';
  const ROMANCE_LEVEL_KEY = 'nature_romance_level_v1';
  const ROMANCE_LEVEL_LABELS = {
    0: 'Off · Friends Only',
    2: 'On · Subtle Crushes',
  };
  const ROMANCE_LEVEL_DESCS = {
    0: 'Friends only — no crushes or romantic hints.',
    2: 'Subtle hints and light crushes only. No kissing or asking-out drama.',
  };

  function getRomanceTierName(lvl) {
    return lvl > 0 ? 'sweet' : 'friends';
  }

  function loadSavedRomanceLevel() {
    try {
      const raw = localStorage.getItem(ROMANCE_LEVEL_KEY);
      if (raw !== null && raw !== '') {
        const v = Number(raw);
        if (!Number.isNaN(v)) return v <= 0 ? 0 : 2;
      }
    } catch (_) {}
    return 2;
  }

  let selectedRomanceLevel = loadSavedRomanceLevel();

  function getRomanceLevel() {
    if (typeof state !== 'undefined' && state && typeof state.romanceLevel === 'number') {
      return state.romanceLevel <= 0 ? 0 : 2;
    }
    return selectedRomanceLevel <= 0 ? 0 : 2;
  }

  function getRomanceGainMultiplier() {
    return getRomanceLevel() > 0 ? 0.75 : 0;
  }

  const els = {
    titleOverlay: document.getElementById('title-overlay'),
    titleLeaRig: document.getElementById('title-lea-rig'),
    marqueeKicker: document.getElementById('marquee-kicker'),
    btnNewGame: document.getElementById('btn-new-game'),
    btnPlayCh2: document.getElementById('btn-play-ch2'),
    btnPlayCh3: document.getElementById('btn-play-ch3'),
    btnPlayCh4: document.getElementById('btn-play-ch4'),
    btnPlayCh5: document.getElementById('btn-play-ch5'),
    btnPlayCh6: document.getElementById('btn-play-ch6'),
    btnPlayCh7: document.getElementById('btn-play-ch7'),
    btnHome: document.getElementById('btn-home'),
    btnContinue: document.getElementById('btn-continue'),
    startSaveStatus: document.getElementById('start-save-status'),
    btnResetAllStart: document.getElementById('btn-reset-all-start'),
    resetProgressModal: document.getElementById('reset-progress-modal'),
    crtScreen: document.getElementById('crt-screen'),
    stageViewport: document.getElementById('stage-viewport'),
    stageBg: document.getElementById('stage-bg'),
    stageFx: document.getElementById('stage-fx'),
    stageCharacters: document.getElementById('stage-characters'),
    hairFloods: {
      stage: document.getElementById('lea-hair-flood-stage'),
      title: document.getElementById('lea-hair-flood-title'),
      mirror: document.getElementById('lea-hair-flood-mirror'),
    },
    itemReveal: document.getElementById('item-reveal'),
    itemRevealImg: document.getElementById('item-reveal-img'),
    itemRevealLabel: document.getElementById('item-reveal-label'),
    toast: document.getElementById('achievement-toast'),
    toastTitle: document.getElementById('toast-title'),
    dialoguePanel: document.getElementById('dialogue-panel'),
    romanceCueBanner: document.getElementById('romance-cue-banner'),
    speakerTag: document.getElementById('speaker-tag'),
    dialogueMoodPill: document.getElementById('dialogue-mood-pill'),
    dialogueClickArea: document.getElementById('dialogue-click-area'),
    dialogueText: document.getElementById('dialogue-text'),
    advanceCaret: document.getElementById('advance-caret'),
    romanceQuickBar: document.getElementById('romance-quick-bar'),
    choicesList: document.getElementById('choices-list'),
    hudLocation: document.getElementById('hud-location'),
    hudMoodSwatch: document.getElementById('hud-mood-swatch'),
    hudMoodLabel: document.getElementById('hud-mood-label'),
    hudPendant: document.getElementById('hud-pendant'),
    hudPendantImg: document.getElementById('hud-pendant-img'),
    hudScore: document.getElementById('hud-score'),
    birdBadge: document.getElementById('bird-badge'),
    btnTheme: document.getElementById('btn-theme'),
    btnCrt: document.getElementById('btn-crt'),
    btnSfx: document.getElementById('btn-sfx'),
    btnBird: document.getElementById('btn-bird'),
    btnLoveChart: document.getElementById('btn-love-chart'),
    btnMoodDemo: document.getElementById('btn-mood-demo'),
    btnRestart: document.getElementById('btn-restart'),
    birdModal: document.getElementById('bird-modal'),
    btnCloseBird: document.getElementById('btn-close-bird'),
    birdPendantImg: document.getElementById('bird-pendant-img'),
    birdRank: document.getElementById('bird-rank'),
    birdScore: document.getElementById('bird-score'),
    birdSchool: document.getElementById('bird-school'),
    birdTraits: document.getElementById('bird-traits'),
    birdAchCount: document.getElementById('bird-ach-count'),
    birdAchList: document.getElementById('bird-ach-list'),
    birdHootingList: document.getElementById('bird-hooting-list'),
    birdMistingList: document.getElementById('bird-misting-list'),
    loveChartSummary: document.getElementById('love-chart-summary'),
    loveChartList: document.getElementById('love-chart-list'),
    askoutBanner: document.getElementById('askout-banner'),
    linnetCouplesBox: document.getElementById('linnet-couples-box'),
    pairLookupPanel: document.getElementById('pair-lookup-panel'),
    pairLookupForm: document.getElementById('pair-lookup-form'),
    pairNameA: document.getElementById('pair-name-a'),
    pairNameB: document.getElementById('pair-name-b'),
    pairCharDatalist: document.getElementById('pair-char-datalist'),
    pairQuickChips: document.getElementById('pair-quick-chips'),
    pairLookupResult: document.getElementById('pair-lookup-result'),
    boyAsksModal: document.getElementById('boy-asks-modal'),
    boyAsksAvatar: document.getElementById('boy-asks-avatar'),
    boyAsksTitle: document.getElementById('boy-asks-title'),
    boyAsksSubtitle: document.getElementById('boy-asks-subtitle'),
    boyAsksText: document.getElementById('boy-asks-text'),
    btnBoyAsksYes: document.getElementById('btn-boy-asks-yes'),
    btnBoyAsksThink: document.getElementById('btn-boy-asks-think'),
    btnBoyAsksNo: document.getElementById('btn-boy-asks-no'),
    boyBreakupModal: document.getElementById('boy-breakup-modal'),
    boyBreakupAvatar: document.getElementById('boy-breakup-avatar'),
    boyBreakupTitle: document.getElementById('boy-breakup-title'),
    boyBreakupSubtitle: document.getElementById('boy-breakup-subtitle'),
    boyBreakupText: document.getElementById('boy-breakup-text'),
    btnBoyBreakupFriends: document.getElementById('btn-boy-breakup-friends'),
    btnBoyBreakupUnderstand: document.getElementById('btn-boy-breakup-understand'),
    btnBoyBreakupAngry: document.getElementById('btn-boy-breakup-angry'),
    vitalHealthFill: document.getElementById('vital-health-fill'),
    vitalHealthNum: document.getElementById('vital-health-num'),
    vitalConfFill: document.getElementById('vital-conf-fill'),
    vitalConfNum: document.getElementById('vital-conf-num'),
    gameoverModal: document.getElementById('gameover-modal'),
    gameoverTitle: document.getElementById('gameover-title'),
    gameoverText: document.getElementById('gameover-text'),
    btnGameoverReplayCh: document.getElementById('btn-gameover-replay-ch'),
    btnGameoverRestart: document.getElementById('btn-gameover-restart'),
    btnDevCheat: document.getElementById('btn-dev-cheat'),
    devModal: document.getElementById('dev-modal'),
    btnCloseDev: document.getElementById('btn-close-dev'),
    devCharSelect: document.getElementById('dev-char-select'),
    devLeaRange: document.getElementById('dev-lea-range'),
    devLeaVal: document.getElementById('dev-lea-val'),
    devLeaRel: document.getElementById('dev-lea-rel'),
    devOtherLabel: document.getElementById('dev-other-label'),
    devOtherRange: document.getElementById('dev-other-range'),
    devOtherVal: document.getElementById('dev-other-val'),
    devOtherRel: document.getElementById('dev-other-rel'),
    btnDevApply: document.getElementById('btn-dev-apply'),
    btnDevMaxCh: document.getElementById('btn-dev-max-ch'),
    btnDevFullVitals: document.getElementById('btn-dev-full-vitals'),
    btnDevBoyBreakup: document.getElementById('btn-dev-boy-breakup'),
    btnDevNpcDate: document.getElementById('btn-dev-npc-date'),
    devStatus: document.getElementById('dev-status'),
    moodModal: document.getElementById('mood-modal'),
    btnCloseMood: document.getElementById('btn-close-mood'),
    mirrorLeaRig: document.getElementById('mirror-lea-rig'),
    mirrorLeaFace: document.getElementById('mirror-lea-face'),
    mirrorCaption: document.getElementById('mirror-caption'),
    moodButtonsGrid: document.getElementById('mood-buttons-grid'),
  };

  function isTempStoryNode(id) {
    return !id || /^(crush_date_|crush_interlude_|rom_scene_|dance_|walkin_|sw_walkin_|mend_|ex_apol_|momdad_|awk_|enemy_mean_|secret_dd_|rival_fight_|spont_boy_|boys_fight_|too_rom_|boy_date_ask_|dress_shop_|locker_snog_|fam_|pers_)/.test(id);
  }

  function defaultState() {
    return {
      nodeId: 'start',
      lineIdx: 0,
      chapter: 1,
      povId: 'lea',
      locationLabel: 'NORMAL LAND',
      savedAt: null,
      mood: 'relaxed',
      score: null,
      school: 'Unassigned',
      opalUnlocked: false,
      achievements: [],
      met: ['lea'],
      visitedLocations: ['normal_home'],
      traits: { bold: 0, curious: 0, warm: 0, playful: 0 },
      personality: null,
      family: { trust: 75, punishments: { grounded: 0, birdConfiscated: 0, curfew: 0 } },
      flags: {},
      love: {},
      boyLove: {},
      leaRel: {},
      boyRel: {},
      dating: null,
      secretDating: null,
      doubleDateRisk: 0,
      ddCheckCooldown: 0,
      askedByBoy: {},
      thinkingAbout: {},
      boyThinking: {},
      exes: {},
      rejectedBoy: {},
      otherDating: {},
      pairOverrides: {},
      cheatingEnemies: {},
      cheatingTension: {},
      datingTension: 0,
      scenesDating: 0,
      scenesSinceNpcDate: 0,
      npcEventChapter: 0,
      appliedRelNodes: {},
      earnedRelChoices: {},
      firstKissed: {},
      askOutCooldownCh: {},
      dateCooldownCh: {},
      seenChoiceKeys: {},
      playedRomScenes: {},
      walkInTriggeredCh: {},
      danceDate: null,
      danceBuildupSeen: {},
      chapterNodeCounts: {},
      extraMomentsSeen: {},
      exApologized: {},
      lastStoryNodeId: null,
      dateReturnNodeId: null,
      returnAtEndOfNode: false,
      pendingBreakupParentEx: null,
      lastDressShopBoy: null,
      lastBirdMsgByTarget: {},
      coupleStyle: null,
      romanceLevel: selectedRomanceLevel,
      health: 100,
      confidence: 75,
      inventory: [],
      dialogueLog: [],
      consequenceLog: [],
      moodBallUsedCh: {},
      cyoaUnlockedEndings: {},
    };
  }

  let state = defaultState();
  let typingRafId = null;
  let fullText = '';
  let isTyping = false;
  let toastTimer = null;

  // --- Coalesced Save / Load (prevents redundant synchronous JSON.stringify + localStorage writes) ---
  let saveTimer = null;
  let savePending = false;

  function cancelPendingSave() {
    savePending = false;
    if (saveTimer !== null) {
      clearTimeout(saveTimer);
      saveTimer = null;
    }
  }

  function flushSaveState() {
    if (!savePending) return;
    savePending = false;
    if (saveTimer !== null) {
      clearTimeout(saveTimer);
      saveTimer = null;
    }
    try {
      state.savedAt = Date.now();
      localStorage.setItem(SAVE_KEY, JSON.stringify(state));
      syncStartPageProgressUI();
    } catch (_) {}
  }

  function saveState(immediate = false) {
    savePending = true;
    if (immediate) {
      flushSaveState();
      return;
    }
    if (saveTimer === null) {
      saveTimer = setTimeout(flushSaveState, 0);
    }
  }

  window.addEventListener('pagehide', flushSaveState);
  window.addEventListener('beforeunload', flushSaveState);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') flushSaveState();
  });

  function sanitizeMoodForRomance(mood) {
    if (!mood) return mood;
    if (getRomanceLevel() === 0) {
      if (mood === 'in_love') return 'happy';
      if (mood === 'jealous') return 'nervous';
    }
    return mood;
  }

  // Visual romance gates: NEVER show kissing, hand-holding, or in-love blushing CGs below their Romance Level!
  const ROMANTIC_BG_GATES = {
    'assets/scene_ch6_torrence_promise.png': { minRomance: 6, bg: 'assets/bg_bloom_plaza.png', actors: ['torrence', 'lea'] },
    'assets/scene_ch6_birkz_hug.png': { minRomance: 5, bg: 'assets/bg_purple_woods.png', actors: ['birkz', 'lea'] },
    'assets/scene_ch6_weliem_oath.png': { minRomance: 5, bg: 'assets/bg_purple_woods.png', actors: ['weliem', 'lea'] },
    'assets/scene_pov_birkz_ylera.png': { minRomance: 5, bg: 'assets/bg_bloom_tea.png', actors: ['birkz', 'ylera'] },
    'assets/scene_pov_iezen_birkz.png': { minRomance: 5, bg: 'assets/bg_bloom_plaza.png', actors: ['birkz', 'iezen'] },
    'assets/scene_pov_iezen_weliem.png': { minRomance: 5, bg: 'assets/bg_bloom_plaza.png', actors: ['weliem', 'iezen'] },
    'assets/scene_pov_torrence_iezen.png': { minRomance: 5, bg: 'assets/bg_bloom_plaza.png', actors: ['torrence', 'iezen'] },
    'assets/scene_pov_weliem_ylera.png': { minRomance: 5, bg: 'assets/bg_bloom_tea.png', actors: ['ylera', 'weliem'] },
    'assets/scene_ch3_torrence_flirt.png': { minRomance: 3, bg: 'assets/bg_linnet_hallway.png', actors: ['lea', 'torrence'] },
    'assets/scene_pov_birkz_pebbles.png': { minRomance: 3, bg: 'assets/bg_purple_woods.png', actors: ['birkz', 'lea'] },
    'assets/scene_ch3_petal_necklace.png': { minRomance: 2, bg: 'assets/bg_purple_woods.png', actors: ['birkz', 'lea'] },
    'assets/scene_ch5_fountain_confession.png': { minRomance: 2, bg: 'assets/bg_bloom_plaza.png', actors: ['lea', 'torrence'] },
    'assets/scene_ch5_bloom_tea.png': { minRomance: 1, bg: 'assets/bg_bloom_tea.png', actors: ['lea', 'ylera'] },
  };

  function resolveStageVisualsForRomance(node) {
    if (!node) return { bg: null, stage: [], wasSwapped: false };
    const gate = node.bg ? ROMANTIC_BG_GATES[node.bg] : null;
    let effectiveBg = node.bg;
    let effectiveStage = node.stage;
    let wasSwapped = false;

    if (gate && getRomanceLevel() < gate.minRomance) {
      effectiveBg = gate.bg;
      wasSwapped = true;
      if (!effectiveStage || (Array.isArray(effectiveStage) && effectiveStage.length === 0)) {
        effectiveStage = [
          { id: gate.actors[0], x: 34, y: 2, scale: 0.94, pose: 'stand', z: 8 },
          { id: gate.actors[1], x: 68, y: 2, scale: 0.94, pose: 'stand', z: 7 },
        ];
      }
    }

    // Never leave a plain bg_*.png background completely empty with zero characters
    const isEmptyStage = !effectiveStage || (Array.isArray(effectiveStage) && effectiveStage.length === 0);
    const isPlainBg = Boolean(effectiveBg && !/scene_/i.test(effectiveBg));
    if (isEmptyStage && isPlainBg) {
      const povId = (node && node.pov) || getActivePovId() || 'lea';
      const ids = [];
      if (window.CHARACTERS && window.CHARACTERS[povId]) ids.push(povId);
      const addIfChar = (cid) => {
        if (cid && cid !== povId && !ids.includes(cid) && window.CHARACTERS && window.CHARACTERS[cid]) {
          ids.push(cid);
        }
      };
      addIfChar(node.speaker);
      if (Array.isArray(node.lines)) {
        for (const ln of node.lines) {
          if (ln && ln.speaker) addIfChar(ln.speaker);
          if (ids.length >= 3) break;
        }
      }
      if (ids.length === 1) {
        effectiveStage = [{ id: ids[0], x: 50, y: 4, scale: 0.96, pose: 'stand', z: 8 }];
      } else if (ids.length === 2) {
        effectiveStage = [
          { id: ids[0], x: 34, y: 4, scale: 0.95, pose: 'stand', z: 8 },
          { id: ids[1], x: 68, y: 4, scale: 0.95, pose: 'stand', z: 7 },
        ];
      } else if (ids.length >= 3) {
        effectiveStage = [
          { id: ids[0], x: 24, y: 4, scale: 0.94, pose: 'stand', z: 8 },
          { id: ids[1], x: 52, y: 4, scale: 0.94, pose: 'stand', z: 7 },
          { id: ids[2], x: 78, y: 4, scale: 0.94, pose: 'stand', z: 6 },
        ];
      }
    }

    return { bg: effectiveBg, stage: effectiveStage, wasSwapped };
  }

  function loadSavedState() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed.nodeId === 'string' && parsed.nodeId.length > 0) {
        const base = defaultState();
        const mergedFamily = parsed.family && typeof parsed.family === 'object'
          ? {
              trust: typeof parsed.family.trust === 'number' ? parsed.family.trust : 75,
              punishments: {
                grounded: 0,
                birdConfiscated: 0,
                curfew: 0,
                ...(parsed.family.punishments || {}),
              },
            }
          : base.family;
        // Always honor the user's current Romance Slider over a stale saved romanceLevel!
        return {
          ...base,
          ...parsed,
          traits: { ...base.traits, ...(parsed.traits || {}) },
          family: mergedFamily,
          romanceLevel: selectedRomanceLevel,
        };
      }
    } catch (_) {}
    return null;
  }

  function hasSavedGame() {
    try {
      return Boolean(localStorage.getItem(SAVE_KEY));
    } catch (_) {
      return false;
    }
  }

  function hasAnyStoredProgress() {
    if (hasSavedGame()) return true;
    try {
      const customRaw = localStorage.getItem(CUSTOM_CHARS_KEY);
      if (customRaw && JSON.parse(customRaw).length > 0) return true;
    } catch (_) {}
    if (window.WardrobeSystem && window.WardrobeSystem.hasCustomized && window.WardrobeSystem.hasCustomized()) {
      return true;
    }
    if (window.BirdCallAI && window.BirdCallAI.hasStoredHistory && window.BirdCallAI.hasStoredHistory()) {
      return true;
    }
    if (window.CYOAMechanics && window.CYOAMechanics.hasAnyBookmark && window.CYOAMechanics.hasAnyBookmark()) {
      return true;
    }
    try {
      const callsRaw = localStorage.getItem(BIRD_CALLS_KEY);
      if (callsRaw && Object.keys(JSON.parse(callsRaw) || {}).length > 0) return true;
    } catch (_) {}
    return false;
  }

  function getSavedProgressSummary() {
    const saved = loadSavedState();
    if (!saved) return null;
    const node = window.STORY_CH1 && window.STORY_CH1[saved.nodeId];
    const povId = (node && node.pov) || saved.povId || 'lea';
    const charObj = window.CHARACTERS && window.CHARACTERS[povId];
    const charName = charObj ? charObj.name.split(' ')[0] : (povId.charAt(0).toUpperCase() + povId.slice(1));
    const chapter = (node && node.chapter) || saved.chapter || 1;
    const achCount = Array.isArray(saved.achievements) ? saved.achievements.length : 0;
    return {
      nodeId: saved.nodeId,
      povId,
      charName,
      chapter,
      achCount,
      savedAt: saved.savedAt || null,
    };
  }

  function syncStartPageProgressUI(resetJustHappened = false) {
    const summary = getSavedProgressSummary();
    if (els.btnContinue) {
      if (summary) {
        const achText = summary.achCount > 0 ? ` · ${summary.achCount} ★` : '';
        els.btnContinue.textContent = `Continue — ${summary.charName}, Ch. ${summary.chapter}${achText}`;
        els.btnContinue.classList.remove('hidden');
      } else {
        els.btnContinue.textContent = 'Continue Saved Game';
        els.btnContinue.classList.add('hidden');
      }
    }
    if (els.startSaveStatus) {
      els.startSaveStatus.classList.toggle('is-reset-done', Boolean(resetJustHappened));
      if (resetJustHappened) {
        els.startSaveStatus.textContent = 'Save cleared — ready for a fresh start.';
      } else if (summary) {
        const achText = summary.achCount > 0 ? ` · ${summary.achCount} achievements` : '';
        els.startSaveStatus.textContent = `Saved: ${summary.charName}, Ch. ${summary.chapter}${achText}`;
      } else if (hasAnyStoredProgress()) {
        els.startSaveStatus.textContent = 'Customizations saved locally';
      } else {
        els.startSaveStatus.textContent = 'Auto-saves locally';
      }
    }
  }

  // --- Image Preloader (LRU-capped for zero transition flash) ---
  const preloadedImages = new Map();
  const MAX_PRELOADED_IMAGES = 28;

  function preloadImage(src) {
    if (!src || preloadedImages.has(src)) return;
    if (preloadedImages.size >= MAX_PRELOADED_IMAGES) {
      const oldest = preloadedImages.keys().next().value;
      preloadedImages.delete(oldest);
    }
    const img = new Image();
    img.decoding = 'async';
    img.src = src;
    preloadedImages.set(src, img);
  }

  function preloadNextBackgrounds(node) {
    if (!node || !window.STORY_CH1) return;
    const candidates = [];
    if (typeof node.next === 'string') candidates.push(node.next);
    if (Array.isArray(node.choices)) {
      for (let i = 0; i < node.choices.length; i++) {
        const c = node.choices[i];
        if (c && typeof c.next === 'string') candidates.push(c.next);
      }
    }
    for (let i = 0; i < candidates.length; i++) {
      const target = window.STORY_CH1[candidates[i]];
      if (target && target.bg) preloadImage(target.bg);
    }
  }

  // --- Mood Helper ---
  function applyMoodToRig(rigEl, moodKey) {
    if (!rigEl) return;
    const mood = window.LEA_MOODS[moodKey] || window.LEA_MOODS.relaxed;
    if (rigEl.dataset.mood === moodKey && rigEl.dataset.moodApplied === '1') return;
    rigEl.style.setProperty('--lea-hair-color', mood.hex);
    rigEl.dataset.mood = moodKey;
    rigEl.dataset.moodApplied = '1';
    const filterKey = rigEl.dataset.filter || 'stage';
    const floodEl = (els.hairFloods && els.hairFloods[filterKey]) || document.getElementById(`lea-hair-flood-${filterKey}`);
    if (floodEl && floodEl.getAttribute('flood-color') !== mood.hex) {
      floodEl.setAttribute('flood-color', mood.hex);
    }
    const faceImg = rigEl.querySelector('.lea-face-img');
    if (faceImg && faceImg.getAttribute('src') !== mood.face) {
      faceImg.src = mood.face;
    }
  }

  function updateHud() {
    const mood = window.LEA_MOODS[state.mood] || window.LEA_MOODS.relaxed;
    const activePovHud = getActivePovId();
    const activeCharHud = window.CHARACTERS && window.CHARACTERS[activePovHud];
    const birdSub = document.querySelector('.bird-subtitle');
    if (birdSub && activeCharHud) {
      birdSub.textContent = `Thumbprint Authorized • ${activeCharHud.name}`;
    }
    const hudMoodChip = document.getElementById('hud-mood');
    if (hudMoodChip && activeCharHud) {
      hudMoodChip.title = activePovHud === 'lea'
        ? 'Lea’s Mood & Hair Color'
        : `${activeCharHud.name.split(' ')[0]}’s Current Mood`;
    }
    const curNodeHud = window.STORY_CH1 && window.STORY_CH1[state.nodeId];
    if (activePovHud && activePovHud !== 'lea') {
      const povShortHud = (activeCharHud ? activeCharHud.name.split(' ')[0] : activePovHud).toUpperCase();
      const ppHud = window.POV_POWER_PILLS && window.POV_POWER_PILLS[activePovHud];
      if (ppHud) {
        const stateLabelHud = (curNodeHud && curNodeHud.powerState && ppHud.states[curNodeHud.powerState]) || mood.label.toUpperCase();
        els.hudMoodSwatch.style.backgroundColor = ppHud.color;
        els.hudMoodLabel.textContent = `${ppHud.label}: ${stateLabelHud}`;
      } else {
        els.hudMoodSwatch.style.backgroundColor = mood.hex;
        els.hudMoodLabel.textContent = `${povShortHud} • ${mood.label.toUpperCase()}`;
      }
      const pendantSrc = 'assets/item_pendant_opal.png';
      if (els.hudPendantImg.getAttribute('src') !== pendantSrc) {
        els.hudPendantImg.src = pendantSrc;
      }
      els.hudScore.textContent = `POV: ${povShortHud}`;
      els.hudPendant.classList.add('opal-unlocked');
    } else {
      els.hudMoodSwatch.style.backgroundColor = mood.hex;
      els.hudMoodLabel.textContent = `${mood.label.toUpperCase()} (${mood.colorName.toUpperCase()})`;

      const pendantSrc = state.opalUnlocked ? 'assets/item_pendant_opal.png' : 'assets/item_pendant_white.png';
      if (els.hudPendantImg.getAttribute('src') !== pendantSrc) {
        els.hudPendantImg.src = pendantSrc;
      }
      els.hudScore.textContent = state.opalUnlocked ? `SCORE: ${state.score}` : 'SCORE: ---';
      els.hudPendant.classList.toggle('opal-unlocked', Boolean(state.opalUnlocked));
    }

    els.birdBadge.textContent = String(state.achievements.length);

    // Update Lea's Health & Confidence bars
    const hp = Math.max(0, Math.min(100, state.health ?? 100));
    const conf = Math.max(0, Math.min(100, state.confidence ?? 75));
    if (els.vitalHealthFill && els.vitalHealthNum) {
      els.vitalHealthFill.style.width = `${hp}%`;
      els.vitalHealthFill.classList.toggle('low', hp <= 25);
      els.vitalHealthNum.textContent = String(hp);
    }
    if (els.vitalConfFill && els.vitalConfNum) {
      els.vitalConfFill.style.width = `${conf}%`;
      els.vitalConfFill.classList.toggle('low', conf <= 25);
      els.vitalConfNum.textContent = String(conf);
    }
    if (window.PersonalitySystem && window.PersonalitySystem.updateHudBadge) {
      window.PersonalitySystem.updateHudBadge();
    }
  }

  function applyVitalsDelta(healthDelta = 0, confDelta = 0) {
    if (healthDelta) state.health = Math.max(0, Math.min(100, (state.health ?? 100) + healthDelta));
    if (confDelta) state.confidence = Math.max(0, Math.min(100, (state.confidence ?? 75) + confDelta));
    updateHud();
    if (healthDelta || confDelta) saveState();
    if (state.health <= 0) {
      triggerGameOver('health');
      return true;
    }
    if (state.confidence <= 0) {
      triggerGameOver('confidence');
      return true;
    }
    return false;
  }

  function triggerGameOver(reason) {
    if (!els.gameoverModal) return;
    window.ArcadeAudio.rumble();
    if (window.CYOAMechanics) {
      window.CYOAMechanics.stopAutoAndSkip();
      window.CYOAMechanics.cancelTimedChoice();
      window.CYOAMechanics.unlockEnding('end_detour_overloaded');
      window.CYOAMechanics.updateToolbarUI();
    }
    if (els.birdModal && els.birdModal.open) els.birdModal.close();
    if (els.moodModal && els.moodModal.open) els.moodModal.close();
    if (els.boyAsksModal && els.boyAsksModal.open) els.boyAsksModal.close();
    if (els.boyBreakupModal && els.boyBreakupModal.open) els.boyBreakupModal.close();
    const cyoaMod = document.getElementById('cyoa-journal-modal');
    if (cyoaMod && cyoaMod.open) cyoaMod.close();

    const povIdG = getActivePovId();
    const povCharG = window.CHARACTERS[povIdG] || window.CHARACTERS.lea;
    const povShortG = povCharG ? povCharG.name.split(' ')[0] : 'Lea';
    if (reason === 'health') {
      els.gameoverTitle.textContent = `${povShortG.toUpperCase()} RAN OUT OF HEALTH!`;
      els.gameoverText.textContent = `${povShortG} pushed their energy way too far and collapsed. You must replay the chapter to keep them safe!`;
    } else {
      els.gameoverTitle.textContent = `${povShortG.toUpperCase()} LOST ALL CONFIDENCE!`;
      els.gameoverText.textContent = `Overwhelmed and doubting themselves, ${povShortG} couldn’t keep going. You must replay the chapter and rebuild their confidence!`;
    }
    if (!els.gameoverModal.open) els.gameoverModal.showModal();
  }

  function getRankTitle(count) {
    if (count >= 20) return 'Royalty';
    if (count >= 13) return 'Idol';
    if (count >= 8) return 'Superstar';
    if (count >= 4) return 'Acknowledged';
    return 'Newcomer';
  }

  function unlockAchievement(id) {
    if (!id || !window.ACHIEVEMENTS[id]) return;
    if (state.achievements.includes(id)) return;
    state.achievements.push(id);
    saveState();
    els.toastTitle.textContent = window.ACHIEVEMENTS[id].title;
    els.toast.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => els.toast.classList.add('hidden'), 3200);
  }

  // --- Ambient Stage FX ---
  let lastFxType = null;
  function renderFx(type) {
    const normalized = (!type || type === 'none' || type === 'bubbles') ? 'none' : type;
    if (normalized === lastFxType) return;
    lastFxType = normalized;
    if (normalized === 'none') {
      els.stageFx.replaceChildren();
      return;
    }
    const frag = document.createDocumentFragment();
    const count = 10;
    const cls = `fx-particle ${normalized === 'snow' ? 'fx-snow' : 'fx-mote'}`;
    for (let i = 0; i < count; i++) {
      const node = document.createElement('div');
      node.className = cls;
      node.style.left = `${(i * 13 + 7) % 92}%`;
      node.style.animationDuration = `${4 + (i % 4) * 1.1}s`;
      node.style.animationDelay = `${(i % 5) * 0.6}s`;
      frag.appendChild(node);
    }
    els.stageFx.replaceChildren(frag);
  }

  // --- Character Staging (Diffed: zero DOM teardown when cast/poses haven't changed) ---
  let lastStageSignature = '';
  let renderedActorEls = new Map();

  function createLeaRigElement(moodKey) {
    const rig = document.createElement('div');
    rig.className = 'lea-rig char-sprite';
    rig.dataset.filter = 'stage';
    rig.innerHTML = `
      <img class="lea-layer lea-hair-img lea-hair-stage" src="assets/lea_hair_mask.png" alt="" decoding="async">
      <img class="lea-layer lea-body-img" src="assets/lea_body.png" alt="Lea" decoding="async">
      <img class="lea-layer lea-face-img" src="assets/lea_face_relaxed.png" alt="" decoding="async">
    `;
    applyMoodToRig(rig, moodKey);
    return rig;
  }

  function renderStageCharacters(stageSpec = {}, activeSpeaker = null, forceRebuild = false) {
    const container = els.stageCharacters || document.getElementById('stage-characters');
    if (!container) return;
    if (window.RomanceStageDirector && window.RomanceStageDirector.isActive && window.RomanceStageDirector.isActive()) {
      container.replaceChildren();
      return;
    }

    // Normalize legacy { left, center, right } object OR rich array [{ id, x, y, scale, pose, flip, z }]
    let actors = [];
    if (Array.isArray(stageSpec)) {
      actors = stageSpec;
    } else if (stageSpec && typeof stageSpec === 'object') {
      const defaults = { left: 22, center: 50, right: 78 };
      for (const [pos, val] of Object.entries(stageSpec)) {
        if (!val) continue;
        if (typeof val === 'string') {
          actors.push({ id: val, x: defaults[pos] ?? 50, y: 2, scale: 1, pose: 'stand', z: pos === 'center' ? 6 : 5 });
        } else if (typeof val === 'object' && val.id) {
          actors.push({ x: defaults[pos] ?? 50, y: 2, scale: 1, pose: 'stand', z: pos === 'center' ? 6 : 5, ...val });
        }
      }
    }

    if (window.StoryAdaptivity && window.StoryAdaptivity.adaptStageActors) {
      actors = window.StoryAdaptivity.adaptStageActors(actors, state);
    }

    const selectedPlayable = window.WardrobeSystem ? window.WardrobeSystem.getSelectedChar() : 'lea';
    const activeOutfit = window.WardrobeSystem ? window.WardrobeSystem.getOutfit() : null;
    const outfitSig = activeOutfit
      ? `${selectedPlayable}:${activeOutfit.cape}:${activeOutfit.top}:${activeOutfit.shoes}:${activeOutfit.accessory}:${activeOutfit.palette}`
      : selectedPlayable;

    // Build lightweight cast/pose signature so dialogue line advances skip full DOM teardown
    let sig = outfitSig;
    for (let i = 0; i < actors.length; i++) {
      const a = actors[i];
      if (!a || !a.id) continue;
      sig += `|${a.id},${a.x ?? 50},${a.y ?? 2},${a.scale ?? 1},${a.pose || 'stand'},${a.flip ? 1 : 0},${a.z ?? 5}`;
    }

    if (!forceRebuild && sig === lastStageSignature && container.childElementCount > 0) {
      // Fast path: update speaking/dimmed classes & Lea's mood in place without touching DOM structure!
      for (const [charId, wrap] of renderedActorEls) {
        if (activeSpeaker) {
          wrap.classList.toggle('speaking', activeSpeaker === charId);
          wrap.classList.toggle('dimmed', activeSpeaker !== charId);
        } else {
          wrap.classList.remove('speaking', 'dimmed');
        }
        if (charId === 'lea') {
          const leaRig = wrap.querySelector('.lea-rig');
          if (leaRig) {
            const moodChanged = state.mood !== state._lastRenderedMood;
            applyMoodToRig(leaRig, state.mood);
            if (moodChanged) {
              leaRig.classList.remove('mood-pop');
              requestAnimationFrame(() => leaRig.classList.add('mood-pop'));
              state._lastRenderedMood = state.mood;
            }
          }
        }
      }
      return;
    }

    lastStageSignature = sig;
    renderedActorEls = new Map();
    const frag = document.createDocumentFragment();

    let actorIdx = 0;
    for (const actor of actors) {
      const charId = actor.id;
      if (!charId) continue;

      const wrap = document.createElement('div');
      const pose = actor.pose || 'stand';
      wrap.className = `stage-actor pose-${pose}`;
      if (actor.flip) wrap.classList.add('flipped');
      wrap.style.setProperty('--actor-x', `${actor.x ?? 50}%`);
      wrap.style.setProperty('--actor-y', `${actor.y ?? 2}%`);
      wrap.style.setProperty('--actor-scale', String(actor.scale ?? 1));
      wrap.style.setProperty('--actor-z', String(actor.z ?? 5));
      wrap.style.setProperty('--actor-delay', `${(actorIdx * 0.85).toFixed(2)}s`);
      actorIdx += 1;

      const body = document.createElement('div');
      body.className = 'actor-body';

      const isPlayerActor = (charId === selectedPlayable && window.WardrobeSystem && activeOutfit);
      const backMarkup = isPlayerActor ? window.WardrobeSystem.buildBackLayerHtml(activeOutfit) : '';
      const frontMarkup = isPlayerActor ? window.WardrobeSystem.buildFrontLayerHtml(activeOutfit) : '';

      if (backMarkup) {
        const backOv = document.createElement('div');
        backOv.className = 'stage-outfit-back';
        backOv.innerHTML = backMarkup;
        body.appendChild(backOv);
      }

      if (charId === 'lea') {
        const leaRig = createLeaRigElement(state.mood);
        if (isPlayerActor) {
          const bodyImg = leaRig.querySelector('.lea-body-img');
          if (bodyImg) bodyImg.src = window.WardrobeSystem.getBaseImg('lea', activeOutfit);
        }
        if (state.mood !== state._lastRenderedMood) {
          leaRig.classList.add('mood-pop');
        }
        state._lastRenderedMood = state.mood;
        body.appendChild(leaRig);
      } else if (window.CHARACTERS[charId]) {
        const img = document.createElement('img');
        img.className = 'char-sprite';
        img.decoding = 'async';
        img.src = isPlayerActor
          ? window.WardrobeSystem.getBaseImg(charId, activeOutfit)
          : window.CHARACTERS[charId].img;
        img.alt = window.CHARACTERS[charId].name;
        body.appendChild(img);
      }

      if (frontMarkup) {
        const ov = document.createElement('div');
        ov.className = 'stage-outfit-overlay';
        ov.innerHTML = frontMarkup;
        body.appendChild(ov);
      }

      wrap.appendChild(body);

      if (activeSpeaker) {
        if (activeSpeaker === charId) wrap.classList.add('speaking');
        else wrap.classList.add('dimmed');
      }

      renderedActorEls.set(charId, wrap);
      frag.appendChild(wrap);
    }

    container.replaceChildren(frag);
  }

  // --- Typewriter & Turn-by-Turn Dialogue ---
  let activeLines = null;
  let activeLineIdx = 0;

  function hasMoreLinesInNode() {
    return Array.isArray(activeLines) && activeLineIdx < activeLines.length - 1;
  }

  function finishTyping() {
    if (typingRafId !== null) {
      cancelAnimationFrame(typingRafId);
      typingRafId = null;
    }
    isTyping = false;
    document.body.classList.remove('is-typing');
    els.dialogueText.textContent = fullText;
    const node = window.STORY_CH1[state.nodeId];
    if (hasMoreLinesInNode()) {
      els.advanceCaret.classList.remove('hidden');
      if (window.CYOAMechanics) window.CYOAMechanics.scheduleAutoOrSkipIfReady();
      return;
    }
    if (node && node.choices && node.choices.length > 0) {
      renderChoices(node.choices);
      els.advanceCaret.classList.add('hidden');
      if (window.CYOAMechanics) window.CYOAMechanics.scheduleAutoOrSkipIfReady();
    } else if (node && resolveNextNode(node)) {
      els.advanceCaret.classList.remove('hidden');
      if (window.CYOAMechanics) window.CYOAMechanics.scheduleAutoOrSkipIfReady();
    }
  }

  function updateRomanceCueBanner(node, activeSpeaker) {
    if (!els.romanceCueBanner) return;
    const romLvl = getRomanceLevel();
    if (romLvl === 0) {
      els.romanceCueBanner.classList.add('hidden');
      return;
    }
    // Keep the dialogue stage clean and story-focused; relationship status lives in ♥ Relationships
    els.romanceCueBanner.classList.add('hidden');
  }

  function applySpeakerUI(node, speakerId, lineMood) {
    const cleanLineMood = sanitizeMoodForRomance(lineMood);
    if (cleanLineMood && cleanLineMood !== state.mood) {
      state.mood = cleanLineMood;
      updateHud();
    }
    const activePov = node.pov || 'lea';
    if (speakerId && window.CHARACTERS[speakerId]) {
      const shortName = window.CHARACTERS[speakerId].name.split(' ')[0].toUpperCase();
      const label = speakerId === activePov
        ? `YOU (${shortName})`
        : window.CHARACTERS[speakerId].name.toUpperCase();
      els.speakerTag.textContent = label;
      els.speakerTag.classList.remove('hidden');
      if (els.dialoguePanel) {
        els.dialoguePanel.classList.add('is-spoken');
        els.dialoguePanel.classList.remove('is-narration');
      }
    } else {
      els.speakerTag.textContent = 'NARRATOR';
      els.speakerTag.classList.remove('hidden');
      if (els.dialoguePanel) {
        els.dialoguePanel.classList.remove('is-spoken');
        els.dialoguePanel.classList.add('is-narration');
      }
    }
    if (node.pov && window.POV_POWER_PILLS && window.POV_POWER_PILLS[node.pov]) {
      const pp = window.POV_POWER_PILLS[node.pov];
      const stateLabel = (node.powerState && pp.states[node.powerState]) || Object.values(pp.states)[0];
      els.dialogueMoodPill.textContent = `${pp.label}: ${stateLabel}`;
      els.dialogueMoodPill.style.borderColor = pp.color;
      els.dialogueMoodPill.classList.remove('hidden');
    } else {
      const moodInfo = window.LEA_MOODS[state.mood] || window.LEA_MOODS.relaxed;
      els.dialogueMoodPill.textContent = `HAIR: ${moodInfo.colorName.toUpperCase()} (${moodInfo.label})`;
      els.dialogueMoodPill.style.borderColor = moodInfo.hex;
      els.dialogueMoodPill.classList.remove('hidden');
    }
    const resolvedVis = resolveStageVisualsForRomance(node);
    renderStageCharacters(resolvedVis.stage, speakerId);
    updateRomanceCueBanner(node, speakerId);
    renderRomanceQuickBar(node);
  }

  function getStageRomanticTargets(node) {
    if (!node || !node.stage) return [];
    const povId = getActivePovId();
    const isBoyPov = isBoyCharacter(povId);
    const stageIds = Array.isArray(node.stage)
      ? node.stage.map((a) => a && a.id)
      : Object.values(node.stage).map((v) => (typeof v === 'string' ? v : v && v.id));
    return stageIds.filter((id, idx) => {
      if (!id || id === povId || stageIds.indexOf(id) !== idx) return false;
      return isCrushTargetAllowed(povId, id);
    });
  }

  function getPairKeySorted(a, b) {
    return [a, b].sort().join('|');
  }

  function hasKissedPair(a, b) {
    return Boolean(state.firstKissed && state.firstKissed[getPairKeySorted(a, b)]);
  }

  function playRomanticMomentScene(targetId, action = 'kiss', nodeOverride = null, explicitWitnessIds = []) {
    const romLvlNow = getRomanceLevel();
    if (romLvlNow === 0) return false;
    if (romLvlNow < 5 && /kiss|snog/i.test(String(action || ''))) return false;
    if (!window.RomanceStageDirector || !targetId) return false;
    const povId = getActivePovId();
    if (!povId || targetId === povId) return false;
    const node = nodeOverride || (window.STORY_CH1 && window.STORY_CH1[state.nodeId]) || null;
    const isDatingNow = typeof getPovDatingTargetId === 'function'
      ? getPovDatingTargetId(povId) === targetId
      : state.dating === targetId;
    return window.RomanceStageDirector.play({
      povId,
      targetId,
      node,
      action,
      romLvl: getRomanceLevel(),
      isDating: isDatingNow,
      coupleStyle: state.coupleStyle || '',
      explicitWitnessIds,
    });
  }

  function markKissedPair(a, b, action = 'kiss', nodeOverride = null, explicitWitnessIds = []) {
    state.firstKissed = { ...(state.firstKissed || {}), [getPairKeySorted(a, b)]: true };
    const povId = getActivePovId();
    const targetId = (a === povId) ? b : a;
    playRomanticMomentScene(targetId, action, nodeOverride, explicitWitnessIds);
  }

  const COUPLE_STYLES = {
    loud_proud: { label: '📣 Loud & Proud', desc: 'Hold hands, hug & kiss right in front of everyone!' },
    private: { label: '🌙 Private Couple', desc: 'Quiet glances in public, deeply romantic in private.' },
    playful: { label: '✨ Playful & Teasing', desc: 'Nonstop banter, laughing mid-kiss & best-friend energy.' },
    secret: { label: '🤫 Secret Romance', desc: 'Hidden sparks & thrilling stolen moments nobody knows!' },
  };

  function evaluateKissTiming(node, povId, targetId) {
    const isLeaPov = povId === 'lea';
    const povChar = window.CHARACTERS[povId];
    const targetChar = window.CHARACTERS[targetId];
    const pA = { id: povId, name: povChar ? povChar.name : povId, shortName: (povChar ? povChar.name : povId).split(' ')[0] };
    const pB = { id: targetId, name: targetChar ? targetChar.name : targetId, shortName: (targetChar ? targetChar.name : targetId).split(' ')[0] };
    const pair = getPairRelationship(pA, pB);
    const otherRel = isLeaPov ? getBoyRelType(targetId) : pair.bToA.rel;
    const otherPts = isLeaPov ? getBoyLovePoints(targetId) : pair.bToA.score;
    const isDatingNow = getPovDatingTargetId(povId) === targetId;

    // Check if scene is public / teacher-supervised / bad timing
    const stageIds = Array.isArray(node.stage)
      ? node.stage.map((a) => a && a.id)
      : node.stage ? Object.values(node.stage).map((v) => (typeof v === 'string' ? v : v && v.id)) : [];
    const hasTeacher = stageIds.some((id) => /^(prof_|coach_|doctor_|lotus_|inde|lezel|colper|niesea)/.test(id || ''));
    const bg = (node.bg || '').toLowerCase();
    const isPublicBadBg = /energincia|synergy_gym|lunchroom|infirmary|testing|inde_hall/.test(bg);
    const explicitBad = node.kissTiming === 'bad';
    const explicitGood = node.kissTiming === 'good';
    const isLoudProud = isDatingNow && state.coupleStyle === 'loud_proud';

    if (explicitBad || hasTeacher || (isPublicBadBg && !isLoudProud)) {
      return { ok: false, reason: 'public', isDatingNow, otherRel, otherPts };
    }
    if (isDatingNow) {
      return { ok: true, reason: isLoudProud && isPublicBadBg ? 'loud_proud_public' : 'dating', isDatingNow, otherRel, otherPts };
    }
    if (otherRel === 'enemy' || otherRel === 'wary' || otherRel === 'acquaintance') {
      return { ok: false, reason: 'too_soon', isDatingNow, otherRel, otherPts };
    }
    const likesBack = otherRel === 'crush' || otherRel === 'big_crush' || otherPts >= 28;
    if (!likesBack && !explicitGood) {
      return { ok: false, reason: 'not_ready', isDatingNow, otherRel, otherPts };
    }
    return { ok: true, reason: 'moment', isDatingNow, otherRel, otherPts };
  }

  function handleContextualKiss(node, targetId, kissKind) {
    const povId = getActivePovId();
    const povChar = window.CHARACTERS[povId];
    const targetChar = window.CHARACTERS[targetId];
    if (!targetChar) return;
    const caller = povChar ? povChar.name.split(' ')[0] : 'Lea';
    const tName = targetChar.name.split(' ')[0];
    const timing = evaluateKissTiming(node, povId, targetId);

    if (!timing.ok) {
      // BAD TIMING — noticeable negative relationship & personality impact
      window.ArcadeAudio.click();
      state.mood = 'embarrassed';
      if (window.PersonalitySystem) {
        window.PersonalitySystem.adjustPoints(povId, { charm: -1, patience: -1 }, `Awkward kiss timing with ${tName}`);
      }
      applyRelationshipUpdate({
        love: { [targetId]: -2 },
        boyLove: { [targetId]: -5 },
      });
      applyVitalsDelta(0, -5);
      saveState();
      const awkwardMsg = timing.reason === 'public'
        ? `${tName} blinks and gently steps back, glancing around nervously. Whoa—${caller}, wait… not right here in front of everyone! (Awkward timing: -6 feelings)`
        : timing.reason === 'too_soon'
          ? `${tName} freezes and pulls back, looking totally caught off guard. Uh… ${caller}, we barely know each other yet! That’s way too fast. (Too soon: -6 feelings)`
          : `${tName} gently catches your shoulders and steps back with a tense smile. ${caller}… I really care about you, I’m just not ready for that right now. (Not the right time: -6 feelings)`;
      els.dialogueText.textContent = awkwardMsg;
      updateHud();
      updateRomanceCueBanner(node, targetId);
      return;
    }

    // RIGHT MOMENT!
    window.ArcadeAudio.fanfare();
    state.mood = 'in_love';
    const firstTime = !hasKissedPair(povId, targetId);
    const kissAction = kissKind === 'long_kiss'
      ? (state.coupleStyle === 'loud_proud' ? 'dip_kiss' : 'long_kiss')
      : (getRomanceLevel() <= 3 ? 'cheek_peck' : 'kiss');
    markKissedPair(povId, targetId, kissAction, node);
    const pts = kissKind === 'long_kiss' ? 10 : 12;
    const nextBoyRel = timing.isDatingNow ? 'dating' : (timing.otherPts >= 50 ? 'big_crush' : 'crush');
    applyRelationshipUpdate({
      love: { [targetId]: pts },
      boyLove: { [targetId]: pts },
      setRel: { [targetId]: timing.isDatingNow ? 'dating' : 'crush' },
      setBoyRel: { [targetId]: nextBoyRel },
      isKiss: true,
    });
    updateHud();
    saveState();

    const powerFlairs = {
      torrence: 'a warm gust of Wind swirls sparkling mist around you both',
      birkz: 'his Gravity flickers and purple petals float right off the ground',
      weliem: 'his guarded walls melt away into the softest, happiest smile',
      lea: 'her opalescent hair bursts into glowing rose-pink and gold',
      ylera: 'pastel pink Mist curls warmly around the two of you',
      iezen: 'the clouds overhead part into a tiny shimmering rainbow',
    };
    const flair = powerFlairs[targetId] || 'warm Natural energy shimmers around you both';

    if (kissKind === 'long_kiss') {
      if (state.coupleStyle === 'loud_proud') {
        state.flags = { ...(state.flags || {}), loudProudKissedPublic: true, loudProudKissPartner: targetId };
        // Rival notices and reacts!
        const rivals = ['torrence', 'birkz', 'weliem'].filter((r) => r !== targetId && r !== povId);
        const rivalId = rivals[0];
        const rivalName = rivalId && window.CHARACTERS[rivalId] ? window.CHARACTERS[rivalId].name.split(' ')[0] : 'everyone';
        if (rivalId) {
          state.boyLove[rivalId] = Math.max(0, getBoyLovePoints(rivalId) - 4);
        }
        saveState();
        els.dialogueText.textContent = `Right out in the open, ${tName} pulls you close with a fearless grin, cups your face, and shares a long, breathtaking, movie-worthy kiss—${flair}! Nearby, Ylera shrieks “POWER COUPLE!!” while ${rivalName} freezes and looks away. By tomorrow, literally ALL of Linnet is going to be talking about you two!`;
      } else if (state.coupleStyle === 'playful') {
        els.dialogueText.textContent = `${tName} laughs softly, pulls you close, and kisses you so sweetly that your knees almost go weak—${flair}! When you pull back, ${tName} grins: Okay, I’m officially never letting go of you, ${caller}.`;
      } else if (state.coupleStyle === 'secret') {
        els.dialogueText.textContent = `${tName} checks that nobody is looking, pulls you close with a racing heartbeat, and shares a long, thrilling, breathless kiss—${flair}! Best secret in Nature, ${tName} whispers.`;
      } else {
        els.dialogueText.textContent = `Time slows to a standstill as ${tName} gently cradles your face, leans in, and shares a long, deeply romantic, heart-melting kiss with you—${flair}! When you finally pull apart, ${tName} rests their forehead against yours and whispers: I never want this moment to end, ${caller}.`;
      }
    } else if (firstTime) {
      els.dialogueText.textContent = `Everything around you fades into a soft glow as ${tName} gently takes your hand, steps close, and shares your very first kiss—tender, breathless, and unforgettable, while ${flair}! When you pull back, both of your hearts are racing and ${tName} whispers: Whoa… I’m so glad my first kiss was with you, ${caller}.`;
    } else {
      els.dialogueText.textContent = `${tName} smiles softly, cups your cheek, and shares a warm, lingering kiss with you—${flair}! Your heart flutters as they keep their fingers laced tightly with yours.`;
    }
    if (lastCheatingDramaMsg) {
      els.dialogueText.textContent += ` ${lastCheatingDramaMsg}`;
      lastCheatingDramaMsg = null;
    }
    updateRomanceCueBanner(node, targetId);
  }

  // Keep the old always-on quick bar hidden — kiss options now appear ONLY as real contextual choices in actual moments!
  function renderRomanceQuickBar() {
    if (els.romanceQuickBar) {
      els.romanceQuickBar.classList.add('hidden');
      els.romanceQuickBar.innerHTML = '';
    }
  }

  function showCurrentLine(node) {
    if (els.dialoguePanel) els.dialoguePanel.scrollTop = 0;
    const line = activeLines[activeLineIdx];
    const speakerId = line.speaker !== undefined ? line.speaker : node.speaker;
    applySpeakerUI(node, speakerId, line.mood);
    if (window.CYOAMechanics && line && line.text) {
      const spLabel = (speakerId && window.CHARACTERS[speakerId])
        ? window.CHARACTERS[speakerId].name
        : 'Narrator';
      window.CYOAMechanics.recordDialogueLine(spLabel, line.text, line.mood || state.mood, node.locationLabel || state.locationLabel, state.chapter || node.chapter || 1);
    }
    const pitch = speakerId && window.CHARACTERS[speakerId]
      ? window.CHARACTERS[speakerId].pitch
      : 430;
    typeText(line.text, pitch);
  }

  const TEXT_SPEED_KEY = 'nature_text_speed_v1';
  const SIDE_SCENES_KEY = 'nature_side_scenes_v1';
  let textSpeedMode = localStorage.getItem(TEXT_SPEED_KEY) || 'normal';
  let sideScenesEnabled = localStorage.getItem(SIDE_SCENES_KEY) !== 'off';

  function getTextSpeedMs() {
    if (textSpeedMode === 'instant') return 0;
    if (textSpeedMode === 'fast') return 7;
    if (textSpeedMode === 'slow') return 34;
    return 18;
  }

  function typeText(text, pitch = 440) {
    if (typingRafId !== null) {
      cancelAnimationFrame(typingRafId);
      typingRafId = null;
    }
    fullText = text;
    isTyping = true;
    document.body.classList.add('is-typing');
    els.dialogueText.textContent = '';
    els.choicesList.replaceChildren();
    els.advanceCaret.classList.add('hidden');

    const speedMs = getTextSpeedMs();
    if (speedMs === 0 || fullText.length === 0) {
      els.dialogueText.textContent = fullText;
      finishTyping();
      return;
    }

    const startTime = performance.now();
    let shown = 0;
    let lastBlipAt = 0;

    function tick(now) {
      if (!isTyping) return;
      const target = Math.min(fullText.length, Math.floor((now - startTime) / speedMs) + 1);
      if (target > shown) {
        shown = target;
        els.dialogueText.textContent = fullText.slice(0, shown);
        if (now - lastBlipAt >= 55 && fullText[shown - 1] !== ' ') {
          lastBlipAt = now;
          window.ArcadeAudio.blip(pitch);
        }
      }
      if (shown >= fullText.length) {
        finishTyping();
        return;
      }
      typingRafId = requestAnimationFrame(tick);
    }

    typingRafId = requestAnimationFrame(tick);
  }

  function matchesCondition(cond) {
    if (!cond) return true;
    const romLvl = getRomanceLevel();
    if (typeof cond.minRomance === 'number' && romLvl < cond.minRomance) return false;
    if (typeof cond.maxRomance === 'number' && romLvl > cond.maxRomance) return false;
    const flags = state.flags || {};
    if (cond.flag) {
      const val = flags[cond.flag];
      if ('not' in cond) {
        if (val === cond.not) return false;
      } else if ('value' in cond) {
        if (val !== cond.value) return false;
      } else if (!val) {
        return false;
      }
    }
    if (cond.notFlag && flags[cond.notFlag]) return false;
    if (Array.isArray(cond.allFlags) && !cond.allFlags.every((k) => Boolean(flags[k]))) return false;
    if (Array.isArray(cond.anyFlag) && !cond.anyFlag.some((k) => Boolean(flags[k]))) return false;
    if (cond.hasItem && (!window.CYOAMechanics || !window.CYOAMechanics.hasItem(cond.hasItem))) return false;
    if (cond.missingItem && window.CYOAMechanics && window.CYOAMechanics.hasItem(cond.missingItem)) return false;
    if (cond.minTrait && typeof cond.minTrait === 'object' && window.PersonalitySystem && window.PersonalitySystem.getPoints) {
      const pts = window.PersonalitySystem.getPoints(getActivePovId()) || {};
      for (const [k, minVal] of Object.entries(cond.minTrait)) {
        if ((Number(pts[k]) || 0) < Number(minVal)) return false;
      }
    }
    if (cond.dating && state.dating !== cond.dating) return false;
    if (cond.char) {
      const lScore = getLeaLovePoints(cond.char);
      if (typeof cond.minLove === 'number' && lScore < cond.minLove) return false;
      if (typeof cond.maxLove === 'number' && lScore > cond.maxLove) return false;
    }
    return true;
  }

  function matchesRelHint(hint) {
    if (!hint) return false;
    const romLvl = getRomanceLevel();
    if (typeof hint.minRomance === 'number' && romLvl < hint.minRomance) return false;
    if (typeof hint.maxRomance === 'number' && romLvl > hint.maxRomance) return false;
    if (hint.dating && state.dating !== hint.dating) return false;
    if (hint.notDating) {
      const blocked = Array.isArray(hint.notDating) ? hint.notDating : [hint.notDating];
      if (blocked.includes(state.dating)) return false;
    }
    if (hint.anyDating && !state.dating) return false;
    if (hint.flag && !(state.flags && state.flags[hint.flag])) return false;
    if (hint.notFlag && state.flags && state.flags[hint.notFlag]) return false;
    if (hint.char) {
      const id = hint.char;
      const lRel = getLeaRelType(id);
      const bRel = getBoyRelType(id);
      const lScore = getLeaLovePoints(id);
      const bScore = getBoyLovePoints(id);
      if (hint.leaRel) {
        const allowed = Array.isArray(hint.leaRel) ? hint.leaRel : [hint.leaRel];
        if (!allowed.includes(lRel)) return false;
      }
      if (hint.boyRel) {
        const allowed = Array.isArray(hint.boyRel) ? hint.boyRel : [hint.boyRel];
        if (!allowed.includes(bRel)) return false;
      }
      if (typeof hint.minLove === 'number' && lScore < hint.minLove) return false;
      if (typeof hint.maxLove === 'number' && lScore > hint.maxLove) return false;
      if (typeof hint.minBoyLove === 'number' && bScore < hint.minBoyLove) return false;
      if (typeof hint.maxBoyLove === 'number' && bScore > hint.maxBoyLove) return false;
    }
    return true;
  }

  function resolveNextNode(item) {
    if (item && item.nextByFlagPoints) {
      const fp = item.nextByFlagPoints;
      const val = Number((state.flags && state.flags[fp.flag]) || 0);
      return val >= (fp.min || 0) ? fp.pass : fp.fail;
    }
    if (item && item.nextByLoveChart) {
      const lc = item.nextByLoveChart;
      if (getRomanceLevel() === 0 && lc.no_crush) return lc.no_crush;
      if (state.dating === 'torrence' && lc.dating_torrence) return lc.dating_torrence;
      if (state.dating === 'birkz' && lc.dating_birkz) return lc.dating_birkz;
      if (state.dating === 'weliem' && lc.dating_weliem) return lc.dating_weliem;
      const tCrush = isCrushRel(getLeaRelType('torrence'));
      const bCrush = isCrushRel(getLeaRelType('birkz'));
      const wCrush = isCrushRel(getLeaRelType('weliem'));
      if (tCrush && bCrush && lc.crush_both) return lc.crush_both;
      if (tCrush && lc.crush_torrence) return lc.crush_torrence;
      if (bCrush && lc.crush_birkz) return lc.crush_birkz;
      if (wCrush && lc.crush_weliem) return lc.crush_weliem;
      if (lc.no_crush) return lc.no_crush;
    }
    if (item && Array.isArray(item.nextIf)) {
      for (const rule of item.nextIf) {
        if (matchesCondition(rule)) return rule.next;
      }
    }
    return item ? item.next : null;
  }

  function isPurelyRomanticChoice(choice) {
    if (!choice) return false;
    if (choice.romanticOnly || choice.isKiss || choice.markKissTarget) return true;
    if (choice.mood === 'in_love') return true;
    if (choice.setRel && Object.values(choice.setRel).some((r) => r === 'crush' || r === 'big_crush' || r === 'dating')) return true;
    if (choice.setBoyRel && Object.values(choice.setBoyRel).some((r) => r === 'crush' || r === 'big_crush' || r === 'dating')) return true;
    if (/flirt|confess|kiss|snog|date me|choose (birkz|torrence|weliem)|fallen for|torn between|won you over|probably torrence|definitely birkz|thinking about weliem|crush|boyfriend|girlfriend/i.test(choice.label || '')) return true;
    return false;
  }

  function isDarkOrSnogChoice(choice) {
    if (!choice) return false;
    const lbl = choice.label || '';
    return /snog|in the dark|dark (locker|closet|hall)|make out|pin(s|ned)?.*locker|by the collar|secretly date|secret kiss/i.test(lbl);
  }

  function isKissLevelChoice(choice) {
    if (!choice) return false;
    if (choice.isKiss || choice.markKissTarget) return true;
    return /\bkiss(ed|ing|es)?\b|\bsnog/i.test(choice.label || '');
  }

  function isDatingOrConfessChoice(choice) {
    if (!choice) return false;
    if (choice.setRel && Object.values(choice.setRel).some((r) => r === 'dating')) return true;
    if (choice.setBoyRel && Object.values(choice.setBoyRel).some((r) => r === 'dating')) return true;
    return /\b(boyfriend|girlfriend|date me|be mine|confess|make out)\b/i.test(choice.label || '');
  }

  function renderChoices(choices) {
    els.choicesList.innerHTML = '';
    const romLvl = getRomanceLevel();
    const curNode = window.STORY_CH1[state.nodeId];
    let visibleChoices = choices.filter((c) => {
      if (typeof c.minRomance === 'number' && romLvl < c.minRomance) return false;
      if (typeof c.maxRomance === 'number' && romLvl > c.maxRomance) return false;
      return matchesCondition(c.showIf);
    });
    if (romLvl === 0) {
      const nonRom = visibleChoices.filter((c) => !isPurelyRomanticChoice(c));
      if (nonRom.length > 0) visibleChoices = nonRom;
    } else {
      if (romLvl < 8) {
        const noDark = visibleChoices.filter((c) => !isDarkOrSnogChoice(c));
        if (noDark.length > 0) visibleChoices = noDark;
      }
      if (romLvl < 5) {
        const noKiss = visibleChoices.filter((c) => !isKissLevelChoice(c));
        if (noKiss.length > 0) visibleChoices = noKiss;
      }
      if (romLvl < 3) {
        const noHeavy = visibleChoices.filter((c) => !isDatingOrConfessChoice(c));
        if (noHeavy.length > 0) visibleChoices = noHeavy;
      }
    }
    if (visibleChoices.length === 0 && choices.length > 0) {
      // Safe non-romantic fallback so strict romance filtering never soft-locks a scene
      const fallbackNext = resolveNextNode(choices[0]) || (curNode && resolveNextNode(curNode));
      visibleChoices = [{
        label: 'Smile warmly and keep moving forward together.',
        confidence: 3,
        next: fallbackNext,
        action: choices[0].action,
      }];
    }
    const curNodeForShuffle = curNode;
    if (curNodeForShuffle && curNodeForShuffle.shuffleChoices && visibleChoices.length > 1) {
      for (let i = visibleChoices.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        const tmp = visibleChoices[i];
        visibleChoices[i] = visibleChoices[j];
        visibleChoices[j] = tmp;
      }
    }
    const cyoa = window.CYOAMechanics || null;
    if (cyoa) cyoa.cancelTimedChoice();

    // Prepend Chapter-End CYOA Choice Recap Card on Chapter Finale nodes!
    if (cyoa && curNode && cyoa.isChapterFinaleNode(state.nodeId)) {
      const recapHtml = cyoa.buildChapterRecapHtml(state.nodeId);
      if (recapHtml) {
        const recapWrap = document.createElement('div');
        recapWrap.innerHTML = recapHtml;
        const recapEl = recapWrap.firstElementChild;
        if (recapEl) {
          recapEl.querySelectorAll('[data-cyoa-open]').forEach((openBtn) => {
            openBtn.addEventListener('click', (e) => {
              e.stopPropagation();
              cyoa.openJournalModal(openBtn.getAttribute('data-cyoa-open'));
            });
          });
          els.choicesList.appendChild(recapEl);
        }
      }
    }

    const filteredForItems = visibleChoices.filter((c) => {
      if (c && c.requireItem && c.hideIfMissingItem && cyoa && !cyoa.hasItem(c.requireItem)) {
        return false;
      }
      return true;
    });
    if (filteredForItems.length > 0) visibleChoices = filteredForItems;

    visibleChoices.forEach((choice, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';

      const statEval = (cyoa && choice.statReq) ? cyoa.evaluateStatReq(choice.statReq) : { met: true };
      const itemNeeded = choice.requireItem || choice.consumeItem || null;
      const hasRequiredItem = !itemNeeded || !cyoa || cyoa.hasItem(itemNeeded);
      const isLocked = !statEval.met || !hasRequiredItem;

      let classes = choice.major ? 'choice-btn choice-major' : 'choice-btn';
      if (choice.skillCheck) classes += ' choice-skill-check';
      if (choice.statReq && statEval.met) classes += ' choice-stat-unlocked';
      if (itemNeeded && hasRequiredItem) classes += ' choice-item-use';
      if (isLocked) classes += ' choice-locked';
      btn.className = classes;
      if (isLocked) btn.setAttribute('aria-disabled', 'true');

      // Show at most one quiet, plain-text tag when a choice uses an item, requires a trait, or is locked.
      let tagHtml = '';
      if (choice.statReq && statEval.meta) {
        if (statEval.met) {
          tagHtml = `<span class="cyoa-choice-tag stat-pass">${statEval.meta.label}</span>`;
        } else {
          tagHtml = `<span class="cyoa-choice-tag stat-locked">Needs ${statEval.meta.label} ${statEval.required} (${statEval.current})</span>`;
        }
      } else if (itemNeeded && cyoa && cyoa.ITEM_CATALOG[itemNeeded]) {
        const itDef = cyoa.ITEM_CATALOG[itemNeeded];
        if (hasRequiredItem) {
          tagHtml = `<span class="cyoa-choice-tag item-ready">Use ${itDef.shortName}</span>`;
        } else {
          tagHtml = `<span class="cyoa-choice-tag stat-locked">Needs ${itDef.shortName}</span>`;
        }
      } else if (choice.skillCheck && cyoa) {
        const odds = cyoa.computeSkillCheckOdds(choice.skillCheck);
        if (odds.mode === 'stat') {
          const okCls = odds.passesDeterministic ? 'roll-high' : 'roll-low';
          tagHtml = `<span class="cyoa-choice-tag ${okCls}">${odds.meta.label}</span>`;
        } else {
          const riskLabel = odds.tier === 'high' ? 'Likely' : odds.tier === 'mid' ? 'Risky' : 'Long shot';
          const boostNote = odds.relicItem ? ` · Boosted by ${odds.relicItem.shortName}` : '';
          btn.title = `Uses ${odds.meta.label} (${odds.statVal}/10)${boostNote}`;
          tagHtml = `<span class="cyoa-choice-tag roll-${odds.tier}">${riskLabel} (${odds.pct}%)</span>`;
        }
      }

      // Subtle replay hint if the player already picked this choice in a past run
      const seenHtml = (cyoa && !isLocked && cyoa.isChoicePreviouslySeen(state.nodeId, choice.label))
        ? ' <span class="choice-seen-tag" title="You already tried this choice">seen</span>'
        : '';

      const tagPrefix = tagHtml ? `${tagHtml} ` : '';
      btn.innerHTML = `<span class="choice-key">${isLocked ? '×' : (idx + 1)}</span>${tagPrefix}${choice.label}${seenHtml}`;
      btn.addEventListener('click', () => {
        if (isLocked) {
          window.ArcadeAudio.click();
          btn.classList.remove('choice-lock-shake');
          requestAnimationFrame(() => btn.classList.add('choice-lock-shake'));
          if (cyoa) {
            const msg = !statEval.met
              ? `Needs ${statEval.meta.label} ${statEval.required} (you have ${statEval.current})`
              : `Requires ${cyoa.ITEM_CATALOG[itemNeeded] ? cyoa.ITEM_CATALOG[itemNeeded].shortName : 'this item'}`;
            cyoa.pushConsequence(msg, 'warning');
          }
          return;
        }
        handleChoice(choice);
      });
      els.choicesList.appendChild(btn);
    });

    // Earned adaptive insight / ally choice (unlocked by earlier choices, items, traits, or relationships)
    if (curNode && window.StoryAdaptivity && window.StoryAdaptivity.getAdaptiveChoices) {
      const adaptiveOpts = window.StoryAdaptivity.getAdaptiveChoices(state.nodeId, curNode, state);
      adaptiveOpts.forEach((opt) => {
        const aBtn = document.createElement('button');
        aBtn.type = 'button';
        aBtn.className = 'choice-btn choice-adaptive';
        const tagSpan = opt.tag ? `<span class="cyoa-choice-tag">${opt.tag}</span> ` : '';
        aBtn.innerHTML = `<span class="choice-key">·</span>${tagSpan}${opt.label}`;
        aBtn.addEventListener('click', () => {
          window.ArcadeAudio.chime();
          state.flags = state.flags || {};
          if (opt.flag) state.flags[opt.flag] = true;
          if (opt.mood) state.mood = sanitizeMoodForRomance(opt.mood);
          if (opt.confidence) applyVitalsDelta(0, opt.confidence);
          if (opt.love || opt.boyLove) {
            applyRelationshipUpdate({ love: opt.love, boyLove: opt.boyLove });
          }
          if (opt.traitDelta && window.PersonalitySystem) {
            window.PersonalitySystem.adjustPoints(getActivePovId(), opt.traitDelta, opt.label, { dedupKey: `adapt_${opt.id}` });
          }
          const cueEl = document.getElementById('story-memory-cue');
          if (cueEl && opt.note) {
            cueEl.textContent = opt.note;
            cueEl.classList.remove('hidden');
            cueEl.classList.add('insight-active');
          }
          updateHud();
          saveState();
          aBtn.remove();
        });
        els.choicesList.appendChild(aBtn);
      });
    }

    // Timed Crisis Decision bar when node defines `timed: { seconds, prompt, defaultChoiceIdx }`
    if (cyoa && curNode && curNode.timed && visibleChoices.length > 0) {
      cyoa.startTimedChoice(curNode.timed, () => {
        // Pick the designated hesitation/fallback choice (must be unlocked, non-roll, and not item-locked)
        const isChoiceUnlocked = (c) => {
          if (!c || c.skillCheck) return false;
          if (c.statReq && !cyoa.evaluateStatReq(c.statReq).met) return false;
          if (c.requireItem && !cyoa.hasItem(c.requireItem)) return false;
          if (c.consumeItem && !cyoa.hasItem(c.consumeItem)) return false;
          return true;
        };
        const defIdx = typeof curNode.timed.defaultChoiceIdx === 'number'
          ? curNode.timed.defaultChoiceIdx
          : (visibleChoices.length - 1);
        let fallbackChoice = visibleChoices[defIdx];
        if (!isChoiceUnlocked(fallbackChoice)) {
          fallbackChoice = visibleChoices.find(isChoiceUnlocked) || visibleChoices[0];
        }
        if (fallbackChoice) {
          handleChoice({
            ...fallbackChoice,
            confidence: (fallbackChoice.confidence || 0) - 4,
          });
        }
      });
    }

    const isMenuOrFinaleNode = visibleChoices.some((c) => c && (
      c.action === 'open_bird' ||
      c.action === 'open_love' ||
      c.action === 'restart' ||
      c.action === 'go_home' ||
      c.action === 'return_from_date'
    ));

    // Inject urgent Personality confrontations ONLY (e.g. catching a Low-Honesty dating partner slipping up)
    if (curNode && !isMenuOrFinaleNode && window.PersonalitySystem && window.PersonalitySystem.getScenePersonalityChoices && !curNode.shuffleChoices) {
      const persChoices = window.PersonalitySystem.getScenePersonalityChoices(curNode);
      persChoices.forEach((pOpt) => {
        const pBtn = document.createElement('button');
        pBtn.type = 'button';
        pBtn.className = 'choice-btn choice-personality';
        pBtn.style.setProperty('--trait-color', pOpt.color || '#38bdf8');
        pBtn.innerHTML = `<span class="choice-key">${pOpt.icon || '✦'}</span><span class="major-tag">${pOpt.tag || 'PERSONALITY'}</span> ${pOpt.label}`;
        pBtn.addEventListener('click', () => {
          window.ArcadeAudio.chime();
          const showReply = (msg) => {
            if (els.dialogueText) els.dialogueText.textContent = msg;
            updateHud();
            saveState();
          };
          pOpt.run(showReply);
          if (pBtn.parentNode) pBtn.remove();
        });
        els.choicesList.appendChild(pBtn);
      });
    }

    // Inject contextual romantic & attitude moments cleanly: at most 1 featured bonus choice directly
    // on screen (keeping total visible choices crisp at 2–4), with extra actions tucked in a collapsed drawer!
    const appendMoreActionsDrawer = (labelText, extraBtns) => {
      if (!extraBtns || extraBtns.length === 0) return;
      const drawer = document.createElement('details');
      drawer.className = 'more-actions-drawer';
      const summary = document.createElement('summary');
      summary.className = 'more-actions-summary';
      summary.textContent = `${labelText} (${extraBtns.length})`;
      const body = document.createElement('div');
      body.className = 'more-actions-body';
      extraBtns.forEach((b) => body.appendChild(b));
      drawer.appendChild(summary);
      drawer.appendChild(body);
      els.choicesList.appendChild(drawer);
    };

    const checkTargetAcceptsKiss = (pId, tId) => {
      if (!isCrushTargetAllowed(pId, tId)) return { ok: false, reason: 'not_allowed', otherRel: 'friend', otherPts: 0 };
      if (getPovDatingTargetId(pId) === tId) return { ok: true, isDating: true, otherPts: 80 };
      let otherRel = 'acquaintance';
      let otherPts = 0;
      if (pId === 'lea') {
        otherRel = getBoyRelType(tId);
        otherPts = getBoyLovePoints(tId);
      } else {
        const pC = window.CHARACTERS[pId];
        const tC = window.CHARACTERS[tId];
        if (pC && tC) {
          const pair = getPairRelationship(
            { id: pId, name: pC.name, shortName: pC.name.split(' ')[0] },
            { id: tId, name: tC.name, shortName: tC.name.split(' ')[0] }
          );
          otherRel = pair.bToA.rel;
          otherPts = pair.bToA.score;
        }
      }
      if (otherRel === 'enemy' || otherRel === 'wary' || otherPts < 15) {
        return { ok: false, reason: 'hostile', otherRel, otherPts };
      }
      if (otherRel === 'crush' || otherRel === 'big_crush' || otherRel === 'dating' || otherPts >= 32) {
        return { ok: true, isDating: otherRel === 'dating', otherRel, otherPts };
      }
      return { ok: false, reason: 'not_interested', otherRel, otherPts };
    };

    if (curNode && !isMenuOrFinaleNode && romLvl > 0 && !curNode.noKissChoice) {
      const targets = getStageRomanticTargets(curNode);
      const canShowFeaturedBonus = visibleChoices.length <= 3;
      if (targets.length === 1) {
        const targetId = targets[0];
        const targetChar = window.CHARACTERS[targetId];
        const povId = getActivePovId();
        const isDatingNow = getPovDatingTargetId(povId) === targetId;
        const alreadyKissed = hasKissedPair(povId, targetId);
        const alreadyHasKissChoice = visibleChoices.some((c) => /kiss/i.test(c.label || ''));
        if (targetChar && !alreadyHasKissChoice) {
          const tName = targetChar.name.split(' ')[0];
          state.seenChoiceKeys = state.seenChoiceKeys || {};
          const rc = window.RomanticChoices;
          const stageWitnesses = (Array.isArray(curNode.stage) ? curNode.stage : [])
            .map((s) => s && s.id)
            .filter((id) => id && id !== povId && id !== targetId && window.CHARACTERS[id])
            .map((id) => ({ id, name: window.CHARACTERS[id].name.split(' ')[0] }));
          const executeDaringKiss = (opt, btnEl) => {
            const povCharNow = window.CHARACTERS[povId];
            const callerName = povCharNow ? povCharNow.name.split(' ')[0] : 'Lea';
            const check = checkTargetAcceptsKiss(povId, opt.targetId);
            if (!check.ok) {
              window.ArcadeAudio.click();
              state.mood = 'embarrassed';
              const pen = check.reason === 'hostile' ? -6 : -4;
              if (window.PersonalitySystem) {
                window.PersonalitySystem.adjustPoints(povId, { charm: -1, patience: -1 }, `Rejected kiss with ${opt.targetName}`);
              }
              applyRelationshipUpdate({
                love: { [opt.targetId]: -2 },
                boyLove: { [opt.targetId]: pen },
              });
              applyVitalsDelta(0, -6);
              updateHud();
              saveState();
              const witnessComment = (opt.witnesses && opt.witnesses[0])
                ? ` ${opt.witnesses[0].name} looks away awkwardly.`
                : '';
              els.dialogueText.textContent = check.reason === 'hostile'
                ? `${opt.targetName} pulls back immediately. “Wait—stop, ${callerName}. What are you doing?”${witnessComment}`
                : `${opt.targetName} steps back, caught off guard. “Wait, ${callerName}—I don't feel that way right now. We're just friends.”${witnessComment}`;
              updateRomanceCueBanner(curNode, opt.targetId);
              if (btnEl) btnEl.remove();
              return;
            }
            window.ArcadeAudio.fanfare();
            state.mood = 'in_love';
            const witIds = (opt.witnesses || []).map((w) => w && w.id).filter(Boolean);
            markKissedPair(povId, opt.targetId, getRomanceLevel() >= 8 ? 'snog' : 'kiss', curNode, witIds);
            const romTargetsAll = getStageRomanticTargets(curNode);
            const rx = rc.buildDaringKissReactions({
              kind: opt.kind,
              targetId: opt.targetId,
              targetName: opt.targetName,
              callerName,
              witnesses: opt.witnesses || [],
              romanticIds: romTargetsAll,
            });
            const loveDelta = { [opt.targetId]: 10 };
            const boyLoveDelta = { [opt.targetId]: 10 };
            (rx.jealousIds || []).forEach((jId) => {
              loveDelta[jId] = -3;
              boyLoveDelta[jId] = -5;
            });
            const nextBoyRel = check.isDating ? 'dating' : (check.otherPts >= 50 ? 'big_crush' : 'crush');
            applyRelationshipUpdate({
              love: loveDelta,
              boyLove: boyLoveDelta,
              setRel: { [opt.targetId]: check.isDating ? 'dating' : 'crush' },
              setBoyRel: { [opt.targetId]: nextBoyRel },
              isKiss: true,
            });
            if (window.PersonalitySystem) {
              window.PersonalitySystem.adjustPoints(povId, { charm: 1 }, `Bold kiss with ${opt.targetName}`, { dedupKey: `rom_${state.nodeId}_${opt.targetId}` });
            }
            applyVitalsDelta(0, 5);
            updateHud();
            saveState();
            els.dialogueText.textContent = lastCheatingDramaMsg
              ? `${rx.text} — ${lastCheatingDramaMsg}`
              : rx.text;
            lastCheatingDramaMsg = null;
            updateRomanceCueBanner(curNode, opt.targetId);
            if (btnEl) btnEl.remove();
          };

          let storySceneBtn = null;
          let kissBtn = null;
          let romChoiceBtn = null;
          const secondaryBtns = [];

          // 1) Optional unplayed multi-turn Story Scene (only if warm enough)
          state.playedRomScenes = state.playedRomScenes || {};
          const sceneRelCheck = checkTargetAcceptsKiss(povId, targetId);
          const warmEnoughForScene = sceneRelCheck.ok || (sceneRelCheck.otherRel !== 'enemy' && sceneRelCheck.otherRel !== 'wary' && (sceneRelCheck.otherPts || 0) >= 20);
          const nextScene = (romLvl >= 6 && (warmEnoughForScene || romLvl === 10) && window.RomanceScenes)
            ? window.RomanceScenes.getNextUnplayedScene(targetId, state.playedRomScenes)
            : null;
          if (nextScene) {
            storySceneBtn = document.createElement('button');
            storySceneBtn.type = 'button';
            storySceneBtn.className = 'choice-btn choice-major';
            storySceneBtn.innerHTML = `<span class="choice-key">♥</span><span class="major-tag">♥ STORY SCENE</span> ${nextScene.title}`;
            storySceneBtn.addEventListener('click', () => {
              window.ArcadeAudio.fanfare();
              state.playedRomScenes = { ...(state.playedRomScenes || {}), [nextScene.id]: true };
              saveState();
              window.RomanceScenes.launchRomanceScene(targetId, nextScene.id);
            });
          }

          // 2) Contextual Kiss / Daring Kiss button
          const nodeHash = Math.abs((state.nodeId || '').split('').reduce((a, ch) => a * 31 + ch.charCodeAt(0), 13));
          const showDaringThisNode = romLvl >= 8 && (stageWitnesses.length > 0 || (nodeHash % 2 === 0));
          const showDateThisNode = romLvl >= 5 && window.CrushDateSystem && !isDateOnCooldown(povId, targetId);

          let kissKind = null;
          let kissLabel = null;
          if (isDatingNow && romLvl >= 8) {
            kissKind = 'long_kiss';
            kissLabel = rc ? rc.getKissPrompt('long_kiss', targetId, tName, state.seenChoiceKeys) : `Share a long, sweet kiss with ${tName}`;
          } else if (!alreadyKissed && romLvl >= 6) {
            kissKind = 'first_kiss';
            kissLabel = rc ? rc.getKissPrompt('first_kiss', targetId, tName, state.seenChoiceKeys) : `Lean in for your first kiss with ${tName}`;
          } else if (alreadyKissed && romLvl >= 7) {
            kissKind = 'sweet_kiss';
            kissLabel = rc ? rc.getKissPrompt('sweet_kiss', targetId, tName, state.seenChoiceKeys) : `Share a sweet kiss with ${tName}`;
          }
          if (showDaringThisNode && rc && rc.getDaringKissChoices) {
            const daringOpts = rc.getDaringKissChoices({
              node: curNode,
              targetId,
              tName,
              witnesses: stageWitnesses,
              romLvl,
              seenMap: state.seenChoiceKeys,
            });
            if (daringOpts.length > 0) {
              const dOpt = daringOpts[0];
              kissBtn = document.createElement('button');
              kissBtn.type = 'button';
              kissBtn.className = 'choice-btn';
              kissBtn.innerHTML = `<span class="choice-key">♥</span><span class="major-tag">${dOpt.tag}</span> ${dOpt.label}`;
              kissBtn.addEventListener('click', () => executeDaringKiss(dOpt, kissBtn));
            }
          }
          if (!kissBtn && kissKind && kissLabel) {
            kissBtn = document.createElement('button');
            kissBtn.type = 'button';
            kissBtn.className = 'choice-btn';
            kissBtn.innerHTML = `<span class="choice-key">·</span>${kissLabel}`;
            kissBtn.addEventListener('click', () => {
              handleContextualKiss(curNode, targetId, kissKind);
              kissBtn.remove();
            });
          }

          // 3) Single subtle, character-specific moment (no kissing or heavy asking out)
          if (romLvl > 0 && rc) {
            const pickedChoices = rc.getSceneRomanticChoices({
              node: curNode,
              targetId,
              tName,
              isDatingNow: false,
              romLvl,
              seenMap: state.seenChoiceKeys,
            }).filter((opt) => !isDarkOrSnogChoice(opt) && !isKissLevelChoice(opt) && !isDatingOrConfessChoice(opt));
            if (pickedChoices.length > 0) {
              const opt = pickedChoices[0];
              romChoiceBtn = document.createElement('button');
              romChoiceBtn.type = 'button';
              romChoiceBtn.className = 'choice-btn';
              romChoiceBtn.innerHTML = `<span class="choice-key">·</span>${opt.label}`;
              romChoiceBtn.addEventListener('click', () => {
                window.ArcadeAudio.chime();
                state.mood = 'in_love';
                const lowLbl = `${opt.tag || ''} ${opt.label || ''}`.toLowerCase();
                const romAction = /hug|embrace|arm/.test(lowLbl) ? 'hug'
                  : /cheek|peck/.test(lowLbl) ? 'cheek_peck'
                  : /kiss/.test(lowLbl) ? 'kiss'
                  : 'flirt';
                playRomanticMomentScene(targetId, romAction, curNode);
                if (window.PersonalitySystem) {
                  const romDedup = { dedupKey: `rom_${state.nodeId}_${targetId}` };
                  if (/honest|deep|secret/.test(lowLbl)) {
                    window.PersonalitySystem.adjustPoints(povId, { honesty: 1 }, `Honest heart-to-heart with ${tName}`, romDedup);
                  } else if (/tender|sweet|couple/.test(lowLbl)) {
                    window.PersonalitySystem.adjustPoints(povId, { compassion: 1 }, `Sweet moment with ${tName}`, romDedup);
                  } else if (/bold|bet|challenge|test/.test(lowLbl)) {
                    window.PersonalitySystem.adjustPoints(povId, { courage: 1 }, `Bold move with ${tName}`, romDedup);
                  } else {
                    window.PersonalitySystem.adjustPoints(povId, { charm: 1 }, `Playful spark with ${tName}`, romDedup);
                  }
                }
                applyRelationshipUpdate({
                  love: { [targetId]: opt.pts },
                  boyLove: { [targetId]: opt.pts },
                  setRel: { [targetId]: isDatingNow ? 'dating' : 'crush' },
                });
                updateHud();
                saveState();
                els.dialogueText.textContent = lastCheatingDramaMsg
                  ? `${opt.reply} ${lastCheatingDramaMsg}`
                  : opt.reply;
                lastCheatingDramaMsg = null;
                updateRomanceCueBanner(curNode, targetId);
                romChoiceBtn.remove();
              });
            }

            // Secondary high-romance & attitude options -> cleanly placed inside the collapsed drawer!
            if (romLvl >= 8 && rc.getInsanelyRomanticChoice) {
              const insOpt = rc.getInsanelyRomanticChoice(targetId, tName, state.seenChoiceKeys);
              const insBtn = document.createElement('button');
              insBtn.type = 'button';
              insBtn.className = 'choice-btn';
              insBtn.innerHTML = `<span class="choice-key">·</span>${insOpt.label}`;
              insBtn.addEventListener('click', () => {
                if (insOpt.isKiss) {
                  const chk = checkTargetAcceptsKiss(povId, targetId);
                  if (!chk.ok) {
                    window.ArcadeAudio.click();
                    state.mood = 'embarrassed';
                    if (window.PersonalitySystem) {
                      window.PersonalitySystem.adjustPoints(povId, { charm: -1, patience: -1 }, `Too rushed with ${tName}`);
                    }
                    applyRelationshipUpdate({ love: { [targetId]: -2 }, boyLove: { [targetId]: -5 } });
                    updateHud(); saveState();
                    els.dialogueText.textContent = `${tName} freezes and gently catches your wrists before you can snog them: “Whoa—wait! Hold on, we’re not quite there yet!” (-5 feelings)`;
                    insBtn.remove();
                    return;
                  }
                  const insTagLow = `${insOpt.tag || ''} ${insOpt.label || ''}`.toLowerCase();
                  const insAction = /dip|swoon/.test(insTagLow) ? 'dip_kiss' : 'snog';
                  markKissedPair(povId, targetId, insAction, curNode);
                } else {
                  playRomanticMomentScene(targetId, 'glued', curNode);
                }
                window.ArcadeAudio.fanfare();
                state.mood = 'in_love';
                if (window.PersonalitySystem) {
                  window.PersonalitySystem.adjustPoints(povId, { courage: 1 }, `Bold romantic move with ${tName}`, { dedupKey: `rom_${state.nodeId}_${targetId}` });
                }
                applyRelationshipUpdate({
                  love: { [targetId]: 13 },
                  boyLove: { [targetId]: 13 },
                  isKiss: insOpt.isKiss,
                });
                updateHud();
                saveState();
                els.dialogueText.textContent = lastCheatingDramaMsg
                  ? `${insOpt.reply} — ${lastCheatingDramaMsg}`
                  : insOpt.reply;
                lastCheatingDramaMsg = null;
                updateRomanceCueBanner(curNode, targetId);
                insBtn.remove();
              });
              secondaryBtns.push(insBtn);

              const lockerLocHay = `${(curNode.bg || '')} ${(curNode.locationLabel || '')}`.toLowerCase();
              const isLockerSpot = /linnet|hall|lunch|gym|synergy|energincia|study|class|school|infirmary/.test(lockerLocHay);
              if (isLockerSpot && window.ExtraMoments && window.ExtraMoments.launchDarkLockerSnogScene) {
                const lckBtn = document.createElement('button');
                lckBtn.type = 'button';
                lckBtn.className = 'choice-btn choice-major';
                lckBtn.innerHTML = `<span class="choice-key">🔒</span><span class="major-tag">DARK LOCKER</span> Pull ${tName} into a dark, cramped locker &amp; snog!`;
                lckBtn.addEventListener('click', () => {
                  const chk = checkTargetAcceptsKiss(povId, targetId);
                  if (!chk.ok) {
                    window.ArcadeAudio.click();
                    state.mood = 'embarrassed';
                    if (window.PersonalitySystem) {
                      window.PersonalitySystem.adjustPoints(povId, { charm: -1, patience: -1 }, `Rushed locker move on ${tName}`);
                    }
                    const pCharL = window.CHARACTERS[povId] || window.CHARACTERS.lea;
                    const callerL = pCharL ? pCharL.name.split(' ')[0] : 'Lea';
                    els.dialogueText.textContent = `${tName} blushes furiously and catches your wrist before you can yank them into the locker: “Whoa—wait, ${callerL}! Maybe let’s get a little closer first!”`;
                    lckBtn.remove();
                    return;
                  }
                  window.ExtraMoments.launchDarkLockerSnogScene(targetId);
                });
                secondaryBtns.push(lckBtn);
              }
            }

            if (showDateThisNode) {
              const dateInvite = rc
                ? rc.getDateInvite(targetId, tName, state.seenChoiceKeys)
                : { spotId: null, label: `Go on a romantic date with ${tName}!` };
              const dateBtn = document.createElement('button');
              dateBtn.type = 'button';
              dateBtn.className = 'choice-btn';
              dateBtn.innerHTML = `<span class="choice-key">♥</span><span class="major-tag">♥ DATE</span> ${dateInvite.label}`;
              dateBtn.addEventListener('click', () => {
                window.ArcadeAudio.click();
                window.CrushDateSystem.requestDate(targetId, false, dateInvite.spotId);
              });
              secondaryBtns.push(dateBtn);
            }

            // Chilly & Mean attitude options tucked neatly into More Actions
            const chillyOpt = rc.getChillyChoice ? rc.getChillyChoice(targetId, tName, state.seenChoiceKeys) : rc.getDistantChoice(targetId, tName, state.seenChoiceKeys);
            const chillyBtn = document.createElement('button');
            chillyBtn.type = 'button';
            chillyBtn.className = 'choice-btn';
            chillyBtn.innerHTML = `<span class="choice-key">❄️</span><span class="major-tag">❄️ CHILLY</span> ${chillyOpt.label}`;
            chillyBtn.addEventListener('click', () => {
              window.ArcadeAudio.click();
              state.mood = 'disappointed';
              if (window.PersonalitySystem) {
                window.PersonalitySystem.adjustPoints(povId, { compassion: -2, charm: -1 }, `Acted chilly to ${tName}`);
              }
              applyRelationshipUpdate({
                love: { [targetId]: -4 },
                boyLove: { [targetId]: -5 },
                setRel: { [targetId]: 'wary' },
              });
              updateHud();
              saveState();
              els.dialogueText.textContent = chillyOpt.reply;
              updateRomanceCueBanner(curNode, targetId);
              chillyBtn.remove();
            });
            secondaryBtns.push(chillyBtn);

            if (rc.getMeanChoice) {
              const meanOpt = rc.getMeanChoice(targetId, tName, state.seenChoiceKeys);
              const meanBtn = document.createElement('button');
              meanBtn.type = 'button';
              meanBtn.className = 'choice-btn';
              meanBtn.innerHTML = `<span class="choice-key">·</span>${meanOpt.label}`;
              meanBtn.addEventListener('click', () => {
                window.ArcadeAudio.click();
                state.mood = 'angry';
                if (window.PersonalitySystem) {
                  window.PersonalitySystem.adjustPoints(povId, { compassion: -2, patience: -2, charm: -1 }, `Was mean to ${tName}`);
                  window.PersonalitySystem.adjustPoints(targetId, { patience: -1, compassion: -1 }, `Hurt by ${getActivePovId()}`, { silent: true });
                }
                applyRelationshipUpdate({
                  love: { [targetId]: -8 },
                  boyLove: { [targetId]: -10 },
                  setRel: { [targetId]: 'enemy' },
                  setBoyRel: { [targetId]: 'enemy' },
                });
                updateHud();
                saveState();
                els.dialogueText.textContent = meanOpt.reply;
                updateRomanceCueBanner(curNode, targetId);
                meanBtn.remove();
              });
              secondaryBtns.push(meanBtn);
            }
          }

          // Keep the main story choices uncluttered — tuck all optional side moments into the collapsed drawer.
          const drawerBtns = [];
          if (storySceneBtn) drawerBtns.push(storySceneBtn);
          if (romChoiceBtn) drawerBtns.push(romChoiceBtn);
          if (kissBtn) drawerBtns.push(kissBtn);
          drawerBtns.push(...secondaryBtns);
          appendMoreActionsDrawer(`Talk to ${tName}`, drawerBtns);
        }
      } else if (targets.length >= 2 && romLvl >= 7) {
        // Love-triangle & bold kiss options placed neatly inside the collapsed drawer so scenes stay crisp!
        const aId = targets[0];
        const bId = targets[1];
        const aChar = window.CHARACTERS[aId];
        const bChar = window.CHARACTERS[bId];
        if (aChar && bChar) {
          const aName = aChar.name.split(' ')[0];
          const bName = bChar.name.split(' ')[0];
          state.seenChoiceKeys = state.seenChoiceKeys || {};
          const triDrawerBtns = [];
          const triOpts = window.RomanticChoices
            ? window.RomanticChoices.getTriangleChoices(aId, aName, bId, bName, state.seenChoiceKeys)
            : [
                { pickId: aId, pickName: aName, otherId: bId, otherName: bName, label: `Step right beside ${aName} & hold their hand`, reply: `${aName} beams proudly and squeezes your hand, while ${bName} glances away with a jealous frown!` },
                { pickId: bId, pickName: bName, otherId: aId, otherName: aName, label: `Step right beside ${bName} & hold their hand`, reply: `${bName} beams proudly and squeezes your hand, while ${aName} glances away with a jealous frown!` },
              ];
          triOpts.forEach((tri) => {
            const triBtn = document.createElement('button');
            triBtn.type = 'button';
            triBtn.className = 'choice-btn';
            triBtn.innerHTML = `<span class="choice-key">♥</span><span class="major-tag">♥ CHOICE</span> ${tri.label}`;
            triBtn.addEventListener('click', () => {
              window.ArcadeAudio.chime();
              state.mood = 'in_love';
              applyRelationshipUpdate({
                love: { [tri.pickId]: 8, [tri.otherId]: -3 },
                boyLove: { [tri.pickId]: 9, [tri.otherId]: -4 },
                setRel: { [tri.pickId]: 'crush' },
              });
              updateHud();
              saveState();
              els.dialogueText.textContent = lastCheatingDramaMsg ? `${tri.reply} ${lastCheatingDramaMsg}` : tri.reply;
              lastCheatingDramaMsg = null;
              updateRomanceCueBanner(curNode, tri.pickId);
              triBtn.remove();
            });
            triDrawerBtns.push(triBtn);
          });

          if (romLvl >= 8 && window.RomanticChoices && window.RomanticChoices.getDaringKissChoices) {
            const povIdNow = getActivePovId();
            const povCharNow = window.CHARACTERS[povIdNow];
            const callerName = povCharNow ? povCharNow.name.split(' ')[0] : 'Lea';
            const addFrontKiss = (kissId, kissName, witnessId, witnessName) => {
              const otherWitnesses = (Array.isArray(curNode.stage) ? curNode.stage : [])
                .map((s) => s && s.id)
                .filter((id) => id && id !== povIdNow && id !== kissId && id !== witnessId && window.CHARACTERS[id])
                .map((id) => ({ id, name: window.CHARACTERS[id].name.split(' ')[0] }));
              const witnesses = [{ id: witnessId, name: witnessName }, ...otherWitnesses];
              const dOpts = window.RomanticChoices.getDaringKissChoices({
                node: curNode,
                targetId: kissId,
                tName: kissName,
                witnesses,
                romLvl,
                seenMap: state.seenChoiceKeys,
              });
              const dOpt = dOpts[0];
              if (!dOpt) return;
              const kBtn = document.createElement('button');
              kBtn.type = 'button';
              kBtn.className = 'choice-btn';
              kBtn.innerHTML = `<span class="choice-key">♥</span><span class="major-tag">${dOpt.tag}</span> ${dOpt.label}`;
              kBtn.addEventListener('click', () => {
                let otherRel = 'acquaintance';
                let otherPts = 0;
                const isDatingKiss = getPovDatingTargetId(povIdNow) === kissId;
                if (isDatingKiss) {
                  otherRel = 'dating';
                  otherPts = 80;
                } else if (povIdNow === 'lea') {
                  otherRel = getBoyRelType(kissId);
                  otherPts = getBoyLovePoints(kissId);
                } else {
                  const pC = window.CHARACTERS[povIdNow];
                  const tC = window.CHARACTERS[kissId];
                  if (pC && tC) {
                    const pair = getPairRelationship(
                      { id: povIdNow, name: pC.name, shortName: pC.name.split(' ')[0] },
                      { id: kissId, name: tC.name, shortName: tC.name.split(' ')[0] }
                    );
                    otherRel = pair.bToA.rel;
                    otherPts = pair.bToA.score;
                  }
                }
                const likesYou = isDatingKiss || otherRel === 'crush' || otherRel === 'big_crush' || otherPts >= 32;
                if (!likesYou) {
                  window.ArcadeAudio.click();
                  state.mood = 'embarrassed';
                  const pen = (otherRel === 'enemy' || otherRel === 'wary' || otherPts < 15) ? -6 : -4;
                  if (window.PersonalitySystem) {
                    window.PersonalitySystem.adjustPoints(povIdNow, { charm: -1, patience: -1 }, `Rejected kiss in front of ${witnessName}`);
                  }
                  applyRelationshipUpdate({ love: { [kissId]: -2 }, boyLove: { [kissId]: pen } });
                  applyVitalsDelta(0, -6);
                  updateHud();
                  saveState();
                  els.dialogueText.textContent = `${kissName} freezes and pulls back immediately, totally caught off guard: Whoa—${callerName}, wait! I don’t like you like that yet! (${pen} feelings) — ${witnessName} blinks in awkward shock!`;
                  updateRomanceCueBanner(curNode, kissId);
                  kBtn.remove();
                  return;
                }
                window.ArcadeAudio.fanfare();
                state.mood = 'in_love';
                markKissedPair(povIdNow, kissId, getRomanceLevel() >= 8 ? 'snog' : 'kiss', curNode, [witnessId]);
                const rx = window.RomanticChoices.buildDaringKissReactions({
                  kind: dOpt.kind,
                  targetId: kissId,
                  targetName: kissName,
                  callerName,
                  witnesses,
                  romanticIds: targets,
                });
                const loveDelta = { [kissId]: 10, [witnessId]: -4 };
                const boyLoveDelta = { [kissId]: 10, [witnessId]: -6 };
                const nextBoyRel = isDatingKiss ? 'dating' : (otherPts >= 50 ? 'big_crush' : 'crush');
                applyRelationshipUpdate({
                  love: loveDelta,
                  boyLove: boyLoveDelta,
                  setRel: { [kissId]: isDatingKiss ? 'dating' : 'crush' },
                  setBoyRel: { [kissId]: nextBoyRel },
                  isKiss: true,
                });
                if (window.PersonalitySystem) {
                  window.PersonalitySystem.adjustPoints(povIdNow, { charm: 1 }, `Bold kiss with ${kissName}`, { dedupKey: `rom_${state.nodeId}_${kissId}` });
                }
                applyVitalsDelta(0, 6);
                updateHud();
                saveState();
                els.dialogueText.textContent = lastCheatingDramaMsg
                  ? `${rx.text} — ${lastCheatingDramaMsg}`
                  : rx.text;
                lastCheatingDramaMsg = null;
                updateRomanceCueBanner(curNode, kissId);
                kBtn.remove();
              });
              triDrawerBtns.push(kBtn);
            };
            addFrontKiss(aId, aName, bId, bName);
            addFrontKiss(bId, bName, aId, aName);
          }
          appendMoreActionsDrawer(`More actions with ${aName} & ${bName}`, triDrawerBtns);
        }
      }
    }

    // High-Stakes Risk & Gamble Choice (with Double-or-Nothing follow-up!)
    if (curNode && !curNode.shuffleChoices && !curNode.noKissChoice && !isTempStoryNode(state.nodeId)) {
      const povIdGmb = getActivePovId();
      const stageIdsGmb = Array.isArray(curNode.stage)
        ? curNode.stage.map((st) => st && st.id)
        : curNode.stage ? Object.values(curNode.stage).map((v) => (typeof v === 'string' ? v : v && v.id)) : [];
      const peerIdsGmb = stageIdsGmb.filter((id) =>
        id && id !== povIdGmb && window.CHARACTERS[id] &&
        !/^(prof_|coach_|doctor_|lotus_)/.test(id) &&
        !['lezel', 'colper', 'niesea', 'marza', 'dawen', 'inde', 'jezzy'].includes(id)
      );
      if (peerIdsGmb.length > 0) {
        const gTargetId = peerIdsGmb[0];
        const gTargetName = window.CHARACTERS[gTargetId].name.split(' ')[0];
        const gRomLvl = getRomanceLevel();
        const isRomGmb = gRomLvl >= 3 && isCrushTargetAllowed(povIdGmb, gTargetId);
        const confNow = state.confidence ?? 75;
        const confBonus = confNow >= 80 ? 8 : (confNow <= 30 ? -8 : 0);

        const socialGambles = [
          {
            baseChance: 50,
            label: `Power Show-Off Bet: Challenge ${gTargetName} to a quick magic trick (+12 Conf, +10 bond / -10 Conf, -5 bond)`,
            winText: `Your magic flares crisp and dazzling right on cue! ${gTargetName} laughs in pure awe: “Okay, show-off—that was actually sick!” (+12 Confidence, +10 bond)`,
            loseText: `Your magic sputters with a goofy puff of sparks right in front of ${gTargetName}, who tries (and fails) not to crack up. (-10 Confidence, -5 bond)`,
            winRel: 10, loseRel: -5, winConf: 12, loseConf: -10,
          },
          {
            baseChance: 45,
            label: `Bold Bluff: Claim you already know a huge Linnet secret and watch ${gTargetName}’s reaction (+14 Conf, +9 bond / -10 Conf, -6 bond)`,
            winText: `${gTargetName}’s eyes go wide—they totally buy your bluff and lean in to trade real Linnet intel! (+14 Confidence, +9 bond)`,
            loseText: `${gTargetName} squints right through your bluff and smirks: “Nice try—you’re totally making that up.” (-10 Confidence, -6 bond)`,
            winRel: 9, loseRel: -6, winConf: 14, loseConf: -10,
          },
          {
            baseChance: 52,
            label: `Truth Dare Wager: Bet ${gTargetName} they can’t answer one brutally honest question (+11 bond / -7 bond)`,
            winText: `${gTargetName} accepts the dare, grinning—and opens up way more honestly than you expected! (+11 bond, +8 Confidence)`,
            loseText: `${gTargetName} flips the dare right back onto YOU, leaving you stammering and turning bright red! (-7 bond, -8 Confidence)`,
            winRel: 11, loseRel: -7, winConf: 8, loseConf: -8,
          },
        ];

        const romGambles = [
          {
            baseChance: 48,
            label: `Heart-Pounding Dare: Reach out and lace your fingers with ${gTargetName}’s right in front of everyone (+14 bond / -8 bond)`,
            winText: `${gTargetName} freezes for half a beat—then squeezes your hand back tight, cheeks glowing warm pink! (+14 feelings, +10 Confidence)`,
            loseText: `${gTargetName} jumps in surprise and pulls their hand back awkwardly as classmates glance over! (-8 feelings, -9 Confidence)`,
            winRel: 14, loseRel: -8, winConf: 10, loseConf: -9,
          },
          {
            baseChance: 42,
            label: `High-Stakes Question: Look ${gTargetName} dead in the eye and ask “Be honest—do you like me?” (+16 bond / -10 bond)`,
            winText: `${gTargetName}’s breath catches, ears burning bright crimson: “Y-yeah… honestly, I really do.” (+16 feelings, +12 Confidence)`,
            loseText: `${gTargetName} goes totally deer-in-the-headlights and mumbles “Uh—I gotta go to class!” before bolting! (-10 feelings, -10 Confidence)`,
            winRel: 16, loseRel: -10, winConf: 12, loseConf: -10,
          },
          ...(gRomLvl >= 7 ? [{
            baseChance: 38,
            label: `All-In Spark Gamble: Step dangerously close to ${gTargetName} and dare them not to blush (+20 bond / -12 bond)`,
            winText: `${gTargetName} doesn’t back down an inch—their eyes drop to your lips, pulse racing as sparks fly between you! (+20 feelings, +12 Confidence)`,
            loseText: `${gTargetName} coughs loudly and takes two huge steps back: “Whoa—personal space alert!” (-12 feelings, -11 Confidence)`,
            winRel: 20, loseRel: -12, winConf: 12, loseConf: -11,
          }] : []),
        ];

        const gPool = (isRomGmb && Math.random() < 0.6) ? romGambles : socialGambles;
        const gPick = gPool[Math.abs((state.nodeId || '').length + peerIdsGmb.length) % gPool.length];
        const effOdds = Math.max(15, Math.min(88, gPick.baseChance + confBonus));

        const gBtn = document.createElement('button');
        gBtn.type = 'button';
        gBtn.className = 'choice-btn choice-gamble';
        gBtn.innerHTML = `<span class="choice-key">🎲</span><span class="gamble-tag">GAMBLE • ${effOdds}%</span> ${gPick.label}`;
        gBtn.addEventListener('click', () => {
          const roll = Math.floor(Math.random() * 100) + 1;
          const won = roll <= effOdds;
          gBtn.remove();
          if (won) {
            window.ArcadeAudio.fanfare();
            state.mood = isRomGmb ? 'in_love' : 'happy';
            applyRelationshipUpdate({ love: { [gTargetId]: gPick.winRel }, boyLove: { [gTargetId]: gPick.winRel } });
            applyVitalsDelta(0, gPick.winConf);
            saveState();
            updateHud();
            const msg = `🎲 ROLLED ${roll} (NEED ≤ ${effOdds}%) — JACKPOT!! ${gPick.winText}`;
            if (els.dialogueText) els.dialogueText.textContent = msg;
            showGossipToast('🎲 GAMBLE WON!', `Rolled ${roll} ≤ ${effOdds}%! +${gPick.winRel} with ${gTargetName}!`);

            // Offer DOUBLE OR NOTHING follow-up!
            const donBtn = document.createElement('button');
            donBtn.type = 'button';
            donBtn.className = 'choice-btn choice-gamble';
            donBtn.innerHTML = `<span class="choice-key">🔥</span><span class="gamble-tag">DOUBLE OR NOTHING • 40%</span> Push your luck with ${gTargetName} for DOUBLE rewards (or lose it all!)`;
            donBtn.addEventListener('click', () => {
              const r2 = Math.floor(Math.random() * 100) + 1;
              const won2 = r2 <= 40;
              donBtn.remove();
              if (won2) {
                window.ArcadeAudio.fanfare();
                applyRelationshipUpdate({ love: { [gTargetId]: gPick.winRel }, boyLove: { [gTargetId]: gPick.winRel } });
                applyVitalsDelta(0, gPick.winConf);
                saveState();
                updateHud();
                if (els.dialogueText) els.dialogueText.textContent = `🔥 DOUBLE OR NOTHING JACKPOT (Rolled ${r2} ≤ 40%)!! ${gTargetName} is completely blown away—DOUBLE REWARDS EARNED!`;
                showGossipToast('🔥 DOUBLE JACKPOT!!', `Rolled ${r2} ≤ 40%! Doubled your win with ${gTargetName}!`);
              } else {
                window.ArcadeAudio.rumble();
                state.mood = 'embarrassed';
                applyRelationshipUpdate({ love: { [gTargetId]: -gPick.winRel - 4 }, boyLove: { [gTargetId]: -gPick.winRel - 4 } });
                applyVitalsDelta(0, -gPick.winConf - 4);
                saveState();
                updateHud();
                if (els.dialogueText) els.dialogueText.textContent = `💥 BUSTED ON DOUBLE OR NOTHING (Rolled ${r2} > 40%)! You pushed your luck one step too far and ${gTargetName} cringed—lost the whole streak!`;
                showGossipToast('💥 BUSTED!', `Rolled ${r2} > 40% — lost your Double-or-Nothing bet!`);
              }
            });
            els.choicesList.insertBefore(donBtn, els.choicesList.firstChild);
          } else {
            window.ArcadeAudio.rumble();
            state.mood = 'embarrassed';
            applyRelationshipUpdate({ love: { [gTargetId]: gPick.loseRel }, boyLove: { [gTargetId]: gPick.loseRel } });
            applyVitalsDelta(0, gPick.loseConf);
            saveState();
            updateHud();
            const msg = `🎲 ROLLED ${roll} (NEED ≤ ${effOdds}%) — BACKFIRED! ${gPick.loseText}`;
            if (els.dialogueText) els.dialogueText.textContent = msg;
            showGossipToast('🎲 GAMBLE BACKFIRED!', `Rolled ${roll} > ${effOdds}% with ${gTargetName}!`);
          }
        });
        els.choicesList.appendChild(gBtn);
      }
    }

    // Free-Text Input Option: let the player type ANYTHING to say or do to whoever is on stage!
    if (curNode && !isMenuOrFinaleNode && !curNode.shuffleChoices) {
      const povIdTxt = getActivePovId();
      const stageIdsTxt = Array.isArray(curNode.stage)
        ? curNode.stage.map((s) => s && s.id)
        : curNode.stage ? Object.values(curNode.stage).map((v) => (typeof v === 'string' ? v : v && v.id)) : [];
      const otherIds = stageIdsTxt.filter((id) => id && id !== povIdTxt && window.CHARACTERS[id]);
      if (otherIds.length > 0) {
        const primaryOtherId = otherIds[0];
        const primaryOther = window.CHARACTERS[primaryOtherId];
        const otherShort = primaryOther.name.split(' ')[0];
        const povCharTxt = window.CHARACTERS[povIdTxt] || window.CHARACTERS.lea;
        const callerTxt = povCharTxt ? povCharTxt.name.split(' ')[0] : 'Lea';

        const bar = document.createElement('form');
        bar.className = 'custom-text-choice-bar';
        bar.innerHTML = `
          <input type="text" class="custom-text-choice-input" placeholder="✍ Type anything to say or do to ${otherShort}…" maxlength="180" autocomplete="off">
          <button type="submit" class="custom-text-choice-send">SEND</button>
        `;
        const inp = bar.querySelector('input');
        inp.addEventListener('keydown', (e) => e.stopPropagation());
        const showTextReply = (msg) => {
          if (els.dialogueText) els.dialogueText.textContent = msg;
          let box = els.choicesList.querySelector('.custom-text-reply-box');
          if (!box) {
            box = document.createElement('div');
            box.className = 'custom-text-reply-box';
            els.choicesList.insertBefore(box, bar);
          }
          box.textContent = msg;
          if (els.dialoguePanel) els.dialoguePanel.scrollTop = els.dialoguePanel.scrollHeight;
        };
        bar.addEventListener('submit', (e) => {
          e.preventDefault();
          e.stopPropagation();
          try {
          const typed = (inp.value || '').trim();
          if (!typed) return;
          inp.value = '';
          const low = typed.toLowerCase();

          // Detect who the player addressed if they typed another on-stage character's name
          let targetId = primaryOtherId;
          for (const cid of otherIds) {
            const fn = window.CHARACTERS[cid].name.split(' ')[0].toLowerCase();
            if (low.includes(fn)) {
              targetId = cid;
              break;
            }
          }
          const tChar = window.CHARACTERS[targetId];
          const tName = tChar.name.split(' ')[0];
          const witnesses = otherIds
            .filter((id) => id !== targetId)
            .map((id) => ({ id, name: window.CHARACTERS[id].name.split(' ')[0] }));

          const ensureTextAdvanceBtn = () => {
            if (els.choicesList.querySelector('.text-advance-btn')) return;
            const fallbackNext = (curNode.next && window.STORY_CH1[curNode.next])
              ? curNode.next
              : (visibleChoices.find((c) => c && (c.next || c.nextByLoveChart || c.nextByFlagPoints)));
            if (!fallbackNext) return;
            const advBtn = document.createElement('button');
            advBtn.type = 'button';
            advBtn.className = 'choice-btn choice-major text-advance-btn';
            advBtn.innerHTML = `<span class="choice-key">▶</span> Continue Story`;
            advBtn.addEventListener('click', () => {
              if (typeof fallbackNext === 'string') goToNode(fallbackNext);
              else handleChoice(fallbackNext);
            });
            els.choicesList.insertBefore(advBtn, bar);
          };

          // -1) Personality Points Analysis & Personality-Driven Reactions (ALL POVs!)
          const persFreeRes = (window.PersonalitySystem && window.PersonalitySystem.analyzeFreeTextInteraction)
            ? window.PersonalitySystem.analyzeFreeTextInteraction(povIdTxt, targetId, typed, 'scene')
            : null;
          if (persFreeRes && persFreeRes.overrideReply) {
            window.ArcadeAudio.chime();
            showTextReply(`“${typed}” — ${persFreeRes.overrideReply}`);
            if (persFreeRes.triggerSlipUpHint && window.PersonalitySystem && !els.choicesList.querySelector('.pers-slipup-cta')) {
              const confrontBtn = document.createElement('button');
              confrontBtn.type = 'button';
              confrontBtn.className = 'choice-btn choice-personality pers-slipup-cta';
              confrontBtn.style.setProperty('--trait-color', '#f87171');
              confrontBtn.innerHTML = `<span class="choice-key">🤥</span><span class="major-tag">CAUGHT SLIP-UP!</span> Confront ${tName} right now!`;
              confrontBtn.addEventListener('click', () => {
                window.PersonalitySystem.launchPartnerSlipUpScene(targetId);
              });
              els.choicesList.insertBefore(confrontBtn, bar);
            }
            updateHud();
            saveState();
            ensureTextAdvanceBtn();
            return;
          }

          // 0) Hostile / Enemy Check: if this person genuinely dislikes you, they act cold & cruel (unless you apologize!)
          let targetHostileRel = 'acquaintance';
          let targetHostilePts = 25;
          const isDatingTargetTxt = getPovDatingTargetId(povIdTxt) === targetId;
          if (isDatingTargetTxt) { targetHostileRel = 'dating'; targetHostilePts = 80; }
          else if (povIdTxt === 'lea') { targetHostileRel = getBoyRelType(targetId); targetHostilePts = getBoyLovePoints(targetId); }
          else {
            const pairH = getPairRelationship(
              { id: povIdTxt, name: povCharTxt.name, shortName: callerTxt },
              { id: targetId, name: tChar.name, shortName: tName }
            );
            targetHostileRel = pairH.bToA.rel;
            targetHostilePts = pairH.bToA.score;
          }
          const isTargetHostile = !isDatingTargetTxt && !['lezel', 'colper'].includes(targetId) &&
            (targetHostileRel === 'enemy' || targetHostilePts <= 10);
          if (isTargetHostile && !/\b(sorry|apologize|forgive|truce|my fault|didn't mean|didnt mean)\b/i.test(low)) {
            window.ArcadeAudio.click();
            state.mood = 'sad';
            applyVitalsDelta(0, -5);
            updateHud(); saveState();
            const isCryingTxt = /\b(sob|sobbing|cry|crying|tears|weep|weeping|break down|breakdown|bawling|balling)\b/i.test(low);
            const enemySnaps = isCryingTxt ? {
              torrence: `Torrence folds his arms with a cold scoff, a sharp gust of Wind whipping past you: “Oh, spare me the crocodile tears, ${callerTxt}. That doesn’t work on me anymore.”`,
              birkz: `Birkz looks away stiffly, his usual warmth completely gone: “Don’t expect me to rush over and fix this, ${callerTxt}. Not after everything.”`,
              weliem: `Weliem doesn’t even blink, his stare glacial: “Crying in the hallway isn’t going to change how I feel about you, ${callerTxt}. Save it.”`,
              ylera: `Ylera rolls her eyes coldly and turns her shoulder away: “Seriously? Playing the victim now, ${callerTxt}? Unbelievable.”`,
              iezen: `A chilly drizzle spits straight off Iezen’s raincloud onto your shoes: “Oh, please—cry somewhere else, ${callerTxt}. I’m not interested.”`,
            } : {
              torrence: `Torrence cuts you off with a mocking smirk: “Did I ask for your opinion, ${callerTxt}? Go bother someone who actually likes you.”`,
              birkz: `Birkz’s jaw tightens as he turns coldly away: “Save your breath, ${callerTxt}. I don’t want to talk to you right now.”`,
              weliem: `Weliem’s eyes narrow like dark glass: “Keep talking, ${callerTxt}, and you’ll regret it. Leave me alone.”`,
              ylera: `Ylera lets out a sharp, icy laugh: “Ugh—why are you even talking to me, ${callerTxt}? Take a hint already.”`,
              iezen: `Thunder rumbles right over Iezen’s head as she glares daggers at you: “Get out of my face, ${callerTxt}. Seriously.”`,
            };
            showTextReply(`“${typed}” — ${enemySnaps[targetId] || `${tName} shoots you a freezing glare and cuts you off coldly: “Don’t waste my time, ${callerTxt}. Leave me alone.”`} (-5 Confidence)`);
            ensureTextAdvanceBtn();
            return;
          }

          // 0b) Emotional / Vulnerable Reactions (Sobbing, Crying, Panicking, Fainting, Laughing, Running Away!)
          if (/\b(sob|sobbing|cry|crying|tears|weep|weeping|break down|breakdown|bawling|balling)\b/i.test(low)) {
            window.ArcadeAudio.click();
            state.mood = 'sad';
            applyRelationshipUpdate({ love: { [targetId]: 7 }, boyLove: { [targetId]: 8 } });
            updateHud(); saveState();
            const sobComfort = {
              torrence: `Every ounce of Torrence’s cocky bravado vanishes in a heartbeat. A warm, gentle breeze wraps softly around your shoulders as he steps right in, gently pulling you against his chest and smoothing your hair: “Hey—hey, I’ve got you, ${callerTxt}. Don’t hold it in… just breathe with me, okay?”`,
              birkz: `Birkz’s eyes widen with aching gentleness; he drops everything, pulls a soft folded handkerchief from his pocket, and kneels right beside you holding both of your hands tight while a single glowing purple petal floats quietly between you: “Oh no… hey, ${callerTxt}, you don’t have to cry alone. Talk to me—or I’ll just sit right here until it hurts less.”`,
              weliem: `Weliem freezes for half a second—then gently pulls you straight into his dark jacket, stepping between you and the rest of the hallway so nobody else can stare, his voice low and fiercely protective: “Hey… look at me, ${callerTxt}. Whoever made you cry is going to regret it. I’m not going anywhere.”`,
              ylera: `Ylera immediately wraps both arms tight around you as a soft, private curtain of pastel Mist curls around you both: “Oh sweetheart, I’ve got you—let it all out, okay? Best friends don’t let each other cry alone.”`,
              iezen: `The tiny cloud over Iezen’s head softens into a warm mist; she hesitates, then gently rests a hand on your shoulder and offers her sleeve: “Hey—don’t cry, ${callerTxt}, okay? I’m awful at speeches, but… I’m right here. Just tell me who to rain on.”`,
              lezel: `Lezel pulls you immediately into the warmest mom-hug, stroking your hair softly: “Oh, my sweet girl… let it out, I’ve got you.”`,
              colper: `Colper wraps a steady, protective arm right around your shoulders: “Hey, kiddo… whatever happened, we’re facing it together.”`,
            };
            showTextReply(sobComfort[targetId] || `${tName} immediately softens, stepping right beside you and gently taking your hand: “Hey, ${callerTxt}… don’t cry alone. I’m right here with you.”`);
            ensureTextAdvanceBtn();
            return;
          }
          if (/\b(panic|panicking|scared|terrified|anxious|shaking|can't breathe|cant breathe|freak out)\b/i.test(low)) {
            window.ArcadeAudio.click();
            state.mood = 'nervous';
            applyRelationshipUpdate({ love: { [targetId]: 6 }, boyLove: { [targetId]: 7 } });
            updateHud(); saveState();
            const panicComfort = {
              torrence: `Torrence catches both your hands and summons a cool, steady breeze across your face: “Look at me, ${callerTxt}—in for four, out for four. I’m right here.”`,
              birkz: `Birkz squeezes your hands warmly, his voice calm and grounding: “Hey, focus on my voice, ${callerTxt}. You’re safe—I’ve got you.”`,
              weliem: `Weliem steps calmly in front of you, steady as stone, resting a warm hand on your shoulder: “Breathe, ${callerTxt}. Nothing gets past me.”`,
            };
            showTextReply(panicComfort[targetId] || `${tName} gently catches your hands, steadying you with a calm, reassuring voice: “Hey, breathe with me, ${callerTxt}. You’re safe.”`);
            ensureTextAdvanceBtn();
            return;
          }
          if (/\b(faint|collapse|dizzy|pass out|fall over|hurt)\b/i.test(low)) {
            window.ArcadeAudio.click();
            state.mood = 'sad';
            applyRelationshipUpdate({ love: { [targetId]: 7 }, boyLove: { [targetId]: 8 } });
            updateHud(); saveState();
            const catchRx = {
              torrence: `Torrence lunges forward on a burst of Wind, catching you before you even hit the ground, face pale with worry: “WHOA—${callerTxt}!! Hang on, I’ve got you—straight to Doctor Leazi!”`,
              birkz: `Birkz’s Gravity snaps out instantly, catching you weightlessly in midair before gently pulling you into his arms: “Whoa!! Easy, ${callerTxt}, I’ve got you—don’t move!”`,
              weliem: `In a blur of Shadow speed, Weliem is already there, catching you cleanly around the shoulders with fierce concern in his eyes: “Hey—stay with me, ${callerTxt}. I’m not letting you fall.”`,
            };
            showTextReply(catchRx[targetId] || `${tName} lunges forward immediately and catches you before you fall, eyes wide with genuine worry: “Whoa—${callerTxt}, are you okay?!”`);
            ensureTextAdvanceBtn();
            return;
          }
          if (/\b(laugh|giggle|dance|twirl|sing|spin)\b/i.test(low)) {
            window.ArcadeAudio.chime();
            state.mood = 'happy';
            applyRelationshipUpdate({ love: { [targetId]: 5 }, boyLove: { [targetId]: 6 } });
            updateHud(); saveState();
            showTextReply(`“${typed}” — ${tName} can’t hold back a bright, genuine laugh, their eyes crinkling as they join right in with you! (+6 feelings)`);
            ensureTextAdvanceBtn();
            return;
          }

          // 0.5) Dark Cramped Locker snogging via custom text!
          if (getRomanceLevel() >= 8 && isCrushTargetAllowed(povIdTxt, targetId) && /\blocker\b/i.test(low) && /\b(kiss|snog|snogging|make out|dark|inside|pull)\b/i.test(low) && window.ExtraMoments && window.ExtraMoments.launchDarkLockerSnogScene) {
            const chkL = checkTargetAcceptsKiss(povIdTxt, targetId);
            if (chkL.ok) {
              window.ExtraMoments.launchDarkLockerSnogScene(targetId);
              return;
            }
          }
          // 1) Kissing / Snogging via custom text! (Gated on Romance Level >= 5 AND eligible crush target!)
          if (/\b(kiss|snog|snogging|make out|smooch|peck|dip)\b/i.test(low)) {
            if (getRomanceLevel() < 5 || !isCrushTargetAllowed(povIdTxt, targetId)) {
              window.ArcadeAudio.click();
              showTextReply(
                !isCrushTargetAllowed(povIdTxt, targetId)
                  ? `${tName} blinks in surprise and laughs it off—keeping things strictly warm and friendly between you two.`
                  : `${tName} smiles shyly—at Romance Level ${getRomanceLevel()}/10, you two keep things sweet and friendly.`
              );
              ensureTextAdvanceBtn();
              return;
            }
            let otherRel = 'acquaintance';
            let otherPts = 0;
            const isDatingNow = getPovDatingTargetId(povIdTxt) === targetId;
            if (isDatingNow) { otherRel = 'dating'; otherPts = 80; }
            else if (povIdTxt === 'lea') { otherRel = getBoyRelType(targetId); otherPts = getBoyLovePoints(targetId); }
            else {
              const pair = getPairRelationship(
                { id: povIdTxt, name: povCharTxt.name, shortName: callerTxt },
                { id: targetId, name: tChar.name, shortName: tName }
              );
              otherRel = pair.bToA.rel;
              otherPts = pair.bToA.score;
            }
            const accepts = isDatingNow || otherRel === 'crush' || otherRel === 'big_crush' || otherPts >= 32;
            if (!accepts) {
              window.ArcadeAudio.click();
              state.mood = 'embarrassed';
              applyRelationshipUpdate({ love: { [targetId]: -2 }, boyLove: { [targetId]: -4 } });
              updateHud(); saveState();
              showTextReply(`You try to kiss ${tName}—they freeze and gently step back, color rushing up their neck: “Whoa, ${callerTxt}—wait! That’s way too fast, we’re not there yet!” (-4 feelings)`);
              ensureTextAdvanceBtn();
              return;
            }
            window.ArcadeAudio.fanfare();
            state.mood = 'in_love';
            const txtAction = /\b(snog|snogging|make out)\b/i.test(low) ? 'snog'
              : /\bdip\b/i.test(low) ? 'dip_kiss'
              : /\bpeck\b/i.test(low) ? 'cheek_peck'
              : 'kiss';
            markKissedPair(povIdTxt, targetId, txtAction, curNode);
            const locHay = `${curNode.bg || ''} ${curNode.locationLabel || ''}`.toLowerCase();
            const kind = /elemental|energincia|synergy|study|class|lab/.test(locHay) ? 'class' : /hall/.test(locHay) ? 'hall' : 'wild';
            const rx = window.RomanticChoices && window.RomanticChoices.buildDaringKissReactions
              ? window.RomanticChoices.buildDaringKissReactions({
                  kind,
                  targetId,
                  targetName: tName,
                  callerName: callerTxt,
                  witnesses,
                  romanticIds: getStageRomanticTargets(curNode),
                })
              : { text: `${tName}’s breath hitches softly as they lean in and kiss you right back!` };
            applyRelationshipUpdate({ love: { [targetId]: 10 }, boyLove: { [targetId]: 10 }, isKiss: true });
            updateHud(); saveState();
            showTextReply(lastCheatingDramaMsg ? `${rx.text} — ${lastCheatingDramaMsg}` : rx.text);
            lastCheatingDramaMsg = null;
            ensureTextAdvanceBtn();
            return;
          }

          // 2) Breakup / Mean / Rude / Snappy custom text!
          if (/\b(break up|we're over|we are over|dump you)\b/i.test(low) && !/\b(worried|afraid|scared|think|hope|if|will)\b/i.test(low) && getPovDatingTargetId(povIdTxt) === targetId) {
            handlePovBreakUp(povIdTxt, targetId, true);
            saveState();
            updateHud();
            renderLoveChart();
            showTextReply(`“${typed}” — ${tName} goes completely pale, stepping back with heartbreak in their eyes. You two just broke up.`);
            ensureTextAdvanceBtn();
            return;
          }
          if (/\b(hate you|shut up|shut|shush|be quiet|go away|leave me alone|stupid|ugly|annoying|slap|punch|enemy|jerk|idiot|gross|ew)\b/i.test(low)) {
            window.ArcadeAudio.click();
            state.mood = 'angry';
            applyRelationshipUpdate({ love: { [targetId]: -6 }, boyLove: { [targetId]: -8 } });
            updateHud(); saveState();
            const rudeReplies = {
              lezel: `Lezel stops short, hands going straight to her hips with a stunned look: “Excuse me?! Watch that tone, ${callerTxt}—what has gotten into you?!”`,
              colper: `Colper blinks in genuine surprise, his warm smile fading into a firm dad-frown: “Whoa—hey now, ${callerTxt}. Talk to me respectfully, okay?”`,
              torrence: `Torrence’s jaw tightens and a sharp gust of Wind snaps his collar: “Wow… okay, ${callerTxt}. Didn’t realize you were in that kind of mood.”`,
              birkz: `Birkz flinches slightly, his sunny expression falling hurt: “Ouch… hey, what did I even do, ${callerTxt}?”`,
              weliem: `Weliem’s eyes narrow ice-cold as he steps back: “Watch it, ${callerTxt}. Say that again and I’m walking out.”`,
              ylera: `Ylera gasps, clutching her chest in shock: “HEY!! That was SO uncalled for, ${callerTxt}!”`,
              iezen: `A dark thundercloud crackles straight over Iezen’s head: “EXCUSE ME?! Don’t you dare talk to me like that!”`,
            };
            showTextReply(`“${typed}” — ${rudeReplies[targetId] || `${tName}’s eyes widen in stung shock, stepping back coldly: “Whoa… okay, ${callerTxt}. That was really harsh.”`}`);
            ensureTextAdvanceBtn();
            return;
          }

          // 2a) Worried about a crush / boyfriend / breakup / jealousy!
          if (/\b(worried|afraid|scared|nervous|break up|leave me|cheat|cheating|doesn't like me|dont like me|jealous|heartbroken|miss him|miss her)\b/i.test(low)) {
            window.ArcadeAudio.click();
            state.mood = 'nervous';
            const mentionedOther = ['torrence', 'birkz', 'weliem', 'lea', 'ylera', 'iezen', 'rochin']
              .find((id) => low.includes(id));
            const mName = mentionedOther ? (mentionedOther.charAt(0).toUpperCase() + mentionedOther.slice(1)) : 'them';
            applyRelationshipUpdate({ love: { [targetId]: 4 }, boyLove: { [targetId]: 5 } });
            updateHud(); saveState();
            const worryReplies = {
              lezel: `Lezel’s expression softens immediately; she sets both warm hands gently on your shoulders: “Oh, sweetheart… come here. Why are you worried about ${mName}? Anyone who truly cares about you will talk things through—and no matter what happens, you’re never facing heartbreak alone.”`,
              colper: `Colper sets down what he’s holding and pulls you into a steady side-hug: “Hey, kiddo—if ${mName} is making you worry like that, they’d better straighten up fast. You deserve someone who makes you feel safe, okay?”`,
              ylera: `Ylera grabs both of your hands urgently, eyes huge with best-friend loyalty: “WAIT A SECOND—why would you think ${mName} would do that?! Talk to me right now, ${callerTxt}, we are figuring this out together!”`,
              iezen: `Iezen’s fierce look drops into surprising honesty: “Hey, listen to me—don’t spiral over ${mName}. Ask them straight up instead of guessing, okay?”`,
              birkz: `Birkz’s eyes fill with gentle concern as he steps closer: “Hey… hearing you worry like that really hurts, ${callerTxt}. You deserve someone who never makes you doubt how much you matter.”`,
              torrence: `Torrence stops joking instantly, looking straight into your eyes: “Hey—don’t think like that, ${callerTxt}. Talk to me honestly—what’s making you so worried?”`,
              weliem: `Weliem’s expression turns quietly serious: “Don’t let anyone keep you guessing, ${callerTxt}. You’re worth way more than that.”`,
            };
            showTextReply(`“${typed}” — ${worryReplies[targetId] || `${tName} frowns with genuine concern, stepping closer: “Hey, ${callerTxt}… talk to me. Why are you so worried about ${mName}?”`}`);
            ensureTextAdvanceBtn();
            return;
          }

          // 2b) Chilly / Cold custom text!
          if (/\b(ignore|cold|chilly|walk away|turn away|whatever|meh|step back)\b/i.test(low)) {
            window.ArcadeAudio.click();
            state.mood = 'disappointed';
            applyRelationshipUpdate({ love: { [targetId]: -4 }, boyLove: { [targetId]: -5 }, setRel: { [targetId]: 'wary' } });
            updateHud(); saveState();
            showTextReply(`“${typed}” — You give ${tName} the absolute cold shoulder. Their smile fades into awkward silence. (-5 feelings)`);
            ensureTextAdvanceBtn();
            return;
          }

          // 3) Romantic / Flirty / Confessions / Glued / Hugs / Hand-holding!
          if (/\b(i like you|i love you|crush|cute|handsome|pretty|gorgeous|hug|cuddle|glue|glued|cling|hold.*hand|date|dance|blush|miss you|marry|sweet|butterflies)\b/i.test(low)) {
            window.ArcadeAudio.chime();
            state.mood = 'in_love';
            applyRelationshipUpdate({ love: { [targetId]: 8 }, boyLove: { [targetId]: 8 } });
            updateHud(); saveState();
            const flirtyReplies = {
              torrence: `Torrence’s smooth act crumbles instantly—his ears turn bright crimson as a warm swirl of Wind tugs at your hair: “W-wait, ${callerTxt}… did you really just say that?!”`,
              birkz: `Birkz beams so brightly that two nearby pencils float straight off the desk: “Whoa, ${callerTxt}—you’re seriously making my heart float right now!”`,
              weliem: `Weliem freezes for half a heartbeat before a rare, warm smirk breaks across his face and he steps closer: “…Careful, ${callerTxt}. Keep talking like that and I’m never letting you go.”`,
              lea: `Lea’s opalescent hair bursts into glowing rose-pink as she hides her smile: “Stop—my hair is literally lighting up like a lantern because of you!”`,
              ylera: `A puff of pastel-pink Mist curls around Ylera as she gasps happily: “OH MY GOSH!! ${callerTxt}, that was SO smooth!!”`,
              iezen: `A tiny shimmering rainbow pops right above Iezen’s head as her cheeks flush pink: “H-hey… flattery might actually work on me.”`,
              lezel: `Lezel beams warmly and pulls you into a quick hug: “Aww, sweetheart—I love you too!”`,
              colper: `Colper grins ear-to-ear: “Right back at you, kiddo!”`,
            };
            const base = flirtyReplies[targetId] || `${tName} blinks in delighted surprise, color rising in their cheeks as they step half an inch closer to you: “Whoa, ${callerTxt}… you really know how to make my heart race.”`;
            showTextReply(lastCheatingDramaMsg ? `“${typed}” — ${base} — ${lastCheatingDramaMsg}` : `“${typed}” — ${base}`);
            lastCheatingDramaMsg = null;
            ensureTextAdvanceBtn();
            return;
          }

          // 4) Apologies!
          if (/\b(sorry|apologize|forgive)\b/i.test(low)) {
            window.ArcadeAudio.chime();
            state.mood = 'happy';
            applyRelationshipUpdate({ love: { [targetId]: 6 }, boyLove: { [targetId]: 7 } });
            updateHud(); saveState();
            showTextReply(`“${typed}” — ${tName}’s shoulders relax as their expression softens: “Hey… thank you for saying that, ${callerTxt}. That actually means a lot.” (+7 feelings)`);
            ensureTextAdvanceBtn();
            return;
          }

          // 5) Use live in-browser AI if loaded, otherwise smart topic/tone-aware response (NEVER generic!)
          if (window.BirdCallAI && window.BirdCallAI.isAiReady && window.BirdCallAI.isAiReady()) {
            window.ArcadeAudio.chime();
            showTextReply(`“${typed}” — ${tName} is reacting…`);
            ensureTextAdvanceBtn();
            window.BirdCallAI.generateInSceneReply(targetId, typed, curNode.locationLabel || 'Linnet', (partial) => {
              showTextReply(`“${typed}” — ${partial}`);
            }).then((finalTxt) => {
              if (finalTxt) showTextReply(`“${typed}” — ${finalTxt}`);
            });
            return;
          }

          window.ArcadeAudio.chime();
          const isQuestion = typed.includes('?') || /^(who|what|where|when|why|how|do you|are you|will you|can you)\b/i.test(low);
          const isMystery = /\b(jezzy|techie|techies|rockus|pollution|opal|power|secret)\b/i.test(low);
          let smartReply = '';
          if (isMystery) {
            smartReply = `${tName} lowers their voice, glancing carefully around the room: “Keep it quiet—we’re still piecing together everything about the Techies and Jezzy, ${callerTxt}. Don’t let anyone overhear.”`;
          } else if (isQuestion) {
            const qMap = {
              lezel: `Lezel pauses thoughtfully, brushing a curl behind her ear: “That’s a really fair question, ${callerTxt}—let’s talk it through properly together.”`,
              colper: `Colper scratches his chin, thinking it over seriously: “Hmm… good question, kiddo. Honestly, I’m still figuring out half of Nature myself!”`,
              torrence: `Torrence tilts his head with a half-grin: “Honestly, ${callerTxt}? I’ve been wondering the exact same thing.”`,
              birkz: `Birkz blinks, thinking hard for a second: “Ooh, good question—I’ll ask around and see what I can find out for you!”`,
              weliem: `Weliem studies you quietly before answering: “You ask the questions nobody else is brave enough to ask, ${callerTxt}.”`,
              ylera: `Ylera leans in with wide, curious eyes: “Ooh, wait—now you’ve got ME wondering too!!”`,
              iezen: `Iezen taps her chin sharply: “Finally, someone asking a smart question around here.”`,
            };
            smartReply = qMap[targetId] || `${tName} pauses to really think about what you asked: “Honestly, ${callerTxt}, I’m still trying to figure that out myself.”`;
          } else if (typed.length <= 6 && !/^(hi|hey|hello|yo|yes|yeah|no|ok|okay)$/i.test(low)) {
            smartReply = `${tName} blinks and tilts their head in confusion: “Wait… ‘${typed}’? Did you mean to finish that sentence, ${callerTxt}?”`;
          } else {
            const cMap = {
              lezel: `Lezel sets a hand gently on your arm, reading your face closely: “Tell me what’s really on your mind, ${callerTxt}—I’m listening.”`,
              colper: `Colper gives you an encouraging nod: “Gotcha, kiddo. Whatever you need, just say the word.”`,
              torrence: `Torrence grins sideways, letting a playful breeze rustle his silver-blue hair: “Haha, classic ${callerTxt}. You always catch me off guard.”`,
              birkz: `Birkz laughs warmly, stepping right beside you: “Only you would say that right now, ${callerTxt}!”`,
              weliem: `Weliem raises one eyebrow with a quiet, knowing look: “Interesting take, ${callerTxt}. Go on.”`,
              ylera: `Ylera gasps with a grin: “Wait—hold everything, say more about that!!”`,
              iezen: `Iezen smirks, crossing her arms: “Hmm… fair enough, ${callerTxt}. I’ll give you that.”`,
            };
            smartReply = cMap[targetId] || `${tName} reacts with genuine surprise, turning to face you: “Wait—really, ${callerTxt}? Tell me more.”`;
          }
          showTextReply(`“${typed}” — ${smartReply}`);
          ensureTextAdvanceBtn();
          } catch (err) {
            console.error('Custom text error:', err);
          }
        });
        els.choicesList.appendChild(bar);
      }
    }
  }

  const REL_PEAK_ORDER = ['enemy', 'wary', 'acquaintance', 'friend', 'close_friend', 'best_friend', 'crush', 'big_crush', 'dating'];
  function relRankIdx(r) {
    const idx = REL_PEAK_ORDER.indexOf(r);
    return idx === -1 ? 2 : idx; // default acquaintance
  }
  function getRelPeakKey(povId, targetId) {
    return `${povId || 'lea'}|${targetId}`;
  }
  function getRelPeak(povId, targetId) {
    const key = getRelPeakKey(povId, targetId);
    const saved = state.relPeaks && state.relPeaks[key];
    if (saved) return saved;
    // Fallback to canon starting values if no peak was recorded yet
    if (povId === 'lea') {
      const sL = (window.ROMANCE_DATA && window.ROMANCE_DATA.startingLeaLove && window.ROMANCE_DATA.startingLeaLove[targetId]) || 6;
      const sB = (window.ROMANCE_DATA && window.ROMANCE_DATA.startingBoyLove && window.ROMANCE_DATA.startingBoyLove[targetId]) || 6;
      const rL = (window.ROMANCE_DATA && window.ROMANCE_DATA.startingLeaRel && window.ROMANCE_DATA.startingLeaRel[targetId]) || 'acquaintance';
      const rB = (window.ROMANCE_DATA && window.ROMANCE_DATA.startingBoyRel && window.ROMANCE_DATA.startingBoyRel[targetId]) || 'acquaintance';
      return {
        maxScoreA: Math.max(sL, getLeaLovePoints(targetId)),
        maxScoreB: Math.max(sB, getBoyLovePoints(targetId)),
        maxRelA: relRankIdx(getLeaRelType(targetId)) > relRankIdx(rL) ? getLeaRelType(targetId) : rL,
        maxRelB: relRankIdx(getBoyRelType(targetId)) > relRankIdx(rB) ? getBoyRelType(targetId) : rB,
      };
    }
    return { maxScoreA: 12, maxScoreB: 12, maxRelA: 'acquaintance', maxRelB: 'acquaintance' };
  }
  function recordRelPeak(povId, targetId, relA, scoreA, relB, scoreB) {
    if (!targetId || targetId === povId) return;
    const key = getRelPeakKey(povId, targetId);
    const prev = getRelPeak(povId, targetId);
    state.relPeaks = { ...(state.relPeaks || {}) };
    state.relPeaks[key] = {
      maxScoreA: Math.max(prev.maxScoreA || 0, Number(scoreA) || 0),
      maxScoreB: Math.max(prev.maxScoreB || 0, Number(scoreB) || 0),
      maxRelA: relRankIdx(relA) > relRankIdx(prev.maxRelA) ? relA : prev.maxRelA,
      maxRelB: relRankIdx(relB) > relRankIdx(prev.maxRelB) ? relB : prev.maxRelB,
    };
  }

  function applyRelationshipUpdate(spec) {
    if (!spec) return;
    if (!spec.love && !spec.boyLove && !spec.setRel && !spec.setBoyRel) return;
    state.love = { ...(state.love || {}) };
    state.boyLove = { ...(state.boyLove || {}) };
    state.leaRel = { ...(state.leaRel || {}) };
    state.boyRel = { ...(state.boyRel || {}) };
    const startsBoy = (window.ROMANCE_DATA && window.ROMANCE_DATA.startingBoyLove) || {};
    const startsLea = (window.ROMANCE_DATA && window.ROMANCE_DATA.startingLeaLove) || {};
    const changedNames = [];

    const romLvl = getRomanceLevel();
    const romMult = getRomanceGainMultiplier();
    const catsMap = (window.ROMANCE_DATA && window.ROMANCE_DATA.categories) || {};
    const scalePts = (id, pts) => {
      // Balanced stakes — negative choices sting slightly (1.25x) without wiping your bar!
      if (pts < 0) return Math.min(-1, Math.round(pts * 1.25));
      if (pts === 0) return 0;
      const isRom = catsMap[id] === 'boy' || id === 'lea' || isCrushTargetAllowed(getActivePovId(), id);
      if (!isRom || romLvl === 0) return pts;
      return Math.max(1, Math.round(pts * romMult));
    };
    const maybeDowngradeRel = (id, bag, score) => {
      const cur = bag[id];
      if (cur === 'family' || cur === 'mentor') return;
      if (score <= 2) bag[id] = 'enemy';
      else if (score <= 8 && cur !== 'enemy') bag[id] = 'wary';
      else if (score < 12 && (cur === 'crush' || cur === 'big_crush')) bag[id] = 'friend';
    };
    const sanitizeRelForRomanceLevel = (rel) => {
      if (romLvl === 0 && (rel === 'crush' || rel === 'big_crush' || rel === 'dating')) {
        return 'best_friend';
      }
      if (romLvl <= 2 && (rel === 'big_crush' || rel === 'dating')) {
        return 'crush';
      }
      if (romLvl <= 3 && rel === 'dating') {
        return 'big_crush';
      }
      return rel;
    };

    const activePov = getActivePovId();
    const touchedIds = new Set([
      ...Object.keys(spec.love || {}),
      ...Object.keys(spec.boyLove || {}),
      ...Object.keys(spec.setRel || {}),
      ...Object.keys(spec.setBoyRel || {}),
    ]);

    if (!activePov || activePov === 'lea') {
      if (spec.love) {
        const cats = (window.ROMANCE_DATA && window.ROMANCE_DATA.categories) || {};
        for (const [id, rawPts] of Object.entries(spec.love)) {
          const pts = scalePts(id, rawPts);
          const curLea = state.love[id] !== undefined ? state.love[id] : (startsLea[id] || 0);
          state.love[id] = Math.max(0, Math.min(100, curLea + pts));
          if (!spec.boyLove || spec.boyLove[id] === undefined) {
            const curOther = state.boyLove[id] !== undefined ? state.boyLove[id] : (startsBoy[id] || 4);
            // Lea likes Torrence way more than he likes her — his affection grows much slower unless explicitly boosted!
            const otherDelta = (id === 'torrence' && pts > 0) ? Math.max(1, Math.round(pts * 0.35)) : pts;
            state.boyLove[id] = Math.max(0, Math.min(100, curOther + otherDelta));
          }
          if (state.dating) {
            if (id === state.dating && pts < 0) {
              state.datingTension = (state.datingTension || 0) + 2;
            } else if (id === state.dating && pts >= 4) {
              state.datingTension = Math.max(0, (state.datingTension || 0) - 1);
            } else if (id !== state.dating && cats[id] === 'boy' && pts >= 3) {
              // Flirting with another boy while dating makes your boyfriend jealous
              state.datingTension = (state.datingTension || 0) + 2;
              const curBfPts = state.boyLove[state.dating] !== undefined ? state.boyLove[state.dating] : (startsBoy[state.dating] || 20);
              state.boyLove[state.dating] = Math.max(0, curBfPts - 6);
              maybeDowngradeRel(state.dating, state.boyRel, state.boyLove[state.dating]);
              if (window.CHARACTERS[state.dating]) {
                changedNames.push(`${window.CHARACTERS[state.dating].name.split(' ')[0]} -6 (Jealous)`);
              }
              // Vice versa! Once jealousy boils over (tension >= 6), your boyfriend catches you & storms out hating you!
              if (state.datingTension >= 6 && window.SchoolDance && window.SchoolDance.launchPartnerWalksOutOnYou) {
                const exBoyId = state.dating;
                state.dating = null;
                state.datingTension = 0;
                state.exes = { ...(state.exes || {}), [exBoyId]: { byBoy: true, cheatedWith: id, chapter: getCurrentChapterNum() } };
                state.boyRel[exBoyId] = 'enemy';
                state.leaRel[exBoyId] = 'wary';
                state.boyLove[exBoyId] = 2;
                saveState();
                setTimeout(() => {
                  if (window.SchoolDance) window.SchoolDance.launchPartnerWalksOutOnYou(exBoyId, id);
                }, 80);
              }
            }
          } else if (cats[id] === 'boy' && pts >= 5) {
            // Mild jealousy ripple when favoring a rival
            for (const rivalId of ['torrence', 'birkz', 'weliem']) {
              if (rivalId === id || !state.met.includes(rivalId)) continue;
              const rRel = getBoyRelType(rivalId);
              if (rRel === 'crush' || rRel === 'big_crush') {
                const curR = state.boyLove[rivalId] !== undefined ? state.boyLove[rivalId] : (startsBoy[rivalId] || 10);
                state.boyLove[rivalId] = Math.max(0, curR - 3);
                maybeDowngradeRel(rivalId, state.boyRel, state.boyLove[rivalId]);
              }
            }
          }
          if (pts < 0) {
            maybeDowngradeRel(id, state.leaRel, state.love[id]);
            maybeDowngradeRel(id, state.boyRel, state.boyLove[id]);
          }
          if (pts !== 0 && window.CHARACTERS[id]) {
            const sign = pts > 0 ? `+${pts}` : `${pts}`;
            changedNames.push(`${window.CHARACTERS[id].name.split(' ')[0]} ${sign}`);
          }
        }
      }
      if (spec.boyLove) {
        for (const [id, rawPts] of Object.entries(spec.boyLove)) {
          const pts = rawPts < 0 ? Math.min(-1, Math.round(rawPts * 1.25)) : rawPts;
          const curOther = state.boyLove[id] !== undefined ? state.boyLove[id] : (startsBoy[id] || 4);
          state.boyLove[id] = Math.max(0, Math.min(100, curOther + pts));
          if (pts < 0) maybeDowngradeRel(id, state.boyRel, state.boyLove[id]);
          if (state.dating && id === state.dating && pts < 0) {
            state.datingTension = (state.datingTension || 0) + 2;
          }
          if (pts !== 0 && (!spec.love || spec.love[id] === undefined) && window.CHARACTERS[id]) {
            const sign = pts > 0 ? `+${pts}` : `${pts}`;
            changedNames.push(`${window.CHARACTERS[id].name.split(' ')[0]} ${sign}`);
          }
        }
      }
      if (spec.setRel) {
        for (const [id, rel] of Object.entries(spec.setRel)) {
          if (state.dating !== id) state.leaRel[id] = sanitizeRelForRomanceLevel(rel);
        }
      }
      if (spec.setBoyRel) {
        for (const [id, rel] of Object.entries(spec.setBoyRel)) {
          if (state.dating !== id) state.boyRel[id] = sanitizeRelForRomanceLevel(rel);
        }
      }
    } else {
      // Non-Lea POV: keep Lea's unrelated tables untouched, map 'lea' targets cleanly, and keep pairOverrides normalized!
      state.pairOverrides = { ...(state.pairOverrides || {}) };
      for (const targetId of touchedIds) {
        if (!targetId || targetId === activePov) continue;
        const rawA = (spec.love && spec.love[targetId] !== undefined) ? spec.love[targetId] : 0;
        const rawB = (spec.boyLove && spec.boyLove[targetId] !== undefined) ? spec.boyLove[targetId] : rawA;
        const dA = scalePts(targetId, rawA);
        const dB = rawB < 0 ? Math.min(-1, Math.round(rawB * 1.25)) : scalePts(targetId, rawB);

        if (targetId === 'lea') {
          // POV's feelings toward Lea -> state.boyLove[activePov] / state.boyRel[activePov]
          // Lea's feelings toward POV -> state.love[activePov] / state.leaRel[activePov]
          const curPovToLea = state.boyLove[activePov] !== undefined ? state.boyLove[activePov] : (startsBoy[activePov] || 6);
          const curLeaToPov = state.love[activePov] !== undefined ? state.love[activePov] : (startsLea[activePov] || 6);
          state.boyLove[activePov] = Math.max(0, Math.min(100, curPovToLea + dA));
          state.love[activePov] = Math.max(0, Math.min(100, curLeaToPov + dB));
          if (spec.setRel && spec.setRel.lea && state.dating !== activePov) {
            state.boyRel[activePov] = sanitizeRelForRomanceLevel(spec.setRel.lea);
          }
          if (spec.setBoyRel && spec.setBoyRel.lea && state.dating !== activePov) {
            state.leaRel[activePov] = sanitizeRelForRomanceLevel(spec.setBoyRel.lea);
          }
          if (dA < 0) maybeDowngradeRel(activePov, state.boyRel, state.boyLove[activePov]);
          if (dB < 0) maybeDowngradeRel(activePov, state.leaRel, state.love[activePov]);
          const shownDelta = dA !== 0 ? dA : dB;
          if (shownDelta !== 0) {
            const sign = shownDelta > 0 ? `+${shownDelta}` : `${shownDelta}`;
            changedNames.push(`Lea ${sign}`);
          }
          continue;
        }

        const pA = { id: activePov, name: (window.CHARACTERS[activePov] && window.CHARACTERS[activePov].name) || activePov, shortName: ((window.CHARACTERS[activePov] && window.CHARACTERS[activePov].name) || activePov).split(' ')[0] };
        const pB = { id: targetId, name: (window.CHARACTERS[targetId] && window.CHARACTERS[targetId].name) || targetId, shortName: ((window.CHARACTERS[targetId] && window.CHARACTERS[targetId].name) || targetId).split(' ')[0] };
        const cur = getPairRelationship(pA, pB);
        const newScoreA = Math.max(0, Math.min(100, (cur.aToB.score || 0) + dA));
        const newScoreB = Math.max(0, Math.min(100, (cur.bToA.score || 0) + dB));
        let relA = (spec.setRel && spec.setRel[targetId]) ? sanitizeRelForRomanceLevel(spec.setRel[targetId]) : cur.aToB.rel;
        let relB = (spec.setBoyRel && spec.setBoyRel[targetId]) ? sanitizeRelForRomanceLevel(spec.setBoyRel[targetId]) : cur.bToA.rel;
        if (dA < 0 && relA !== 'family' && relA !== 'mentor') {
          if (newScoreA <= 2) relA = 'enemy';
          else if (newScoreA <= 8 && relA !== 'enemy') relA = 'wary';
        }
        if (dB < 0 && relB !== 'family' && relB !== 'mentor') {
          if (newScoreB <= 2) relB = 'enemy';
          else if (newScoreB <= 8 && relB !== 'enemy') relB = 'wary';
        }
        delete state.pairOverrides[`${targetId}|${activePov}`];
        state.pairOverrides[`${activePov}|${targetId}`] = {
          aToB: { ...cur.aToB, score: newScoreA, rel: relA },
          bToA: { ...cur.bToA, score: newScoreB, rel: relB },
        };
        const shownDelta = dA !== 0 ? dA : dB;
        if (shownDelta !== 0 && window.CHARACTERS[targetId]) {
          const sign = shownDelta > 0 ? `+${shownDelta}` : `${shownDelta}`;
          changedNames.push(`${pB.shortName} ${sign}`);
        }
      }
    }

    // If a boy is already dating someone else and is romantic toward another girl:
    // his girlfriend breaks up with him AND makes that other girl her ENEMY!
    lastCheatingDramaMsg = null;
    if (romLvl > 0) {
      const boysList = ['torrence', 'birkz', 'weliem'];
      const girlsList = ['lea', 'ylera', 'iezen'];
      const isBoyPovNow = isBoyCharacter(activePov);
      const isGirlPovNow = !isBoyPovNow;
      for (const targetId of touchedIds) {
        if (!targetId || targetId === activePov) continue;
        const r1 = spec.setRel && spec.setRel[targetId];
        const r2 = spec.setBoyRel && spec.setBoyRel[targetId];
        const isRomRel = r1 === 'crush' || r1 === 'big_crush' || r1 === 'dating' || r2 === 'crush' || r2 === 'big_crush' || r2 === 'dating';
        const ptsA = (spec.love && spec.love[targetId]) || 0;
        const ptsB = (spec.boyLove && spec.boyLove[targetId]) || 0;
        const isStrongRom = ptsA >= 6 && (ptsB >= 4 || !spec.boyLove);
        if (!isRomRel && !isStrongRom) continue;

        const actionKind = spec.isKiss ? 'kiss' : 'romance';
        if (isBoyPovNow && girlsList.includes(targetId)) {
          checkBoyCheatingBreakup(activePov, targetId, actionKind);
        } else if (isGirlPovNow && boysList.includes(targetId)) {
          checkBoyCheatingBreakup(targetId, activePov, actionKind);
        }
      }
    }

    // Record historical relationship peaks so Mend can never exceed the highest stage/score ever reached
    for (const tidPeak of touchedIds) {
      if (!tidPeak || tidPeak === activePov) continue;
      if (!activePov || activePov === 'lea') {
        recordRelPeak('lea', tidPeak, getLeaRelType(tidPeak), getLeaLovePoints(tidPeak), getBoyRelType(tidPeak), getBoyLovePoints(tidPeak));
      } else if (tidPeak === 'lea') {
        recordRelPeak(activePov, 'lea', getBoyRelType(activePov), getBoyLovePoints(activePov), getLeaRelType(activePov), getLeaLovePoints(activePov));
      } else {
        const ovP = state.pairOverrides && state.pairOverrides[`${activePov}|${tidPeak}`];
        if (ovP) recordRelPeak(activePov, tidPeak, ovP.aToB.rel, ovP.aToB.score, ovP.bToA.rel, ovP.bToA.score);
      }
    }

    if (changedNames.length > 0 && els.toast && els.toastTitle) {
      const kicker = els.toast.querySelector('.toast-kicker');
      if (kicker) kicker.textContent = 'RELATIONSHIP UPDATED';
      els.toastTitle.textContent = changedNames.slice(0, 2).join(' • ');
      els.toast.classList.remove('hidden');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        els.toast.classList.add('hidden');
        if (kicker) kicker.textContent = 'ACHIEVEMENT UNLOCKED';
      }, 2600);
    }
  }

  function handleChoice(choice) {
    const cyoa = window.CYOAMechanics || null;
    if (cyoa) {
      cyoa.cancelTimedChoice();
      cyoa.stopAutoAndSkip();
    }

    const isModalOnlyAction = ['open_bird', 'open_love', 'open_mood', 'open_wardrobe', 'open_call'].includes(choice.action);
    if (cyoa && !isModalOnlyAction) {
      cyoa.pushUndoSnapshot(choice.label || null);
    }

    // CYOA Skill Check / Opal Fate Roll branching!
    if (choice.skillCheck && cyoa) {
      window.ArcadeAudio.click();
      if (choice.consumeItem) cyoa.consumeItem(choice.consumeItem, 1);
      cyoa.runSkillCheck(choice.skillCheck, choice, (res) => {
        const outcomeSpec = res.passed
          ? (choice.skillCheck.passReward || {})
          : (choice.skillCheck.failPenalty || {});
        const merged = {
          ...choice,
          ...outcomeSpec,
          skillCheck: null, // already resolved!
          next: res.passed
            ? (choice.skillCheck.passNext || resolveNextNode(choice))
            : (choice.skillCheck.failNext || resolveNextNode(choice)),
        };
        if (res.isCrit) {
          merged.confidence = (merged.confidence || 0) + 6;
          if (window.PersonalitySystem && choice.skillCheck.stat && ['compassion', 'loyalty', 'honesty', 'courage', 'charm', 'patience'].includes(choice.skillCheck.stat)) {
            window.PersonalitySystem.adjustPoints(getActivePovId(), { [choice.skillCheck.stat]: 1 }, 'Opal Critical Fate Roll!');
          }
        }
        // Apply outcome without re-pushing Undo or re-running skillCheck
        if (merged.mood) state.mood = merged.mood;
        if (merged.trait && state.traits[merged.trait] !== undefined) state.traits[merged.trait] += 1;
        if (merged.setFlags) state.flags = { ...(state.flags || {}), ...merged.setFlags };
        if (merged.addFlags) {
          state.flags = { ...(state.flags || {}) };
          for (const [k, delta] of Object.entries(merged.addFlags)) {
            state.flags[k] = Number(state.flags[k] || 0) + Number(delta || 0);
          }
        }
        applyRelationshipUpdate(merged);
        if (merged.achievement) unlockAchievement(merged.achievement);
        if (merged.grantItem) cyoa.addItem(merged.grantItem, 1);
        if (merged.unlockEnding) cyoa.unlockEnding(merged.unlockEnding);
        if (merged.health || merged.confidence) {
          if (applyVitalsDelta(merged.health || 0, merged.confidence || 0)) return;
        }
        const targetNode = merged.next;
        if (targetNode) goToNode(targetNode, { skipUndoPush: true });
      });
      return;
    }

    window.ArcadeAudio.click();
    if (choice.sfx && window.ArcadeAudio[choice.sfx]) {
      window.ArcadeAudio[choice.sfx]();
    }
    if (choice.mood) state.mood = choice.mood;
    if (choice.trait && state.traits[choice.trait] !== undefined) {
      state.traits[choice.trait] += 1;
    }
    if (window.PersonalitySystem && window.PersonalitySystem.analyzeStoryChoice) {
      window.PersonalitySystem.analyzeStoryChoice(getActivePovId(), choice, state.nodeId, window.STORY_CH1[state.nodeId]);
    }
    if (choice.setFlags) {
      state.flags = { ...(state.flags || {}), ...choice.setFlags };
    }
    if (choice.addFlags) {
      state.flags = { ...(state.flags || {}) };
      for (const [k, delta] of Object.entries(choice.addFlags)) {
        state.flags[k] = Number(state.flags[k] || 0) + Number(delta || 0);
      }
    }
    state.earnedRelChoices = state.earnedRelChoices || {};
    const relChoiceKey = `${state.nodeId}|${choice.label || ''}`;
    const isTempNode = state.nodeId && (state.nodeId.startsWith('crush_date_') || state.nodeId.startsWith('rom_scene_') || state.nodeId.startsWith('dance_') || state.nodeId.startsWith('walkin_'));
    if (isTempNode || !state.earnedRelChoices[relChoiceKey]) {
      if (!isTempNode) state.earnedRelChoices[relChoiceKey] = true;
      applyRelationshipUpdate(choice);
    }
    if (choice.achievement) unlockAchievement(choice.achievement);
    if (cyoa && !isModalOnlyAction) {
      cyoa.recordChoiceMade(choice.label, state.nodeId);
      cyoa.analyzeChoiceConsequences(choice, state.nodeId);
    }
    if (choice.health || choice.confidence) {
      if (applyVitalsDelta(choice.health || 0, choice.confidence || 0)) return;
    }

    if (choice.gamble) {
      const g = choice.gamble;
      const conf = state.confidence ?? 75;
      const confMod = conf >= 80 ? 8 : (conf <= 30 ? -8 : 0);
      const effectiveChance = Math.max(10, Math.min(92, Math.round((g.chance || 50) + confMod)));
      const roll = Math.floor(Math.random() * 100) + 1;
      const won = roll <= effectiveChance;
      const fx = won ? (g.winEffects || {}) : (g.loseEffects || {});
      if (won) {
        window.ArcadeAudio.fanfare();
        if (fx.mood) state.mood = fx.mood;
      } else {
        window.ArcadeAudio.rumble();
        if (fx.mood) state.mood = fx.mood;
      }
      if (fx.love || fx.boyLove || fx.setRel || fx.setBoyRel) {
        applyRelationshipUpdate(fx);
      }
      if (fx.health || fx.confidence) {
        if (applyVitalsDelta(fx.health || 0, fx.confidence || 0)) return;
      }
      if (won && fx.markKissTarget) {
        markKissedPair(getActivePovId(), fx.markKissTarget);
      }
      saveState();
      updateHud();
      const banner = won
        ? `🎲 ROLLED ${roll} (NEED ≤ ${effectiveChance}%) — JACKPOT!!`
        : `🎲 ROLLED ${roll} (NEED ≤ ${effectiveChance}%) — BACKFIRED!`;
      showGossipToast(banner, won ? (g.winToast || 'Your risky gamble paid off HUGE!') : (g.loseToast || 'Ouch—the gamble backfired!'));
      const nextG = won ? (g.winNext || choice.next) : (g.loseNext || choice.next);
      if (g.winText || g.loseText) {
        if (els.dialogueText) els.dialogueText.textContent = `${banner} ${won ? g.winText : g.loseText}`;
      }
      if (nextG) goToNode(nextG);
      return;
    }

    if (choice.action === 'open_bird') {
      openBirdModal('achievements');
      return;
    }
    if (choice.action === 'open_love') {
      openBirdModal('love');
      return;
    }
    if (choice.action === 'open_mood') {
      openMoodModal();
      return;
    }
    if (choice.action === 'restart') {
      startNewGame();
      return;
    }
    if (choice.action === 'go_home') {
      saveState(true);
      syncStartPageProgressUI();
      showStartPage();
      return;
    }
    if (choice.action === 'start_ch2') {
      startChapter2();
      return;
    }
    if (choice.action === 'start_ch3') {
      startChapter3();
      return;
    }
    if (choice.action === 'start_ch4') {
      startChapter4();
      return;
    }
    if (choice.action === 'start_ch5') {
      startChapter5();
      return;
    }
    if (choice.action === 'start_ch6') {
      startChapter6();
      return;
    }
    if (choice.action === 'start_ch7') {
      startChapter7();
      return;
    }
    if (choice.action === 'open_wardrobe') {
      if (window.WardrobeSystem) {
        window.WardrobeSystem.openStudio(() => startSelectedCharacterStory());
      }
      return;
    }
    if (choice.action === 'open_call') {
      openBirdModal('call');
      if (window.BirdCallAI) window.BirdCallAI.refresh();
      return;
    }
    if (choice.action === 'dance_pick_date' && choice.danceDateId) {
      state.danceDate = choice.danceDateId;
      saveState();
      if (window.SchoolDance && window.SchoolDance._pickDate) {
        window.SchoolDance._pickDate(choice.danceDateId);
      }
      return;
    }
    const getSafeReturnNode = () => {
      const savedBack = state.dateReturnNodeId;
      if (!isTempStoryNode(savedBack) && window.STORY_CH1[savedBack]) return savedBack;
      if (!isTempStoryNode(state.lastStoryNodeId) && window.STORY_CH1[state.lastStoryNodeId]) return state.lastStoryNodeId;
      const fallbackBack = (window.CrushDateSystem && window.CrushDateSystem.getReturnNodeId()) || 'start';
      if (!isTempStoryNode(fallbackBack) && window.STORY_CH1[fallbackBack]) return fallbackBack;
      return 'start';
    };
    if (choice.action === 'dance_ask_target' && choice.targetId) {
      handleAskToDance(getActivePovId(), choice.targetId, false);
      const savedBack = getSafeReturnNode();
      state.dateReturnNodeId = null;
      saveState();
      goToNode(savedBack);
      return;
    }
    if (choice.action === 'dance_accept_invite' && choice.targetId) {
      state.danceDate = choice.targetId;
      const tName = (window.CHARACTERS[choice.targetId] && window.CHARACTERS[choice.targetId].name) || choice.targetId;
      showGossipToast('✨ DANCE DATE CONFIRMED!', `You’re going to the Opal Moon Dance with ${tName}!`);
      const savedBack = getSafeReturnNode();
      state.dateReturnNodeId = null;
      saveState();
      goToNode(savedBack);
      return;
    }
    if (choice.action === 'launch_school_dance_now') {
      if (window.SchoolDance) window.SchoolDance.launchSchoolDance(state.danceDate);
      return;
    }

    if (choice.action === 'pers_launch_slipup' && choice.targetId) {
      if (window.PersonalitySystem && window.PersonalitySystem.launchPartnerSlipUpScene) {
        window.PersonalitySystem.launchPartnerSlipUpScene(choice.targetId);
      }
      return;
    }
    if (choice.action === 'pers_slipup_resolve' && choice.partnerId) {
      const povId = getActivePovId();
      const pId = choice.partnerId;
      const sId = choice.secretId;
      const pShort = (window.CHARACTERS[pId] && window.CHARACTERS[pId].name.split(' ')[0]) || pId;
      const sShort = (window.CHARACTERS[sId] && window.CHARACTERS[sId].name.split(' ')[0]) || sId || 'them';
      const pState = window.PersonalitySystem ? window.PersonalitySystem.ensureState() : null;
      if (pState && pState.npcSecretFlings && pState.npcSecretFlings[pId]) {
        pState.npcSecretFlings[pId].exposed = true;
      }

      if (choice.outcome === 'reform_chance') {
        if (window.PersonalitySystem) {
          window.PersonalitySystem.adjustPoints(povId, { compassion: 1 }, `Gave ${pShort} a chance to reform`);
          window.PersonalitySystem.adjustPoints(pId, { honesty: 2, loyalty: 1 }, `Confessed & vowed honesty to ${povId}`, { direct: true });
        }
        if (pState && pState.npcSecretFlings) delete pState.npcSecretFlings[pId];
        state.datingTension = Math.max(0, (state.datingTension || 0) - 2);
        showGossipToast('💎 HONESTY REBUILT!', `${pShort} cut off ${sShort} and promised real honesty (+2 Honesty, +1 Loyalty)!`);
      } else if (choice.outcome === 'breakup_enemy') {
        if (window.PersonalitySystem) {
          window.PersonalitySystem.adjustPoints(povId, { courage: 1, patience: -1 }, `Busted ${pShort}’s lie`);
          window.PersonalitySystem.adjustPoints(pId, { honesty: -2, loyalty: -2 }, `Caught lying about ${sShort}`, { silent: true });
        }
        handlePovBreakUp(povId, pId, true);
        if (povId === 'lea') {
          state.leaRel = { ...(state.leaRel || {}), [pId]: 'enemy', ...(sId && window.CHARACTERS[sId] ? { [sId]: 'enemy' } : {}) };
          state.boyRel = { ...(state.boyRel || {}), [pId]: 'wary', ...(sId && window.CHARACTERS[sId] ? { [sId]: 'enemy' } : {}) };
          state.love = { ...(state.love || {}), [pId]: 2, ...(sId && window.CHARACTERS[sId] ? { [sId]: 2 } : {}) };
        } else if (pId === 'lea') {
          state.boyRel = { ...(state.boyRel || {}), [povId]: 'enemy' };
          state.leaRel = { ...(state.leaRel || {}), [povId]: 'wary' };
          state.boyLove = { ...(state.boyLove || {}), [povId]: 2 };
          state.love = { ...(state.love || {}), [povId]: 10 };
        } else {
          state.pairOverrides = { ...(state.pairOverrides || {}) };
          delete state.pairOverrides[`${pId}|${povId}`];
          state.pairOverrides[`${povId}|${pId}`] = {
            aToB: { rel: 'enemy', score: 2, thought: `“${pShort} slipped up about dating ${sShort} behind my back—we are DONE!”` },
            bToA: { rel: 'wary', score: 10, thought: `“I couldn’t keep my lies straight and lost them…”` },
          };
        }
        if (pState && pState.npcSecretFlings) delete pState.npcSecretFlings[pId];
        showGossipToast('💔 CAUGHT & DUMPED!', `You caught ${pShort} slipping up about ${sShort} and ended it on the spot!`);
      } else {
        if (window.PersonalitySystem) {
          window.PersonalitySystem.adjustPoints(povId, { honesty: 1 }, `Ended dishonest relationship cleanly`);
          window.PersonalitySystem.adjustPoints(pId, { loyalty: -1 }, `Lost trust after slipping up`, { silent: true });
        }
        handlePovBreakUp(povId, pId, true);
        if (pState && pState.npcSecretFlings) delete pState.npcSecretFlings[pId];
        showGossipToast('💔 CLEAN BREAKUP', `You ended things with ${pShort} with dignity after catching their slip-up.`);
      }
      const targetBack = getSafeReturnNode();
      state.dateReturnNodeId = null;
      saveState();
      updateHud();
      renderLoveChart();
      goToNode(targetBack);
      return;
    }
    if (choice.action === 'pers_npc_askout_reply' && choice.targetId) {
      const povId = getActivePovId();
      const tId = choice.targetId;
      const tShort = (window.CHARACTERS[tId] && window.CHARACTERS[tId].name.split(' ')[0]) || tId;
      const povShort = (window.CHARACTERS[povId] && window.CHARACTERS[povId].name.split(' ')[0]) || povId;
      if (choice.accepted) {
        window.ArcadeAudio.fanfare();
        if (povId === 'lea') {
          state.dating = tId;
          state.leaRel = { ...(state.leaRel || {}), [tId]: 'dating' };
          state.boyRel = { ...(state.boyRel || {}), [tId]: 'dating' };
        } else if (tId === 'lea') {
          state.dating = povId;
          state.leaRel = { ...(state.leaRel || {}), [povId]: 'dating' };
          state.boyRel = { ...(state.boyRel || {}), [povId]: 'dating' };
        } else {
          const boyId = isBoyCharacter(povId) ? povId : tId;
          const girlId = isBoyCharacter(povId) ? tId : povId;
          const girlChar = window.CHARACTERS[girlId];
          state.otherDating = {
            ...(state.otherDating || {}),
            [boyId]: { partnerId: girlId, partnerName: girlChar ? girlChar.name : girlId, shortName: girlChar ? girlChar.name.split(' ')[0] : girlId },
          };
          state.pairOverrides = { ...(state.pairOverrides || {}) };
          delete state.pairOverrides[`${tId}|${povId}`];
          state.pairOverrides[`${povId}|${tId}`] = {
            aToB: { rel: 'dating', score: 78, thought: `“${tShort} asked me out—I’m so glad I said yes!”` },
            bToA: { rel: 'dating', score: 80, thought: `“${povShort} said yes!! Best day at Linnet!”` },
          };
        }
        if (window.PersonalitySystem) {
          window.PersonalitySystem.adjustPoints(povId, { courage: 1 }, `Started dating ${tShort}`);
          window.PersonalitySystem.adjustPoints(tId, { courage: 1, charm: 1 }, `Asked ${povShort} out`, { silent: true });
        }
        showGossipToast('♥ NEW COUPLE!', `You and ${tShort} are officially dating!`);
      } else {
        if (window.PersonalitySystem) {
          window.PersonalitySystem.adjustPoints(
            povId,
            choice.gentle ? { compassion: 1 } : { compassion: -2, patience: -1, charm: -1 },
            choice.gentle ? `Gently turned down ${tShort}` : `Harshly rejected ${tShort}`
          );
        }
        if (!choice.gentle) {
          applyRelationshipUpdate({ love: { [tId]: -6 }, boyLove: { [tId]: -8 }, setBoyRel: { [tId]: 'wary' } });
        }
        showGossipToast(choice.gentle ? '💛 STAYED FRIENDS' : '❄️ REJECTED', choice.gentle ? `You gently told ${tShort} you want to stay friends.` : `You turned ${tShort} down coldly.`);
      }
      const targetBack = getSafeReturnNode();
      state.dateReturnNodeId = null;
      saveState();
      updateHud();
      renderLoveChart();
      goToNode(targetBack);
      return;
    }

    if (choice.action === 'dress_shop_equip' && choice.outfit) {
      if (window.WardrobeSystem && window.WardrobeSystem.applyOutfitPreset) {
        window.WardrobeSystem.applyOutfitPreset(choice.outfit);
      }
      if (choice.next) goToNode(choice.next);
      return;
    }
    if (choice.action === 'accept_boy_date_invite' && choice.targetId) {
      if (window.CrushDateSystem && window.CrushDateSystem.launchDate) {
        window.CrushDateSystem.launchDate(choice.targetId, choice.spotId || null);
        return;
      }
      if (window.CrushDateSystem && window.CrushDateSystem.requestDate) {
        window.CrushDateSystem.requestDate(choice.targetId, false, choice.spotId || null);
        return;
      }
      const targetBack = getSafeReturnNode();
      state.dateReturnNodeId = null;
      saveState();
      goToNode(targetBack);
      return;
    }
    if (choice.action === 'secret_dd_keep') {
      state.doubleDateRisk = (state.doubleDateRisk || 0) + 1;
      saveState();
      if (choice.next) goToNode(choice.next);
      return;
    }
    if (choice.action === 'secret_dd_expose' && choice.partnerA && choice.partnerB) {
      if (window.ExtraMoments && window.ExtraMoments.launchDoubleDateBlowup) {
        window.ExtraMoments.launchDoubleDateBlowup(choice.partnerA, choice.partnerB, Boolean(choice.bothLikeEnough));
      }
      return;
    }
    if (choice.action === 'resolve_double_date' && choice.partnerA && choice.partnerB) {
      const povId = getActivePovId();
      const aId = choice.partnerA;
      const bId = choice.partnerB;
      const aShort = (window.CHARACTERS[aId] && window.CHARACTERS[aId].name.split(' ')[0]) || aId;
      const bShort = (window.CHARACTERS[bId] && window.CHARACTERS[bId].name.split(' ')[0]) || bId;
      const curCh = getCurrentChapterNum();
      const makeEnemyEx = (id) => {
        state.exes = { ...(state.exes || {}), [id]: { byBoy: true, chapter: curCh } };
        if (povId === 'lea') {
          state.leaRel = { ...(state.leaRel || {}), [id]: 'enemy' };
          state.boyRel = { ...(state.boyRel || {}), [id]: 'enemy' };
          state.love = { ...(state.love || {}), [id]: Math.min(getLeaLovePoints(id), 6) };
          state.boyLove = { ...(state.boyLove || {}), [id]: 3 };
        }
      };
      state.secretDating = null;
      state.doubleDateRisk = 0;
      if (choice.outcome === 'pick_a') {
        state.dating = aId;
        if (povId === 'lea') {
          state.leaRel = { ...(state.leaRel || {}), [aId]: 'dating' };
          state.boyRel = { ...(state.boyRel || {}), [aId]: 'dating' };
        }
        makeEnemyEx(bId);
        showGossipToast(`♥ CHOSE ${aShort.toUpperCase()}!`, `${aShort} won your heart — ${bShort} stormed out as your ENEMY!`);
      } else if (choice.outcome === 'pick_b') {
        state.dating = bId;
        if (povId === 'lea') {
          state.leaRel = { ...(state.leaRel || {}), [bId]: 'dating' };
          state.boyRel = { ...(state.boyRel || {}), [bId]: 'dating' };
        }
        makeEnemyEx(aId);
        showGossipToast(`♥ CHOSE ${bShort.toUpperCase()}!`, `${bShort} won your heart — ${aShort} stormed out as your ENEMY!`);
      } else {
        state.dating = null;
        makeEnemyEx(aId);
        makeEnemyEx(bId);
        if (povId === 'lea') state.pendingBreakupParentEx = aId;
        if (window.PersonalitySystem) {
          window.PersonalitySystem.adjustPoints(povId, { honesty: -2, loyalty: -2, charm: -1 }, 'Caught secretly double-dating');
        }
        applyVitalsDelta(0, -15);
        showGossipToast('💔 LOST BOTH!', `Both ${aShort} and ${bShort} dumped you and became your ENEMIES!`);
      }
      const targetBack = getSafeReturnNode();
      state.dateReturnNodeId = null;
      saveState();
      updateHud();
      goToNode(targetBack);
      return;
    }

    if (choice.action === 'ex_apology_decision' && choice.targetId) {
      const povId = getActivePovId();
      const tId = choice.targetId;
      const tShort = (window.CHARACTERS[tId] && window.CHARACTERS[tId].name.split(' ')[0]) || tId;
      const dec = choice.decision;
      if (dec === 'forgive_friends' || dec === 'forgive_crush') {
        const nextRel = dec === 'forgive_crush' ? 'crush' : 'friend';
        const boost = dec === 'forgive_crush' ? 38 : 30;
        if (povId === 'lea') {
          state.leaRel = { ...(state.leaRel || {}), [tId]: nextRel };
          state.boyRel = { ...(state.boyRel || {}), [tId]: nextRel };
          state.love = { ...(state.love || {}), [tId]: Math.max(getLeaLovePoints(tId) + 20, boost) };
          state.boyLove = { ...(state.boyLove || {}), [tId]: Math.max(getBoyLovePoints(tId) + 20, boost) };
        } else if (tId === 'lea') {
          state.leaRel = { ...(state.leaRel || {}), [povId]: nextRel };
          state.boyRel = { ...(state.boyRel || {}), [povId]: nextRel };
          state.love = { ...(state.love || {}), [povId]: Math.max(getLeaLovePoints(povId) + 20, boost) };
          state.boyLove = { ...(state.boyLove || {}), [povId]: Math.max(getBoyLovePoints(povId) + 20, boost) };
        } else {
          state.pairOverrides = { ...(state.pairOverrides || {}) };
          delete state.pairOverrides[`${tId}|${povId}`];
          state.pairOverrides[`${povId}|${tId}`] = {
            aToB: { rel: nextRel, score: boost, thought: `“I forgave ${tShort}—we’re starting fresh.”` },
            bToA: { rel: nextRel, score: boost, thought: `“I’m so grateful they forgave me!”` },
          };
        }
        if (state.cheatingEnemies) {
          delete state.cheatingEnemies[`${povId}|${tId}`];
          delete state.cheatingEnemies[`${tId}|${povId}`];
        }
        showGossipToast('🤝 FORGIVEN!', `You forgave ${tShort} (${dec === 'forgive_crush' ? 'Crush sparks again ♥' : 'Friends again!'})`);
      } else if (dec === 'need_time') {
        if (povId === 'lea') {
          state.leaRel = { ...(state.leaRel || {}), [tId]: 'wary' };
          state.love = { ...(state.love || {}), [tId]: Math.max(getLeaLovePoints(tId), 14) };
        }
        showGossipToast('❄️ NEED MORE TIME', `You told ${tShort} you need more space before trusting them again.`);
      } else {
        if (povId === 'lea') {
          state.leaRel = { ...(state.leaRel || {}), [tId]: 'enemy' };
          state.love = { ...(state.love || {}), [tId]: 2 };
        }
        if (window.PersonalitySystem) {
          window.PersonalitySystem.adjustPoints(povId, { compassion: -1, patience: -1 }, `Refused ${tShort}’s apology`);
        }
        showGossipToast('😠 NOT FORGIVEN', `You refused ${tShort}’s apology—they walked away heartbroken.`);
      }
      const targetBack = getSafeReturnNode();
      state.dateReturnNodeId = null;
      saveState();
      updateHud();
      goToNode(targetBack);
      return;
    }
    if (choice.action === 'mend_apply_fail' && choice.targetId) {
      const povId = getActivePovId();
      const tId = choice.targetId;
      state.mendCooldownCh = { ...(state.mendCooldownCh || {}), [`${povId}|${tId}`]: getCurrentChapterNum() };
      if (povId === 'lea') {
        state.boyLove = { ...(state.boyLove || {}), [tId]: Math.max(0, getBoyLovePoints(tId) - 2) };
      }
      const targetBack = getSafeReturnNode();
      state.dateReturnNodeId = null;
      state.sideSceneGraceTurns = 6;
      saveState();
      updateHud();
      goToNode(targetBack);
      return;
    }
    if (choice.action === 'mend_apply_success' && choice.targetId) {
      const povId = getActivePovId();
      const tId = choice.targetId;
      const tShort = (window.CHARACTERS[tId] && window.CHARACTERS[tId].name.split(' ')[0]) || tId;
      const pts = Number((state.flags && state.flags.mendPts) || 13);
      const peak = getRelPeak(povId, tId);

      // Compute restored tier & score STRICTLY capped at historical peak (and scaled down if Mend wasn't perfect!)
      const scoreFrac = pts >= 15 ? 0.90 : (pts === 14 ? 0.68 : 0.45);
      const rankDrop = pts >= 15 ? 0 : (pts === 14 ? 1 : 2);
      const computeMendedRel = (peakRel) => {
        const peakIdx = Math.min(relRankIdx(peakRel), relRankIdx('big_crush')); // never auto-jump straight back to 'dating'
        const targetIdx = Math.max(1, Math.min(peakIdx, peakIdx - rankDrop));
        return REL_PEAK_ORDER[targetIdx] || 'acquaintance';
      };
      const computeMendedScore = (curScore, peakScore) => {
        const cap = Math.max(curScore, peakScore || 0);
        const target = Math.round(cap * scoreFrac);
        return Math.min(cap, Math.max(curScore, target));
      };

      const newRelA = computeMendedRel(peak.maxRelA);
      const newRelB = computeMendedRel(peak.maxRelB);

      if (povId === 'lea') {
        const nextL = computeMendedScore(getLeaLovePoints(tId), peak.maxScoreA);
        const nextB = computeMendedScore(getBoyLovePoints(tId), peak.maxScoreB);
        state.leaRel = { ...(state.leaRel || {}), [tId]: newRelA };
        state.boyRel = { ...(state.boyRel || {}), [tId]: newRelB };
        state.love = { ...(state.love || {}), [tId]: nextL };
        state.boyLove = { ...(state.boyLove || {}), [tId]: nextB };
      } else if (tId === 'lea') {
        const nextA = computeMendedScore(getBoyLovePoints(povId), peak.maxScoreA);
        const nextB = computeMendedScore(getLeaLovePoints(povId), peak.maxScoreB);
        state.boyRel = { ...(state.boyRel || {}), [povId]: newRelA };
        state.leaRel = { ...(state.leaRel || {}), [povId]: newRelB };
        state.boyLove = { ...(state.boyLove || {}), [povId]: nextA };
        state.love = { ...(state.love || {}), [povId]: nextB };
      } else {
        const pChar = window.CHARACTERS[povId] || window.CHARACTERS.lea;
        const tChar = window.CHARACTERS[tId];
        const prevPair = getPairRelationship(
          { id: povId, name: pChar.name, shortName: pChar.name.split(' ')[0] },
          { id: tId, name: tChar ? tChar.name : tId, shortName: tShort }
        );
        const nextA = computeMendedScore(prevPair.aToB.score || 0, peak.maxScoreA);
        const nextB = computeMendedScore(prevPair.bToA.score || 0, peak.maxScoreB);
        state.pairOverrides = { ...(state.pairOverrides || {}) };
        delete state.pairOverrides[`${tId}|${povId}`];
        state.pairOverrides[`${povId}|${tId}`] = {
          aToB: { rel: newRelA, score: nextA, thought: `“We cleared the air, ${tShort}—rebuilding trust one step at a time.”` },
          bToA: { rel: newRelB, score: nextB, thought: `“I appreciated the apology, though we’re not all the way back yet.”` },
        };
      }
      if (state.cheatingEnemies) {
        delete state.cheatingEnemies[`${povId}|${tId}`];
        delete state.cheatingEnemies[`${tId}|${povId}`];
      }
      showGossipToast('🤝 RELATIONSHIP MENDED!', `You and ${tShort} made up and are ${newRelB === 'close_friend' ? 'Close Friends' : 'Friends'} again!`);
      const targetBack = getSafeReturnNode();
      state.dateReturnNodeId = null;
      saveState();
      updateHud();
      goToNode(targetBack);
      return;
    }
    if (choice.action === 'resolve_walkin_battle' && choice.personA && choice.personB) {
      const povId = getActivePovId();
      const aId = choice.personA;
      const bId = choice.personB;
      const prevPts = Number((state.flags && state.flags.walkinBattlePts) || 0);
      const totalPts = prevPts + Number(choice.battleBonus || 0);
      const myScore = getPovDatingTargetId(povId) === aId
        ? 82
        : (povId === 'lea' ? getBoyLovePoints(aId) : (window.NatureGame && window.NatureGame.getPairScore ? window.NatureGame.getPairScore(povId, aId) : 35));
      const rivalScore = window.NatureGame && window.NatureGame.getPairScore ? window.NatureGame.getPairScore(aId, bId) : 45;
      const advantage = (myScore - rivalScore) / 18;
      // HARD to win: MUST score at least 4/6 battle points AND beat the rival advantage threshold (5.2)!
      const won = totalPts >= 4 && (totalPts + advantage) >= 5.2;
      if (won) {
        applyRelationshipUpdate({
          love: { [aId]: 12, [bId]: -10 },
          boyLove: { [aId]: 14, [bId]: -12 },
          setRel: { [bId]: 'enemy' },
          setBoyRel: { [bId]: 'enemy' },
        });
        if (window.NatureGame && window.NatureGame.updatePairFeelings) {
          window.NatureGame.updatePairFeelings(aId, bId, -16, 'battle_won');
        }
        applyVitalsDelta(0, 10);
        markKissedPair(povId, aId);
        saveState();
        updateHud();
        goToNode(choice.winNode || 'walkin_battle_win');
      } else {
        applyRelationshipUpdate({
          love: { [aId]: -4, [bId]: -10 },
          boyLove: { [aId]: -8, [bId]: -10 },
          setRel: { [bId]: 'enemy' },
          setBoyRel: { [bId]: 'enemy' },
        });
        if (window.NatureGame && window.NatureGame.updatePairFeelings) {
          window.NatureGame.updatePairFeelings(aId, bId, 16, 'battle_lost');
        }
        applyVitalsDelta(0, -12);
        saveState();
        updateHud();
        goToNode(choice.loseNode || 'walkin_battle_lose');
      }
      return;
    }
    if (typeof choice.familyTrust === 'number' && choice.familyTrust !== 0) {
      adjustFamilyTrust(choice.familyTrust);
    }
    if (choice.enforcePunishment) {
      applyFamilyPunishment(choice.enforcePunishment);
    }
    if (choice.clearPunishments) {
      clearFamilyPunishments();
    }
    if (choice.action === 'fam_launch_dinner') {
      if (window.FamilySystem && window.FamilySystem.launchPartnerDinner) {
        window.FamilySystem.launchPartnerDinner();
      }
      return;
    }
    if (choice.action === 'fam_start_parent_breakup' && choice.targetId) {
      if (window.FamilySystem && window.FamilySystem.launchParentBreakupTalk) {
        window.FamilySystem.launchParentBreakupTalk(choice.targetId);
      }
      return;
    }
    if (choice.action === 'fam_resolve_parent_breakup' && choice.targetId) {
      const pId = choice.targetId;
      const povIdNow = getActivePovId();
      if (povIdNow === 'lea') {
        if (state.dating === pId) { state.dating = null; state.datingTension = 0; }
        if (state.secretDating === pId) state.secretDating = null;
      } else {
        handlePovBreakUp(povIdNow, pId, true);
      }
      if (choice.understood) {
        applyRelationshipUpdate({
          setRel: { [pId]: 'close_friend' },
          setBoyRel: { [pId]: 'close_friend' },
        });
        adjustFamilyTrust(15);
        saveState();
        updateHud();
        goToNode('fam_breakup_understood');
      } else {
        applyRelationshipUpdate({
          love: { [pId]: -16 },
          boyLove: { [pId]: -18 },
          setRel: { [pId]: 'wary' },
          setBoyRel: { [pId]: 'wary' },
        });
        saveState();
        updateHud();
        goToNode('fam_breakup_hurt');
      }
      return;
    }
    if (choice.action === 'walkin_tell_victim' && choice.cheaterId && choice.victimId) {
      const povId = getActivePovId();
      const chId = choice.cheaterId;
      const afId = choice.affairId;
      const vicId = choice.victimId;
      const chShort = (window.CHARACTERS[chId] && window.CHARACTERS[chId].name.split(' ')[0]) || chId;
      const afShort = (window.CHARACTERS[afId] && window.CHARACTERS[afId].name.split(' ')[0]) || afId;
      const vicShort = choice.victimName || (window.CHARACTERS[vicId] && window.CHARACTERS[vicId].name.split(' ')[0]) || vicId;

      if (state.otherDating && state.otherDating[chId]) {
        const nextOther = { ...state.otherDating };
        delete nextOther[chId];
        state.otherDating = nextOther;
      } else if (state.otherDating) {
        const nextOther = { ...state.otherDating };
        for (const [bId, info] of Object.entries(nextOther)) {
          if (info && (info.partnerId === chId || info.partnerId === vicId)) delete nextOther[bId];
        }
        state.otherDating = nextOther;
      }
      if (chId === 'iezen' && vicId === 'rochin' && state.flags) {
        state.flags = { ...state.flags, iezenDatingRochin: false };
      }
      state.pairOverrides = { ...(state.pairOverrides || {}) };
      delete state.pairOverrides[`${chId}|${vicId}`];
      state.pairOverrides[`${vicId}|${chId}`] = {
        aToB: { rel: 'enemy', score: 2, thought: `“${chShort} cheated on me with ${afShort}—we are DONE!”` },
        bToA: { rel: 'wary', score: 10, thought: `“${vicShort} found out about ${afShort} and dumped me…”` },
      };
      if (afId) {
        state.pairOverrides[`${vicId}|${afId}`] = {
          aToB: { rel: 'enemy', score: 2, thought: `“${afShort} went after ${chShort} behind my back—total enemy!”` },
          bToA: { rel: 'enemy', score: 4, thought: `“${vicShort} hates me now.”` },
        };
      }
      if (povId === 'lea') {
        if (window.CHARACTERS[vicId]) {
          state.love = { ...(state.love || {}), [vicId]: Math.min(100, getLeaLovePoints(vicId) + 8) };
          state.boyLove = { ...(state.boyLove || {}), [vicId]: Math.min(100, getBoyLovePoints(vicId) + 10) };
        }
        if (window.CHARACTERS[chId]) {
          state.boyLove = { ...(state.boyLove || {}), [chId]: Math.max(0, getBoyLovePoints(chId) - 10) };
          state.boyRel = { ...(state.boyRel || {}), [chId]: 'wary' };
        }
      }
      saveState();
      updateHud();
      showGossipToast('📢 CHEATING EXPOSED!', `You told ${vicShort}! They dumped ${chShort} and marked ${afShort} as an Enemy!`);
      if (choice.next) goToNode(choice.next);
      return;
    }
    if (choice.action === 'walkin_partner_walkout' && choice.partnerId) {
      const povId = getActivePovId();
      const pId = choice.partnerId;
      const oId = choice.otherId;
      handlePovBreakUp(povId, pId, true);
      if (povId === 'lea') {
        state.leaRel = { ...(state.leaRel || {}), [pId]: 'enemy', ...(oId ? { [oId]: 'enemy' } : {}) };
        state.boyRel = { ...(state.boyRel || {}), [pId]: 'wary', ...(oId ? { [oId]: 'enemy' } : {}) };
        state.love = { ...(state.love || {}), [pId]: 2, ...(oId ? { [oId]: 2 } : {}) };
        if (oId) state.boyLove = { ...(state.boyLove || {}), [oId]: 3 };
      } else {
        if (pId === 'lea') {
          state.boyRel = { ...(state.boyRel || {}), [povId]: 'enemy' };
          state.leaRel = { ...(state.leaRel || {}), [povId]: 'wary' };
          state.boyLove = { ...(state.boyLove || {}), [povId]: 2 };
          state.love = { ...(state.love || {}), [povId]: 10 };
        } else {
          state.pairOverrides = { ...(state.pairOverrides || {}) };
          delete state.pairOverrides[`${pId}|${povId}`];
          state.pairOverrides[`${povId}|${pId}`] = {
            aToB: { rel: 'enemy', score: 2, thought: '“I walked in on them cheating and walked out—I HATE them!”' },
            bToA: { rel: 'wary', score: 10, thought: '“I messed up so badly and lost them forever…”' },
          };
        }
        if (oId) {
          if (oId === 'lea') {
            state.boyRel = { ...(state.boyRel || {}), [povId]: 'enemy' };
            state.leaRel = { ...(state.leaRel || {}), [povId]: 'enemy' };
            state.boyLove = { ...(state.boyLove || {}), [povId]: 2 };
            state.love = { ...(state.love || {}), [povId]: 4 };
          } else {
            state.pairOverrides = { ...(state.pairOverrides || {}) };
            delete state.pairOverrides[`${oId}|${povId}`];
            state.pairOverrides[`${povId}|${oId}`] = {
              aToB: { rel: 'enemy', score: 2, thought: '“They went after my partner behind my back—total enemy!”' },
              bToA: { rel: 'enemy', score: 4, thought: '“They caught us together and hate me now.”' },
            };
          }
        }
      }
      saveState();
      updateHud();
      const pShort = (window.CHARACTERS[pId] && window.CHARACTERS[pId].name.split(' ')[0]) || pId;
      showGossipToast('💔 WALKED OUT HATING THEM!', `You dumped ${pShort} and marked them BOTH as Enemies!`);
      if (povId === 'lea') state.pendingBreakupParentEx = pId;
      if (choice.next) goToNode(choice.next);
      return;
    }
    if (choice.markKissTarget) {
      markKissedPair(getActivePovId(), choice.markKissTarget);
    }
    if (choice.pairDelta && choice.pairDelta.a && choice.pairDelta.b) {
      const { a, b, delta, reason } = choice.pairDelta;
      if (window.NatureGame && window.NatureGame.updatePairFeelings) {
        window.NatureGame.updatePairFeelings(a, b, delta || 0, reason || '');
      }
    }
    if (choice.action === 'return_from_date') {
      const targetBack = getSafeReturnNode();
      state.dateReturnNodeId = null;
      state.sideSceneGraceTurns = 6;
      saveState();
      goToNode(targetBack);
      return;
    }
    if (choice.action === 'date_askout_target' && choice.targetId) {
      const povId = getActivePovId();
      handlePovAskOut(povId, choice.targetId);
      openBirdModal('love');
      return;
    }
    if (choice.action === 'set_couple_style' && choice.coupleStyle) {
      state.coupleStyle = choice.coupleStyle;
      saveState();
      if (choice.next) goToNode(choice.next);
      return;
    }
    const targetNext = resolveNextNode(choice);
    if (targetNext) {
      const isSpecialId = (id) => isTempStoryNode(id);
      const curNodeObj = window.STORY_CH1[state.nodeId];
      const nextNodeObj = window.STORY_CH1[targetNext];
      const nextCh = (nextNodeObj && nextNodeObj.chapter) || getCurrentChapterNum();
      const locHay = `${(nextNodeObj && nextNodeObj.bg) || ''} ${(nextNodeObj && nextNodeObj.locationLabel) || ''}`.toLowerCase();
      const isInWoods = /wood|forest|spider|clearing/.test(locHay);
      const isAtHome = /bedroom|normal_home|mansion_hall|mist_snow_house/.test(locHay);
      const isAtSchoolOrPlaza = !isInWoods && !isAtHome && /linnet|hallway|lunchroom|synergy|elemental|energincia|plaza|tea|infirmary/.test(locHay);
      // Only allow random side scenes at natural scene transitions (never abruptly mid-conversation, never in Chapter 1, never on timed nodes)
      const isSceneTransition = Boolean(
        curNodeObj && nextNodeObj && (
          curNodeObj.bg !== nextNodeObj.bg ||
          curNodeObj.locationLabel !== nextNodeObj.locationLabel
        )
      );
      const isTimedMoment = Boolean((curNodeObj && curNodeObj.timed) || (nextNodeObj && nextNodeObj.timed));
      const canTriggerSideScene = nextCh >= 2 && isSceneTransition && !isTimedMoment;

      // Anti-loop grace window: after returning from any side scene, advance cleanly through normal story nodes first
      if (!isSpecialId(state.nodeId) && !isSpecialId(targetNext) && ((state.sideSceneGraceTurns || 0) > 0 || !canTriggerSideScene)) {
        if ((state.sideSceneGraceTurns || 0) > 0) state.sideSceneGraceTurns -= 1;
        saveState();
        goToNode(targetNext);
        return;
      }

      // 0) Emotional Colper & Lezel comfort scene right after a breakup (Lea POV only!)
      if (getActivePovId() === 'lea' && state.pendingBreakupParentEx && window.ExtraMoments && window.ExtraMoments.launchPostBreakupParentsScene && !isSpecialId(state.nodeId) && !isSpecialId(targetNext)) {
        const exIdForParents = state.pendingBreakupParentEx;
        state.pendingBreakupParentEx = null;
        state.extraMomentsSeen = state.extraMomentsSeen || {};
        state.dateReturnNodeId = targetNext;
        state.returnAtEndOfNode = false;
        saveState();
        if (window.ExtraMoments.launchPostBreakupParentsScene(exIdForParents, state.extraMomentsSeen)) return;
      }

      // 1) High chance (80%!) your Ex comes to YOU to apologize & mend the relationship! (Never your own POV character!)
      const activePovForEx = getActivePovId();
      if (getRomanceLevel() > 0 && !isInWoods && window.ExtraMoments && !isSpecialId(state.nodeId) && !isSpecialId(targetNext) && state.exes) {
        state.exApologized = state.exApologized || {};
        const unApologizedEx = Object.keys(state.exes).find((exId) =>
          exId && exId !== activePovForEx && !state.exApologized[exId] && window.CHARACTERS[exId] &&
          !(activePovForEx !== 'lea' && isBoyCharacter(activePovForEx) && isBoyCharacter(exId))
        );
        if (unApologizedEx && Math.random() < 0.80) {
          state.exApologized[unApologizedEx] = true;
          state.dateReturnNodeId = targetNext;
          state.returnAtEndOfNode = false;
          saveState();
          if (window.ExtraMoments.launchExApologyScene(unApologizedEx)) return;
        }
      }

      // 1a) Secret Double-Dating Close Calls & Romantic Rival Fight Blowup! (Lea POV)
      if (getActivePovId() === 'lea' && getRomanceLevel() > 0 && sideScenesEnabled && isAtSchoolOrPlaza && state.dating && state.secretDating && state.dating !== state.secretDating && window.ExtraMoments && window.ExtraMoments.launchSecretDoubleDateCheck && !isSpecialId(state.nodeId) && !isSpecialId(targetNext)) {
        state.ddCheckCooldown = Math.max(0, (state.ddCheckCooldown || 0) - 1);
        if (state.ddCheckCooldown === 0 && Math.random() < 0.55) {
          const pA = state.dating;
          const pB = state.secretDating;
          const likeEnough = (id) => {
            const pts = getBoyLovePoints(id);
            const rel = getBoyRelType(id);
            return pts >= 45 || rel === 'crush' || rel === 'big_crush' || rel === 'dating';
          };
          const bothLike = likeEnough(pA) && likeEnough(pB);
          state.ddCheckCooldown = 2;
          state.extraMomentsSeen = state.extraMomentsSeen || {};
          state.dateReturnNodeId = targetNext;
          state.returnAtEndOfNode = false;
          saveState();
          if (window.ExtraMoments.launchSecretDoubleDateCheck(pA, pB, state.doubleDateRisk || 0, bothLike, state.extraMomentsSeen)) return;
        }
      }

      // 1b) People who don't like you (enemies / wary / low score) can ambush you & do really mean things!
      if (sideScenesEnabled && isAtSchoolOrPlaza && window.ExtraMoments && window.ExtraMoments.launchEnemyMeanScene && !isSpecialId(state.nodeId) && !isSpecialId(targetNext)) {
        state.enemyMeanCooldown = Math.max(0, (state.enemyMeanCooldown || 0) - 1);
        if (state.enemyMeanCooldown === 0) {
          const povIdE = getActivePovId();
          const povCharE = window.CHARACTERS[povIdE] || window.CHARACTERS.lea;
          const povShortE = povCharE ? povCharE.name.split(' ')[0] : 'Lea';
          const skipIds = new Set([povIdE, 'lezel', 'colper', 'niesea', 'marza', 'dawen', 'inde', 'jezzy']);
          const metPeers = (state.met || []).filter((id) =>
            id && !skipIds.has(id) && window.CHARACTERS[id] &&
            !/^(prof_|coach_|doctor_|lotus_)/.test(id)
          );
          const datingIdE = getPovDatingTargetId(povIdE);
          const enemies = [];
          const waryPeers = [];
          metPeers.forEach((id) => {
            if (id === datingIdE) return;
            let rel = 'acquaintance';
            let pts = 25;
            if (povIdE === 'lea') {
              rel = getBoyRelType(id);
              pts = getBoyLovePoints(id);
            } else {
              const oc = window.CHARACTERS[id];
              const pair = getPairRelationship(
                { id: povIdE, name: povCharE.name, shortName: povShortE },
                { id, name: oc.name, shortName: oc.name.split(' ')[0] }
              );
              rel = pair.bToA.rel;
              pts = pair.bToA.score;
            }
            if (rel === 'enemy' || pts <= 8) enemies.push(id);
            else if (rel === 'wary' || pts <= 12) waryPeers.push(id);
          });
          const poolE = enemies.length > 0 ? enemies : waryPeers;
          const chanceE = enemies.length > 0 ? 0.55 : 0.35;
          if (poolE.length > 0 && Math.random() < chanceE) {
            const chosenEnemy = poolE[Math.floor(Math.random() * poolE.length)];
            state.enemyMeanCooldown = 2; // Wait at least 1 normal node before another ambush
            state.extraMomentsSeen = state.extraMomentsSeen || {};
            state.dateReturnNodeId = targetNext;
            state.returnAtEndOfNode = false;
            saveState();
            if (window.ExtraMoments.launchEnemyMeanScene(chosenEnemy, state.extraMomentsSeen)) return;
          }
        }
      }

      // 1b-MAX) At High-Max Romance (8-10/10), dramatic Romance Scenes & Crush Story weave into the plot!
      const curRomLevel = getRomanceLevel();
      if (sideScenesEnabled && !isInWoods && curRomLevel >= 8 && !isSpecialId(state.nodeId) && !isSpecialId(targetNext) && (state.met && state.met.length >= 3)) {
        state.maxRomCooldown = Math.max(0, (state.maxRomCooldown || 0) - 1);
        const maxChance = curRomLevel === 10 ? 0.65 : (curRomLevel === 9 ? 0.44 : 0.26);
        if (state.maxRomCooldown === 0 && Math.random() < maxChance) {
          const povIdM = getActivePovId();
          const isBoyPovM = isBoyCharacter(povIdM);
          const povCharM = window.CHARACTERS[povIdM] || window.CHARACTERS.lea;
          const povShortM = povCharM ? povCharM.name.split(' ')[0] : 'Lea';
          const romCandidates = getEligibleCrushIds(povIdM, { includeExtraBoys: true })
            .filter((id) => state.met.includes(id));
          if (romCandidates.length > 0) {
            const datingTargetM = getPovDatingTargetId(povIdM);
            const scoreForPovM = (id) => {
              if (povIdM === 'lea') return ((state.dating === id || state.secretDating === id) ? 100 : 0) + getLeaLovePoints(id) + getBoyLovePoints(id);
              const oc = window.CHARACTERS[id];
              const pr = getPairRelationship({ id: povIdM, name: povCharM.name, shortName: povShortM }, { id, name: oc.name, shortName: oc.name.split(' ')[0] });
              return (datingTargetM === id ? 100 : 0) + (pr.aToB.score || 0) + (pr.bToA.score || 0);
            };
            romCandidates.sort((a, b) => scoreForPovM(b) - scoreForPovM(a));
            const leadId = romCandidates[Math.random() < 0.7 ? 0 : Math.floor(Math.random() * romCandidates.length)];
            state.playedRomScenes = state.playedRomScenes || {};
            const nextRomSc = (povIdM === 'lea' && window.RomanceScenes && window.RomanceScenes.getNextUnplayedScene)
              ? window.RomanceScenes.getNextUnplayedScene(leadId, state.playedRomScenes)
              : null;
            state.maxRomCooldown = curRomLevel === 10 ? 1 : 2;
            state.dateReturnNodeId = targetNext;
            state.returnAtEndOfNode = false;
            saveState();
            if (nextRomSc && Math.random() < 0.68) {
              state.playedRomScenes[nextRomSc.id] = true;
              saveState();
              if (window.RomanceScenes.launchRomanceScene(leadId, nextRomSc.id)) return;
            }
            if (isBoyCharacter(leadId) && window.ExtraMoments && window.ExtraMoments.launchSpontaneousBoyScene) {
              const modeM = Math.random() < 0.65 ? 'kiss' : 'flirt_other';
              const isPartnerM = povIdM === 'lea'
                ? (state.dating === leadId || state.secretDating === leadId)
                : (datingTargetM === leadId);
              const otherPId = povIdM === 'lea'
                ? (state.dating && state.dating !== leadId ? state.dating : (state.secretDating && state.secretDating !== leadId ? state.secretDating : null))
                : (datingTargetM && datingTargetM !== leadId ? datingTargetM : null);
              const otherPName = otherPId && window.CHARACTERS[otherPId] ? window.CHARACTERS[otherPId].name.split(' ')[0] : null;
              state.extraMomentsSeen = state.extraMomentsSeen || {};
              if (window.ExtraMoments.launchSpontaneousBoyScene(leadId, modeM, { isPartner: isPartnerM, otherPartnerName: otherPName }, state.extraMomentsSeen)) return;
            }
            if (window.SchoolDance && window.SchoolDance.launchStandaloneWalkIn) {
              window.SchoolDance.launchStandaloneWalkIn();
              return;
            }
          }
        }
      }

      // 1c) Spontaneous Boy Moments scaled strictly to Romance Level (no ambush kisses or locker pinning at low levels!)
      const spontRomLvl = getRomanceLevel();
      if (sideScenesEnabled && isAtSchoolOrPlaza && spontRomLvl >= 4 && window.ExtraMoments && window.ExtraMoments.launchSpontaneousBoyScene && !isSpecialId(state.nodeId) && !isSpecialId(targetNext)) {
        state.spontBoyCooldown = Math.max(0, (state.spontBoyCooldown || 0) - 1);
        const spontChance = spontRomLvl >= 8 ? 0.28 : (spontRomLvl >= 6 ? 0.22 : 0.16);
        if (state.spontBoyCooldown === 0 && Math.random() < spontChance) {
          const povIdS = getActivePovId();
          const povCharS = window.CHARACTERS[povIdS] || window.CHARACTERS.lea;
          const povShortS = povCharS ? povCharS.name.split(' ')[0] : 'Lea';
          const datingS = getPovDatingTargetId(povIdS);
          const boyPool = ['torrence', 'birkz', 'weliem', 'kaelen', 'dorian'].filter((id) => {
            if (!isCrushTargetAllowed(povIdS, id) || !state.met || !state.met.includes(id) || !window.CHARACTERS[id]) return false;
            if (povIdS === 'lea') {
              return getBoyLovePoints(id) >= 35 || ['crush', 'big_crush', 'dating'].includes(getBoyRelType(id)) || state.dating === id || state.secretDating === id;
            }
            const oc = window.CHARACTERS[id];
            const pr = getPairRelationship({ id: povIdS, name: povCharS.name, shortName: povShortS }, { id, name: oc.name, shortName: oc.name.split(' ')[0] });
            return datingS === id || pr.bToA.score >= 35 || ['crush', 'big_crush', 'dating'].includes(pr.bToA.rel);
          });
          if (boyPool.length > 0) {
            const chosenBoy = boyPool[Math.floor(Math.random() * boyPool.length)];
            state.spontBoyCooldown = spontRomLvl >= 8 ? 2 : 3;
            state.extraMomentsSeen = state.extraMomentsSeen || {};
            state.dateReturnNodeId = targetNext;
            state.returnAtEndOfNode = false;
            saveState();
            const eventRoll = Math.random();
            if (spontRomLvl <= 5) {
              // Level 4-5: Sweet date invite ONLY — never ambush kisses or locker pinning!
              if (window.ExtraMoments.launchBoyAsksYouOnDate && window.ExtraMoments.launchBoyAsksYouOnDate(chosenBoy, state.extraMomentsSeen)) return;
            } else if (spontRomLvl <= 7) {
              // Level 6-7: Sweet date invite, jealous rival banter, or flirting drama — still no sudden ambush kiss!
              if (boyPool.length >= 2 && eventRoll < 0.35 && window.ExtraMoments.launchBoysFightOverYou) {
                const otherBoy = boyPool.find((id) => id !== chosenBoy) || boyPool[1];
                if (window.ExtraMoments.launchBoysFightOverYou(chosenBoy, otherBoy, state.extraMomentsSeen)) return;
              } else if (eventRoll < 0.72 && window.ExtraMoments.launchBoyAsksYouOnDate) {
                if (window.ExtraMoments.launchBoyAsksYouOnDate(chosenBoy, state.extraMomentsSeen)) return;
              } else {
                const isPartnerNow = povIdS === 'lea'
                  ? (state.dating === chosenBoy || state.secretDating === chosenBoy)
                  : (datingS === chosenBoy);
                const otherPartnerId = povIdS === 'lea'
                  ? (state.dating && state.dating !== chosenBoy ? state.dating : (state.secretDating && state.secretDating !== chosenBoy ? state.secretDating : null))
                  : (datingS && datingS !== chosenBoy ? datingS : null);
                const otherPartnerName = otherPartnerId && window.CHARACTERS[otherPartnerId] ? window.CHARACTERS[otherPartnerId].name.split(' ')[0] : null;
                if (window.ExtraMoments.launchSpontaneousBoyScene(chosenBoy, 'flirt_other', { isPartner: isPartnerNow, otherPartnerName }, state.extraMomentsSeen)) return;
              }
            } else {
              // Level 8-10: Full high-drama spontaneous pool including bold kisses & intense moments!
              if (boyPool.length >= 2 && eventRoll < 0.28 && window.ExtraMoments.launchBoysFightOverYou) {
                const otherBoy = boyPool.find((id) => id !== chosenBoy) || boyPool[1];
                if (window.ExtraMoments.launchBoysFightOverYou(chosenBoy, otherBoy, state.extraMomentsSeen)) return;
              } else if (eventRoll < 0.54 && window.ExtraMoments.launchBoyAsksYouOnDate) {
                if (window.ExtraMoments.launchBoyAsksYouOnDate(chosenBoy, state.extraMomentsSeen)) return;
              } else if (eventRoll < 0.76 && window.ExtraMoments.launchBoyTooRomantic) {
                if (window.ExtraMoments.launchBoyTooRomantic(chosenBoy, state.extraMomentsSeen)) return;
              } else {
                const mode = Math.random() < 0.60 ? 'kiss' : 'flirt_other';
                const isPartnerNow = povIdS === 'lea'
                  ? (state.dating === chosenBoy || state.secretDating === chosenBoy)
                  : (datingS === chosenBoy);
                const otherPartnerId = povIdS === 'lea'
                  ? (state.dating && state.dating !== chosenBoy ? state.dating : (state.secretDating && state.secretDating !== chosenBoy ? state.secretDating : null))
                  : (datingS && datingS !== chosenBoy ? datingS : null);
                const otherPartnerName = otherPartnerId && window.CHARACTERS[otherPartnerId] ? window.CHARACTERS[otherPartnerId].name.split(' ')[0] : null;
                if (window.ExtraMoments.launchSpontaneousBoyScene(chosenBoy, mode, { isPartner: isPartnerNow, otherPartnerName }, state.extraMomentsSeen)) return;
              }
            }
          }
        }
      }

      // 2) Surprise Mom & Dad (ONLY at home!) or Very Awkward Moments (ONLY at school/plaza!)
      if (getRomanceLevel() > 0 && sideScenesEnabled && window.ExtraMoments && !isSpecialId(state.nodeId) && !isSpecialId(targetNext) && (state.met && state.met.length >= 3)) {
        state.extraMomentsSeen = state.extraMomentsSeen || {};
        const extraRoll = Math.random();
        if (isAtSchoolOrPlaza && extraRoll < 0.13) {
          state.dateReturnNodeId = targetNext;
          state.returnAtEndOfNode = false;
          saveState();
          if (window.ExtraMoments.launchAwkwardMoment(state.extraMomentsSeen)) return;
        } else if (getActivePovId() === 'lea' && isAtHome && extraRoll < 0.35 && state.met.includes('lezel') && state.met.includes('colper')) {
          state.dateReturnNodeId = targetNext;
          state.returnAtEndOfNode = false;
          saveState();
          if (window.ExtraMoments.launchMomDadScene(state.extraMomentsSeen)) return;
        }
      }

      // Bloom Dress Shopping Scene with Closest Girl Friend & Lezel (+ Boy Run-In!) in Ch 4-6!
      if (
        sideScenesEnabled &&
        isAtSchoolOrPlaza &&
        getActivePovId() === 'lea' &&
        !state.dressShoppingDone &&
        nextCh >= 4 && nextCh <= 6 &&
        window.ExtraMoments && window.ExtraMoments.launchDressShoppingScene &&
        !isSpecialId(state.nodeId) && !isSpecialId(targetNext) &&
        state.met && state.met.includes('lezel') &&
        Math.random() < 0.35
      ) {
        state.dressShoppingDone = true;
        const yleraScore = getLeaLovePoints('ylera') + getBoyLovePoints('ylera');
        const iezenScore = state.met.includes('iezen') ? (getLeaLovePoints('iezen') + getBoyLovePoints('iezen')) : -1;
        const closestGirl = iezenScore > yleraScore ? 'iezen' : 'ylera';
        const crushBoy = pickDressShoppingBoy();
        state.dateReturnNodeId = targetNext;
        state.returnAtEndOfNode = false;
        saveState();
        if (window.ExtraMoments.launchDressShoppingScene(closestGirl, crushBoy)) return;
      }

      // Opal Moon Dance build-up disabled to keep romance subtle and grounded.

      // Walk-in scenes only at Romance 7+ so low/classic romance stays clean!
      const romLvlW = getRomanceLevel();
      if (
        sideScenesEnabled &&
        isAtSchoolOrPlaza &&
        romLvlW >= 7 &&
        window.SchoolDance &&
        !isSpecialId(state.nodeId) &&
        !isSpecialId(targetNext) &&
        (state.met && state.met.length >= 3)
      ) {
        state.walkInCooldown = Math.max(0, (state.walkInCooldown || 0) - 1);
        const walkInChance = romLvlW >= 9 ? 0.38 : (romLvlW >= 8 ? 0.28 : 0.18);
        if (state.walkInCooldown === 0 && Math.random() < walkInChance) {
          state.walkInCooldown = romLvlW >= 7 ? 2 : 3;
          state.dateReturnNodeId = targetNext;
          state.returnAtEndOfNode = false;
          saveState();
          window.SchoolDance.launchStandaloneWalkIn();
          return;
        }
      }
      if (!isSpecialId(state.nodeId) && !isSpecialId(targetNext)) {
        tickFamilyPunishments();
        if (window.PersonalitySystem) {
          window.PersonalitySystem.tickNpcWorld(nextNodeObj, false);
          if (sideScenesEnabled && window.PersonalitySystem.maybeTriggerOrganicPersonalityScene(targetNext)) {
            return;
          }
        }
      }
      goToNode(targetNext);
    }
  }

  const CHAPTER_MARQUEES = {
    1: "Chapter 1 — The Opal's Awakening",
    2: 'Chapter 2 — First Day at Linnet',
    3: 'Chapter 3 — Lunch, Power Studies & Purple Petals',
    4: 'Chapter 4 — Five Bottles & Heart-to-Heart',
    5: 'Chapter 5 — Spiders, Darkness & Bloom Tea',
    6: 'Chapter 6 — Secrets of the Techies',
    7: 'Chapter 7 — Jezzy Comes Home',
  };

  let _charRegexCache = null;
  let _charRegexCount = 0;
  function getCharNameMatchers() {
    const chars = window.CHARACTERS || {};
    const keys = Object.keys(chars);
    if (_charRegexCache && keys.length === _charRegexCount) return _charRegexCache;
    _charRegexCount = keys.length;
    _charRegexCache = [];
    for (let i = 0; i < keys.length; i++) {
      const id = keys[i];
      const c = chars[id];
      if (!c || !c.name) continue;
      const parts = c.name.toLowerCase().split(/\s+/);
      const first = parts[0].replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const last = parts[parts.length - 1].replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      _charRegexCache.push({
        id,
        re: first === last ? new RegExp(`\\b${first}\\b`, 'i') : new RegExp(`\\b(?:${first}|${last})\\b`, 'i'),
      });
    }
    return _charRegexCache;
  }

  // --- Quote-Free Speaker-Box Splitter & 10/10 Crush Story Mode ---
  function inferSpeakerFromContext(beforeText, afterText, fallbackSpeaker, povId, lastSpokenSpeaker) {
    const afterSlice = afterText.slice(0, 65);
    const beforeSlice = beforeText.slice(-55);
    const context = `${afterSlice} ${beforeSlice}`.toLowerCase();
    // Check explicit "you / I" attribution first
    if (/\b(you|i)\s+(say|ask|blurt|whisper|shout|yell|laugh|giggle|sigh|gasp|reply|beg|nod|grin|exclaim|murmur|breathe|stammer|snap|call|tell|start|add|explain|squeak|groan|admit|confess|promise|drool|wave)\b/.test(context)) {
      return povId;
    }
    // Check every known character name using pre-compiled cached regexes
    const afterShort = afterText.slice(0, 55);
    const beforeShort = beforeText.slice(-45);
    const matchers = getCharNameMatchers();
    for (let i = 0; i < matchers.length; i++) {
      const m = matchers[i];
      if (m.re.test(afterShort) || m.re.test(beforeShort)) {
        return m.id;
      }
    }
    if (/\b(mom|mum)\b/i.test(context)) return window.CHARACTERS.lezel && state.met.includes('lezel') ? 'lezel' : 'marza';
    if (/\b(dad|father)\b/i.test(context)) return window.CHARACTERS.colper && state.met.includes('colper') ? 'colper' : 'dawen';
    // Alternate between POV and scene speaker if back-to-back quotes have no tag
    if (lastSpokenSpeaker) {
      if (lastSpokenSpeaker === povId && fallbackSpeaker && fallbackSpeaker !== povId) return fallbackSpeaker;
      if (lastSpokenSpeaker !== povId) return povId;
    }
    return fallbackSpeaker || povId;
  }

  const _SPEECH_VERB_RE_PART = '(?:say|says|said|ask|asks|asked|blurt|blurts|blurted|reply|replies|replied|answer|answers|answered|explain|explains|explained|add|adds|added|whisper|whispers|whispered|mutter|mutters|muttered|murmur|murmurs|murmured|shout|shouts|shouted|yell|yells|yelled|call|calls|called|snap|snaps|snapped|squeak|squeaks|squeaked|stammer|stammers|stammered|exclaim|exclaims|exclaimed|protest|protests|protested|correct|corrects|corrected|warn|warns|warned|command|commands|commanded|encourage|encourages|encouraged|admit|admits|admitted|confess|confesses|confessed|promise|promises|promised|note|notes|noted|decide|decides|decided|breathe|breathes|breathed|drool|drools|drooled|groan|groans|groaned|gush|gushes|gushed|tease|teases|teased|joke|jokes|joked|beg|begs|begged|plead|pleads|pleaded|insist|insists|insisted|continue|continues|continued|start|starts|started)(?:\\s+(?:out(?:\\s+loud)?|back|up|in|on|again|aloud|quietly|softly|gently|warmly|calmly|sharply|sternly|firmly|quickly|eagerly|nervously|shyly|bitterly|dreamily|casually|playfully|suspiciously|defensively|worriedly|cheerfully|brightly|loudly|grimly|snootily|proudly|mischievously|breathlessly|urgently|fiercely|coldly|sweetly|flatly|dryly|weakly|hoarsely))?';
  const _SUBJECT_RE_PART = '(?:you|i|he|she|they|we|mum|mom|father|dad|(?:professor|coach|doctor|lotus)\\s+[a-zA-Z’\']+|[A-Z][a-zA-Z’\']+(?:\\s+[A-Z][a-zA-Z’\']+)?)';
  const _PURE_SPEECH_TAG_RE = new RegExp(
    `^(?:${_SUBJECT_RE_PART}\\s+${_SPEECH_VERB_RE_PART}|${_SPEECH_VERB_RE_PART}\\s+${_SUBJECT_RE_PART})(?:\\s+(?:to|at|after|toward|towards|with|in|from|through|under|over)\\s+[^.!?]{1,35})?(?:,\\s*(?:thrilled|blinking|smiling|grinning|nodding|laughing|chuckling|sighing|frowning|winking|blushing|beaming|shrugging|excited|nervous(?:\\s+and\\s+excited)?|his\\s+voice\\s+cracking|studying\\s+[^.!?]{1,30}|thinking\\s+[^.!?]{1,25}))?[.,!:;—–…!?]*$`,
    'i'
  );
  const _LEADING_SPEECH_SENTENCE_RE = new RegExp(
    `^(?:${_SUBJECT_RE_PART}\\s+${_SPEECH_VERB_RE_PART}|${_SPEECH_VERB_RE_PART}\\s+${_SUBJECT_RE_PART})(?:\\s+(?:to|at|after|toward|towards|with|in)\\s+[^.!?]{1,30})?(?:,\\s*(?:thrilled|blinking|smiling|grinning|nodding|shrugging|nervous(?:\\s+and\\s+excited)?))?[.!?]+\\s+`,
    'i'
  );
  const _LEADING_SPEECH_CONJ_RE = new RegExp(
    `^(${_SUBJECT_RE_PART})\\s+${_SPEECH_VERB_RE_PART}(?:\\s+(?:to|at|after|with|in|under)\\s+[^—–,.;:!?]{1,35})?\\s*(?:[—–-]+\\s*(?:and|then)|,\\s*(?:and|then))\\s+`,
    'i'
  );
  const _LEADING_INV_SPEECH_CONJ_RE = new RegExp(
    `^${_SPEECH_VERB_RE_PART}\\s+(${_SUBJECT_RE_PART})(?:\\s+(?:to|at|after|with|in|under)\\s+[^—–,.;:!?]{1,35})?\\s*(?:[—–-]+\\s*(?:and|then)|,\\s*(?:and|then))\\s+`,
    'i'
  );
  const _LEADING_SPEECH_SUBORD_RE = new RegExp(
    `^(?:${_SUBJECT_RE_PART}\\s+${_SPEECH_VERB_RE_PART}|${_SPEECH_VERB_RE_PART}\\s+${_SUBJECT_RE_PART})\\s+(?:while|as)\\s+`,
    'i'
  );

  function isSpokenDialogueQuote(fullText, matchStart, matchEnd) {
    if (fullText.includes('✦')) return false;
    const beforeTrim = fullText.slice(0, matchStart).trimEnd();
    const afterTrim = fullText.slice(matchEnd).trimStart();
    if (beforeTrim.endsWith('(') || afterTrim.startsWith(')')) return false;
    if (beforeTrim.length > 0) {
      const lastCh = beforeTrim.slice(-1);
      if (/[a-zA-Z0-9’']/.test(lastCh)) return false;
      if (lastCh === ':' && /\b(?:note|letter|poster|posters|sign|placard|message|preview|voice|announcer)\b[^.!?]{0,50}:$/i.test(beforeTrim)) {
        return false;
      }
    }
    return true;
  }

  function cleanNarratorSegment(rawSeg, isAfterQuote, isBeforeQuote) {
    let s = String(rawSeg || '').trim();
    if (!s) return '';

    // Unwrap or drop markdown stage directions like *(Whispering)*
    if (/^\*\(\s*(?:whispering|muttering|murmuring|sighing|laughing)[^)]*\)\*$/i.test(s)) {
      return '';
    }
    s = s.replace(/^\*\(([^)]+)\)\*$/, '$1.');
    s = s.replace(/^[,.;:—–-]+\s*/, '').trim();
    if (!s || s.length <= 2) return '';

    if (isAfterQuote) {
      if (_PURE_SPEECH_TAG_RE.test(s)) return '';
      if (/^your voice comes out in a [^.!]+[.!]*$/i.test(s)) return '';
      if (/^(?:shrugs|nods|smiles|laughs|sighs)\s+[A-Z][a-zA-Z’']+[.,!]*$/.test(s)) {
        const m = s.match(/^(shrugs|nods|smiles|laughs|sighs)\s+([A-Z][a-zA-Z’']+)/);
        if (m) s = `${m[2]} ${m[1].toLowerCase()}.`;
      }
      if (_LEADING_SPEECH_SENTENCE_RE.test(s)) {
        s = s.replace(_LEADING_SPEECH_SENTENCE_RE, '').trim();
      }
      const conjMatch = s.match(_LEADING_SPEECH_CONJ_RE) || s.match(_LEADING_INV_SPEECH_CONJ_RE);
      if (conjMatch) {
        const subj = conjMatch[1];
        const rest = s.slice(conjMatch[0].length).trim();
        const hasOwnSubject = /^(?:you|your|yours|i|my|he|his|she|her|they|their|we|our|it|its|the|a|an|this|that|those|these|there|here|suddenly|instantly|immediately|out|in|on|at|before|after|when|while|as|[A-Z][a-zA-Z’']+)\b/.test(rest);
        s = hasOwnSubject ? rest : `${subj} ${rest}`;
      }
      if (_LEADING_SPEECH_SUBORD_RE.test(s)) {
        s = s.replace(_LEADING_SPEECH_SUBORD_RE, '').trim();
      }
      if (_PURE_SPEECH_TAG_RE.test(s)) return '';
    }

    if (isBeforeQuote) {
      if (_PURE_SPEECH_TAG_RE.test(s)) return '';
      s = s.replace(/(?:,\s*and|\s*[—–-]+\s*and)\s+(?:your\s+[a-z]+\s+)?(?:whispers?|blurts?(?:\s+out(?:\s+loud)?)?|says?|asks?|calls?|mutters?|murmurs?|shouts?|snaps?|adds?)\s*[:,—–-]*$/i, '.');
      s = s.replace(/([.!?])\s+(?:[A-Z][a-zA-Z’']+|you|he|she|they)\s+(?:gently\s+|softly\s+|quietly\s+|quickly\s+|warmly\s+)?(?:tells?|says?(?:\s+to)?|asks?|whispers?(?:\s+to)?|calls?(?:\s+to)?)\s+[A-Z][a-zA-Z’']+\s*[,:]$/i, '$1');
      if (/^(?:you|he|she|they|[A-Z][a-zA-Z’']+(?:\s+[A-Z][a-zA-Z’']+)?)\s+(?:sigh|sighs|answer|answers|reply|replies|say|says|ask|asks|whisper|whispers|mutter|mutters|call|calls|shout|shouts|exclaim|exclaims|add|adds|continue|continues)\s*[:,]$/i.test(s)) {
        return '';
      }
      s = s.replace(/\s*[:,;—–-]+$/, '.');
    }

    s = s.replace(/\s*[:,;—–-]+$/, '.');
    s = s.replace(/^([a-z])/, (_, c) => c.toUpperCase()).trim();
    if (!s || s.length <= 2 || /^[,.:;—–-]+$/.test(s)) return '';
    return s;
  }

  function splitTextIntoDialogueBoxes(rawText, defaultSpeaker, povId, lineMood) {
    const text = String(rawText || '').trim();
    if (!text) return [];
    const quoteRegex = /[“"]([^”"]+)[”"]/g;
    const matches = [...text.matchAll(quoteRegex)].filter((m) => isSpokenDialogueQuote(text, m.index, m.index + m[0].length));
    if (matches.length === 0) {
      return [{ speaker: defaultSpeaker || null, mood: lineMood || null, text }];
    }

    const boxes = [];
    let cursor = 0;
    let lastSpeaker = null;
    for (let i = 0; i < matches.length; i += 1) {
      const m = matches[i];
      const start = m.index;
      const end = start + m[0].length;
      const before = text.slice(cursor, start).trim();
      const spoken = m[1].trim().replace(/,+$/, '.');
      const nextStart = i + 1 < matches.length ? matches[i + 1].index : text.length;
      const after = text.slice(end, nextStart).trim();

      const cleanedBefore = cleanNarratorSegment(before, i > 0, true);
      if (cleanedBefore) {
        boxes.push({ speaker: null, mood: null, text: cleanedBefore });
      }
      const sp = inferSpeakerFromContext(before, after, defaultSpeaker, povId, lastSpeaker);
      lastSpeaker = sp;
      if (spoken) {
        boxes.push({ speaker: sp, mood: lineMood || null, text: spoken });
      }
      cursor = end;
    }
    const tail = text.slice(cursor).trim();
    const cleanedTail = cleanNarratorSegment(tail, true, false);
    if (cleanedTail) {
      boxes.push({ speaker: null, mood: null, text: cleanedTail });
    }
    return boxes.length ? boxes : [{ speaker: defaultSpeaker || null, mood: lineMood || null, text: text.replace(/[“”"]/g, '') }];
  }

  function hashNodeId(str) {
    let h = 0;
    for (let i = 0; i < str.length; i += 1) h = ((h << 5) - h + str.charCodeAt(i)) | 0;
    return Math.abs(h);
  }

  function pickFreshBeatSet(poolKey, sets) {
    if (!Array.isArray(sets) || sets.length === 0) return null;
    state.usedCrushBeats = state.usedCrushBeats || {};
    for (let i = 0; i < sets.length; i += 1) {
      const k = `${poolKey}:${i}`;
      if (!state.usedCrushBeats[k]) {
        state.usedCrushBeats[k] = true;
        return sets[i];
      }
    }
    return null; // Never repeat already-shown crush beats!
  }

  function injectCoupleStyleStoryBeats(node, boxes) {
    if (getRomanceLevel() < 4 || !node || node.noKissChoice || !state.coupleStyle) return boxes;
    const povId = node.pov || getActivePovId();
    const partnerId = getPovDatingTargetId(povId);
    if (!partnerId) return boxes;

    const stageIds = Array.isArray(node.stage)
      ? node.stage.map((a) => a && a.id)
      : node.stage ? Object.values(node.stage).map((v) => (typeof v === 'string' ? v : v && v.id)) : [];
    if (!stageIds.includes(partnerId)) return boxes;

    const othersOnStage = stageIds.filter((id) => id && id !== povId && id !== partnerId && window.CHARACTERS[id]);
    const hasWitness = othersOnStage.length > 0;
    const witnessId = hasWitness ? othersOnStage[0] : null;
    const witnessName = witnessId ? window.CHARACTERS[witnessId].name.split(' ')[0] : '';
    const pName = (window.CHARACTERS[partnerId] && window.CHARACTERS[partnerId].name.split(' ')[0]) || partnerId;
    const cs = state.coupleStyle;

    let stylePools = [];
    if (cs === 'loud_proud') {
      const famousKiss = Boolean(state.flags && state.flags.loudProudKissedPublic);
      stylePools = hasWitness
        ? [
            ...(famousKiss ? [[
              { speaker: witnessId, mood: 'surprised', text: witnessId === 'lezel' || witnessId === 'colper'
                ? `So… the whole neighborhood is talking about that big kiss you and ${pName} shared in Bloom!`
                : witnessId === 'iezen'
                  ? `Literally EVERYONE at Linnet is still talking about you two kissing in public! Unbelievable!`
                  : `Hey!! Linnet’s most famous power couple! Everyone saw that kiss—you two are iconic!` },
              { speaker: partnerId, mood: 'in_love', text: `Good! Let them talk—I’m proud to be with you, ${povId === 'lea' ? 'Lea' : (window.CHARACTERS[povId] ? window.CHARACTERS[povId].name.split(' ')[0] : 'you')}.` },
            ]] : []),
            [
              { speaker: null, mood: 'in_love', text: `Right in front of ${witnessName}, ${pName} casually drapes an arm around your shoulders and grins proudly.` },
              { speaker: witnessId, mood: 'happy', text: witnessId === 'iezen' ? `Ugh, seriously?! We get it, you two are dating!` : `Whoa—you two aren’t even trying to hide it anymore, huh?` },
              { speaker: partnerId, mood: 'in_love', text: `Why would I hide it? Everyone at Linnet should know how lucky I am.` },
            ],
            [
              { speaker: null, mood: 'in_love', text: `${pName} reaches over and kisses your cheek right in front of ${witnessName}, completely unbothered.` },
              { speaker: povId, mood: 'in_love', text: `Show it loud, show it proud—I love how fearless you are, ${pName}.` },
            ],
            [
              { speaker: partnerId, mood: 'in_love', text: `Come here—hold my hand. Let ${witnessName} see the best couple at Linnet!` },
            ],
          ]
        : [
            ...(famousKiss ? [[
              { speaker: partnerId, mood: 'in_love', text: `Still can’t believe half of Linnet saw us kiss… honestly? Best feeling ever.` },
            ]] : []),
            [
              { speaker: partnerId, mood: 'in_love', text: `I still love walking through the hallway holding your hand—I don’t care who stares.` },
            ],
          ];
    } else if (cs === 'secret') {
      stylePools = hasWitness
        ? [
            [
              { speaker: null, mood: 'nervous', text: `The second ${witnessName} looks your way, you and ${pName} instantly drop hands and pretend to act 100% normal!` },
              { speaker: witnessId, mood: 'surprised', text: `Wait… why did you two just jump apart like that? Are you hiding something?` },
              { speaker: partnerId, mood: 'embarrassed', text: `What? No! Totally normal classmate stuff! (Behind ${witnessName}’s back, ${pName} shoots you a thrilling secret wink.)` },
            ],
            [
              { speaker: null, mood: 'nervous', text: `While ${witnessName} is distracted, ${pName} sneaks a tiny, lightning-fast squeeze of your hand—making your heart pound.` },
              { speaker: povId, mood: 'in_love', text: `(Nobody here has any idea we’re secretly dating… why is this so exciting?!)` },
            ],
            [
              { speaker: partnerId, mood: 'embarrassed', text: `Psst—meet me after ${witnessName} leaves. I need a real kiss without an audience.` },
            ],
          ]
        : [
            [
              { speaker: null, mood: 'in_love', text: `Now that nobody else is around, ${pName} grins with relief and finally pulls you close.` },
              { speaker: partnerId, mood: 'in_love', text: `Keeping our secret in front of everyone is SO hard when all I want to do is kiss you.` },
            ],
          ];
    } else if (cs === 'private') {
      stylePools = hasWitness
        ? [
            [
              { speaker: null, mood: 'in_love', text: `Even with ${witnessName} right there, you and ${pName} share a quiet, knowing smile—your own private language nobody else notices.` },
            ],
            [
              { speaker: partnerId, mood: 'in_love', text: `Wait till we’re alone later—I’ve been wanting a quiet moment with just you all day.` },
            ],
          ]
        : [
            [
              { speaker: null, mood: 'in_love', text: `With nobody else around, ${pName} exhales softly and pulls you into a deeply tender embrace.` },
              { speaker: partnerId, mood: 'in_love', text: `I love that we keep this just between us. It feels way more real when it’s only you and me.` },
            ],
            [
              { speaker: null, mood: 'in_love', text: `${pName} gently rests their forehead against yours in the quiet, holding both of your hands like a secret treasure.` },
            ],
          ];
    } else if (cs === 'playful') {
      stylePools = [
        [
          { speaker: partnerId, mood: 'happy', text: `Bet I can make you blush in under three seconds—ready? You’re ridiculously cute.` },
          { speaker: povId, mood: 'embarrassed', text: `Hey! That’s totally cheating—and it worked!` },
        ],
        [
          { speaker: null, mood: 'happy', text: `${pName} playfully nudges your shoulder and steals a quick laugh from you before winking.` },
          { speaker: partnerId, mood: 'in_love', text: `Best friends who also get to kiss? Honestly, we won.` },
        ],
        [
          { speaker: partnerId, mood: 'happy', text: `Race you to the next class—loser owes the winner a huge hug and a dimpleberry muffin!` },
        ],
      ];
    }

    const picked = pickFreshBeatSet(`cstyle_${cs}_${hasWitness ? 'pub' : 'priv'}_${partnerId}`, stylePools);
    return picked ? [...boxes, ...picked] : boxes;
  }

  function injectCrushStoryBeats(node, boxes) {
    boxes = injectCoupleStyleStoryBeats(node, boxes);
    if (getRomanceLevel() < 9 || !node || node.noKissChoice) return boxes;

    const povId = node.pov || getActivePovId();
    const targets = getStageRomanticTargets(node);
    let chosen = null;

    if (targets.length >= 2) {
      const aId = targets[0];
      const bId = targets[1];
      const aName = (window.CHARACTERS[aId] && window.CHARACTERS[aId].name.split(' ')[0]) || aId;
      const bName = (window.CHARACTERS[bId] && window.CHARACTERS[bId].name.split(' ')[0]) || bId;
      chosen = pickFreshBeatSet(`tri_${aId}_${bId}`, [
        [
          { speaker: null, mood: 'in_love', text: `Both ${aName} and ${bName} step a little closer at the exact same time—and shoot each other a quick, jealous glance.` },
          { speaker: povId, mood: 'embarrassed', text: `(Why is my heart beating so fast?! Both of them are looking right at me!)` },
        ],
        [
          { speaker: aId, mood: 'in_love', text: `Hey—don’t forget you promised to hang out with me later, okay?` },
          { speaker: bId, mood: 'in_love', text: `Pretty sure I asked first! You know who’s more fun to hang out with.` },
        ],
        [
          { speaker: null, mood: 'embarrassed', text: `${aName} casually moves to stand on your left while ${bName} immediately steps up on your right, both trying to catch your smile.` },
        ],
      ]);
    } else if (targets.length === 1) {
      const tId = targets[0];
      const tName = (window.CHARACTERS[tId] && window.CHARACTERS[tId].name.split(' ')[0]) || tId;
      const isDatingNow = getPovDatingTargetId(povId) === tId;
      if (isDatingNow) {
        chosen = pickFreshBeatSet(`dating_${tId}`, [
          [
            { speaker: null, mood: 'in_love', text: `${tName} quietly laces their fingers through yours and flashes a heart-melting smile.` },
            { speaker: tId, mood: 'in_love', text: `Just being next to you makes everything ten times better. You know that, right?` },
          ],
          [
            { speaker: tId, mood: 'in_love', text: `Hey… you look really cute today. Just thought you should know.` },
            { speaker: povId, mood: 'in_love', text: `Stop making me blush like this! You’re the absolute sweetest.` },
          ],
          [
            { speaker: null, mood: 'in_love', text: `${tName} bumps their shoulder gently against yours and steals a shy, happy glance.` },
            { speaker: tId, mood: 'in_love', text: `Best part of my whole week? Still you.` },
          ],
          [
            { speaker: tId, mood: 'in_love', text: `Wait—hold on, let’s walk a little slower. I just want to stay with you a minute longer.` },
          ],
        ]);
      } else {
        const crushPools = {
          torrence: [
            [
              { speaker: null, mood: 'in_love', text: `Torrence catches your eye, fixes his silver-and-blue hair nervously, and lets a warm breeze swirl around you both.` },
              { speaker: 'torrence', mood: 'in_love', text: `Wait—you’re blushing again. Honestly? It’s kind of my favorite thing.` },
            ],
            [
              { speaker: 'torrence', mood: 'in_love', text: `Okay, don’t laugh, but I literally kept looking for you in the hallway all morning.` },
              { speaker: povId, mood: 'embarrassed', text: `Wait… really?! Now I can’t stop smiling.` },
            ],
            [
              { speaker: null, mood: 'in_love', text: `A gentle gust of Wind brushes a strand of hair off your cheek, and Torrence looks away fast with bright red ears.` },
            ],
            [
              { speaker: 'torrence', mood: 'in_love', text: `You know, everyone talks about your 1000 score… I just like hanging out with you.` },
            ],
            [
              { speaker: null, mood: 'in_love', text: `Torrence’s fingers brush yours for half a second—neither of you pulls away.` },
            ],
          ],
          birkz: [
            [
              { speaker: null, mood: 'in_love', text: `Birkz smiles so warmly that two tiny pebbles beside his boots accidentally float off the ground.` },
              { speaker: 'birkz', mood: 'in_love', text: `Haha, oops—my Gravity always gets distracted when I’m standing this close to you.` },
            ],
            [
              { speaker: 'birkz', mood: 'in_love', text: `I saved a spot right next to me just in case you showed up.` },
              { speaker: povId, mood: 'in_love', text: `You’re seriously the sweetest guy at Linnet, Birkz.` },
            ],
            [
              { speaker: null, mood: 'in_love', text: `Birkz looks at you with such genuine warmth that your heart does a full flip.` },
            ],
            [
              { speaker: 'birkz', mood: 'in_love', text: `Hey—if you ever need a break from all the crazy stuff here, just call my Bird, okay? I’m always here for you.` },
            ],
            [
              { speaker: null, mood: 'in_love', text: `A stray purple petal drifts past and Birkz catches it midair, grinning shyly as he tucks it near your sleeve.` },
            ],
          ],
          weliem: [
            [
              { speaker: null, mood: 'in_love', text: `Weliem’s sharp, guarded expression softens completely the second he looks at you.` },
              { speaker: 'weliem', mood: 'in_love', text: `I outrun everyone at Linnet… except somehow, I always want to slow down for you.` },
            ],
            [
              { speaker: 'weliem', mood: 'in_love', text: `Stay close to me, okay? Not just for the mission—I just… like having you right here.` },
              { speaker: povId, mood: 'embarrassed', text: `Wait—did Weliem Hungha just say that out loud?!` },
            ],
            [
              { speaker: null, mood: 'in_love', text: `Weliem shifts quietly to block the chilly breeze for you, pretending he didn’t notice you smiling at him.` },
            ],
            [
              { speaker: 'weliem', mood: 'in_love', text: `You’re way braver than anyone else here. Honestly, I can’t stop thinking about it.` },
            ],
          ],
          lea: [
            [
              { speaker: null, mood: 'in_love', text: `Lea’s opalescent hair shimmers into bright rose-pink the second she catches you looking at her.` },
              { speaker: 'lea', mood: 'in_love', text: `Wait—don’t look at my hair! You know what pink means!` },
            ],
            [
              { speaker: 'lea', mood: 'in_love', text: `I’m really glad you’re here… everything in Nature feels way less scary with you around.` },
            ],
            [
              { speaker: null, mood: 'in_love', text: `Lea smiles up at you, her hair glowing soft golden-pink, and your heart skips a beat.` },
            ],
            [
              { speaker: 'lea', mood: 'in_love', text: `Hey, promise we can hang out after classes? Just the two of us?` },
            ],
          ],
          ylera: [
            [
              { speaker: null, mood: 'in_love', text: `Pastel pink Mist curls playfully around Ylera as she nudges your shoulder with a shy grin.` },
              { speaker: 'ylera', mood: 'in_love', text: `Okay, don’t tell anyone, but hanging out with you is literally my favorite part of the day.` },
            ],
            [
              { speaker: 'ylera', mood: 'in_love', text: `I baked extra dimpleberry muffins—and yes, I totally saved the best one for you!` },
            ],
            [
              { speaker: null, mood: 'in_love', text: `Ylera loops her arm briefly through yours, beaming so brightly you can’t help blushing.` },
            ],
          ],
          iezen: [
            [
              { speaker: null, mood: 'in_love', text: `Iezen’s bold expression softens into a rare, genuine blush as she glances your way.` },
              { speaker: 'iezen', mood: 'in_love', text: `Don’t let it go to your head, okay? I just… really like having you around.` },
            ],
            [
              { speaker: 'iezen', mood: 'in_love', text: `Look, you’re actually way cooler than I expected. Maybe we should hang out in Bloom sometime.` },
            ],
            [
              { speaker: null, mood: 'in_love', text: `For once, the little raincloud hovering near Iezen clears into warm sunshine the second you smile at her.` },
            ],
          ],
        };
        chosen = pickFreshBeatSet(`crush_${tId}`, crushPools[tId] || [
          [{ speaker: null, mood: 'in_love', text: `Your eyes meet ${tName}’s for a breathless second, and both of you blush bright pink.` }],
        ]);
      }
    } else {
      const bf = getPovDatingTargetId(povId);
      const crushName = bf && window.CHARACTERS[bf]
        ? window.CHARACTERS[bf].name.split(' ')[0]
        : (povId === 'lea' ? 'Torrence and Birkz' : 'Lea');
      chosen = pickFreshBeatSet(`solo_${povId}`, [
        [{ speaker: povId, mood: 'in_love', text: `(Even now, my mind keeps wandering right back to ${crushName}… I really hope I get to see them again soon!)` }],
        [{ speaker: povId, mood: 'in_love', text: `(Wait—why am I smiling to myself like this?! Nature is supposed to be about powers, not butterflies!)` }],
        [{ speaker: povId, mood: 'in_love', text: `(I wonder if ${crushName} is thinking about me right now too…)` }],
      ]);
    }

    if (chosen && chosen.length) {
      return [...boxes, ...chosen];
    }
    return boxes;
  }


  let _pendingNodeLoad = null;
  function goToNode(nodeId, opts = {}) {
    const node = window.STORY_CH1[nodeId];
    if (!node) {
      if (window.ScriptLoader && _pendingNodeLoad !== nodeId) {
        _pendingNodeLoad = nodeId;
        window.ScriptLoader.ensureForNode(nodeId)
          .then(() => {
            if (_pendingNodeLoad === nodeId) _pendingNodeLoad = null;
            if (window.STORY_CH1[nodeId]) goToNode(nodeId, opts);
          })
          .catch(() => { _pendingNodeLoad = null; });
      }
      return;
    }
    _pendingNodeLoad = null;
    const prevNodeId = state.nodeId;
    if (window.CYOAMechanics) {
      window.CYOAMechanics.cancelTimedChoice();
      if (!opts.isResume && !opts.skipUndoPush && prevNodeId && prevNodeId !== nodeId && !isTempStoryNode(prevNodeId)) {
        window.CYOAMechanics.pushUndoSnapshot();
      }
    }
    state.nodeId = nodeId;
    if (!isTempStoryNode(nodeId)) {
      state.lastStoryNodeId = nodeId;
    }
    const lastStoryMeta = state.lastStoryNodeId && window.STORY_CH1[state.lastStoryNodeId];
    state.chapter = (isTempStoryNode(nodeId) && lastStoryMeta && lastStoryMeta.chapter)
      ? lastStoryMeta.chapter
      : (node.chapter || state.chapter || 1);
    state.povId = node.pov || getActivePovId();
    state.locationLabel = node.locationLabel || state.locationLabel || 'NATURE';

    if (node.mood) state.mood = sanitizeMoodForRomance(node.mood);
    if (node.setFlags) {
      state.flags = { ...(state.flags || {}), ...node.setFlags };
    }
    if (window.StoryAdaptivity) {
      window.StoryAdaptivity.recordNodeVisit(nodeId, state);
      const cueEl = document.getElementById('story-memory-cue');
      if (cueEl) {
        const isSideNode = isTempStoryNode(nodeId);
        const cue = isSideNode
          ? 'Side Moment — Between scenes. You will return right where you left off.'
          : window.StoryAdaptivity.getMemoryCue(nodeId, state);
        cueEl.classList.remove('insight-active');
        if (cue) {
          cueEl.textContent = cue;
          cueEl.classList.remove('hidden');
        } else {
          cueEl.textContent = '';
          cueEl.classList.add('hidden');
        }
      }
    }
    if (node.locationKey && !state.visitedLocations.includes(node.locationKey)) {
      state.visitedLocations.push(node.locationKey);
    }
    if (node.meet) {
      node.meet.forEach((id) => {
        if (!state.met.includes(id)) state.met.push(id);
      });
    }
    if (node.testingComplete) {
      state.score = 1000;
      state.school = 'Linnet';
      state.opalUnlocked = true;
    }
    if (node.achievement) unlockAchievement(node.achievement);
    if (node.achievements) node.achievements.forEach(unlockAchievement);
    if (node.markKissTarget && getRomanceLevel() >= 5) {
      markKissedPair(getActivePovId(), node.markKissTarget);
    }
    if (node.pov && node.pov !== 'lea' && node.chapter) {
      syncCanonLeaRelationshipsForChapter(node.chapter);
    }
    state.appliedRelNodes = state.appliedRelNodes || {};
    if (!state.appliedRelNodes[nodeId] && (node.love || node.boyLove || node.setRel || node.setBoyRel)) {
      state.appliedRelNodes[nodeId] = true;
      applyRelationshipUpdate(node);
    }

    // Visuals: enforce strict Romance-Level artwork gates across ALL chapters & POVs
    if (window.RomanceStageDirector) window.RomanceStageDirector.clear();
    const resolvedVis = resolveStageVisualsForRomance(node);
    const effectiveBg = resolvedVis.bg;
    const effectiveStage = resolvedVis.stage;
    if (effectiveBg && els.stageBg.getAttribute('src') !== effectiveBg) {
      els.stageBg.src = effectiveBg;
    }
    els.hudLocation.textContent = node.locationLabel || 'NATURE';
    // Sync dynamic Dance Theme atmosphere & floating badge
    document.body.classList.remove('dance-theme-opal_ball', 'dance-theme-masquerade', 'dance-theme-garden_gala', 'dance-theme-rain_dance');
    let dancePill = document.getElementById('dance-theme-pill');
    if (node.danceTheme) {
      document.body.classList.add('dance-theme-' + node.danceTheme);
      if (!dancePill && els.stageViewport) {
        dancePill = document.createElement('div');
        dancePill.id = 'dance-theme-pill';
        dancePill.className = 'dance-theme-pill';
        els.stageViewport.appendChild(dancePill);
      }
      if (dancePill) {
        dancePill.textContent = node.danceBadge || node.danceTheme.toUpperCase();
        dancePill.classList.remove('hidden');
      }
    } else if (dancePill) {
      dancePill.classList.add('hidden');
    }
    const isDarkLocker = nodeId === 'locker_snog_start' || nodeId === 'locker_snog_footsteps' || nodeId === 'locker_snog_escaped';
    document.body.classList.toggle('dark-locker-active', isDarkLocker);
    if (els.marqueeKicker) {
      const lastStory = state.lastStoryNodeId && window.STORY_CH1[state.lastStoryNodeId];
      const isSideTemp = isTempStoryNode(nodeId);
      const marqueeCh = (isSideTemp && lastStory && lastStory.chapter) ? lastStory.chapter : (node.chapter || 1);
      els.marqueeKicker.textContent = CHAPTER_MARQUEES[marqueeCh] || CHAPTER_MARQUEES[1];
    }
    renderFx(node.fx);
    renderStageCharacters(effectiveStage, node.speaker);
    preloadNextBackgrounds(node);

    // Trigger live animated romance scene ONLY when Romance Level permits it!
    const isDynamicRomNode = /^(crush_date_|crush_interlude_|rom_scene_|dance_)/.test(nodeId || '');
    const isHandDrawnCg = Boolean(effectiveBg && effectiveBg.includes('scene_') && Array.isArray(effectiveStage) && effectiveStage.length === 0 && !isDynamicRomNode);
    if (node.markKissTarget && getRomanceLevel() >= 5) {
      const kAct = /long|breathless|snog|swoon|dip/i.test(`${nodeId} ${node.locationLabel || ''}`)
        ? (state.coupleStyle === 'loud_proud' ? 'dip_kiss' : 'long_kiss')
        : 'kiss';
      playRomanticMomentScene(node.markKissTarget, kAct, node);
    } else if (getRomanceLevel() > 0 && !isHandDrawnCg && (node.mood === 'in_love' || isDynamicRomNode)) {
      const romTargets = getStageRomanticTargets(node);
      if (romTargets.length > 0 && /hug|kiss|dance|romance|climax|date|moment|confess|flirt|heart|love/i.test(`${nodeId} ${node.locationLabel || ''}`)) {
        const inferred = /hug/i.test(`${nodeId} ${node.locationLabel || ''}`) ? 'hug'
          : /dance/i.test(`${nodeId} ${node.locationLabel || ''}`) ? 'dance'
          : /kiss/i.test(`${nodeId} ${node.locationLabel || ''}`) ? 'kiss'
          : 'flirt';
        playRomanticMomentScene(romTargets[0], inferred, node);
      }
    }

    // Effects
    if (node.sfx && window.ArcadeAudio[node.sfx]) {
      window.ArcadeAudio[node.sfx]();
    }
    if (node.shake) {
      els.stageViewport.classList.remove('stage-shake');
      requestAnimationFrame(() => els.stageViewport.classList.add('stage-shake'));
    }
    if (node.opalFlash) {
      els.stageViewport.classList.remove('opal-flash');
      requestAnimationFrame(() => els.stageViewport.classList.add('opal-flash'));
    }

    // Item reveal
    if (node.item) {
      if (els.itemRevealImg.getAttribute('src') !== node.item.img) {
        els.itemRevealImg.src = node.item.img;
      }
      els.itemRevealLabel.textContent = node.item.label;
      els.itemReveal.classList.remove('hidden');
    } else {
      els.itemReveal.classList.add('hidden');
    }

  // Speaker header + Romance Cue Banner + Quote-Free Turn-by-Turn Dialogue Boxes
    if (els.dialoguePanel) els.dialoguePanel.scrollTop = 0;

    let builtBoxes = [];
    if (Array.isArray(node.lines) && node.lines.length > 0) {
      const visibleLines = node.lines.filter((ln) => !ln.showIf || matchesRelHint(ln.showIf));
      const srcLines = visibleLines.length > 0 ? visibleLines : [node.lines[0]];
      const povId = node.pov || getActivePovId();
      for (const ln of srcLines) {
        const sp = ln.speaker !== undefined ? ln.speaker : node.speaker;
        const pieces = splitTextIntoDialogueBoxes(ln.text, sp, povId, ln.mood);
        builtBoxes.push(...pieces);
      }
    } else {
      let finalDialogueText = node.text || '';
      if (state.dating && node.datingText && node.datingText[state.dating]) {
        finalDialogueText = `${finalDialogueText} ${node.datingText[state.dating]}`;
      }
      if (Array.isArray(node.relHints) && node.relHints.length) {
        const matchedHints = [];
        for (const hint of node.relHints) {
          if (matchesRelHint(hint)) {
            matchedHints.push(hint.text);
            if (hint.stopAfter) break;
          }
        }
        if (matchedHints.length) {
          finalDialogueText = `${finalDialogueText} ${matchedHints.join(' ')}`;
        }
      }
      builtBoxes = splitTextIntoDialogueBoxes(finalDialogueText, node.speaker, node.pov || getActivePovId(), null);
    }

    const skipReplay = Boolean(state.returnAtEndOfNode);
    const isResume = Boolean(opts && opts.isResume);
    state.returnAtEndOfNode = false;
    if (!skipReplay && !isResume) {
      if (window.PersonalitySystem && window.PersonalitySystem.injectPersonalityStoryBeats) {
        builtBoxes = window.PersonalitySystem.injectPersonalityStoryBeats(node, builtBoxes);
      }
      builtBoxes = injectCrushStoryBeats(node, builtBoxes);
    }
    activeLines = builtBoxes.length ? builtBoxes : [{ speaker: node.speaker || null, text: '' }];
    if (skipReplay) {
      activeLineIdx = Math.max(0, activeLines.length - 1);
    } else if (isResume && typeof opts.restoreLineIdx === 'number') {
      activeLineIdx = Math.max(0, Math.min(activeLines.length - 1, Math.floor(opts.restoreLineIdx)));
    } else {
      activeLineIdx = 0;
    }
    state.lineIdx = activeLineIdx;
    if (window.CYOAMechanics) {
      window.CYOAMechanics.evaluateNodeTriggers(nodeId, node, isResume);
    }
    updateHud();
    if (!isResume && (node.health || node.confidence)) {
      if (applyVitalsDelta(node.health || 0, node.confidence || 0)) return;
    }
    saveState();
    showCurrentLine(node);

    // Check if Lea's boyfriend breaks up with her, resolve pending proposals, or let another boy ask her out / start dating around her!
    if (!isResume) {
      const activePovNow = node.pov || getActivePovId();
      const breakupTriggered = activePovNow === 'lea' ? maybeTriggerBoyBreaksUp(node) : false;
      if (!breakupTriggered) {
        if (activePovNow === 'lea' && !resolvePendingThinking(node)) {
          maybeTriggerBoyAsksLeaOut(node);
        }
        maybeTriggerOtherBoyDating(node);
      }
    }
  }

  function advanceDialogue() {
    if (!els.titleOverlay.classList.contains('hidden')) return;
    if (els.birdModal.open || els.moodModal.open) return;
    if (els.devModal && els.devModal.open) return;
    if (els.boyAsksModal && els.boyAsksModal.open) return;
    if (els.boyBreakupModal && els.boyBreakupModal.open) return;
    if (els.gameoverModal && els.gameoverModal.open) return;
    if (els.resetProgressModal && els.resetProgressModal.open) return;
    const persModalEl = document.getElementById('personality-modal');
    if (persModalEl && persModalEl.open) return;
    const cyoaModalEl = document.getElementById('cyoa-journal-modal');
    if (cyoaModalEl && cyoaModalEl.open) return;
    if (window.CYOAMechanics && window.CYOAMechanics.isDiceOverlayOpen && window.CYOAMechanics.isDiceOverlayOpen()) return;
    if (isTyping) {
      finishTyping();
      return;
    }
    const node = window.STORY_CH1[state.nodeId];
    if (!node) return;
    if (hasMoreLinesInNode()) {
      window.ArcadeAudio.click();
      activeLineIdx += 1;
      state.lineIdx = activeLineIdx;
      saveState();
      showCurrentLine(node);
      return;
    }
    const targetNext = resolveNextNode(node);
    if (targetNext && (!node.choices || node.choices.length === 0)) {
      window.ArcadeAudio.click();
      if (!isTempStoryNode(state.nodeId) && !isTempStoryNode(targetNext)) {
        tickFamilyPunishments();
        if (window.PersonalitySystem) {
          window.PersonalitySystem.tickNpcWorld(window.STORY_CH1[targetNext], false);
          if (sideScenesEnabled && window.PersonalitySystem.maybeTriggerOrganicPersonalityScene(targetNext)) {
            return;
          }
        }
      }
      goToNode(targetNext);
    }
  }

  // --- Crystal Bird Modal (Lazy per-tab rendering; zero offscreen DOM work when closed) ---
  let activeBirdTab = 'achievements';
  const birdTabDirty = { achievements: true, hooting: true, misting: true, love: true, call: true };

  function markAllBirdTabsDirty() {
    birdTabDirty.achievements = true;
    birdTabDirty.hooting = true;
    birdTabDirty.misting = true;
    birdTabDirty.love = true;
    birdTabDirty.call = true;
  }

  function renderBirdAchievements() {
    const pendantSrc = state.opalUnlocked ? 'assets/item_pendant_opal.png' : 'assets/item_pendant_white.png';
    if (els.birdPendantImg.getAttribute('src') !== pendantSrc) els.birdPendantImg.src = pendantSrc;
    els.birdRank.textContent = getRankTitle(state.achievements.length);
    els.birdScore.textContent = state.score ? `${state.score} / 1000` : 'Pending';
    els.birdSchool.textContent = state.school;

    const topTraits = Object.entries(state.traits)
      .filter(([, v]) => v > 0)
      .sort((a, b) => b[1] - a[1])
      .map(([k]) => k.charAt(0).toUpperCase() + k.slice(1));
    els.birdTraits.textContent = topTraits.length ? topTraits.slice(0, 2).join(' • ') : 'Awakening';

    els.birdAchCount.textContent = String(state.achievements.length);
    if (state.achievements.length === 0) {
      els.birdAchList.innerHTML = '<li class="achievement-item"><span>No achievements yet—keep exploring Chapter 1!</span></li>';
    } else {
      const frag = document.createDocumentFragment();
      state.achievements.forEach((id) => {
        const ach = window.ACHIEVEMENTS[id];
        if (!ach) return;
        const li = document.createElement('li');
        li.className = 'achievement-item';
        li.innerHTML = `<strong>★ ${ach.title}</strong><span>${ach.desc}</span>`;
        frag.appendChild(li);
      });
      els.birdAchList.replaceChildren(frag);
    }
    birdTabDirty.achievements = false;
  }

  function renderBirdHooting() {
    const frag = document.createDocumentFragment();
    state.met.forEach((charId) => {
      const c = window.CHARACTERS[charId];
      if (!c) return;
      const card = document.createElement('div');
      card.className = 'hooting-card';
      card.innerHTML = `
        <img src="${c.img}" alt="${c.name}" loading="lazy" decoding="async">
        <div>
          <h4>${c.name}</h4>
          <p>${c.bio}</p>
        </div>
      `;
      frag.appendChild(card);
    });
    els.birdHootingList.replaceChildren(frag);
    birdTabDirty.hooting = false;
  }

  function renderBirdMisting() {
    const frag = document.createDocumentFragment();
    state.visitedLocations.forEach((locKey) => {
      const loc = window.LOCATIONS[locKey];
      if (!loc) return;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'misting-btn';
      btn.innerHTML = `<strong>☁ ${loc.name}</strong><small>${loc.desc}</small>`;
      btn.addEventListener('click', () => {
        window.ArcadeAudio.mist();
        els.birdModal.close();
        els.titleOverlay.classList.add('hidden');
        goToNode(loc.startNode);
      });
      frag.appendChild(btn);
    });
    els.birdMistingList.replaceChildren(frag);
    birdTabDirty.misting = false;
  }

  function renderBirdTab(tabId) {
    if (tabId === 'achievements') renderBirdAchievements();
    else if (tabId === 'hooting') renderBirdHooting();
    else if (tabId === 'misting') renderBirdMisting();
    else if (tabId === 'love') renderLoveChart(true);
    else if (tabId === 'call' && window.BirdCallAI) {
      window.BirdCallAI.refresh();
      birdTabDirty.call = false;
    }
  }

  function renderBirdModal(tabToRender = null) {
    markAllBirdTabsDirty();
    renderBirdTab(tabToRender || activeBirdTab);
  }

  const REL_LABELS = {
    enemy: 'Enemy',
    wary: 'Wary',
    acquaintance: 'Just Met',
    friend: 'Friend',
    close_friend: 'Close Friend',
    best_friend: 'Best Friend',
    family: 'Family',
    mentor: 'Mentor',
    crush: 'Crush',
    big_crush: 'Big Crush',
    dating: 'Boyfriend ♥',
  };

  function getLeaLovePoints(charId) {
    const starts = (window.ROMANCE_DATA && window.ROMANCE_DATA.startingLeaLove) || {};
    if (state.love && state.love[charId] !== undefined) return state.love[charId];
    return starts[charId] !== undefined ? starts[charId] : 0;
  }

  function getBoyLovePoints(boyId) {
    const starts = (window.ROMANCE_DATA && window.ROMANCE_DATA.startingBoyLove) || {};
    if (state.boyLove && state.boyLove[boyId] !== undefined) return state.boyLove[boyId];
    return starts[boyId] !== undefined ? starts[boyId] : 8;
  }

  function getLeaRelType(boyId) {
    if (state.dating === boyId) return 'dating';
    const starts = (window.ROMANCE_DATA && window.ROMANCE_DATA.startingLeaRel) || {};
    if (state.leaRel && state.leaRel[boyId]) return state.leaRel[boyId];
    return starts[boyId] || 'acquaintance';
  }

  function getBoyRelType(boyId) {
    if (state.dating === boyId) return 'dating';
    const starts = (window.ROMANCE_DATA && window.ROMANCE_DATA.startingBoyRel) || {};
    if (state.boyRel && state.boyRel[boyId]) return state.boyRel[boyId];
    return starts[boyId] || 'acquaintance';
  }

  function isCrushRel(relKey) {
    return relKey === 'crush' || relKey === 'big_crush';
  }

  function getAskOutAcceptChance(leaPts, boyPts, leaRel, boyRel, povId = null, targetId = null) {
    const romLvl = getRomanceLevel();
    if (romLvl === 0 || boyRel === 'enemy') return 0;
    const romBonus = romLvl <= 2 ? -10 : romLvl <= 4 ? -5 : romLvl <= 6 ? 0 : romLvl <= 8 ? 10 : romLvl === 9 ? 20 : 30;
    const persBonus = (povId && targetId && window.PersonalitySystem && window.PersonalitySystem.getAskOutModifier)
      ? window.PersonalitySystem.getAskOutModifier(povId, targetId)
      : 0;
    const clampChance = (val, minV, maxV) => Math.max(minV, Math.min(maxV, Math.round(val + romBonus + persBonus)));
    const boyLikesBack = isCrushRel(boyRel);
    const leaLikes = isCrushRel(leaRel);

    if (boyLikesBack) {
      // If he likes her back (Crush), chance is pretty high once his bar is 30-40+!
      if (boyPts < 30) {
        const early = 16 + boyPts * 0.8 + (leaLikes ? 6 : 0);
        return clampChance(early, 10, 80);
      }
      if (boyPts < 50) {
        // 30 -> ~55%, 40 -> ~68%, 49 -> ~80% (+8% if mutual crush)
        const mid = 52 + (boyPts - 30) * 1.35 + (leaLikes ? 8 : 0);
        return clampChance(mid, 40, 96);
      }
      // 50+ mutual or strong crush -> 82% to 99%
      const high = 80 + (boyPts - 50) * 0.32 + (leaLikes ? 6 : 0);
      return clampChance(high, 75, 99);
    }

    // If he does NOT have a Crush yet: very low chance under 50!
    if (boyPts < 50) {
      const tiny = 1 + boyPts * 0.12 + (leaPts >= 50 ? 1 : 0);
      return Math.max(1, Math.min(8, Math.round(tiny)));
    }
    const friendHigh = 18 + (boyPts - 50) * 0.55 + (leaLikes ? 6 : 0);
    return Math.max(15, Math.min(50, Math.round(friendHigh)));
  }

  function getBoyAsksOutChance(leaPts, boyPts, leaRel, boyRel) {
    if (boyRel !== 'big_crush' || boyPts < 50) return 0;
    const leaLikes = isCrushRel(leaRel);
    return Math.min(20, Math.round(8 + (boyPts - 50) * 0.2 + (leaLikes ? 4 : 0)));
  }

  function getBoyThought(boyId, tierKey) {
    const allThoughts = (window.ROMANCE_DATA && window.ROMANCE_DATA.thoughts) || {};
    const pack = allThoughts[boyId] || allThoughts._default || {};
    return pack[tierKey] || Object.values(pack)[0] || '“Lea is pretty interesting.”';
  }

  function getAskOutLines(boyId) {
    const all = (window.ROMANCE_DATA && window.ROMANCE_DATA.askOut) || {};
    return all[boyId] || all._default || {
      accept: '“Yes! I would love to go out with you, Lea.”',
      decline: '“Maybe let’s get to know each other a bit better first?”',
      boyAsksLea: '“Hey Lea… I really like you. Would you go out with me?”',
    };
  }

  function getOtherDating(boyId) {
    return (state.otherDating && state.otherDating[boyId]) || null;
  }

  function getBoyCurrentGirlfriend(boyId) {
    if (!['torrence', 'birkz', 'weliem'].includes(boyId)) return null;
    if (state.dating === boyId) {
      return { id: 'lea', name: 'Lea Tersen', shortName: 'Lea', isLea: true };
    }
    const other = getOtherDating(boyId);
    if (other && other.partnerId) {
      return {
        id: other.partnerId,
        name: other.partnerName || other.partnerId,
        shortName: other.shortName || (other.partnerName ? other.partnerName.split(' ')[0] : other.partnerId),
        isLea: false,
      };
    }
    return null;
  }

  let lastCheatingDramaMsg = null;

  function checkBoyCheatingBreakup(boyId, otherGirlId, actionLabel = 'romance') {
    if (!['torrence', 'birkz', 'weliem'].includes(boyId)) return null;
    if (!otherGirlId || otherGirlId === boyId) return null;
    if (['torrence', 'birkz', 'weliem'].includes(otherGirlId)) return null;
    const gf = getBoyCurrentGirlfriend(boyId);
    if (!gf) return null;

    const tensionKey = `${boyId}|${gf.id}`;
    state.cheatingTension = { ...(state.cheatingTension || {}) };

    // Being romantic with his OWN girlfriend gently cools down any suspicion!
    if (gf.id === otherGirlId) {
      if (state.cheatingTension[tensionKey] > 0) {
        state.cheatingTension[tensionKey] = Math.max(0, state.cheatingTension[tensionKey] - 1);
        saveState();
      }
      return null;
    }

    const boyChar = window.CHARACTERS[boyId];
    const boyShort = boyChar ? boyChar.name.split(' ')[0] : boyId;
    const otherChar = window.CHARACTERS[otherGirlId];
    const otherGirlShort = otherChar ? otherChar.name.split(' ')[0] : otherGirlId;
    const curCh = getCurrentChapterNum();

    // Gradual buildup! Flirts add +1, kisses/dates add +2, asking out a new GF jumps straight to breakup (3).
    const step = actionLabel === 'ask_out'
      ? 3
      : (actionLabel === 'kiss' || actionLabel === 'date')
        ? 2
        : 1;
    const nextTension = (state.cheatingTension[tensionKey] || 0) + step;

    if (nextTension < 3) {
      state.cheatingTension[tensionKey] = nextTension;
      const dip = nextTension === 1 ? 5 : 8;
      if (gf.isLea) {
        state.love = { ...(state.love || {}), [boyId]: Math.max(10, getLeaLovePoints(boyId) - dip) };
        if (nextTension === 2) {
          state.leaRel = { ...(state.leaRel || {}), [otherGirlId]: 'wary' };
        }
      } else if (otherGirlId === 'lea' && window.CHARACTERS[gf.id]) {
        state.boyLove = { ...(state.boyLove || {}), [gf.id]: Math.max(10, getBoyLovePoints(gf.id) - dip) };
        if (nextTension === 2) {
          state.boyRel = { ...(state.boyRel || {}), [gf.id]: 'wary' };
        }
      }

      const dramaMsg = nextTension === 1
        ? `👀 TENSION BUILDING (1/3): ${gf.shortName} noticed ${boyShort} being sweet to ${otherGirlShort} and looks quietly uneasy…`
        : `⚠️ JEALOUSY WARNING (2/3): ${gf.shortName} is getting seriously upset seeing ${boyShort} get close to ${otherGirlShort}—one more romantic moment and she’s going to break up with him!`;
      if (window.PersonalitySystem) {
        const curPov = getActivePovId();
        if (curPov === boyId) {
          window.PersonalitySystem.adjustPoints(boyId, { loyalty: -1, honesty: -1 }, `Flirted with ${otherGirlShort} while dating ${gf.shortName}`);
        } else if (curPov === otherGirlId) {
          window.PersonalitySystem.adjustPoints(otherGirlId, { loyalty: -1, honesty: -1 }, `Flirted with ${gf.shortName}’s boyfriend ${boyShort}`);
        }
        if (curPov !== boyId) {
          window.PersonalitySystem.adjustPoints(boyId, { loyalty: -1, honesty: -1 }, `Strayed toward ${otherGirlShort}`, { silent: true });
        }
      }
      lastCheatingDramaMsg = dramaMsg;
      showGossipToast(
        nextTension === 1 ? '👀 SUSPICION RISING (1/3)' : '⚠️ JEALOUSY WARNING (2/3)',
        nextTension === 1
          ? `${gf.shortName} noticed ${boyShort} flirting with ${otherGirlShort}…`
          : `${gf.shortName} is on the verge of dumping ${boyShort} over ${otherGirlShort}!`
      );
      saveState();
      return { brokeUp: false, tension: nextTension, gf, boyId, boyShort, otherGirlId, otherGirlShort, dramaMsg };
    }

    // Stage 3+ — It finally boils over into a full BREAKUP & ENEMY!
    delete state.cheatingTension[tensionKey];
    if (window.PersonalitySystem) {
      const curPov = getActivePovId();
      if (curPov === boyId) {
        window.PersonalitySystem.adjustPoints(boyId, { loyalty: -3, honesty: -2, charm: -1 }, `Caught cheating on ${gf.shortName} with ${otherGirlShort}`);
      } else if (curPov === otherGirlId) {
        window.PersonalitySystem.adjustPoints(otherGirlId, { loyalty: -2, honesty: -2 }, `Broke up ${boyShort} & ${gf.shortName}`);
      }
      if (curPov !== boyId) {
        window.PersonalitySystem.adjustPoints(boyId, { loyalty: -3, honesty: -2 }, `Caught cheating on ${gf.shortName}`, { silent: true });
      }
    }

    // 1) Girlfriend breaks up with the boy!
    if (gf.isLea) {
      state.dating = null;
      state.datingTension = 0;
      state.exes = { ...(state.exes || {}), [boyId]: { byBoy: false, cheatedWith: otherGirlId, chapter: curCh } };
      state.leaRel = { ...(state.leaRel || {}), [boyId]: 'enemy' };
      state.boyRel = { ...(state.boyRel || {}), [boyId]: 'wary' };
      state.love = { ...(state.love || {}), [boyId]: Math.min(getLeaLovePoints(boyId), 4) };
      state.boyLove = { ...(state.boyLove || {}), [boyId]: Math.max(0, getBoyLovePoints(boyId) - 10) };
    } else {
      const nextOther = { ...(state.otherDating || {}) };
      delete nextOther[boyId];
      state.otherDating = nextOther;
      state.pairOverrides = { ...(state.pairOverrides || {}) };
      delete state.pairOverrides[`${boyId}|${gf.id}`];
      delete state.pairOverrides[`${gf.id}|${boyId}`];
      state.pairOverrides[`${gf.id}|${boyId}`] = {
        aToB: {
          rel: 'enemy',
          score: 3,
          thought: `“I can’t believe ${boyShort} was being romantic with ${otherGirlShort} behind my back—we are DONE!”`,
        },
        bToA: {
          rel: 'wary',
          score: 12,
          thought: `“${gf.shortName} broke up with me after finding out about ${otherGirlShort}… I really messed up.”`,
        },
      };
    }

    // 2) Girlfriend makes the other girl her ENEMY!
    state.cheatingEnemies = {
      ...(state.cheatingEnemies || {}),
      [`${gf.id}|${otherGirlId}`]: {
        boyId,
        boyShort,
        gfId: gf.id,
        gfShort: gf.shortName,
        rivalId: otherGirlId,
        rivalShort: otherGirlShort,
        chapter: curCh,
      },
    };

    if (gf.isLea) {
      // Lea's boyfriend was romantic with another girl -> Lea makes that girl her ENEMY!
      state.leaRel = { ...(state.leaRel || {}), [otherGirlId]: 'enemy' };
      state.boyRel = { ...(state.boyRel || {}), [otherGirlId]: 'enemy' };
      state.love = { ...(state.love || {}), [otherGirlId]: Math.min(getLeaLovePoints(otherGirlId), 3) };
      state.boyLove = { ...(state.boyLove || {}), [otherGirlId]: Math.min(getBoyLovePoints(otherGirlId), 5) };
    } else if (otherGirlId === 'lea') {
      // Boy's girlfriend (Ylera/Iezen/NPC) dumps him and makes Lea her ENEMY!
      if (window.CHARACTERS[gf.id]) {
        state.boyRel = { ...(state.boyRel || {}), [gf.id]: 'enemy' };
        state.boyLove = { ...(state.boyLove || {}), [gf.id]: 3 };
        state.leaRel = { ...(state.leaRel || {}), [gf.id]: 'enemy' };
        state.love = { ...(state.love || {}), [gf.id]: Math.min(getLeaLovePoints(gf.id), 6) };
      } else {
        state.pairOverrides = { ...(state.pairOverrides || {}) };
        delete state.pairOverrides[`lea|${gf.id}`];
        state.pairOverrides[`${gf.id}|lea`] = {
          aToB: {
            rel: 'enemy',
            score: 2,
            thought: `“Lea went after ${boyShort} while we were dating—she is officially my ENEMY!”`,
          },
          bToA: {
            rel: 'wary',
            score: 8,
            thought: `“${gf.shortName} is furious with me over ${boyShort}…”`,
          },
        };
      }
    } else {
      // Neither girl is Lea (e.g. Ylera & Iezen) -> record live ENEMY pair override!
      state.pairOverrides = { ...(state.pairOverrides || {}) };
      delete state.pairOverrides[`${otherGirlId}|${gf.id}`];
      state.pairOverrides[`${gf.id}|${otherGirlId}`] = {
        aToB: {
          rel: 'enemy',
          score: 2,
          thought: `“${otherGirlShort} went after ${boyShort} while we were dating—she is officially my ENEMY!”`,
        },
        bToA: {
          rel: 'wary',
          score: 8,
          thought: `“${gf.shortName} is furious with me over ${boyShort}…”`,
        },
      };
    }

    const dramaMsg = `💔 BREAKUP & ENEMY! ${gf.shortName} couldn’t take it anymore after seeing ${boyShort} be romantic with ${otherGirlShort} again! ${gf.shortName} broke up with ${boyShort} on the spot and now considers ${otherGirlShort} her ENEMY!`;
    lastCheatingDramaMsg = dramaMsg;
    showGossipToast('💔 BREAKUP & ENEMY!', `${gf.shortName} dumped ${boyShort} & made ${otherGirlShort} her ENEMY!`);
    saveState();
    return { brokeUp: true, tension: nextTension, gf, boyId, boyShort, otherGirlId, otherGirlShort, dramaMsg };
  }

  function getGirlPartnerBoy(girlId) {
    if (!state.otherDating) return null;
    for (const [boyId, couple] of Object.entries(state.otherDating)) {
      if (couple && couple.partnerId === girlId) {
        const boyChar = window.CHARACTERS[boyId];
        return {
          boyId,
          boyName: boyChar ? boyChar.name : boyId,
          boyShort: boyChar ? boyChar.name.split(' ')[0] : boyId,
          couple,
        };
      }
    }
    return null;
  }

  function getCoupleSpec(boyId, partnerId) {
    const list = (window.ROMANCE_DATA && window.ROMANCE_DATA.otherCouples && window.ROMANCE_DATA.otherCouples[boyId]) || [];
    return list.find((c) => c.partnerId === partnerId) || null;
  }

  function getBoyBreakupLines(boyId) {
    const all = (window.ROMANCE_DATA && window.ROMANCE_DATA.boyBreaksUp) || {};
    return all[boyId] || all._default || {
      low_affection: 'He sighs softly. “Lea… I don’t think we should keep dating.”',
      jealousy: 'He looks hurt. “Lea, I can tell your feelings are with someone else. We should break up.”',
      replyFriends: 'He nods gently. “I’d like to stay friends too, Lea.”',
      replyUnderstand: 'He offers a quiet, sad smile. “Thanks for understanding, Lea.”',
      replyAngry: 'He steps back quietly. “I’m sorry it had to end like this.”',
    };
  }

  function showGossipToast(kickerText, titleText) {
    if (!els.toast || !els.toastTitle) return;
    const kicker = els.toast.querySelector('.toast-kicker');
    if (kicker) kicker.textContent = kickerText;
    els.toastTitle.textContent = titleText;
    els.toast.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.toast.classList.add('hidden');
      if (kicker) kicker.textContent = 'ACHIEVEMENT UNLOCKED';
    }, 3600);
  }

  function handleSecretAskOut(targetId) {
    const char = window.CHARACTERS[targetId];
    if (!char || !state.dating || state.dating === targetId) return;
    const leaPts = getLeaLovePoints(targetId);
    const boyPts = getBoyLovePoints(targetId);
    const leaRel = getLeaRelType(targetId);
    const boyRel = getBoyRelType(targetId);
    const chance = getAskOutAcceptChance(leaPts, boyPts, leaRel, boyRel);
    const roll = Math.random() * 100;
    const mainName = (window.CHARACTERS[state.dating] && window.CHARACTERS[state.dating].name.split(' ')[0]) || state.dating;
    if (roll < chance) {
      window.ArcadeAudio.fanfare();
      state.secretDating = targetId;
      state.doubleDateRisk = 0;
      state.ddCheckCooldown = 0;
      state.leaRel = { ...(state.leaRel || {}), [targetId]: 'dating' };
      state.boyRel = { ...(state.boyRel || {}), [targetId]: 'dating' };
      state.love = { ...(state.love || {}), [targetId]: Math.min(100, leaPts + 6) };
      state.boyLove = { ...(state.boyLove || {}), [targetId]: Math.min(100, boyPts + 6) };
      state.mood = 'nervous';
      if (window.PersonalitySystem) {
        window.PersonalitySystem.adjustPoints(getActivePovId(), { honesty: -3, loyalty: -3 }, `Started secret relationship with ${char.name.split(' ')[0]}`);
      }
      if (els.askoutBanner) {
        els.askoutBanner.innerHTML = `<strong>🤫 SECRET DOUBLE-DATING! ${char.name} said YES (${chance}% chance)!</strong><br>You are now secretly dating BOTH <strong>${mainName}</strong> AND <strong>${char.name.split(' ')[0]}</strong>! Warning: dating two people at once is risky—make the right choices to keep it hidden, or face the fallout!`;
        els.askoutBanner.classList.remove('hidden');
      }
      saveState();
      updateHud();
      renderLoveChart();
    } else {
      window.ArcadeAudio.click();
      setAskOutCooldown('lea', targetId);
      if (window.PersonalitySystem) {
        window.PersonalitySystem.adjustPoints(getActivePovId(), { loyalty: -2, honesty: -1 }, `Tried to secretly date ${char.name.split(' ')[0]} behind ${mainName}’s back`);
      }
      if (els.askoutBanner) {
        els.askoutBanner.innerHTML = `<strong>${char.name} turned you down (${chance}% chance).</strong><br>“Wait—aren’t you already dating ${mainName}? I can’t do that behind his back.”`;
        els.askoutBanner.classList.remove('hidden');
      }
      saveState();
      renderLoveChart();
    }
  }

  function handleBreakUp(boyId, silent = false) {
    const char = window.CHARACTERS[boyId];
    if (!char || state.dating !== boyId) return;
    window.ArcadeAudio.click();
    const curNode = window.STORY_CH1[state.nodeId];
    const curCh = (curNode && curNode.chapter) || 1;
    state.dating = null;
    state.datingTension = 0;
    state.boyLove = state.boyLove || {};
    state.exes = { ...(state.exes || {}), [boyId]: { byBoy: false, chapter: curCh } };
    state.pendingBreakupParentEx = boyId;
    state.leaRel = { ...(state.leaRel || {}), [boyId]: 'friend' };
    state.boyRel = { ...(state.boyRel || {}), [boyId]: 'acquaintance' };
    state.boyLove[boyId] = Math.max(0, getBoyLovePoints(boyId) - 12);
    state.mood = 'sad';
    if (!silent && window.PersonalitySystem) {
      window.PersonalitySystem.adjustPoints(getActivePovId(), { loyalty: -1, compassion: -1 }, `Broke up with ${char.name.split(' ')[0]}`);
    }
    const lines = getAskOutLines(boyId);
    if (els.askoutBanner) {
      els.askoutBanner.innerHTML = `<strong>💔 You broke up with ${char.name}.</strong><br>${lines.breakup || 'He nods quietly, looking hurt.'}`;
      els.askoutBanner.classList.remove('hidden');
    }
    if (applyVitalsDelta(0, -8)) return;
    saveState();
    renderLoveChart();
  }

  function handleLeaAsksBoyOut(boyId) {
    const char = window.CHARACTERS[boyId];
    if (!char) return;
    const existingBoyCouple = getOtherDating(boyId);
    const existingGirlCouple = !existingBoyCouple ? getGirlPartnerBoy(boyId) : null;
    const existingPartnerName = existingBoyCouple ? existingBoyCouple.partnerName : (existingGirlCouple ? existingGirlCouple.boyName : null);
    if (existingPartnerName) {
      window.ArcadeAudio.click();
      if (els.askoutBanner) {
        els.askoutBanner.innerHTML = `<strong>💞 ${char.name} is already dating ${existingPartnerName}!</strong><br>You can’t ask them out while they’re in a relationship with someone else.`;
        els.askoutBanner.classList.remove('hidden');
      }
      return;
    }
    const leaPts = getLeaLovePoints(boyId);
    const boyPts = getBoyLovePoints(boyId);
    const leaRel = getLeaRelType(boyId);
    const boyRel = getBoyRelType(boyId);
    const chance = getAskOutAcceptChance(leaPts, boyPts, leaRel, boyRel, 'lea', boyId);
    const roll = Math.random() * 100;
    const lines = getAskOutLines(boyId);
    const previousPartner = state.dating && state.dating !== boyId ? state.dating : null;

    const introLine = lines.leaAsksIntro ? `${lines.leaAsksIntro}<br><br>` : '';
    const thinkWindow = chance > 0 ? (boyPts >= 30 ? 18 : 8) : 0;
    if (roll < chance) {
      window.ArcadeAudio.fanfare();
      let breakupNote = '';
      if (previousPartner && window.CHARACTERS[previousPartner]) {
        const exName = window.CHARACTERS[previousPartner].name;
        const curNode = window.STORY_CH1[state.nodeId];
        state.exes = { ...(state.exes || {}), [previousPartner]: { byBoy: false, chapter: (curNode && curNode.chapter) || 1 } };
        state.leaRel = { ...(state.leaRel || {}), [previousPartner]: 'acquaintance' };
        state.boyRel = { ...(state.boyRel || {}), [previousPartner]: 'enemy' };
        state.boyLove[previousPartner] = Math.max(0, getBoyLovePoints(previousPartner) - 20);
        breakupNote = `<em>(You broke up with ${exName} first—he looks heartbroken!)</em><br>`;
      }
      state.dating = boyId;
      if (state.secretDating === boyId) state.secretDating = null;
      state.datingTension = 0;
      state.scenesDating = 0;
      if (state.otherDating && state.otherDating[boyId]) delete state.otherDating[boyId];
      state.leaRel = { ...(state.leaRel || {}), [boyId]: 'dating' };
      state.boyRel = { ...(state.boyRel || {}), [boyId]: 'dating' };
      state.mood = 'in_love';
      state.love[boyId] = Math.min(100, leaPts + 6);
      state.boyLove[boyId] = Math.min(100, boyPts + 6);
      if (els.askoutBanner) {
        els.askoutBanner.innerHTML = `${breakupNote}${introLine}<strong>♥ ${char.name} said YES! (${chance}% chance)</strong><br>${lines.accept}`;
        els.askoutBanner.classList.remove('hidden');
      }
      if (applyVitalsDelta(0, 12)) return;
    } else if (roll < chance + thinkWindow) {
      window.ArcadeAudio.click();
      state.mood = 'nervous';
      const curNode = window.STORY_CH1[state.nodeId];
      const curCh = (curNode && curNode.chapter) || 1;
      setAskOutCooldown('lea', boyId);
      state.boyThinking = { ...(state.boyThinking || {}), [boyId]: { chapter: curCh, scenesLeft: 3 } };
      if (previousPartner) {
        state.datingTension = (state.datingTension || 0) + 3;
        state.boyLove[previousPartner] = Math.max(0, getBoyLovePoints(previousPartner) - 6);
      }
      if (els.askoutBanner) {
        els.askoutBanner.innerHTML = `${introLine}<strong>${char.name} wants to think about it… (He’ll answer within this chapter!)</strong><br>${lines.thinkAboutIt || '“Can I think about it for a bit, Lea?”'}`;
        els.askoutBanner.classList.remove('hidden');
      }
      if (applyVitalsDelta(0, 2)) return;
    } else {
      window.ArcadeAudio.click();
      setAskOutCooldown('lea', boyId);
      state.mood = 'embarrassed';
      state.boyLove[boyId] = Math.max(0, boyPts - 4);
      if (previousPartner) {
        state.datingTension = (state.datingTension || 0) + 2;
        state.boyLove[previousPartner] = Math.max(0, getBoyLovePoints(previousPartner) - 6);
      }
      if (els.askoutBanner) {
        els.askoutBanner.innerHTML = `${introLine}<strong>Not quite yet… (${chance}% chance)</strong><br>${lines.decline}`;
        els.askoutBanner.classList.remove('hidden');
      }
      if (applyVitalsDelta(0, -10)) return;
    }
    updateHud();
    saveState();
    renderLoveChart();
  }

  let pendingBoyAskerId = null;
  let pendingBreakupBoyId = null;

  function triggerBoyBreakup(boyId, reason = 'low_affection') {
    if (!els.boyBreakupModal || !boyId || state.dating !== boyId) return false;
    const char = window.CHARACTERS[boyId];
    if (!char) return false;
    pendingBreakupBoyId = boyId;
    const lines = getBoyBreakupLines(boyId);
    const bodyText = (reason === 'jealousy' ? lines.jealousy : lines.low_affection) || lines.low_affection;
    els.boyBreakupAvatar.src = char.img;
    els.boyBreakupTitle.textContent = `💔 ${char.name.toUpperCase()} WANTS TO BREAK UP`;
    els.boyBreakupSubtitle.textContent = reason === 'jealousy'
      ? 'He noticed your feelings drifting toward someone else…'
      : 'Things have been feeling distant between you two…';
    els.boyBreakupText.textContent = bodyText;
    window.ArcadeAudio.rumble();
    if (els.birdModal && els.birdModal.open) els.birdModal.close();
    if (els.devModal && els.devModal.open) els.devModal.close();
    if (!els.boyBreakupModal.open) els.boyBreakupModal.showModal();
    return true;
  }

  function finishBoyBreakup(reaction) {
    const boyId = pendingBreakupBoyId;
    pendingBreakupBoyId = null;
    if (els.boyBreakupModal && els.boyBreakupModal.open) els.boyBreakupModal.close();
    if (!boyId) return;
    const char = window.CHARACTERS[boyId];
    const lines = getBoyBreakupLines(boyId);
    const curNode = window.STORY_CH1[state.nodeId];
    const curCh = (curNode && curNode.chapter) || 1;

    state.dating = null;
    state.datingTension = 0;
    state.boyLove = state.boyLove || {};
    state.exes = { ...(state.exes || {}), [boyId]: { byBoy: true, chapter: curCh } };

    let replyText = lines.replyUnderstand;
    let confDelta = -10;
    if (reaction === 'friends') {
      state.leaRel = { ...(state.leaRel || {}), [boyId]: 'friend' };
      state.boyRel = { ...(state.boyRel || {}), [boyId]: 'friend' };
      state.boyLove[boyId] = Math.max(0, getBoyLovePoints(boyId) - 10);
      state.mood = 'sad';
      replyText = lines.replyFriends;
      confDelta = -8;
    } else if (reaction === 'angry') {
      state.leaRel = { ...(state.leaRel || {}), [boyId]: 'enemy' };
      state.boyRel = { ...(state.boyRel || {}), [boyId]: 'wary' };
      state.boyLove[boyId] = Math.max(0, getBoyLovePoints(boyId) - 18);
      state.mood = 'angry';
      replyText = lines.replyAngry;
      confDelta = -6;
    } else {
      state.leaRel = { ...(state.leaRel || {}), [boyId]: 'acquaintance' };
      state.boyRel = { ...(state.boyRel || {}), [boyId]: 'acquaintance' };
      state.boyLove[boyId] = Math.max(0, getBoyLovePoints(boyId) - 14);
      state.mood = 'sad';
      replyText = lines.replyUnderstand;
      confDelta = -10;
    }

    if (els.askoutBanner && char) {
      els.askoutBanner.innerHTML = `<strong>💔 ${char.name} broke up with you.</strong><br>${replyText}`;
      els.askoutBanner.classList.remove('hidden');
    }

    updateHud();
    if (curNode) updateRomanceCueBanner(curNode, curNode.speaker);
    saveState();
    if (applyVitalsDelta(0, confDelta)) return;
    openBirdModal('love');
  }

  function maybeTriggerBoyBreaksUp(node) {
    const activePov = (node && node.pov) || getActivePovId();
    if (activePov !== 'lea') return false;
    if (!state.dating || !els.boyBreakupModal) return false;
    const boyId = state.dating;
    const boyPts = getBoyLovePoints(boyId);
    const boyRel = getBoyRelType(boyId);
    const tension = state.datingTension || 0;

    state.scenesDating = (state.scenesDating || 0) + 1;
    // Give a new relationship breathing room before a breakup can happen (unless he's literally an enemy)
    if (state.scenesDating < 4 && boyRel !== 'enemy') return false;

    // Check if Lea is crushing on another boy while dating boyId
    const cats = (window.ROMANCE_DATA && window.ROMANCE_DATA.categories) || {};
    const otherBoys = Object.keys(cats).filter((id) => cats[id] === 'boy' && id !== boyId);
    const jealousOther = otherBoys.some((otherId) => {
      const r = getLeaRelType(otherId);
      return isCrushRel(r) || getLeaLovePoints(otherId) >= Math.max(35, boyPts + 18);
    });

    let chance = 0;
    let reason = 'low_affection';
    if (boyRel === 'enemy') {
      chance = 35;
      reason = 'low_affection';
    } else if (boyPts <= 15) {
      chance = 25;
      reason = 'low_affection';
    } else if (boyPts < 28) {
      chance = 10;
      reason = 'low_affection';
    } else if (jealousOther && tension >= 4) {
      chance = 16;
      reason = 'jealousy';
    } else if (tension >= 5) {
      chance = 14;
      reason = jealousOther ? 'jealousy' : 'low_affection';
    } else if (boyPts < 38 && tension >= 3) {
      chance = 8;
      reason = 'low_affection';
    }

    if (chance <= 0) return false;

    // Slightly higher chance if he's right there in the scene with Lea
    const stageIds = node && node.stage
      ? (Array.isArray(node.stage)
        ? node.stage.map((a) => a.id)
        : Object.values(node.stage).map((v) => (typeof v === 'string' ? v : v && v.id)))
      : [];
    if (stageIds.includes(boyId)) {
      chance = Math.min(45, chance + 5);
    }
    if (window.PersonalitySystem) {
      const bPts = window.PersonalitySystem.getPoints(boyId);
      if (bPts.patience <= 2) chance = Math.min(60, chance + 12);
      else if (bPts.loyalty >= 9 && bPts.compassion >= 8) chance = Math.max(0, chance - 8);
    }

    if (Math.random() * 100 < chance) {
      return triggerBoyBreakup(boyId, reason);
    }
    return false;
  }

  function startNpcCouple(preferredBoyId = null, force = false) {
    const couplesTable = (window.ROMANCE_DATA && window.ROMANCE_DATA.otherCouples) || {};
    const allBoyIds = Object.keys(couplesTable);
    const takenPartners = new Set(
      Object.values(state.otherDating || {})
        .filter(Boolean)
        .map((c) => c.partnerId)
    );

    const candidates = preferredBoyId ? [preferredBoyId, ...allBoyIds.filter((id) => id !== preferredBoyId)] : allBoyIds;
    const curNode = window.STORY_CH1[state.nodeId];
    const curCh = (curNode && curNode.chapter) || 1;
    const activePov = (curNode && curNode.pov) || getActivePovId();

    for (const boyId of candidates) {
      if (!window.CHARACTERS[boyId]) continue;
      if (!force && boyId === activePov) continue;
      if (!force && !state.met.includes(boyId)) continue;
      if (state.dating === boyId) continue;
      if (getOtherDating(boyId)) continue;
      if (!force && ((state.thinkingAbout && state.thinkingAbout[boyId]) || (state.boyThinking && state.boyThinking[boyId]))) continue;

      const partnerOptions = (couplesTable[boyId] || []).filter((p) => {
        if (takenPartners.has(p.partnerId)) return false;
        if (!force && p.partnerId === activePov) return false;
        if (!force && getPovDatingTargetId(p.partnerId)) return false;
        // If partner is a core character (iezen/ylera), prefer them only if met (or when forced via dev tool)
        if (!force && window.CHARACTERS[p.partnerId] && !state.met.includes(p.partnerId)) return false;
        return true;
      });
      if (partnerOptions.length === 0) continue;

      // Pick first available canon partner (e.g. Torrence + Iezen, Birkz + Ylera) most of the time, or randomize
      const chosen = partnerOptions.length > 1 && Math.random() < 0.3
        ? partnerOptions[1]
        : partnerOptions[0];

      if (!state.met.includes(boyId)) state.met.push(boyId);
      if (window.CHARACTERS[chosen.partnerId] && !state.met.includes(chosen.partnerId)) {
        state.met.push(chosen.partnerId);
      }

      state.otherDating = {
        ...(state.otherDating || {}),
        [boyId]: {
          partnerId: chosen.partnerId,
          partnerName: chosen.partnerName,
          shortName: chosen.shortName,
          img: chosen.img || null,
          chapter: curCh,
        },
      };
      state.scenesSinceNpcDate = 0;

      const boyShort = window.CHARACTERS[boyId].name.split(' ')[0];
      showGossipToast('💞 WORD AROUND LINNET', `${boyShort} & ${chosen.shortName} are dating!`);
      if (els.askoutBanner) {
        els.askoutBanner.innerHTML = `<strong>💞 Word Around Linnet: ${window.CHARACTERS[boyId].name} & ${chosen.partnerName} are dating!</strong><br>${chosen.gossip}`;
        els.askoutBanner.classList.remove('hidden');
      }
      if (curNode) updateRomanceCueBanner(curNode, curNode.speaker);
      saveState();
      return { boyId, boyName: window.CHARACTERS[boyId].name, partner: chosen };
    }
    return null;
  }

  function maybeTriggerOtherBoyDating(node) {
    if (getRomanceLevel() === 0) return false;
    const curCh = (node && node.chapter) || state.chapter || 1;
    if (!node || curCh < 2) return false;
    state.scenesSinceNpcDate = (state.scenesSinceNpcDate || 0) + 1;
    // Keep NPC dating & breakups occasional: at least 10 scenes apart and at most 1 automatic event per chapter
    if (state.scenesSinceNpcDate < 10) return false;
    if (state.npcEventChapter === curCh) return false;

    const activePov = (node && node.pov) || getActivePovId();
    const couplesTable = (window.ROMANCE_DATA && window.ROMANCE_DATA.otherCouples) || {};
    const boyIds = Object.keys(couplesTable).filter((id) => id !== activePov && state.met.includes(id) && window.CHARACTERS[id]);

    // 1) Try starting a new couple for an eligible single boy
    const eligible = boyIds.filter((boyId) => {
      if (boyId === activePov) return false;
      if (state.dating === boyId) return false;
      if (getOtherDating(boyId)) return false;
      if (state.thinkingAbout && state.thinkingAbout[boyId]) return false;
      if (state.boyThinking && state.boyThinking[boyId]) return false;
      return true;
    });

    for (const boyId of eligible) {
      const bRel = getBoyRelType(boyId);
      let chance = 4;
      if (state.dating && state.dating !== boyId) chance += 5;
      if ((state.exes && state.exes[boyId]) || (state.rejectedBoy && state.rejectedBoy[boyId])) chance += 6;
      if (bRel === 'big_crush') chance = state.dating ? 2 : 0;
      else if (bRel === 'crush' && !state.dating) chance = Math.max(1, chance - 2);
      chance = Math.min(14, chance);

      if (chance > 0 && Math.random() * 100 < chance) {
        if (startNpcCouple(boyId, false)) {
          state.npcEventChapter = curCh;
          saveState();
          return true;
        }
      }
    }

    // 2) Occasional NPC couple breakup (rare so it doesn't feel chaotic)
    if (state.scenesSinceNpcDate >= 14 && state.otherDating) {
      for (const [boyId, couple] of Object.entries(state.otherDating)) {
        if (!couple) continue;
        if (boyId === activePov || couple.partnerId === activePov) continue;
        const highBondWithLea = getBoyLovePoints(boyId) >= 70;
        const splitChance = highBondWithLea ? 8 : 3;
        if (Math.random() * 100 < splitChance) {
          const spec = getCoupleSpec(boyId, couple.partnerId);
          delete state.otherDating[boyId];
          state.scenesSinceNpcDate = 0;
          state.npcEventChapter = curCh;
          const boyShort = window.CHARACTERS[boyId] ? window.CHARACTERS[boyId].name.split(' ')[0] : boyId;
          showGossipToast('💔 WORD AROUND LINNET', `${boyShort} & ${couple.shortName} broke up`);
          if (els.askoutBanner && spec && spec.breakupGossip) {
            els.askoutBanner.innerHTML = `<strong>💔 Word Around Linnet</strong><br>${spec.breakupGossip}`;
            els.askoutBanner.classList.remove('hidden');
          }
          if (node) updateRomanceCueBanner(node, node.speaker);
          saveState();
          return true;
        }
      }
    }

    return false;
  }

  function isChapterEndNode(nodeId) {
    return /finale|chapter1_end|triumph_end/i.test(nodeId || '');
  }

  function resolvePendingThinking(node) {
    if (!node) return false;
    const activePov = node.pov || getActivePovId();
    if (activePov !== 'lea') return false;
    const curCh = node.chapter || 1;
    const atEnd = isChapterEndNode(state.nodeId);

    // 1) If a boy was thinking about Lea's ask-out, he MUST answer within the chapter!
    state.boyThinking = state.boyThinking || {};
    for (const [boyId, info] of Object.entries(state.boyThinking)) {
      if (!info) continue;
      info.scenesLeft = (info.scenesLeft ?? 2) - 1;
      if (info.scenesLeft <= 0 || atEnd || curCh !== info.chapter) {
        delete state.boyThinking[boyId];
        const char = window.CHARACTERS[boyId];
        if (!char) continue;
        const leaPts = (state.love && state.love[boyId]) || 0;
        const boyPts = getBoyLovePoints(boyId);
        const chance = getAskOutAcceptChance(leaPts, boyPts, getLeaRelType(boyId), getBoyRelType(boyId));
        const lines = getAskOutLines(boyId);
        const accepted = Math.random() * 100 < chance;
        if (accepted) {
          window.ArcadeAudio.fanfare();
          const prevPartner = state.dating && state.dating !== boyId ? state.dating : null;
          if (prevPartner && window.CHARACTERS[prevPartner]) {
            state.exes = { ...(state.exes || {}), [prevPartner]: { byBoy: false, chapter: curCh } };
            state.leaRel = { ...(state.leaRel || {}), [prevPartner]: 'acquaintance' };
            state.boyRel = { ...(state.boyRel || {}), [prevPartner]: 'wary' };
          }
          state.dating = boyId;
          if (state.secretDating === boyId) state.secretDating = null;
          if (state.otherDating && state.otherDating[boyId]) delete state.otherDating[boyId];
          state.datingTension = 0;
          state.scenesDating = 0;
          state.leaRel = { ...(state.leaRel || {}), [boyId]: 'dating' };
          state.boyRel = { ...(state.boyRel || {}), [boyId]: 'dating' };
          state.mood = 'in_love';
          if (els.askoutBanner) {
            els.askoutBanner.innerHTML = `<strong>♥ ${char.name} thought about it—and said YES!</strong><br>${lines.accept}`;
            els.askoutBanner.classList.remove('hidden');
          }
        } else {
          window.ArcadeAudio.click();
          state.mood = 'sad';
          if (els.askoutBanner) {
            els.askoutBanner.innerHTML = `<strong>${char.name} thought about it…</strong><br>${lines.decline}`;
            els.askoutBanner.classList.remove('hidden');
          }
        }
        updateHud();
        saveState();
        openBirdModal('love');
        return true;
      }
    }

    // 2) If Lea clicked "Think about it..." on a boy's proposal, she MUST reply within the chapter!
    state.thinkingAbout = state.thinkingAbout || {};
    for (const [boyId, info] of Object.entries(state.thinkingAbout)) {
      if (!info) continue;
      const rec = typeof info === 'object' ? info : { chapter: curCh, scenesLeft: 3 };
      rec.scenesLeft = (rec.scenesLeft ?? 3) - 1;
      state.thinkingAbout[boyId] = rec;
      if (rec.scenesLeft <= 0 || atEnd || curCh !== rec.chapter) {
        const char = window.CHARACTERS[boyId];
        if (!char) { delete state.thinkingAbout[boyId]; continue; }
        pendingBoyAskerId = boyId;
        const lines = getAskOutLines(boyId);
        els.boyAsksAvatar.src = char.img;
        els.boyAsksTitle.textContent = `${char.name.toUpperCase()} IS WAITING FOR YOUR ANSWER!`;
        els.boyAsksSubtitle.textContent = 'You need to give him an answer before the chapter ends.';
        els.boyAsksText.textContent = lines.boyAsksLea;
        if (els.btnBoyAsksThink) els.btnBoyAsksThink.classList.add('hidden');
        if (!els.boyAsksModal.open) els.boyAsksModal.showModal();
        saveState();
        return true;
      }
    }
    return false;
  }

  function maybeTriggerBoyAsksLeaOut(node) {
    // Heavy asking-out popups are disabled; Romance On keeps things to subtle hints and crushes.
    return;
    const activePov = (node && node.pov) || getActivePovId();
    if (activePov !== 'lea') return;
    if (getRomanceLevel() <= 3) return;
    if (!els.boyAsksModal || state.dating) return;
    if (!node || !node.stage) return;
    const stageIds = Array.isArray(node.stage)
      ? node.stage.map((a) => a.id)
      : Object.values(node.stage).map((v) => (typeof v === 'string' ? v : v && v.id));

    state.askedByBoy = state.askedByBoy || {};
    for (const boyId of stageIds) {
      const c = window.CHARACTERS[boyId];
      if (!c || !c.isLoveInterest || boyId === activePov || !isCrushTargetAllowed('lea', boyId) || !state.met.includes(boyId)) continue;
      if (state.askedByBoy[boyId]) continue;
      if (getOtherDating(boyId)) continue;
      const leaPts = (state.love && state.love[boyId]) || 0;
      const boyPts = getBoyLovePoints(boyId);
      const chance = getBoyAsksOutChance(leaPts, boyPts, getLeaRelType(boyId), getBoyRelType(boyId));
      if (chance > 0 && Math.random() * 100 < chance) {
        state.askedByBoy[boyId] = true;
        saveState();
        pendingBoyAskerId = boyId;
        const lines = getAskOutLines(boyId);
        els.boyAsksAvatar.src = c.img;
        els.boyAsksTitle.textContent = `${c.name.toUpperCase()} WANTS TO ASK YOU OUT!`;
        els.boyAsksSubtitle.textContent = `His feelings for you are growing strong…`;
        els.boyAsksText.textContent = lines.boyAsksLea;
        if (els.btnBoyAsksThink) els.btnBoyAsksThink.classList.remove('hidden');
        if (!els.boyAsksModal.open) els.boyAsksModal.showModal();
        break;
      }
    }
  }

  let activeRelFilter = 'all';

  // --- Any-Two-People Relationship Lookup ---
  function getAllKnownPeople() {
    const people = [];
    const seen = new Set();
    const core = (window.ROMANCE_DATA && window.ROMANCE_DATA.coreRoster) || [];
    const orderedIds = [
      'lea',
      ...core,
      ...Object.keys(window.CHARACTERS || {}).filter((id) => id !== 'lea' && !core.includes(id)),
    ];
    for (const id of orderedIds) {
      const c = window.CHARACTERS && window.CHARACTERS[id];
      if (!c || seen.has(id)) continue;
      seen.add(id);
      people.push({ id, name: c.name, shortName: c.name.split(' ')[0], img: c.img || null });
    }
    const couplesTable = (window.ROMANCE_DATA && window.ROMANCE_DATA.otherCouples) || {};
    for (const list of Object.values(couplesTable)) {
      for (const p of list) {
        if (!p || !p.partnerId || seen.has(p.partnerId)) continue;
        seen.add(p.partnerId);
        people.push({
          id: p.partnerId,
          name: p.partnerName,
          shortName: p.shortName || p.partnerName.split(' ')[0],
          img: p.img || null,
        });
      }
    }
    return people;
  }

  function populatePairDatalist() {
    if (!els.pairCharDatalist) return;
    const people = getAllKnownPeople();
    els.pairCharDatalist.innerHTML = people
      .map((p) => `<option value="${p.name}"></option>`)
      .join('');
  }

  function resolvePersonByName(raw) {
    const q = String(raw || '').trim().toLowerCase();
    if (!q) return null;
    const people = getAllKnownPeople();
    return (
      people.find((p) => p.id.toLowerCase() === q) ||
      people.find((p) => p.name.toLowerCase() === q) ||
      people.find((p) => p.shortName.toLowerCase() === q) ||
      people.find((p) => p.name.toLowerCase().startsWith(q)) ||
      people.find((p) => p.name.toLowerCase().includes(q)) ||
      null
    );
  }

  function getLeaThoughtAbout(otherId, relKey) {
    const otherName = (window.CHARACTERS[otherId] && window.CHARACTERS[otherId].name.split(' ')[0]) || otherId;
    if (relKey === 'dating') return `“Being with ${otherName} makes every single day in Nature feel magical.”`;
    if (relKey === 'big_crush') return `“Every time ${otherName} walks into the room, my hair practically turns neon pink!”`;
    if (relKey === 'crush') return `“I keep hoping I’ll run into ${otherName} in the hallway…”`;
    if (relKey === 'family') return `“${otherName} is my family—I’d do anything for them.”`;
    if (relKey === 'best_friend') return `“${otherName} is my absolute best friend in Nature!”`;
    if (relKey === 'close_friend') return `“I really trust ${otherName}—I’m so glad we’re close.”`;
    if (relKey === 'friend') return `“${otherName} is a really good friend to have at Linnet.”`;
    if (relKey === 'mentor') return `“I have a lot to learn from ${otherName}.”`;
    if (relKey === 'enemy') return `“Things are really tense between me and ${otherName} right now.”`;
    if (relKey === 'wary') return `“I’m still not totally sure where I stand with ${otherName}.”`;
    return `“I’m still getting to know ${otherName}.”`;
  }

  function getPairRelationship(personA, personB) {
    // 1) If either person is Lea, pull Lea's LIVE game relationship!
    if (personA.id === 'lea' || personB.id === 'lea') {
      const leaFirst = personA.id === 'lea';
      const other = leaFirst ? personB : personA;
      const lRel = getLeaRelType(other.id);
      const oRel = getBoyRelType(other.id);
      const lScore = getLeaLovePoints(other.id);
      const oScore = getBoyLovePoints(other.id);
      const otherCouple = getOtherDating(other.id);
      const girlCouple = getGirlPartnerBoy(other.id);
      let otherThought = getBoyThought(other.id, oRel);
      if (otherCouple) {
        const spec = getCoupleSpec(other.id, otherCouple.partnerId);
        if (spec && spec.boyThought) otherThought = spec.boyThought;
      } else if (girlCouple) {
        const spec = getCoupleSpec(girlCouple.boyId, other.id);
        if (spec && spec.girlThought) otherThought = spec.girlThought;
      }
      const leaSide = { rel: lRel, score: lScore, thought: getLeaThoughtAbout(other.id, lRel) };
      const cheatEnemyOtherToLea = state.cheatingEnemies && state.cheatingEnemies[`${other.id}|lea`];
      const cheatEnemyLeaToOther = state.cheatingEnemies && state.cheatingEnemies[`lea|${other.id}`];
      if (cheatEnemyOtherToLea && oRel === 'enemy') {
        otherThought = `“Lea went after ${cheatEnemyOtherToLea.boyShort} while we were dating—she is officially my ENEMY!”`;
      }
      if (cheatEnemyLeaToOther && lRel === 'enemy') {
        leaSide.thought = `“${other.shortName} was romantic with ${cheatEnemyLeaToOther.boyShort} while we were dating—she is my ENEMY now!”`;
      }
      const otherSide = { rel: oRel, score: oScore, thought: otherThought };
      return leaFirst
        ? { aToB: leaSide, bToA: otherSide, isDatingEachOther: state.dating === other.id }
        : { aToB: otherSide, bToA: leaSide, isDatingEachOther: state.dating === other.id };
    }

    // 2) Check if they are LIVE-dating each other right now in state.otherDating!
    const aDatingB = state.otherDating && state.otherDating[personA.id] && state.otherDating[personA.id].partnerId === personB.id;
    const bDatingA = state.otherDating && state.otherDating[personB.id] && state.otherDating[personB.id].partnerId === personA.id;
    const overrides = state.pairOverrides || {};
    const ovFwd = `${personA.id}|${personB.id}`;
    const ovRev = `${personB.id}|${personA.id}`;
    if (aDatingB || bDatingA) {
      const boy = aDatingB ? personA : personB;
      const girl = aDatingB ? personB : personA;
      const spec = getCoupleSpec(boy.id, girl.id);
      const ovPair = overrides[ovFwd] || overrides[ovRev];
      const ovBoy = ovPair ? (overrides[ovFwd] ? (aDatingB ? ovPair.aToB : ovPair.bToA) : (aDatingB ? ovPair.bToA : ovPair.aToB)) : null;
      const ovGirl = ovPair ? (overrides[ovFwd] ? (aDatingB ? ovPair.bToA : ovPair.aToB) : (aDatingB ? ovPair.aToB : ovPair.bToA)) : null;
      const boySide = {
        rel: 'dating',
        score: (ovBoy && typeof ovBoy.score === 'number') ? ovBoy.score : 84,
        thought: (ovBoy && ovBoy.thought) || (spec && spec.boyThought) || `“Really glad ${girl.shortName} and I started dating!”`,
      };
      const girlSide = {
        rel: 'dating',
        score: (ovGirl && typeof ovGirl.score === 'number') ? ovGirl.score : 86,
        thought: (ovGirl && ovGirl.thought) || (spec && spec.girlThought) || `“Dating ${boy.shortName} has been the best part of the semester at Linnet!”`,
      };
      return aDatingB
        ? { aToB: boySide, bToA: girlSide, isDatingEachOther: true }
        : { aToB: girlSide, bToA: boySide, isDatingEachOther: true };
    }

    // 2.5) Check live pair overrides earned during POV storylines
    if (overrides[ovFwd]) {
      return { ...overrides[ovFwd], isDatingEachOther: overrides[ovFwd].aToB.rel === 'dating' };
    }
    if (overrides[ovRev]) {
      return {
        aToB: overrides[ovRev].bToA,
        bToA: overrides[ovRev].aToB,
        isDatingEachOther: overrides[ovRev].aToB.rel === 'dating',
      };
    }

    // 3) Check canon pairRelationships table
    const pairTable = (window.ROMANCE_DATA && window.ROMANCE_DATA.pairRelationships) || {};
    const forwardKey = `${personA.id}|${personB.id}`;
    const reverseKey = `${personB.id}|${personA.id}`;
    if (pairTable[forwardKey]) {
      return { ...pairTable[forwardKey], isDatingEachOther: false };
    }
    if (pairTable[reverseKey]) {
      return { aToB: pairTable[reverseKey].bToA, bToA: pairTable[reverseKey].aToB, isDatingEachOther: false };
    }

    // 4) Thoughtful fallback for any other two characters in Nature
    const isMentorA = /^(prof_|coach_|doctor_|lotus_|inde)/.test(personA.id);
    const isMentorB = /^(prof_|coach_|doctor_|lotus_|inde)/.test(personB.id);
    if (isMentorA && isMentorB) {
      return {
        aToB: { rel: 'friend', score: 62, thought: `“${personB.shortName} is a respected colleague in Nature.”` },
        bToA: { rel: 'friend', score: 62, thought: `“${personA.shortName} and I share the duty of guiding young Naturals.”` },
        isDatingEachOther: false,
      };
    }
    if (isMentorA !== isMentorB) {
      const mentor = isMentorA ? personA : personB;
      const student = isMentorA ? personB : personA;
      const mSide = { rel: 'mentor', score: 54, thought: `“${student.shortName} shows promising Natural potential.”` };
      const sSide = { rel: 'mentor', score: 50, thought: `“I respect ${mentor.name}—they know a ton about Nature.”` };
      return isMentorA
        ? { aToB: mSide, bToA: sSide, isDatingEachOther: false }
        : { aToB: sSide, bToA: mSide, isDatingEachOther: false };
    }
    return {
      aToB: { rel: 'acquaintance', score: 30, thought: `“I’ve seen ${personB.shortName} around Nature—we’re still getting to know each other.”` },
      bToA: { rel: 'acquaintance', score: 30, thought: `“${personA.shortName} seems pretty interesting around Linnet.”` },
      isDatingEachOther: false,
    };
  }

  function renderPairLookup() {
    if (!els.pairLookupResult) return;
    const rawA = els.pairNameA ? els.pairNameA.value : '';
    const rawB = els.pairNameB ? els.pairNameB.value : '';
    if (!rawA.trim() && !rawB.trim()) {
      els.pairLookupResult.innerHTML = '';
      return;
    }
    const personA = resolvePersonByName(rawA);
    const personB = resolvePersonByName(rawB);
    if (!personA || !personB) {
      const missing = !personA && !personB
        ? `“${rawA.trim()}” and “${rawB.trim()}”`
        : !personA ? `“${rawA.trim()}”` : `“${rawB.trim()}”`;
      els.pairLookupResult.innerHTML = `<div class="pair-error">Couldn’t find ${missing}. Try typing a name like Lea, Torrence, Birkz, Weliem, Ylera, Iezen, Lezel, Colper, or Jezzy!</div>`;
      return;
    }
    if (personA.id === personB.id) {
      els.pairLookupResult.innerHTML = `<div class="pair-error">Pick two different people to see their relationship!</div>`;
      return;
    }

    const rel = getPairRelationship(personA, personB);
    const labelAB = rel.aToB.rel === 'dating' ? 'Dating ♥' : (REL_LABELS[rel.aToB.rel] || 'Just Met');
    const labelBA = rel.bToA.rel === 'dating' ? 'Dating ♥' : (REL_LABELS[rel.bToA.rel] || 'Just Met');
    const pctAB = Math.min(100, Math.max(0, Math.round(rel.aToB.score)));
    const pctBA = Math.min(100, Math.max(0, Math.round(rel.bToA.score)));

    const avatarHtml = (p) => p.img
      ? `<img class="love-avatar" src="${p.img}" alt="${p.name}">`
      : `<div class="pair-avatar-placeholder" aria-hidden="true">${p.shortName.charAt(0).toUpperCase()}</div>`;

    const badgeHtml = rel.isDatingEachOther
      ? `<span class="taken-pill">💞 Dating</span>`
      : `<span class="rel-pill rel-${rel.aToB.rel}">${labelAB}</span>`;

    els.pairLookupResult.innerHTML = `
      <div class="love-card ${rel.isDatingEachOther ? 'is-leader' : ''}">
        <div class="pair-avatars">
          ${avatarHtml(personA)}
          ${avatarHtml(personB)}
        </div>
        <div class="love-info">
          <div class="love-top-row">
            <span class="love-name">${personA.name} ↔ ${personB.name}</span>
            <div class="love-top-pills">${badgeHtml}</div>
          </div>

          <div class="love-meter-row">
            <span>${personA.shortName}’s feelings for ${personB.shortName}</span>
            <strong>${labelAB} (${pctAB}/100)</strong>
          </div>
          <div class="love-bar-track rel-${rel.aToB.rel}"><div class="love-bar-fill rel-${rel.aToB.rel}" style="width:${pctAB}%"></div></div>

          <div class="love-meter-row">
            <span>${personB.shortName}’s feelings for ${personA.shortName}</span>
            <strong>${labelBA} (${pctBA}/100)</strong>
          </div>
          <div class="love-bar-track rel-${rel.bToA.rel}"><div class="love-bar-fill rel-${rel.bToA.rel}" style="width:${pctBA}%"></div></div>

          <div class="boy-thought-bubble"><strong>${personA.shortName}:</strong> ${rel.aToB.thought}</div>
          <div class="boy-thought-bubble"><strong>${personB.shortName}:</strong> ${rel.bToA.thought}</div>
        </div>
      </div>
    `;
  }

  function getActivePovId() {
    const titleOv = document.getElementById('title-overlay');
    const onTitle = Boolean(titleOv && !titleOv.classList.contains('hidden'));
    if (!onTitle) {
      const curNode = window.STORY_CH1 && window.STORY_CH1[state.nodeId];
      if (curNode) return curNode.pov || 'lea';
      if (state.povId) return state.povId;
    }
    if (window.WardrobeSystem) return window.WardrobeSystem.getSelectedChar() || 'lea';
    return 'lea';
  }

  function isBoyCharacter(id) {
    if (!id) return false;
    if (['torrence', 'birkz', 'weliem', 'kaelen', 'dorian'].includes(id)) return true;
    const c = window.CHARACTERS && window.CHARACTERS[id];
    return Boolean(c && c.gender === 'boy');
  }

  function isGirlCharacter(id) {
    if (!id) return false;
    if (['lea', 'ylera', 'iezen'].includes(id)) return true;
    const c = window.CHARACTERS && window.CHARACTERS[id];
    return Boolean(c && c.gender === 'girl');
  }

  const CRUSH_PREF_KEY = 'nature_crush_pref';
  function getCrushPreference() {
    try {
      const v = localStorage.getItem(CRUSH_PREF_KEY);
      if (v === 'boys' || v === 'girls' || v === 'both' || v === 'auto') return v;
    } catch (_) { /* ignore */ }
    return 'auto';
  }

  function setCrushPreference(pref) {
    const val = (pref === 'boys' || pref === 'girls' || pref === 'both' || pref === 'auto') ? pref : 'auto';
    try { localStorage.setItem(CRUSH_PREF_KEY, val); } catch (_) { /* ignore */ }
    syncCrushPrefButtons(val);
    // Rebuild custom POV storylines so crush targets immediately reflect the new preference!
    if (window.CustomPovStory && window.CustomPovStory.buildCustomStoryline && !String(state.nodeId || '').startsWith('cpov_')) {
      try {
        const raw = localStorage.getItem(CUSTOM_CHARS_KEY);
        const list = raw ? JSON.parse(raw) : [];
        if (Array.isArray(list)) {
          list.forEach((cc) => { if (cc && cc.id) window.CustomPovStory.buildCustomStoryline(cc); });
        }
      } catch (_) {}
    }
    if (els.birdModal && els.birdModal.open && activeBirdTab === 'love') {
      renderLoveChart(true);
    }
    const curNode = window.STORY_CH1 && window.STORY_CH1[state.nodeId];
    if (curNode) renderRomanceQuickBar(curNode);
  }

  function syncCrushPrefButtons(val = getCrushPreference()) {
    document.querySelectorAll('[data-crush-pref]').forEach((btn) => {
      const active = btn.getAttribute('data-crush-pref') === val;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-checked', active ? 'true' : 'false');
    });
  }

  const NON_ROMANTIC_IDS = new Set(['lezel', 'colper', 'niesea', 'marza', 'dawen', 'inde', 'jezzy']);
  function isCrushTargetAllowed(povId, targetId) {
    if (!targetId || targetId === povId) return false;
    if (NON_ROMANTIC_IDS.has(targetId) || /^(prof_|coach_|doctor_|lotus_)/.test(targetId)) return false;
    if ((povId === 'torrence' && targetId === 'ylera') || (povId === 'ylera' && targetId === 'torrence')) return false;
    const pref = getCrushPreference();
    const tBoy = isBoyCharacter(targetId);
    const tGirl = isGirlCharacter(targetId);
    if (!tBoy && !tGirl) return false;
    if (pref === 'boys') return tBoy;
    if (pref === 'girls') return tGirl;
    if (pref === 'both') return true;
    // 'auto' = opposite gender of active POV
    return isBoyCharacter(povId) ? tGirl : tBoy;
  }

  function getEligibleCrushIds(povId, opts = {}) {
    const includeExtraBoys = opts.includeExtraBoys !== false;
    const basePool = includeExtraBoys
      ? ['torrence', 'birkz', 'weliem', 'kaelen', 'dorian', 'lea', 'ylera', 'iezen']
      : ['torrence', 'birkz', 'weliem', 'lea', 'ylera', 'iezen'];
    const allIds = [...basePool];
    if (window.CHARACTERS) {
      for (const id of Object.keys(window.CHARACTERS)) {
        if (!allIds.includes(id) && window.CHARACTERS[id] && window.CHARACTERS[id].isCustom) {
          allIds.push(id);
        }
      }
    }
    return allIds.filter((id) => window.CHARACTERS && window.CHARACTERS[id] && isCrushTargetAllowed(povId, id));
  }

  function getPovDatingTargetId(povId) {
    if (povId === 'lea') return state.dating || null;
    if (state.dating === povId) return 'lea';
    if (state.otherDating && state.otherDating[povId]) return state.otherDating[povId].partnerId;
    if (state.otherDating) {
      for (const [bId, info] of Object.entries(state.otherDating)) {
        if (info && info.partnerId === povId) return bId;
      }
    }
    return null;
  }

  function getCurrentChapterNum() {
    const curNode = window.STORY_CH1[state.nodeId];
    return (curNode && curNode.chapter) || state.chapter || 1;
  }

  function isAskOutOnCooldown(povId, targetId) {
    const key = `${povId}|${targetId}`;
    return Boolean(state.askOutCooldownCh && state.askOutCooldownCh[key] === getCurrentChapterNum());
  }

  function setAskOutCooldown(povId, targetId) {
    const key = `${povId}|${targetId}`;
    state.askOutCooldownCh = { ...(state.askOutCooldownCh || {}), [key]: getCurrentChapterNum() };
  }

  function isDateOnCooldown(povId, targetId) {
    const key = `${povId}|${targetId}`;
    return Boolean(state.dateCooldownCh && state.dateCooldownCh[key] === getCurrentChapterNum());
  }

  function setDateCooldown(povId, targetId) {
    const key = `${povId}|${targetId}`;
    state.dateCooldownCh = { ...(state.dateCooldownCh || {}), [key]: getCurrentChapterNum() };
  }

  function handlePovAskOut(povId, targetId) {
    if (povId === 'lea') {
      if (isAskOutOnCooldown('lea', targetId)) {
        if (els.askoutBanner) {
          els.askoutBanner.textContent = 'You already asked them out this chapter — give them space and try again next chapter!';
          els.askoutBanner.className = 'askout-banner';
          els.askoutBanner.classList.remove('hidden');
        }
        return;
      }
      handleLeaAsksBoyOut(targetId);
      return;
    }
    if (isAskOutOnCooldown(povId, targetId)) {
      if (els.askoutBanner) {
        els.askoutBanner.textContent = 'You already asked them out this chapter — give them space and try again next chapter!';
        els.askoutBanner.className = 'askout-banner';
        els.askoutBanner.classList.remove('hidden');
      }
      return;
    }
    const povChar = window.CHARACTERS[povId];
    const targetChar = window.CHARACTERS[targetId];
    if (!povChar || !targetChar) return;
    const povShort = povChar.name.split(' ')[0];
    const targetShort = targetChar.name.split(' ')[0];
    const pA = { id: povId, name: povChar.name, shortName: povShort };
    const pB = { id: targetId, name: targetChar.name, shortName: targetShort };
    const pair = getPairRelationship(pA, pB);
    const chance = getAskOutAcceptChance(pair.aToB.score, pair.bToA.score, pair.aToB.rel, pair.bToA.rel, povId, targetId);
    const accepted = (Math.random() * 100) < chance;

    if (accepted) {
      window.ArcadeAudio.fanfare();
      // End any previous relationship of povId (if a boy asks out another girl while taken, his GF dumps him & makes her an enemy!)
      const prevPartner = getPovDatingTargetId(povId);
      const isBoyPovAsk = isBoyCharacter(povId);
      let cheatingRes = null;
      if (prevPartner && prevPartner !== targetId) {
        if (isBoyPovAsk) {
          cheatingRes = checkBoyCheatingBreakup(povId, targetId, 'ask_out');
        } else {
          handlePovBreakUp(povId, prevPartner, true);
        }
      }
      // Also if a girl POV asks out a boy who is currently dating someone else!
      if (!isBoyPovAsk && ['torrence', 'birkz', 'weliem'].includes(targetId)) {
        const boyCurGf = getBoyCurrentGirlfriend(targetId);
        if (boyCurGf && boyCurGf.id !== povId) {
          cheatingRes = checkBoyCheatingBreakup(targetId, povId, 'ask_out');
        }
      }
      if (targetId === 'lea') {
        state.dating = povId;
        state.leaRel = { ...(state.leaRel || {}), [povId]: 'dating' };
        state.boyRel = { ...(state.boyRel || {}), [povId]: 'dating' };
        state.love = { ...(state.love || {}), [povId]: Math.max(getLeaLovePoints(povId), 68) };
        state.boyLove = { ...(state.boyLove || {}), [povId]: Math.max(getBoyLovePoints(povId), 68) };
      } else {
        const isBoyPov = isBoyCharacter(povId);
        const boyId = isBoyPov ? povId : targetId;
        const girlId = isBoyPov ? targetId : povId;
        const girlChar = window.CHARACTERS[girlId];
        const nextOther = { ...(state.otherDating || {}) };
        // Remove any prior partner entries involving povId or targetId so nobody double-dates by accident!
        for (const [k, v] of Object.entries(nextOther)) {
          if (k === povId || k === targetId || (v && (v.partnerId === povId || v.partnerId === targetId))) {
            delete nextOther[k];
          }
        }
        nextOther[boyId] = {
          partnerId: girlId,
          partnerName: girlChar ? girlChar.name : girlId,
          shortName: girlChar ? girlChar.name.split(' ')[0] : girlId,
        };
        state.otherDating = nextOther;
        state.pairOverrides = { ...(state.pairOverrides || {}) };
        delete state.pairOverrides[`${targetId}|${povId}`];
        state.pairOverrides[`${povId}|${targetId}`] = {
          aToB: { rel: 'dating', score: Math.max(pair.aToB.score || 0, 74), thought: `“Dating ${targetShort} is the best thing that’s happened at Linnet!”` },
          bToA: { rel: 'dating', score: Math.max(pair.bToA.score || 0, 74), thought: `“I’m so happy ${povShort} asked me out!”` },
        };
      }
      saveState();
      renderLoveChart();
      if (els.askoutBanner) {
        els.askoutBanner.textContent = cheatingRes
          ? `♥ ${targetShort} said YES! You two are officially dating! ${cheatingRes.dramaMsg}`
          : `♥ ${targetShort} said YES! “I’d love to go out with you, ${povShort}!” You two are officially dating!`;
        els.askoutBanner.className = 'askout-banner success';
        els.askoutBanner.classList.remove('hidden');
      }
    } else {
      window.ArcadeAudio.click();
      setAskOutCooldown(povId, targetId);
      saveState();
      renderLoveChart();
      if (els.askoutBanner) {
        els.askoutBanner.textContent = `“${povShort}… you’re really special to me, I’m just not ready for that yet. Can we stay friends for now?” (Try again next chapter — accept chance was ${chance}%)`;
        els.askoutBanner.className = 'askout-banner';
        els.askoutBanner.classList.remove('hidden');
      }
    }
  }

  function handleAskToDance(povId, targetId, fromModal = true) {
    const targetChar = window.CHARACTERS[targetId];
    const povChar = window.CHARACTERS[povId] || window.CHARACTERS.lea;
    if (!targetChar) return;
    const povShort = povChar ? povChar.name.split(' ')[0] : 'Lea';
    const targetShort = targetChar.name.split(' ')[0];
    const isAlreadyDating = getPovDatingTargetId(povId) === targetId;
    let otherPts = 35;
    let otherRel = 'friend';
    if (povId === 'lea') {
      otherPts = getBoyLovePoints(targetId);
      otherRel = getBoyRelType(targetId);
    } else {
      const pairD = getPairRelationship(
        { id: povId, name: povChar ? povChar.name : povId, shortName: povShort },
        { id: targetId, name: targetChar.name, shortName: targetShort }
      );
      otherPts = pairD.bToA.score || 20;
      otherRel = pairD.bToA.rel || 'friend';
    }
    const isBoyTarget = ['torrence', 'birkz', 'weliem'].includes(targetId);
    const takenGf = isBoyTarget ? getBoyCurrentGirlfriend(targetId) : null;
    const isTakenByOther = Boolean(takenGf && takenGf.id !== povId);
    let chance = 0;
    if (isAlreadyDating) chance = 98;
    else if (otherRel === 'enemy' || otherRel === 'wary' || otherPts < 18) chance = 0;
    else if (otherRel === 'big_crush') chance = Math.min(88, 70 + Math.round(otherPts * 0.22));
    else if (otherRel === 'crush') chance = Math.min(68, 42 + Math.round(otherPts * 0.32));
    else if (otherRel === 'best_friend' || otherRel === 'close_friend') chance = Math.min(48, 26 + Math.round(otherPts * 0.3));
    else chance = Math.min(28, 10 + Math.round(otherPts * 0.25));
    if (isTakenByOther && chance > 0) chance = Math.max(10, chance - 15);
    const accepted = (Math.random() * 100) < chance;

    if (accepted) {
      window.ArcadeAudio.fanfare();
      state.danceDate = targetId;
      if (povId === 'lea') {
        state.love = { ...(state.love || {}), [targetId]: Math.min(100, getLeaLovePoints(targetId) + 8) };
        state.boyLove = { ...(state.boyLove || {}), [targetId]: Math.min(100, getBoyLovePoints(targetId) + 10) };
      }
      let dramaNote = '';
      if (isTakenByOther) {
        const res = checkBoyCheatingBreakup(targetId, povId, 'date');
        if (res && res.dramaMsg) dramaNote = `<br>${res.dramaMsg}`;
      }
      saveState();
      showGossipToast('✨ DANCE DATE!', `${targetShort} said YES to the Opal Moon Dance!`);
      if (fromModal) {
        renderLoveChart();
        if (els.askoutBanner) {
          els.askoutBanner.innerHTML = `<strong>✨ ${targetChar.name} said YES to the Opal Moon Dance!</strong><br>“Are you kidding, ${povShort}?! I’d LOVE to go to the dance with you!”${dramaNote}`;
          els.askoutBanner.className = 'askout-banner success';
          els.askoutBanner.classList.remove('hidden');
        }
      }
    } else {
      window.ArcadeAudio.click();
      saveState();
      if (fromModal) {
        renderLoveChart();
        if (els.askoutBanner) {
          els.askoutBanner.textContent = `${targetShort} blushes awkwardly: “Uh, maybe let’s see how things go before the dance, ${povShort}?” (Chance was ${chance}%)`;
          els.askoutBanner.className = 'askout-banner';
          els.askoutBanner.classList.remove('hidden');
        }
      }
    }
  }

  function handlePovBreakUp(povId, targetId, silent = false) {
    if (povId === 'lea') {
      handleBreakUp(targetId, silent);
      return;
    }
    const targetChar = window.CHARACTERS[targetId];
    const targetShort = targetChar ? targetChar.name.split(' ')[0] : targetId;
    if (targetId === 'lea' && state.dating === povId) {
      state.dating = null;
      state.leaRel = { ...(state.leaRel || {}), [povId]: 'wary' };
      state.boyRel = { ...(state.boyRel || {}), [povId]: 'wary' };
    } else {
      if (state.otherDating) {
        const nextOther = { ...state.otherDating };
        for (const [k, v] of Object.entries(nextOther)) {
          if ((k === povId && v && v.partnerId === targetId) || (k === targetId && v && v.partnerId === povId)) {
            delete nextOther[k];
          }
        }
        state.otherDating = nextOther;
      }
      if (state.pairOverrides) {
        const nextOv = { ...state.pairOverrides };
        delete nextOv[`${povId}|${targetId}`];
        delete nextOv[`${targetId}|${povId}`];
        state.pairOverrides = nextOv;
      }
    }
    saveState();
    if (!silent) {
      window.ArcadeAudio.click();
      if (window.PersonalitySystem) {
        window.PersonalitySystem.adjustPoints(povId, { loyalty: -1, compassion: -1 }, `Broke up with ${targetShort}`);
      }
      renderLoveChart();
      if (els.askoutBanner) {
        els.askoutBanner.textContent = `💔 You and ${targetShort} broke up. Things feel a little quiet between you two right now.`;
        els.askoutBanner.className = 'askout-banner';
        els.askoutBanner.classList.remove('hidden');
      }
    }
  }

  function renderLoveChart(force = false) {
    if (!els.loveChartList) return;
    if (!force && (!els.birdModal || !els.birdModal.open || activeBirdTab !== 'love')) {
      birdTabDirty.love = true;
      return;
    }
    birdTabDirty.love = false;

    // Handle "🔍 Any Two" pair lookup tab
    if (els.pairLookupPanel) {
      const isPairMode = activeRelFilter === 'pair';
      els.pairLookupPanel.classList.toggle('hidden', !isPairMode);
      if (isPairMode) {
        populatePairDatalist();
        els.loveChartList.innerHTML = '';
        if (els.linnetCouplesBox) els.linnetCouplesBox.classList.add('hidden');
        renderPairLookup();
        return;
      }
    }

    const povId = getActivePovId();
    const isLeaPov = povId === 'lea';
    const povChar = window.CHARACTERS[povId] || window.CHARACTERS.lea;
    const povShort = povChar ? povChar.name.split(' ')[0] : 'Lea';
    const povPerson = { id: povId, name: povChar ? povChar.name : 'Lea Tersen', shortName: povShort };

    const cats = (window.ROMANCE_DATA && window.ROMANCE_DATA.categories) || {};
    let rosterList;
    if (isLeaPov) {
      rosterList = [...((window.ROMANCE_DATA && window.ROMANCE_DATA.coreRoster) || ['torrence', 'birkz', 'weliem', 'ylera', 'iezen', 'lezel', 'colper', 'jezzy'])];
      if (state.met && state.met.includes('kaelen') && !rosterList.includes('kaelen')) rosterList.splice(3, 0, 'kaelen');
      if (state.met && state.met.includes('dorian') && !rosterList.includes('dorian')) rosterList.splice(3, 0, 'dorian');
    } else {
      const basePeers = ['lea', 'torrence', 'birkz', 'weliem', 'ylera', 'iezen'].filter((id) => id !== povId);
      const povFamily = (povId === 'torrence' || povId === 'ylera') ? ['niesea'] : [];
      rosterList = [...basePeers, ...povFamily];
    }

    const getCategoryForPov = (id) => {
      if (!isLeaPov) {
        if ((povId === 'torrence' && (id === 'ylera' || id === 'niesea')) ||
            (povId === 'ylera' && (id === 'torrence' || id === 'niesea'))) {
          return 'family';
        }
        if (id === 'lea' || id === 'ylera' || id === 'iezen') return 'girl';
        if (id === 'torrence' || id === 'birkz' || id === 'weliem') return 'boy';
      }
      const c = window.CHARACTERS[id];
      return cats[id] || (c && (c.isLoveInterest || c.gender === 'boy') ? 'boy' : c && c.gender === 'girl' ? 'girl' : 'family');
    };

    const metEveryone = rosterList
      .filter((id) => (isLeaPov ? state.met.includes(id) : true) && window.CHARACTERS[id])
      .map((id) => {
        const c = window.CHARACTERS[id];
        const category = getCategoryForPov(id);
        const otherPerson = { id, name: c.name, shortName: c.name.split(' ')[0] };
        let povPts, otherPts, povRelKey, otherRelKey, thought, isDating;
        if (isLeaPov) {
          povPts = getLeaLovePoints(id);
          otherPts = getBoyLovePoints(id);
          povRelKey = getLeaRelType(id);
          otherRelKey = getBoyRelType(id);
          isDating = state.dating === id;
          thought = getBoyThought(id, otherRelKey);
        } else {
          const pair = getPairRelationship(povPerson, otherPerson);
          povPts = pair.aToB.score;
          otherPts = pair.bToA.score;
          povRelKey = pair.aToB.rel;
          otherRelKey = pair.bToA.rel;
          isDating = Boolean(pair.isDatingEachOther);
          thought = pair.bToA.thought || `“I’m glad to know ${povShort}.”`;
        }
        return {
          id,
          char: c,
          category,
          leaPts: povPts,
          otherPts,
          povRelKey,
          otherRelKey,
          thought,
          isDating,
          isBoy: category === 'boy',
        };
      });

    const metBoys = metEveryone
      .filter((e) => e.category === 'boy')
      .sort((a, b) => (b.isDating ? 1 : 0) - (a.isDating ? 1 : 0) || b.leaPts - a.leaPts);
    const metGirls = metEveryone
      .filter((e) => e.category === 'girl')
      .sort((a, b) => (b.isDating ? 1 : 0) - (a.isDating ? 1 : 0) || b.leaPts - a.leaPts);
    const metFamily = metEveryone
      .filter((e) => e.category === 'family')
      .sort((a, b) => b.otherPts - a.otherPts);

    els.loveChartList.innerHTML = '';
    if (metEveryone.length === 0) {
      if (els.loveChartSummary) {
        els.loveChartSummary.textContent = `Main characters ${povShort} meets will appear here automatically!`;
      }
      return;
    }

    const maxLeaBoyPts = metBoys.length ? Math.max(...metBoys.map((b) => b.leaPts)) : 0;
    const datingEntry = metEveryone.find((e) => e.isDating);
    const activeRomLbl = ROMANCE_LEVEL_LABELS[getRomanceLevel()] || `${getRomanceLevel()}/10`;
    if (els.loveChartSummary) {
      if (datingEntry) {
        els.loveChartSummary.textContent = `♥ ${povShort} is currently dating ${datingEntry.char.name}! • Romance: ${activeRomLbl}`;
      } else {
        els.loveChartSummary.textContent = `${povShort}’s Relationships — ${metEveryone.length} characters • Romance: ${activeRomLbl}`;
      }
    }

    // Keep Opal Moon Dance / Couples Around Linnet box hidden so Relationships stays clean and subtle
    if (els.linnetCouplesBox) {
      els.linnetCouplesBox.innerHTML = '';
      els.linnetCouplesBox.classList.add('hidden');
    }

    const isBoyPov = isBoyCharacter(povId);
    const povCurrentPartner = getPovDatingTargetId(povId);
    const scaleMax = 100;
    const renderCard = (entry) => {
      const leaRelKey = entry.povRelKey;
      const otherRelKey = entry.otherRelKey;
      const leaLabel = REL_LABELS[leaRelKey] || 'Just Met';
      const otherLabel = REL_LABELS[otherRelKey] || 'Just Met';
      const leaPct = Math.min(100, Math.round((Math.max(0, entry.leaPts) / scaleMax) * 100));
      const otherPct = Math.min(100, Math.round((Math.max(0, entry.otherPts) / scaleMax) * 100));
      const otherCouple = entry.isBoy ? getOtherDating(entry.id) : null;
      const girlCouple = !entry.isBoy ? getGirlPartnerBoy(entry.id) : null;
      // Also check if Lea is dating another boy when playing a non-Lea POV!
      const leaOtherBf = (!isLeaPov && entry.id === 'lea' && state.dating && state.dating !== povId && window.CHARACTERS[state.dating])
        ? { partnerId: state.dating, partnerName: window.CHARACTERS[state.dating].name, shortName: window.CHARACTERS[state.dating].name.split(' ')[0] }
        : null;
      const takenByOther = (otherCouple && otherCouple.partnerId !== povId)
        ? otherCouple
        : (girlCouple && girlCouple.boyId !== povId)
          ? { partnerId: girlCouple.boyId, partnerName: (window.CHARACTERS[girlCouple.boyId] && window.CHARACTERS[girlCouple.boyId].name) || girlCouple.boyShort, shortName: girlCouple.boyShort }
          : leaOtherBf;

      let thought = entry.thought;
      if (isLeaPov) {
        if (otherCouple) {
          const spec = getCoupleSpec(entry.id, otherCouple.partnerId);
          if (spec && spec.boyThought) thought = spec.boyThought;
        } else if (girlCouple) {
          const spec = getCoupleSpec(girlCouple.boyId, entry.id);
          if (spec && spec.girlThought) thought = spec.girlThought;
        }
      }
      const isRomanticTarget = isCrushTargetAllowed(povId, entry.id);
      const isLeader = isRomanticTarget && (entry.isDating || (maxLeaBoyPts > 0 && entry.leaPts === maxLeaBoyPts));
      if (window.PersonalitySystem && window.PersonalitySystem.getPersonalityThoughtOverride) {
        const pThought = window.PersonalitySystem.getPersonalityThoughtOverride(povId, entry.id, entry.isDating);
        if (pThought) thought = pThought;
      }
      const persRowHtml = (window.PersonalitySystem && window.PersonalitySystem.renderLoveCardPersonalityRow)
        ? window.PersonalitySystem.renderLoveCardPersonalityRow(entry.id, povId)
        : '';

      const isDanceDate = state.danceDate === entry.id;
      let extraPillHtml = '';
      if (isDanceDate) {
        extraPillHtml += `<span class="taken-pill" style="background:rgba(236,72,153,0.28);border-color:#f9a8d4;color:#fdf2f8;">✨ Dance Date</span>`;
      }
      const isSecretDate = Boolean(isLeaPov && state.secretDating === entry.id);
      if (isSecretDate) {
        extraPillHtml += `<span class="taken-pill" style="background:linear-gradient(135deg,#7c3aed,#ec4899);">🤫 Secret Date</span>`;
      }
      if (takenByOther) {
        extraPillHtml += `<span class="taken-pill">💞 Dating ${takenByOther.shortName}</span>`;
      } else if (isLeaPov && entry.isBoy && !entry.isDating && state.exes && state.exes[entry.id]) {
        extraPillHtml += `<span class="rel-pill rel-wary">💔 Ex</span>`;
      }

      const canMend = leaRelKey === 'enemy' || otherRelKey === 'enemy' || leaRelKey === 'wary' || otherRelKey === 'wary' || Boolean(isLeaPov && state.exes && state.exes[entry.id] && !entry.isDating);
      let footerHtml = '';
      const curRomCard = getRomanceLevel();
      if (isRomanticTarget && curRomCard > 0) {
        const acceptChance = getAskOutAcceptChance(entry.leaPts, entry.otherPts, leaRelKey, otherRelKey, povId, entry.id);
        const askCooling = isAskOutOnCooldown(povId, entry.id);
        const dateCooling = isDateOnCooldown(povId, entry.id);
        const canAskOut = curRomCard >= 3;
        const famPun = (state.family && state.family.punishments) || {};
        const isGroundedNow = (famPun.grounded || 0) > 0;
        const hasCurfewNow = (famPun.curfew || 0) > 0;
        const canGoOnDate = curRomCard >= 4;
        const canAskDance = getCurrentChapterNum() >= 2 && !isDanceDate && curRomCard >= 3;
        const canSecretDate = !hasCurfewNow && curRomCard >= 8 && isLeaPov && Boolean(state.dating) && state.dating !== entry.id && !state.secretDating && !takenByOther && !askCooling;
        footerHtml = `
          <div class="love-card-footer">
            ${canMend ? (state.mendCooldownCh && state.mendCooldownCh[`${povId}|${entry.id}`] === getCurrentChapterNum() ? `<button type="button" class="askout-btn" disabled>Mend Next Chapter</button>` : `<button type="button" class="askout-btn" data-mend-rel="${entry.id}">Mend Friendship</button>`) : ''}
            <span class="askout-chance">
              ${curRomCard === 0
                ? 'Friends'
                : (isCrushRel(entry.leaRel) || isCrushRel(entry.boyRel)
                  ? 'Subtle crush'
                  : 'Getting to know each other')}
            </span>
          </div>
          ${entry.isDating ? `
            <div class="couple-style-row" style="display:flex;flex-wrap:wrap;gap:4px;margin-top:6px;">
              ${Object.entries(COUPLE_STYLES).map(([k, info]) => `
                <button type="button" class="rel-filter-btn${state.coupleStyle === k ? ' active' : ''}" data-couple-style="${k}" title="${info.desc}" style="font-size:10px;padding:3px 8px;">${info.label}</button>
              `).join('')}
            </div>
          ` : ''}
        `;
      } else if (canMend) {
        footerHtml = `
          <div class="love-card-footer">
            <button type="button" class="askout-btn" data-mend-rel="${entry.id}" style="background:linear-gradient(135deg,#0ea5e9,#10b981);border-color:#6ee7b7;">🤝 MEND RELATIONSHIP</button>
            <span class="askout-chance">Talk things out &amp; make up!</span>
          </div>
        `;
      }

      const card = document.createElement('div');
      card.className = isLeader ? 'love-card is-leader' : 'love-card';
      card.innerHTML = `
        <img class="love-avatar" src="${entry.char.img}" alt="${entry.char.name}">
        <div class="love-info">
          <div class="love-top-row">
            <span class="love-name">${entry.char.name}</span>
            <div class="love-top-pills">
              ${extraPillHtml}
              <span class="rel-pill rel-${leaRelKey}">${leaLabel}</span>
            </div>
          </div>

          <div class="love-meter-row">
            <span>${povShort}’s feelings</span>
            <strong>${leaLabel} (${entry.leaPts}/100)</strong>
          </div>
          <div class="love-bar-track rel-${leaRelKey}"><div class="love-bar-fill rel-${leaRelKey}" style="width:${leaPct}%"></div></div>

          <div class="love-meter-row">
            <span>${entry.char.name.split(' ')[0]}’s feelings for ${povShort}</span>
            <strong>${otherLabel} (${entry.otherPts}/100)</strong>
          </div>
          <div class="love-bar-track rel-${otherRelKey}"><div class="love-bar-fill rel-${otherRelKey}" style="width:${otherPct}%"></div></div>

          ${persRowHtml}
          <div class="boy-thought-bubble">${thought}</div>
          ${footerHtml}
        </div>
      `;

      const askBtn = card.querySelector('[data-askout]');
      if (askBtn) askBtn.addEventListener('click', () => handlePovAskOut(povId, entry.id));
      const secretAskBtn = card.querySelector('[data-secret-askout]');
      if (secretAskBtn) secretAskBtn.addEventListener('click', () => handleSecretAskOut(entry.id));
      const endSecretBtn = card.querySelector('[data-end-secret]');
      if (endSecretBtn) {
        endSecretBtn.addEventListener('click', () => {
          window.ArcadeAudio.click();
          state.secretDating = null;
          state.doubleDateRisk = 0;
          state.leaRel = { ...(state.leaRel || {}), [entry.id]: 'friend' };
          state.boyRel = { ...(state.boyRel || {}), [entry.id]: 'wary' };
          state.boyLove = { ...(state.boyLove || {}), [entry.id]: Math.max(0, getBoyLovePoints(entry.id) - 10) };
          if (els.askoutBanner) {
            els.askoutBanner.innerHTML = `<strong>💔 You quietly ended your secret relationship with ${entry.char.name}.</strong>`;
            els.askoutBanner.classList.remove('hidden');
          }
          saveState();
          renderLoveChart();
        });
      }
      const answerYesBtn = card.querySelector('[data-answer-yes]');
      if (answerYesBtn) {
        answerYesBtn.addEventListener('click', () => {
          window.ArcadeAudio.fanfare();
          state.thinkingAbout[entry.id] = false;
          state.dating = entry.id;
          state.leaRel = { ...(state.leaRel || {}), [entry.id]: 'dating' };
          state.boyRel = { ...(state.boyRel || {}), [entry.id]: 'dating' };
          state.mood = 'in_love';
          updateHud();
          saveState();
          renderLoveChart();
        });
      }
      const breakupBtn = card.querySelector('[data-breakup]');
      if (breakupBtn) breakupBtn.addEventListener('click', () => handlePovBreakUp(povId, entry.id));
      const askDanceBtn = card.querySelector('[data-ask-dance]');
      if (askDanceBtn) askDanceBtn.addEventListener('click', () => handleAskToDance(povId, entry.id, true));
      const mendBtn = card.querySelector('[data-mend-rel]');
      if (mendBtn) {
        mendBtn.addEventListener('click', () => {
          if (els.birdModal && els.birdModal.open) els.birdModal.close();
          if (window.SchoolDance && window.SchoolDance.launchMendConversation) {
            window.SchoolDance.launchMendConversation(entry.id);
          }
        });
      }
      const dateBtn = card.querySelector('[data-go-date]');
      if (dateBtn) {
        dateBtn.addEventListener('click', () => {
          if (window.CrushDateSystem) {
            const ok = window.CrushDateSystem.requestDate(entry.id, true);
            if (ok && els.birdModal && els.birdModal.open) els.birdModal.close();
          }
        });
      }
      card.querySelectorAll('[data-couple-style]').forEach((csBtn) => {
        csBtn.addEventListener('click', () => {
          window.ArcadeAudio.click();
          state.coupleStyle = csBtn.dataset.coupleStyle;
          saveState();
          renderLoveChart();
        });
      });

      els.loveChartList.appendChild(card);
    };

    const boyFilterBtn = document.querySelector('.rel-filter-btn[data-rel-filter="boy"]');
    const girlFilterBtn = document.querySelector('.rel-filter-btn[data-rel-filter="girl"]');
    if (boyFilterBtn) boyFilterBtn.textContent = isBoyPov ? '✦ Boys' : '♥ Boys';
    if (girlFilterBtn) girlFilterBtn.textContent = isBoyPov ? '♥ Girls' : '✦ Girls';

    const sections = isBoyPov
      ? [
          { key: 'girl', title: '♥ Girls & Romance', list: metGirls },
          { key: 'boy', title: '✦ Boys & Friends', list: metBoys },
          { key: 'family', title: '✿ Family', list: metFamily },
        ]
      : [
          { key: 'boy', title: '♥ Boys & Romance', list: metBoys },
          { key: 'girl', title: '✦ Girls & Friends', list: metGirls },
          { key: 'family', title: '✿ Family', list: metFamily },
        ];

    let shownCount = 0;
    sections.forEach((sec) => {
      if (activeRelFilter !== 'all' && activeRelFilter !== sec.key) return;
      if (sec.list.length === 0) return;
      const h = document.createElement('h4');
      h.className = 'rel-section-heading';
      h.textContent = `${sec.title} (${sec.list.length})`;
      els.loveChartList.appendChild(h);
      sec.list.forEach(renderCard);
      shownCount += sec.list.length;
    });

    if (shownCount === 0) {
      els.loveChartList.innerHTML = '<p class="panel-intro">No one met in this group yet—keep playing!</p>';
    }
  }

  function selectBirdTab(target) {
    activeBirdTab = target;
    document.querySelectorAll('#bird-modal .bird-tab').forEach((t) => {
      const active = t.dataset.tab === target;
      t.classList.toggle('active', active);
      t.setAttribute('aria-selected', String(active));
    });
    document.querySelectorAll('#bird-modal .bird-panel').forEach((panel) => {
      const active = panel.id === `tab-${target}`;
      panel.classList.toggle('active', active);
      panel.hidden = !active;
    });
    if (birdTabDirty[target]) {
      renderBirdTab(target);
    }
  }

  function openBirdModal(initialTab = null) {
    window.ArcadeAudio.click();
    const targetTab = initialTab || activeBirdTab;
    markAllBirdTabsDirty();
    if (!els.birdModal.open) els.birdModal.showModal();
    selectBirdTab(targetTab);
  }

  // --- Mood Mirror Modal ---
  function buildMoodMirror() {
    els.moodButtonsGrid.innerHTML = '';
    Object.entries(window.LEA_MOODS).forEach(([key, mood]) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mood-pick-btn';
      btn.dataset.mood = key;
      btn.innerHTML = `<span class="mood-dot" style="background:${mood.hex}"></span>${mood.label} (${mood.colorName})`;
      btn.addEventListener('click', () => {
        window.ArcadeAudio.bubble();
        selectMirrorMood(key);
      });
      els.moodButtonsGrid.appendChild(btn);
    });
    selectMirrorMood(state.mood);
  }

  function selectMirrorMood(moodKey) {
    const resolvedKey = window.LEA_MOODS[moodKey] ? moodKey : 'happy';
    const mood = window.LEA_MOODS[resolvedKey];
    applyMoodToRig(els.mirrorLeaRig, resolvedKey);
    els.mirrorCaption.textContent = `${mood.label.toUpperCase()} — ${mood.colorName}`;
    els.moodButtonsGrid.querySelectorAll('.mood-pick-btn').forEach((b) => {
      const isActive = b.dataset.mood === resolvedKey;
      b.classList.toggle('active', isActive);
      b.setAttribute('aria-pressed', String(isActive));
    });
  }

  function openMoodModal() {
    window.ArcadeAudio.click();
    selectMirrorMood(state.mood);
    if (!els.moodModal.open) els.moodModal.showModal();
  }

  // --- Start / Continue ---
  function syncCanonLeaRelationshipsForChapter(chapterNum) {
    const ch = Number(chapterNum) || 1;
    if ((state.canonSyncedCh || 0) >= ch) return;
    state.canonSyncedCh = ch;
    const curPov = getActivePovId();
    const povTouchedLea = curPov && curPov !== 'lea' && (
      state.love?.[curPov] !== undefined ||
      state.boyLove?.[curPov] !== undefined ||
      Boolean(state.exes && state.exes[curPov])
    );
    state.love = { ...(state.love || {}) };
    state.boyLove = { ...(state.boyLove || {}) };
    state.leaRel = { ...(state.leaRel || {}) };
    state.boyRel = { ...(state.boyRel || {}) };

    const relRank = (r) => ['enemy', 'wary', 'acquaintance', 'friend', 'close_friend', 'best_friend', 'family', 'crush', 'big_crush', 'dating'].indexOf(r);
    const bumpScore = (bag, id, minVal) => {
      if (id === curPov && povTouchedLea) return;
      if ((bag[id] || 0) < minVal) bag[id] = minVal;
    };
    const bumpRel = (bag, id, minRel) => {
      if (id === curPov && povTouchedLea) return;
      if (!bag[id] || relRank(minRel) > relRank(bag[id])) bag[id] = minRel;
    };

    if (ch >= 1) {
      bumpScore(state.love, 'ylera', 16);
      bumpScore(state.boyLove, 'ylera', 20);
      bumpRel(state.leaRel, 'ylera', 'friend');
      bumpRel(state.boyRel, 'ylera', 'friend');
    }
    if (ch >= 2) {
      // Lea gets an instant crush on Torrence the moment she meets him!
      bumpScore(state.love, 'torrence', 18);
      bumpScore(state.boyLove, 'torrence', 7);
      bumpRel(state.leaRel, 'torrence', 'crush');
      bumpRel(state.boyRel, 'torrence', 'acquaintance');
      bumpScore(state.love, 'birkz', 14);
      bumpScore(state.boyLove, 'birkz', 16);
      bumpRel(state.leaRel, 'birkz', 'friend');
      bumpRel(state.boyRel, 'birkz', 'friend');
    }
    if (ch >= 3) {
      bumpScore(state.love, 'torrence', 32);
      bumpScore(state.boyLove, 'torrence', 16);
      bumpRel(state.leaRel, 'torrence', 'big_crush');
      bumpRel(state.boyRel, 'torrence', 'close_friend');
      bumpScore(state.love, 'birkz', 24);
      bumpScore(state.boyLove, 'birkz', 28);
      bumpRel(state.leaRel, 'birkz', 'crush');
      bumpRel(state.boyRel, 'birkz', 'crush');
      bumpScore(state.love, 'ylera', 32);
      bumpScore(state.boyLove, 'ylera', 36);
      bumpRel(state.leaRel, 'ylera', 'close_friend');
      bumpRel(state.boyRel, 'ylera', 'close_friend');
    }
    if (ch >= 4) {
      bumpScore(state.love, 'torrence', 42);
      bumpScore(state.boyLove, 'torrence', 22);
      bumpScore(state.love, 'birkz', 30);
      bumpScore(state.boyLove, 'birkz', 34);
    }
    if (ch >= 5) {
      bumpScore(state.love, 'torrence', 52);
      bumpScore(state.boyLove, 'torrence', 32);
      bumpRel(state.boyRel, 'torrence', 'crush');
      bumpScore(state.love, 'weliem', 22);
      bumpScore(state.boyLove, 'weliem', 24);
      bumpRel(state.leaRel, 'weliem', 'close_friend');
      bumpRel(state.boyRel, 'weliem', 'close_friend');
    }
    if (ch >= 6) {
      bumpScore(state.love, 'torrence', 60);
      bumpScore(state.boyLove, 'torrence', 38);
      bumpScore(state.love, 'birkz', 38);
      bumpScore(state.boyLove, 'birkz', 42);
      bumpScore(state.love, 'weliem', 30);
      bumpScore(state.boyLove, 'weliem', 32);
      bumpScore(state.love, 'ylera', 48);
      bumpScore(state.boyLove, 'ylera', 52);
      bumpRel(state.leaRel, 'ylera', 'best_friend');
      bumpRel(state.boyRel, 'ylera', 'best_friend');
    }

    // Naturally spark background couples around Linnet in Ch 4+ for non-Lea POVs!
    const activePov = getActivePovId();
    if (ch >= 4 && activePov !== 'lea') {
      state.otherDating = { ...(state.otherDating || {}) };
      const povPartner = getPovDatingTargetId(activePov);
      const busy = new Set([activePov, povPartner].filter(Boolean));
      if (state.dating) { busy.add(state.dating); busy.add('lea'); }
      for (const [bId, info] of Object.entries(state.otherDating)) {
        if (info) { busy.add(bId); busy.add(info.partnerId); }
      }
      const candidates = [
        { boy: 'birkz', girl: 'ylera', girlName: 'Ylera Ioe', girlShort: 'Ylera' },
        { boy: 'weliem', girl: 'iezen', girlName: 'Iezen Kushinatura', girlShort: 'Iezen' },
        { boy: 'torrence', girl: 'iezen', girlName: 'Iezen Kushinatura', girlShort: 'Iezen' },
      ];
      if (Object.keys(state.otherDating).length === 0) {
        for (const cand of candidates) {
          if (!busy.has(cand.boy) && !busy.has(cand.girl)) {
            state.otherDating[cand.boy] = {
              partnerId: cand.girl,
              partnerName: cand.girlName,
              shortName: cand.girlShort,
            };
            busy.add(cand.boy);
            busy.add(cand.girl);
            break;
          }
        }
      }
    }
  }

  function getPreservedRelationshipFields() {
    const src = (state && (
      Object.keys(state.love || {}).length > 0 ||
      Object.keys(state.boyLove || {}).length > 0 ||
      Object.keys(state.pairOverrides || {}).length > 0 ||
      state.dating || state.secretDating || state.danceDate || state.personality
    )) ? state : (loadSavedState() || null);
    if (!src) return {};
    return {
      love: { ...(src.love || {}) },
      boyLove: { ...(src.boyLove || {}) },
      leaRel: { ...(src.leaRel || {}) },
      boyRel: { ...(src.boyRel || {}) },
      dating: src.dating ?? null,
      secretDating: src.secretDating ?? null,
      datingTension: src.datingTension || 0,
      doubleDateRisk: src.doubleDateRisk || 0,
      coupleStyle: src.coupleStyle ?? null,
      otherDating: { ...(src.otherDating || {}) },
      pairOverrides: { ...(src.pairOverrides || {}) },
      exes: { ...(src.exes || {}) },
      exApologized: { ...(src.exApologized || {}) },
      cheatingEnemies: { ...(src.cheatingEnemies || {}) },
      firstKissed: { ...(src.firstKissed || {}) },
      danceDate: src.danceDate ?? null,
      relPeaks: { ...(src.relPeaks || {}) },
      personality: src.personality ? JSON.parse(JSON.stringify(src.personality)) : null,
    };
  }

  async function startSelectedCharacterStory(chapterNum = 1) {
    const selected = window.WardrobeSystem ? window.WardrobeSystem.getSelectedChar() : 'lea';
    window.ArcadeAudio.click();
    if (window.ScriptLoader) {
      await Promise.all([
        window.ScriptLoader.ensureGameplayModules(),
        selected !== 'lea' ? window.ScriptLoader.ensurePov(selected) : Promise.resolve(),
      ]);
    }
    if (selected !== 'lea') {
      let targetNode = null;
      if (chapterNum === 1 && window.POV_START_NODES && window.POV_START_NODES[selected]) {
        targetNode = window.POV_START_NODES[selected];
      } else {
        for (const [id, node] of Object.entries(window.STORY_CH1)) {
          if (node && node.pov === selected && node.chapter === chapterNum) {
            targetNode = id;
            break;
          }
        }
        if (!targetNode && window.POV_START_NODES) targetNode = window.POV_START_NODES[selected];
      }
      if (targetNode && window.STORY_CH1[targetNode]) {
        const preservedRelPov = getPreservedRelationshipFields();
        state = {
          ...defaultState(),
          ...preservedRelPov,
          nodeId: targetNode,
          mood: 'happy',
          score: 1000,
          school: 'Linnet',
          opalUnlocked: true,
          pendingBreakupParentEx: null,
          met: ['lea', 'lezel', 'colper', 'niesea', 'ylera', 'torrence', 'birkz', 'iezen', 'weliem', 'prof_rockus', 'prof_sympor', 'coach_semenaia', 'doctor_leazi'],
        };
        syncCanonLeaRelationshipsForChapter((window.STORY_CH1[targetNode] && window.STORY_CH1[targetNode].chapter) || chapterNum);
        if (window.CYOAMechanics) {
          window.CYOAMechanics.clearUndoStack();
          window.CYOAMechanics.seedInventoryForChapter(Math.max(2, chapterNum));
        }
        saveState();
        els.titleOverlay.classList.add('hidden');
        goToNode(targetNode, { skipUndoPush: true });
        return;
      }
    }
    const preservedRelCh1 = getPreservedRelationshipFields();
    state = { ...defaultState(), ...preservedRelCh1 };
    if (window.CYOAMechanics) {
      window.CYOAMechanics.clearUndoStack();
      window.CYOAMechanics.seedInventoryForChapter(1);
    }
    saveState();
    els.titleOverlay.classList.add('hidden');
    goToNode('start', { skipUndoPush: true });
  }

  function startNewGame() {
    startSelectedCharacterStory(1);
  }

  function seedPostMeetTorrenceState(base) {
    return {
      ...base,
      love: { torrence: 8, ...(base.love || {}) },
      boyLove: { torrence: 6, ...(base.boyLove || {}) },
      leaRel: { torrence: 'friend', ...(base.leaRel || {}) },
      boyRel: { torrence: 'friend', ...(base.boyRel || {}) },
    };
  }

  const BASE_CH1_ACHIEVEMENTS = [
    'coming_to_nature', 'becoming_natural', 'power_1', 'power_2',
    'power_3', 'becoming_tidal', 'becoming_elemental', 'unsurpassed_score',
  ];
  const BASE_CH1_MET = [
    'lea', 'marza', 'dawen', 'lezel', 'colper', 'inde',
    'lotus_hamphley', 'lotus_depaitiea', 'lotus_gienza', 'lotus_rokunze', 'lotus_merabel', 'niesea', 'ylera',
  ];
  const BASE_CH1_LOCS = ['normal_home', 'tersen_mansion', 'bloom', 'inde_hall', 'testing', 'plaza', 'bedroom', 'mist_house'];

  const CHAPTER_SEEDS = {
    2: { nodeId: 'ch2_start', mood: 'nervous', seedTorrence: false, extraMet: [], extraLocs: [] },
    3: { nodeId: 'ch3_start', mood: 'nervous', seedTorrence: true, extraMet: ['torrence', 'birkz', 'iezen', 'prof_carlevity', 'coach_semenaia', 'doctor_leazi'], extraLocs: ['linnet_hall', 'energincia', 'synergy_gym', 'infirmary'] },
    4: { nodeId: 'ch4_start', mood: 'relaxed', seedTorrence: true, extraMet: ['torrence', 'birkz', 'iezen', 'prof_carlevity', 'coach_semenaia', 'doctor_leazi', 'prof_rockus', 'prof_sympor', 'prof_zain'], extraLocs: ['linnet_hall', 'energincia', 'synergy_gym', 'infirmary', 'lunchroom', 'tidal_study', 'bubbling_study', 'elemental_study', 'woods_clearing'] },
    5: { nodeId: 'ch5_start', mood: 'surprised', seedTorrence: true, extraMet: ['torrence', 'birkz', 'iezen', 'prof_carlevity', 'coach_semenaia', 'doctor_leazi', 'prof_rockus', 'prof_sympor', 'prof_zain'], extraLocs: ['linnet_hall', 'energincia', 'synergy_gym', 'infirmary', 'lunchroom', 'tidal_study', 'bubbling_study', 'elemental_study', 'woods_clearing', 'bedroom_evening'] },
    6: { nodeId: 'ch6_start', mood: 'nervous', seedTorrence: true, extraMet: ['torrence', 'birkz', 'iezen', 'weliem', 'prof_carlevity', 'coach_semenaia', 'doctor_leazi', 'prof_rockus', 'prof_sympor', 'prof_zain'], extraLocs: ['linnet_hall', 'energincia', 'synergy_gym', 'infirmary', 'lunchroom', 'tidal_study', 'bubbling_study', 'elemental_study', 'woods_clearing', 'bedroom_evening', 'bloom_tea'] },
    7: { nodeId: 'ch7_start', mood: 'nervous', seedTorrence: true, extraMet: ['torrence', 'birkz', 'iezen', 'weliem', 'prof_carlevity', 'coach_semenaia', 'doctor_leazi', 'prof_rockus', 'prof_sympor', 'prof_zain'], extraLocs: ['linnet_hall', 'energincia', 'synergy_gym', 'infirmary', 'lunchroom', 'tidal_study', 'bubbling_study', 'elemental_study', 'woods_clearing', 'bedroom_evening', 'bloom_tea', 'ch6_bloom_recruit'] },
  };

  async function startChapter(num) {
    const cfg = CHAPTER_SEEDS[num];
    if (!cfg) {
      startNewGame();
      return;
    }
    if (window.WardrobeSystem && window.WardrobeSystem.setSelectedChar) {
      window.WardrobeSystem.setSelectedChar('lea');
    }
    window.ArcadeAudio.click();
    if (window.ScriptLoader) {
      await window.ScriptLoader.ensureGameplayModules();
    }
    const preservedRel = getPreservedRelationshipFields();
    const base = {
      ...defaultState(),
      ...preservedRel,
      nodeId: cfg.nodeId,
      mood: cfg.mood,
      score: 1000,
      school: 'Linnet',
      opalUnlocked: true,
      achievements: [...BASE_CH1_ACHIEVEMENTS],
      met: [...BASE_CH1_MET, ...cfg.extraMet],
      visitedLocations: [...BASE_CH1_LOCS, ...cfg.extraLocs],
    };
    state = cfg.seedTorrence ? seedPostMeetTorrenceState(base) : base;
    if (window.CYOAMechanics) {
      window.CYOAMechanics.clearUndoStack();
      window.CYOAMechanics.seedInventoryForChapter(num);
    }
    saveState();
    els.titleOverlay.classList.add('hidden');
    goToNode(cfg.nodeId, { skipUndoPush: true });
  }

  const startChapter2 = () => startChapter(2);
  const startChapter3 = () => startChapter(3);
  const startChapter4 = () => startChapter(4);
  const startChapter5 = () => startChapter(5);
  const startChapter6 = () => startChapter(6);
  const startChapter7 = () => startChapter(7);

  async function continueSavedGame() {
    const saved = loadSavedState();
    if (!saved) {
      startNewGame();
      return;
    }
    window.ArcadeAudio.click();
    if (window.ScriptLoader) {
      const loadTasks = [window.ScriptLoader.ensureForNode(saved.nodeId)];
      if (saved.povId && saved.povId !== 'lea') {
        loadTasks.push(window.ScriptLoader.ensurePov(saved.povId));
      }
      if (saved.dateReturnNodeId && saved.dateReturnNodeId !== saved.nodeId) {
        loadTasks.push(window.ScriptLoader.ensureForNode(saved.dateReturnNodeId));
      }
      if (saved.lastStoryNodeId && saved.lastStoryNodeId !== saved.nodeId) {
        loadTasks.push(window.ScriptLoader.ensureForNode(saved.lastStoryNodeId));
      }
      await Promise.all(loadTasks);
    }
    let targetNodeId = saved.nodeId;
    let restoreLineIdx = typeof saved.lineIdx === 'number' ? saved.lineIdx : 0;
    if (!window.STORY_CH1[targetNodeId]) {
      restoreLineIdx = 0;
      if (saved.dateReturnNodeId && window.STORY_CH1[saved.dateReturnNodeId]) {
        targetNodeId = saved.dateReturnNodeId;
      } else if (saved.lastStoryNodeId && window.STORY_CH1[saved.lastStoryNodeId]) {
        targetNodeId = saved.lastStoryNodeId;
      } else if (saved.povId && window.POV_START_NODES && window.POV_START_NODES[saved.povId] && window.STORY_CH1[window.POV_START_NODES[saved.povId]]) {
        targetNodeId = window.POV_START_NODES[saved.povId];
      } else {
        targetNodeId = 'start';
      }
    }
    state = saved;
    state.nodeId = targetNodeId;
    const savedNode = window.STORY_CH1[targetNodeId];
    const resolvedPov = (savedNode && savedNode.pov) || saved.povId || 'lea';
    if (window.WardrobeSystem && window.WardrobeSystem.setSelectedChar) {
      window.WardrobeSystem.setSelectedChar(resolvedPov);
    }
    els.titleOverlay.classList.add('hidden');
    goToNode(targetNodeId, { isResume: true, restoreLineIdx });
  }

  // --- Event Listeners ---
  const launchChapterForSelected = (chNum, leaFn) => {
    const selected = window.WardrobeSystem ? window.WardrobeSystem.getSelectedChar() : 'lea';
    if (selected !== 'lea') startSelectedCharacterStory(chNum);
    else leaFn();
  };
  els.btnNewGame.addEventListener('click', startNewGame);
  if (els.btnPlayCh2) els.btnPlayCh2.addEventListener('click', () => launchChapterForSelected(2, startChapter2));
  if (els.btnPlayCh3) els.btnPlayCh3.addEventListener('click', () => launchChapterForSelected(3, startChapter3));
  if (els.btnPlayCh4) els.btnPlayCh4.addEventListener('click', () => launchChapterForSelected(4, startChapter4));
  if (els.btnPlayCh5) els.btnPlayCh5.addEventListener('click', () => launchChapterForSelected(5, startChapter5));
  if (els.btnPlayCh6) els.btnPlayCh6.addEventListener('click', () => launchChapterForSelected(6, startChapter6));
  if (els.btnPlayCh7) els.btnPlayCh7.addEventListener('click', () => launchChapterForSelected(7, startChapter7));
  function showStartPage() {
    if (window.CYOAMechanics) {
      window.CYOAMechanics.stopAutoAndSkip();
      window.CYOAMechanics.cancelTimedChoice();
      window.CYOAMechanics.syncStartPageBookmarksButton();
    }
    document.body.classList.add('on-start-page');
    if (els.titleOverlay) els.titleOverlay.classList.remove('hidden');
  }
  function hideStartPage() {
    document.body.classList.remove('on-start-page');
    if (els.titleOverlay) els.titleOverlay.classList.add('hidden');
  }
  // Sync body.on-start-page automatically whenever #title-overlay visibility changes!
  if (els.titleOverlay && typeof MutationObserver !== 'undefined') {
    new MutationObserver(() => {
      const isHidden = els.titleOverlay.classList.contains('hidden');
      document.body.classList.toggle('on-start-page', !isHidden);
    }).observe(els.titleOverlay, { attributes: true, attributeFilter: ['class'] });
  }

  if (els.btnHome) {
    els.btnHome.addEventListener('click', () => {
      window.ArcadeAudio.click();
      saveState(true);
      syncStartPageProgressUI();
      showStartPage();
    });
  }

  // --- Settings Menu Modal ---
  const settingsModal = document.getElementById('settings-modal');
  const btnSettingsStart = document.getElementById('btn-settings-start');
  const btnSettingsHud = document.getElementById('btn-settings-hud');
  const btnCloseSettings = document.getElementById('btn-close-settings');
  const settingsBtnRomance = document.getElementById('settings-btn-romance');
  const settingsBtnTheme = document.getElementById('settings-btn-theme');
  const settingsBtnSfx = document.getElementById('settings-btn-sfx');
  const settingsBtnCrt = document.getElementById('settings-btn-crt');
  const settingsBtnSide = document.getElementById('settings-btn-side');
  const settingsBtnReset = document.getElementById('settings-btn-reset');
  const settingsSpeedBtns = document.querySelectorAll('#settings-speed-group .settings-speed-btn');

  const settingsRomDesc = document.getElementById('settings-romance-desc');

  function syncSettingsUI() {
    const curRom = getRomanceLevel();
    const romOn = curRom > 0;
    if (settingsBtnRomance) {
      settingsBtnRomance.textContent = romOn ? 'ON' : 'OFF';
      settingsBtnRomance.setAttribute('aria-pressed', String(romOn));
      settingsBtnRomance.classList.toggle('is-off', !romOn);
    }
    if (settingsRomDesc) settingsRomDesc.textContent = ROMANCE_LEVEL_DESCS[curRom] || '';
    if (settingsBtnTheme) {
      const isLight = document.documentElement.dataset.theme === 'light';
      settingsBtnTheme.textContent = isLight ? 'LIGHT MODE' : 'DARK MODE';
      settingsBtnTheme.classList.toggle('is-off', !isLight);
    }
    if (settingsBtnSfx) {
      const sfxOn = els.btnSfx ? els.btnSfx.getAttribute('aria-pressed') !== 'false' : true;
      settingsBtnSfx.textContent = sfxOn ? 'ON' : 'OFF';
      settingsBtnSfx.classList.toggle('is-off', !sfxOn);
    }
    if (settingsBtnCrt) {
      const crtOn = els.btnCrt ? els.btnCrt.getAttribute('aria-pressed') === 'true' : false;
      settingsBtnCrt.textContent = crtOn ? 'ON' : 'OFF';
      settingsBtnCrt.classList.toggle('is-off', !crtOn);
    }
    if (settingsBtnSide) {
      settingsBtnSide.textContent = sideScenesEnabled ? 'ON' : 'OFF';
      settingsBtnSide.classList.toggle('is-off', !sideScenesEnabled);
    }
    settingsSpeedBtns.forEach((b) => {
      const isAct = b.dataset.speed === textSpeedMode;
      b.classList.toggle('active', isAct);
      b.setAttribute('aria-checked', String(isAct));
    });
    if (window.CYOAMechanics && window.CYOAMechanics.syncCyoaSettingsUI) {
      window.CYOAMechanics.syncCyoaSettingsUI();
    }
  }

  function openSettingsModal() {
    window.ArcadeAudio.click();
    syncSettingsUI();
    if (settingsModal && !settingsModal.open) settingsModal.showModal();
  }

  if (btnSettingsStart) btnSettingsStart.addEventListener('click', openSettingsModal);
  if (btnSettingsHud) btnSettingsHud.addEventListener('click', openSettingsModal);
  if (btnCloseSettings) btnCloseSettings.addEventListener('click', () => settingsModal && settingsModal.close());
  if (settingsModal) {
    settingsModal.addEventListener('click', (e) => {
      if (e.target === settingsModal) settingsModal.close();
    });
  }
  if (settingsBtnRomance) {
    settingsBtnRomance.addEventListener('click', () => {
      window.ArcadeAudio.click();
      const nextVal = getRomanceLevel() > 0 ? 0 : 2;
      syncRomanceLevelUI(nextVal);
      syncSettingsUI();
      const inActiveGame = els.titleOverlay && els.titleOverlay.classList.contains('hidden');
      if (inActiveGame || hasSavedGame()) saveState();
      renderLoveChart();
      // Live-update current stage artwork, mood & choices if player is mid-scene
      const curNodeNow = state && state.nodeId && window.STORY_CH1 ? window.STORY_CH1[state.nodeId] : null;
      if (curNodeNow && els.titleOverlay && els.titleOverlay.classList.contains('hidden')) {
        state.mood = sanitizeMoodForRomance(curNodeNow.mood || state.mood);
        const vis = resolveStageVisualsForRomance(curNodeNow);
        if (vis.bg && els.stageBg && els.stageBg.getAttribute('src') !== vis.bg) {
          els.stageBg.src = vis.bg;
        }
        renderStageCharacters(vis.stage, curNodeNow.speaker);
        updateHud();
        if (els.choicesList && els.choicesList.children.length > 0 && Array.isArray(curNodeNow.choices) && curNodeNow.choices.length > 0) {
          renderChoices(curNodeNow.choices);
        }
      }
    });
  }
  if (settingsBtnTheme) {
    settingsBtnTheme.addEventListener('click', () => {
      if (els.btnTheme) els.btnTheme.click();
      syncSettingsUI();
    });
  }
  if (settingsBtnSfx) {
    settingsBtnSfx.addEventListener('click', () => {
      if (els.btnSfx) els.btnSfx.click();
      syncSettingsUI();
    });
  }
  if (settingsBtnCrt) {
    settingsBtnCrt.addEventListener('click', () => {
      if (els.btnCrt) els.btnCrt.click();
      syncSettingsUI();
    });
  }
  if (settingsBtnSide) {
    settingsBtnSide.addEventListener('click', () => {
      window.ArcadeAudio.click();
      sideScenesEnabled = !sideScenesEnabled;
      localStorage.setItem(SIDE_SCENES_KEY, sideScenesEnabled ? 'on' : 'off');
      syncSettingsUI();
    });
  }
  settingsSpeedBtns.forEach((b) => {
    b.addEventListener('click', () => {
      window.ArcadeAudio.click();
      textSpeedMode = b.dataset.speed || 'normal';
      localStorage.setItem(TEXT_SPEED_KEY, textSpeedMode);
      syncSettingsUI();
    });
  });
  syncSettingsUI();
  function clearAllCustomCharsInMemory() {
    let list = [];
    try {
      const raw = localStorage.getItem(CUSTOM_CHARS_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      if (Array.isArray(parsed)) list = parsed;
    } catch (_) {}
    const customIds = new Set(list.map((cc) => cc && cc.id).filter(Boolean));
    if (window.CHARACTERS) {
      Object.keys(window.CHARACTERS).forEach((id) => {
        if (window.CHARACTERS[id] && window.CHARACTERS[id].isCustom) customIds.add(id);
      });
    }
    customIds.forEach((cid) => {
      if (window.CHARACTERS) {
        delete window.CHARACTERS[cid];
        delete window.CHARACTERS[`cc_mom_${cid}`];
        delete window.CHARACTERS[`cc_dad_${cid}`];
      }
      if (window.POV_START_NODES) delete window.POV_START_NODES[cid];
      if (window.POV_POWER_PILLS) delete window.POV_POWER_PILLS[cid];
      if (window.STORY_CH1) {
        const pfx = `cpov_${cid}_`;
        Object.keys(window.STORY_CH1).forEach((k) => {
          if (k.startsWith(pfx)) delete window.STORY_CH1[k];
        });
      }
      if (window.ROMANCE_DATA && window.ROMANCE_DATA.coreRoster) {
        window.ROMANCE_DATA.coreRoster = window.ROMANCE_DATA.coreRoster.filter((x) => x !== cid);
      }
      if (window.ROMANCE_DATA && window.ROMANCE_DATA.categories) {
        delete window.ROMANCE_DATA.categories[cid];
      }
      if (state && Array.isArray(state.met)) {
        state.met = state.met.filter((x) => x !== cid);
      }
      if (state) {
        if (state.dating === cid) { state.dating = null; state.datingTension = 0; }
        if (state.secretDating === cid) state.secretDating = null;
        if (state.danceDate === cid) state.danceDate = null;
        if (state.povId === cid) state.povId = 'lea';
        if (typeof state.nodeId === 'string' && state.nodeId.startsWith(`cpov_${cid}_`)) {
          state.nodeId = 'start';
          state.chapter = 1;
        }
        ['love', 'boyLove', 'leaRel', 'boyRel', 'exes', 'otherDating', 'boyThinking', 'thinkingAbout'].forEach((mapKey) => {
          if (state[mapKey] && typeof state[mapKey] === 'object') {
            delete state[mapKey][cid];
          }
        });
        if (state.otherDating && typeof state.otherDating === 'object') {
          Object.keys(state.otherDating).forEach((k) => {
            if (state.otherDating[k] && state.otherDating[k].partnerId === cid) delete state.otherDating[k];
          });
        }
        if (state.pairOverrides && typeof state.pairOverrides === 'object') {
          Object.keys(state.pairOverrides).forEach((k) => {
            if (k.split('|').includes(cid)) delete state.pairOverrides[k];
          });
        }
      }
    });
    if (els.devCharSelect) {
      Array.from(els.devCharSelect.options).forEach((o) => {
        if (o.dataset && o.dataset.customChar === '1') o.remove();
      });
    }
    try { localStorage.removeItem(CUSTOM_CHARS_KEY); } catch (_) {}
  }

  function resetAllProgress() {
    // 1. Cancel any pending coalesced save FIRST so nothing can write stale state back
    cancelPendingSave();

    // 2. Stop active typing, toasts, and transient stage classes
    if (typingRafId !== null) {
      cancelAnimationFrame(typingRafId);
      typingRafId = null;
    }
    isTyping = false;
    fullText = '';
    clearTimeout(toastTimer);
    document.body.classList.remove(
      'is-typing',
      'dark-locker-active',
      'dance-theme-opal_ball',
      'dance-theme-masquerade',
      'dance-theme-garden_gala',
      'dance-theme-rain_dance'
    );

    // 3. Close any open dialogs cleanly
    [
      settingsModal,
      els.birdModal,
      els.moodModal,
      els.devModal,
      els.boyAsksModal,
      els.boyBreakupModal,
      els.gameoverModal,
      els.resetProgressModal,
      document.getElementById('family-modal'),
      document.getElementById('custom-char-modal'),
      document.getElementById('wardrobe-modal'),
      document.getElementById('personality-modal'),
      document.getElementById('cyoa-journal-modal'),
    ].forEach((dlg) => {
      if (dlg && dlg.open) dlg.close();
    });

    // 4. Clear custom characters and dynamically generated temporary story nodes
    clearAllCustomCharsInMemory();
    if (window.STORY_CH1) {
      Object.keys(window.STORY_CH1).forEach((k) => {
        if (isTempStoryNode(k)) delete window.STORY_CH1[k];
      });
    }

    // 5. Remove ALL progress keys from localStorage
    PROGRESS_STORAGE_KEYS.forEach((key) => {
      try { localStorage.removeItem(key); } catch (_) {}
    });

    // 6. Reset engine state and runtime caches back to a 100% clean slate
    state = defaultState();
    activeLines = null;
    activeLineIdx = 0;
    pendingBoyAskerId = null;
    pendingBreakupBoyId = null;
    lastCheatingDramaMsg = null;
    activeRelFilter = 'all';
    lastFxType = null;
    _pendingNodeLoad = null;

    // 7. Reset companion subsystems (Wardrobe, Crystal Bird Calls, Crush Dates, Stage Director, Personality)
    if (window.WardrobeSystem && window.WardrobeSystem.resetAll) {
      window.WardrobeSystem.resetAll();
    }
    if (window.BirdCallAI && window.BirdCallAI.clearAllHistories) {
      window.BirdCallAI.clearAllHistories();
    }
    if (window.CrushDateSystem && window.CrushDateSystem.resetRuntime) {
      window.CrushDateSystem.resetRuntime();
    }
    if (window.RomanceStageDirector && window.RomanceStageDirector.clear) {
      window.RomanceStageDirector.clear();
    }
    if (window.PersonalitySystem && window.PersonalitySystem.resetRuntimeCache) {
      window.PersonalitySystem.resetRuntimeCache();
    }
    if (window.CYOAMechanics && window.CYOAMechanics.resetAllProgress) {
      window.CYOAMechanics.resetAllProgress();
    }

    // 8. Reset stage, HUD, modals, and Start Page UI cleanly
    if (els.stageCharacters) els.stageCharacters.replaceChildren();
    if (els.stageFx) els.stageFx.replaceChildren();
    if (els.dialogueText) els.dialogueText.textContent = '';
    if (els.choicesList) els.choicesList.replaceChildren();
    if (els.itemReveal) els.itemReveal.classList.add('hidden');
    if (els.toast) els.toast.classList.add('hidden');
    if (els.askoutBanner) els.askoutBanner.classList.add('hidden');
    if (els.romanceCueBanner) els.romanceCueBanner.classList.add('hidden');
    const dancePill = document.getElementById('dance-theme-pill');
    if (dancePill) dancePill.classList.add('hidden');

    // Make sure nothing queued a save during subsystem resets
    cancelPendingSave();
    PROGRESS_STORAGE_KEYS.forEach((key) => {
      try { localStorage.removeItem(key); } catch (_) {}
    });

    markAllBirdTabsDirty();
    updateHud();
    updateFamilyHudChip();
    syncStartPageProgressUI(true);
    showStartPage();
    window.ArcadeAudio.click();
  }

  function openResetProgressModal() {
    window.ArcadeAudio.click();
    if (els.resetProgressModal && typeof els.resetProgressModal.showModal === 'function') {
      els.resetProgressModal.returnValue = '';
      if (!els.resetProgressModal.open) els.resetProgressModal.showModal();
    } else if (window.confirm('Reset ALL saved progress (story, relationships, personality, bird calls, wardrobe & custom characters) and start fresh?')) {
      resetAllProgress();
    }
  }

  if (els.resetProgressModal) {
    els.resetProgressModal.addEventListener('close', () => {
      const choice = els.resetProgressModal.returnValue;
      els.resetProgressModal.returnValue = '';
      if (choice === 'confirm') {
        resetAllProgress();
      }
    });
    // Progressive fallback for closedby="any" light dismiss where native closedBy is unsupported
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const isOutside = (e, dlg) => {
        const r = dlg.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let pressedOutside = false;
      els.resetProgressModal.addEventListener('pointerdown', (e) => {
        pressedOutside = isOutside(e, els.resetProgressModal);
      });
      els.resetProgressModal.addEventListener('pointerup', (e) => {
        if (pressedOutside && isOutside(e, els.resetProgressModal)) {
          els.resetProgressModal.close('cancel');
        }
        pressedOutside = false;
      });
    }
  }

  if (els.btnResetAllStart) {
    els.btnResetAllStart.addEventListener('click', openResetProgressModal);
  }
  if (settingsBtnReset) {
    settingsBtnReset.addEventListener('click', openResetProgressModal);
  }
  els.btnContinue.addEventListener('click', continueSavedGame);
  if (els.dialoguePanel) {
    els.dialoguePanel.addEventListener('click', (e) => {
      if (e.target.closest('.choice-btn, .rom-quick-btn, .custom-text-choice-bar, .more-actions-drawer, .cyoa-recap-banner, .cyoa-timed-bar, .cyoa-mini-btn')) return;
      advanceDialogue();
    });
  } else {
    els.dialogueClickArea.addEventListener('click', advanceDialogue);
  }

  // --- Light / Dark Theme ---
  const THEME_KEY = 'nature_theme_v1';
  function applyTheme(theme) {
    const isLight = theme === 'light';
    document.documentElement.dataset.theme = isLight ? 'light' : 'dark';
    if (els.btnTheme) {
      els.btnTheme.textContent = isLight ? 'Dark' : 'Light';
      els.btnTheme.setAttribute('aria-pressed', String(isLight));
    }
    try { localStorage.setItem(THEME_KEY, isLight ? 'light' : 'dark'); } catch (_) {}
  }
  const savedTheme = (() => { try { return localStorage.getItem(THEME_KEY); } catch (_) { return null; } })();
  applyTheme(savedTheme || 'dark');

  if (els.btnTheme) {
    els.btnTheme.addEventListener('click', () => {
      const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
      applyTheme(next);
      window.ArcadeAudio.click();
    });
  }

  function applyCrtSetting(on, persist = false) {
    const enabled = Boolean(on);
    if (els.crtScreen) els.crtScreen.classList.toggle('crt-enabled', enabled);
    if (els.btnCrt) {
      els.btnCrt.textContent = `CRT: ${enabled ? 'ON' : 'OFF'}`;
      els.btnCrt.setAttribute('aria-pressed', String(enabled));
    }
    if (persist) {
      try { localStorage.setItem(CRT_KEY, enabled ? 'on' : 'off'); } catch (_) {}
    }
  }
  const savedCrt = (() => { try { return localStorage.getItem(CRT_KEY); } catch (_) { return null; } })();
  applyCrtSetting(savedCrt === 'on', false);

  function applySfxSetting(on, persist = false) {
    const enabled = Boolean(on);
    window.ArcadeAudio.setEnabled(enabled);
    if (els.btnSfx) {
      els.btnSfx.textContent = `SFX: ${enabled ? 'ON' : 'OFF'}`;
      els.btnSfx.setAttribute('aria-pressed', String(enabled));
    }
    if (persist) {
      try { localStorage.setItem(SFX_KEY, enabled ? 'on' : 'off'); } catch (_) {}
    }
  }
  const savedSfx = (() => { try { return localStorage.getItem(SFX_KEY); } catch (_) { return null; } })();
  applySfxSetting(savedSfx !== 'off', false);

  els.btnCrt.addEventListener('click', () => {
    const on = !els.crtScreen.classList.contains('crt-enabled');
    applyCrtSetting(on, true);
    window.ArcadeAudio.click();
  });

  els.btnSfx.addEventListener('click', () => {
    const nextVal = !window.ArcadeAudio.isEnabled();
    applySfxSetting(nextVal, true);
    if (nextVal) window.ArcadeAudio.click();
  });

  els.btnBird.addEventListener('click', () => openBirdModal('achievements'));
  if (els.btnLoveChart) els.btnLoveChart.addEventListener('click', () => {
    if (els.askoutBanner) els.askoutBanner.classList.add('hidden');
    openBirdModal('love');
  });
  if (els.btnBoyAsksYes) {
    els.btnBoyAsksYes.addEventListener('click', () => {
      if (pendingBoyAskerId) {
        const boyId = pendingBoyAskerId;
        const char = window.CHARACTERS[boyId];
        const lines = getAskOutLines(boyId);
        window.ArcadeAudio.fanfare();
        if (state.thinkingAbout) delete state.thinkingAbout[boyId];
        const prevPartner = state.dating && state.dating !== boyId ? state.dating : null;
        if (prevPartner && window.CHARACTERS[prevPartner]) {
          state.exes = { ...(state.exes || {}), [prevPartner]: { byBoy: false, chapter: getCurrentChapterNum() } };
          state.leaRel = { ...(state.leaRel || {}), [prevPartner]: 'acquaintance' };
          state.boyRel = { ...(state.boyRel || {}), [prevPartner]: 'wary' };
        }
        state.dating = boyId;
        if (state.secretDating === boyId) state.secretDating = null;
        if (state.otherDating && state.otherDating[boyId]) delete state.otherDating[boyId];
        state.datingTension = 0;
        state.scenesDating = 0;
        state.leaRel = { ...(state.leaRel || {}), [boyId]: 'dating' };
        state.boyRel = { ...(state.boyRel || {}), [boyId]: 'dating' };
        state.mood = 'in_love';
        state.love[boyId] = Math.min(100, ((state.love && state.love[boyId]) || 0) + 5);
        state.boyLove[boyId] = Math.min(100, getBoyLovePoints(boyId) + 5);
        if (els.askoutBanner && char) {
          els.askoutBanner.innerHTML = `<strong>♥ You said YES to ${char.name}!</strong><br>${lines.leaSaysYes || lines.accept}`;
          els.askoutBanner.classList.remove('hidden');
        }
        updateHud();
        saveState();
      }
      els.boyAsksModal.close();
      openBirdModal('love');
    });
  }
  if (els.btnBoyAsksThink) {
    els.btnBoyAsksThink.addEventListener('click', () => {
      window.ArcadeAudio.click();
      if (pendingBoyAskerId) {
        const curNode = window.STORY_CH1[state.nodeId];
        const curCh = (curNode && curNode.chapter) || 1;
        state.thinkingAbout = { ...(state.thinkingAbout || {}), [pendingBoyAskerId]: { chapter: curCh, scenesLeft: 3 } };
        state.mood = 'nervous';
        updateHud();
        saveState();
      }
      els.boyAsksModal.close();
    });
  }
  if (els.btnBoyAsksNo) {
    els.btnBoyAsksNo.addEventListener('click', () => {
      window.ArcadeAudio.click();
      if (pendingBoyAskerId) {
        const boyId = pendingBoyAskerId;
        const char = window.CHARACTERS[boyId];
        const lines = getAskOutLines(boyId);
        if (state.thinkingAbout) delete state.thinkingAbout[boyId];
        state.rejectedBoy = { ...(state.rejectedBoy || {}), [boyId]: true };
        state.boyLove[boyId] = Math.max(0, getBoyLovePoints(boyId) - 4);
        if (els.askoutBanner && char) {
          els.askoutBanner.innerHTML = `<strong>You gently turned ${char.name} down…</strong><br>${lines.leaSaysNo || lines.decline}`;
          els.askoutBanner.classList.remove('hidden');
        }
        saveState();
      }
      els.boyAsksModal.close();
      openBirdModal('love');
    });
  }
  if (els.btnBoyBreakupFriends) {
    els.btnBoyBreakupFriends.addEventListener('click', () => {
      window.ArcadeAudio.click();
      finishBoyBreakup('friends');
    });
  }
  if (els.btnBoyBreakupUnderstand) {
    els.btnBoyBreakupUnderstand.addEventListener('click', () => {
      window.ArcadeAudio.click();
      finishBoyBreakup('understand');
    });
  }
  if (els.btnBoyBreakupAngry) {
    els.btnBoyBreakupAngry.addEventListener('click', () => {
      window.ArcadeAudio.click();
      finishBoyBreakup('angry');
    });
  }
  if (els.boyBreakupModal) {
    els.boyBreakupModal.addEventListener('cancel', (e) => e.preventDefault());
  }
  if (els.btnGameoverReplayCh) {
    els.btnGameoverReplayCh.addEventListener('click', () => {
      const curNode = window.STORY_CH1[state.nodeId];
      const ch = curNode && curNode.chapter ? curNode.chapter : 1;
      const povIdR = getActivePovId();
      els.gameoverModal.close();
      if (povIdR && povIdR !== 'lea') {
        startSelectedCharacterStory(ch);
      } else if (ch >= 2 && ch <= 7) {
        startChapter(ch);
      } else {
        startNewGame();
      }
    });
  }
  if (els.btnGameoverRestart) {
    els.btnGameoverRestart.addEventListener('click', () => {
      els.gameoverModal.close();
      startNewGame();
    });
  }
  if (els.gameoverModal) {
    els.gameoverModal.addEventListener('cancel', (e) => e.preventDefault());
  }
  els.btnCloseBird.addEventListener('click', () => els.birdModal.close());
  els.birdModal.addEventListener('click', (e) => {
    if (e.target === els.birdModal) els.birdModal.close();
  });

  els.btnMoodDemo.addEventListener('click', openMoodModal);
  els.btnCloseMood.addEventListener('click', () => els.moodModal.close());
  els.moodModal.addEventListener('click', (e) => {
    if (e.target === els.moodModal) els.moodModal.close();
  });

  els.btnRestart.addEventListener('click', openResetProgressModal);

  // Bird modal tabs
  document.querySelectorAll('#bird-modal .bird-tab').forEach((tabBtn) => {
    tabBtn.addEventListener('click', () => {
      window.ArcadeAudio.click();
      selectBirdTab(tabBtn.dataset.tab);
      if (tabBtn.dataset.tab === 'call' && window.BirdCallAI) {
        window.BirdCallAI.refresh();
      }
    });
  });

  const btnBirdCallDeck = document.getElementById('btn-bird-call');
  if (btnBirdCallDeck) {
    btnBirdCallDeck.addEventListener('click', () => {
      const famPun = (state.family && state.family.punishments) || {};
      if ((famPun.birdConfiscated || 0) > 0) {
        window.ArcadeAudio.click();
        if (els.dialogueText) {
          els.dialogueText.textContent = `📵 Your parents confiscated your Crystal Bird (${famPun.birdConfiscated} scenes left)! Click 🏠 FAMILY to apologize & earn it back early.`;
        }
        return;
      }
      openBirdModal('call');
      if (window.BirdCallAI) window.BirdCallAI.refresh();
    });
  }

  // Relationships category filter pills
  document.querySelectorAll('.rel-filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      window.ArcadeAudio.click();
      activeRelFilter = btn.dataset.relFilter || 'all';
      document.querySelectorAll('.rel-filter-btn').forEach((b) => {
        b.classList.toggle('active', b === btn);
      });
      renderLoveChart();
    });
  });

  // Any-Two-People Pair Lookup form & quick chips
  if (els.pairLookupForm) {
    els.pairLookupForm.addEventListener('submit', (e) => {
      e.preventDefault();
      window.ArcadeAudio.click();
      renderPairLookup();
    });
  }
  if (els.pairQuickChips) {
    els.pairQuickChips.querySelectorAll('[data-pair-a]').forEach((chip) => {
      chip.addEventListener('click', () => {
        window.ArcadeAudio.click();
        if (els.pairNameA) els.pairNameA.value = chip.dataset.pairA || '';
        if (els.pairNameB) els.pairNameB.value = chip.dataset.pairB || '';
        renderPairLookup();
      });
    });
  }

  // Keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    const tag = document.activeElement && document.activeElement.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (els.resetProgressModal && els.resetProgressModal.open) return;
    if (e.key === 'b' || e.key === 'B') {
      if (els.birdModal.open) els.birdModal.close();
      else openBirdModal();
      return;
    }
    if (e.key === 'p' || e.key === 'P') {
      const pMod = document.getElementById('personality-modal');
      if (pMod && pMod.open) pMod.close();
      else if (window.PersonalitySystem) window.PersonalitySystem.openPersonalityModal('self');
      return;
    }
    if (els.birdModal.open || els.moodModal.open) return;
    if (els.devModal && els.devModal.open) return;
    if (els.boyAsksModal && els.boyAsksModal.open) return;
    if (els.boyBreakupModal && els.boyBreakupModal.open) return;
    if (els.gameoverModal && els.gameoverModal.open) return;
    const persModalKey = document.getElementById('personality-modal');
    if (persModalKey && persModalKey.open) return;
    const cyoaModalKey = document.getElementById('cyoa-journal-modal');
    if (cyoaModalKey && cyoaModalKey.open) return;
    if (window.CYOAMechanics && window.CYOAMechanics.isDiceOverlayOpen && window.CYOAMechanics.isDiceOverlayOpen()) return;

    if (e.key === ' ' || e.key === 'Enter') {
      if (document.activeElement && (document.activeElement.tagName === 'BUTTON' || document.activeElement.tagName === 'SUMMARY')) return;
      e.preventDefault();
      advanceDialogue();
    } else if (/^[1-6]$/.test(e.key)) {
      const idx = Number(e.key) - 1;
      const btns = els.choicesList.querySelectorAll(':scope > .choice-btn');
      if (btns[idx]) btns[idx].click();
    }
  });

  // Animate title screen Lea hair through a few cheerful moods (paused automatically when start screen is hidden!)
  const titleMoodCycle = ['happy', 'relaxed', 'surprised', 'in_love', 'nervous'];
  let titleMoodIdx = 0;
  let titleMoodTimer = null;
  function startTitleMoodCycle() {
    if (titleMoodTimer !== null) return;
    titleMoodTimer = setInterval(() => {
      if (els.titleOverlay.classList.contains('hidden')) {
        stopTitleMoodCycle();
        return;
      }
      titleMoodIdx = (titleMoodIdx + 1) % titleMoodCycle.length;
      applyMoodToRig(els.titleLeaRig, titleMoodCycle[titleMoodIdx]);
    }, 2400);
  }
  function stopTitleMoodCycle() {
    if (titleMoodTimer !== null) {
      clearInterval(titleMoodTimer);
      titleMoodTimer = null;
    }
  }
  applyMoodToRig(els.titleLeaRig, 'happy');
  if (els.titleOverlay && !els.titleOverlay.classList.contains('hidden')) {
    startTitleMoodCycle();
  }
  if (els.titleOverlay && typeof MutationObserver !== 'undefined') {
    new MutationObserver(() => {
      if (els.titleOverlay.classList.contains('hidden')) stopTitleMoodCycle();
      else startTitleMoodCycle();
    }).observe(els.titleOverlay, { attributes: true, attributeFilter: ['class'] });
  }

  // --- Developer Relationship Cheat Panel ---
  const REL_RANK_ORDER = ['enemy', 'wary', 'acquaintance', 'friend', 'close_friend', 'best_friend', 'family', 'crush', 'big_crush', 'dating'];

  function computeHighestPossibleForChapters(charId) {
    const startsLea = (window.ROMANCE_DATA && window.ROMANCE_DATA.startingLeaLove) || {};
    const startsOther = (window.ROMANCE_DATA && window.ROMANCE_DATA.startingBoyLove) || {};
    const startLeaRel = (window.ROMANCE_DATA && window.ROMANCE_DATA.startingLeaRel && window.ROMANCE_DATA.startingLeaRel[charId]) || 'acquaintance';
    const startOtherRel = (window.ROMANCE_DATA && window.ROMANCE_DATA.startingBoyRel && window.ROMANCE_DATA.startingBoyRel[charId]) || 'acquaintance';

    const curNode = window.STORY_CH1[state.nodeId];
    const maxChapter = (curNode && curNode.chapter) || 5;

    let leaMax = startsLea[charId] || 0;
    let otherMax = startsOther[charId] || 4;
    let bestLeaRel = startLeaRel;
    let bestOtherRel = startOtherRel;

    const pickBetterRel = (cur, cand) => {
      if (!cand) return cur;
      return REL_RANK_ORDER.indexOf(cand) > REL_RANK_ORDER.indexOf(cur) ? cand : cur;
    };

    for (const node of Object.values(window.STORY_CH1)) {
      const nodeCh = node.chapter || 1;
      if (nodeCh > maxChapter) continue;

      if (node.love && node.love[charId] > 0) leaMax += node.love[charId];
      if (node.boyLove && node.boyLove[charId] > 0) otherMax += node.boyLove[charId];
      else if (node.love && node.love[charId] > 0) otherMax += node.love[charId];
      if (node.setRel && node.setRel[charId]) bestLeaRel = pickBetterRel(bestLeaRel, node.setRel[charId]);
      if (node.setBoyRel && node.setBoyRel[charId]) bestOtherRel = pickBetterRel(bestOtherRel, node.setBoyRel[charId]);

      if (Array.isArray(node.choices)) {
        let bestChoiceLea = 0;
        let bestChoiceOther = 0;
        for (const c of node.choices) {
          const cl = (c.love && c.love[charId]) || 0;
          const co = (c.boyLove && c.boyLove[charId] !== undefined) ? c.boyLove[charId] : cl;
          if (cl > bestChoiceLea) bestChoiceLea = cl;
          if (co > bestChoiceOther) bestChoiceOther = co;
          if (c.setRel && c.setRel[charId]) bestLeaRel = pickBetterRel(bestLeaRel, c.setRel[charId]);
          if (c.setBoyRel && c.setBoyRel[charId]) bestOtherRel = pickBetterRel(bestOtherRel, c.setBoyRel[charId]);
        }
        leaMax += bestChoiceLea;
        otherMax += bestChoiceOther;
      }
    }

    return {
      maxChapter,
      leaPts: Math.min(100, leaMax),
      otherPts: Math.min(100, otherMax),
      leaRel: bestLeaRel,
      otherRel: bestOtherRel,
    };
  }

  function getAllowedRelTypes(charId) {
    const cat = (window.ROMANCE_DATA && window.ROMANCE_DATA.categories && window.ROMANCE_DATA.categories[charId]) || 'boy';
    if (cat === 'family') {
      return ['family', 'wary'];
    }
    if (cat === 'girl' && !isCrushTargetAllowed(getActivePovId(), charId)) {
      return ['enemy', 'wary', 'acquaintance', 'friend', 'close_friend', 'best_friend'];
    }
    return ['enemy', 'wary', 'acquaintance', 'friend', 'close_friend', 'best_friend', 'crush', 'big_crush', 'dating'];
  }

  function populateDevPanel() {
    if (!els.devCharSelect) return;
    const baseRoster = (window.ROMANCE_DATA && window.ROMANCE_DATA.coreRoster) || ['torrence', 'birkz', 'weliem', 'ylera', 'iezen', 'lezel', 'colper', 'jezzy'];
    const roster = ['lea', ...baseRoster.filter((id) => id !== 'lea')];
    const validIds = roster.filter((id) => window.CHARACTERS[id]);
    const prev = els.devCharSelect.value;
    const activePovDev = getActivePovId();
    els.devCharSelect.innerHTML = validIds
      .map((id) => `<option value="${id}">${window.CHARACTERS[id].name}${id === activePovDev ? ' (YOU)' : ' (NPC)'}</option>`)
      .join('');
    if (prev && validIds.includes(prev)) els.devCharSelect.value = prev;
    else {
      const firstNpc = validIds.find((id) => id !== activePovDev);
      if (firstNpc) els.devCharSelect.value = firstNpc;
    }
    syncDevInputsToSelected();
  }

  function syncDevInputsToSelected() {
    if (!els.devCharSelect) return;
    const id = els.devCharSelect.value;
    const c = window.CHARACTERS[id];
    if (!c) return;
    const povId = getActivePovId();
    const povChar = window.CHARACTERS[povId] || window.CHARACTERS.lea;
    const povShort = povChar ? povChar.name.split(' ')[0] : 'Lea';
    const shortName = c.name.split(' ')[0];
    const allowed = getAllowedRelTypes(id);
    const relOpts = allowed
      .map((k) => `<option value="${k}">${REL_LABELS[k] || k}</option>`)
      .join('');
    els.devLeaRel.innerHTML = relOpts;
    els.devOtherRel.innerHTML = relOpts;

    let lp, op, curPovRel, curOtherRel;
    if (povId === 'lea') {
      lp = getLeaLovePoints(id);
      op = getBoyLovePoints(id);
      curPovRel = getLeaRelType(id);
      curOtherRel = getBoyRelType(id);
    } else {
      const pair = getPairRelationship(
        { id: povId, name: povChar.name, shortName: povShort },
        { id, name: c.name, shortName }
      );
      lp = pair.aToB.score || 0;
      op = pair.bToA.score || 0;
      curPovRel = pair.aToB.rel || 'acquaintance';
      curOtherRel = pair.bToA.rel || 'acquaintance';
    }

    const devLeaLbl = document.getElementById('dev-lea-label');
    const devLeaRelLbl = document.getElementById('dev-lea-rel-label');
    if (devLeaLbl) {
      devLeaLbl.innerHTML = `${povShort}’s feelings for ${shortName}: <strong id="dev-lea-val">${lp}</strong>/100`;
      els.devLeaVal = document.getElementById('dev-lea-val');
    } else if (els.devLeaVal) {
      els.devLeaVal.textContent = String(lp);
    }
    if (devLeaRelLbl) devLeaRelLbl.textContent = `${povShort}’s relationship with ${shortName}`;
    els.devLeaRange.value = String(lp);
    els.devLeaRel.value = allowed.includes(curPovRel) ? curPovRel : allowed[0];

    els.devOtherRange.value = String(op);
    els.devOtherLabel.innerHTML = `${shortName}’s feelings for ${povShort}: <strong id="dev-other-val">${op}</strong>/100`;
    els.devOtherVal = document.getElementById('dev-other-val');
    els.devOtherRel.value = allowed.includes(curOtherRel) ? curOtherRel : allowed[0];

    els.btnDevMaxCh.textContent = `★ Max possible for ${povShort} & ${shortName}`;
    if (window.PersonalitySystem && window.PersonalitySystem.renderDevPersonalityControls) {
      window.PersonalitySystem.renderDevPersonalityControls(id);
    }
    if (els.devStatus) els.devStatus.textContent = '';
  }

  if (els.btnDevCheat && els.devModal) {
    els.btnDevCheat.addEventListener('click', () => {
      window.ArcadeAudio.click();
      populateDevPanel();
      if (!els.devModal.open) els.devModal.showModal();
    });
    els.btnCloseDev.addEventListener('click', () => els.devModal.close());
    els.devModal.addEventListener('click', (e) => {
      if (e.target === els.devModal) els.devModal.close();
    });
    els.devCharSelect.addEventListener('change', syncDevInputsToSelected);
    els.devLeaRange.addEventListener('input', () => {
      els.devLeaVal.textContent = els.devLeaRange.value;
    });
    els.devOtherRange.addEventListener('input', () => {
      if (els.devOtherVal) els.devOtherVal.textContent = els.devOtherRange.value;
    });
    els.btnDevApply.addEventListener('click', () => {
      const id = els.devCharSelect.value;
      const c = window.CHARACTERS[id];
      if (!c) return;
      const allowed = getAllowedRelTypes(id);
      const canDate = allowed.includes('dating');
      let chosenLeaRel = allowed.includes(els.devLeaRel.value) ? els.devLeaRel.value : allowed[0];
      let chosenOtherRel = allowed.includes(els.devOtherRel.value) ? els.devOtherRel.value : allowed[0];

      if (!state.met.includes(id)) state.met.push(id);
      state.love = { ...(state.love || {}), [id]: Number(els.devLeaRange.value) };
      state.boyLove = { ...(state.boyLove || {}), [id]: Number(els.devOtherRange.value) };
      state.leaRel = { ...(state.leaRel || {}) };
      state.boyRel = { ...(state.boyRel || {}) };

      if (canDate && (chosenLeaRel === 'dating' || chosenOtherRel === 'dating')) {
        // Ensure Lea can only date one boy at a time
        if (state.dating && state.dating !== id) {
          if (state.leaRel[state.dating] === 'dating') state.leaRel[state.dating] = 'close_friend';
          if (state.boyRel[state.dating] === 'dating') state.boyRel[state.dating] = 'close_friend';
        }
        chosenLeaRel = 'dating';
        chosenOtherRel = 'dating';
        state.dating = id;
        state.datingTension = 0;
        if (state.otherDating && state.otherDating[id]) delete state.otherDating[id];
      } else if (state.dating === id) {
        state.dating = null;
      }

      const povId = getActivePovId();
      const povChar = window.CHARACTERS[povId] || window.CHARACTERS.lea;
      const povShort = povChar ? povChar.name.split(' ')[0] : 'Lea';
      if (povId === 'lea') {
        state.leaRel[id] = chosenLeaRel;
        state.boyRel[id] = chosenOtherRel;
      } else {
        state.pairOverrides = { ...(state.pairOverrides || {}) };
        delete state.pairOverrides[`${id}|${povId}`];
        state.pairOverrides[`${povId}|${id}`] = {
          aToB: { rel: chosenLeaRel, score: Number(els.devLeaRange.value), thought: `“${povShort}’s bond with ${c.name.split(' ')[0]} was updated.”` },
          bToA: { rel: chosenOtherRel, score: Number(els.devOtherRange.value), thought: `“${c.name.split(' ')[0]}’s feelings for ${povShort} were updated.”` },
        };
      }
      saveState();
      syncDevInputsToSelected();
      renderLoveChart();
      const curNode = window.STORY_CH1[state.nodeId];
      if (curNode) updateRomanceCueBanner(curNode, curNode.speaker);
      window.ArcadeAudio.click();
      els.devStatus.textContent = `Updated ${c.name}! Open ♥ Relationships to see the changes.`;
    });

    // --- Custom Character Creator inside Dev Tools ---
    function loadCustomCharsList() {
      try {
        const raw = localStorage.getItem(CUSTOM_CHARS_KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
      } catch (e) {
        return [];
      }
    }
    function registerCustomChar(cc) {
      if (!cc || !cc.id || !cc.name) return;
      window.CHARACTERS = window.CHARACTERS || {};
      window.CHARACTERS[cc.id] = {
        id: cc.id,
        name: cc.name,
        role: cc.power || 'Custom Character',
        img: cc.img || 'assets/dawen.png',
        color: cc.color || '#f472b6',
        gender: cc.gender === 'girl' ? 'girl' : (cc.gender === 'family' ? 'other' : 'boy'),
        vibe: cc.vibe || 'bold',
        personalityDefaults: cc.personalityDefaults || null,
        isLoveInterest: cc.gender === 'boy' || cc.gender === 'girl',
        isCustom: true,
      };
      if (window.ROMANCE_DATA) {
        window.ROMANCE_DATA.categories = window.ROMANCE_DATA.categories || {};
        window.ROMANCE_DATA.categories[cc.id] = cc.gender || 'boy';
        window.ROMANCE_DATA.coreRoster = window.ROMANCE_DATA.coreRoster || [];
        if (!window.ROMANCE_DATA.coreRoster.includes(cc.id)) {
          window.ROMANCE_DATA.coreRoster.push(cc.id);
        }
      }
      window.POV_POWER_PILLS = window.POV_POWER_PILLS || {};
      const powerUpper = String(cc.power || 'NATURAL').split(/[&/]/)[0].trim().toUpperCase().slice(0, 14) || 'POWER';
      window.POV_POWER_PILLS[cc.id] = {
        label: powerUpper,
        color: cc.color || '#f472b6',
        states: {
          calm: 'STEADY',
          spark: 'SPARKLING!',
          surge: 'SURGING!',
          focused: 'LOCKED IN',
        },
      };
      if (window.CustomPovStory && window.CustomPovStory.buildCustomStoryline) {
        window.CustomPovStory.buildCustomStoryline(cc);
      }
      if (window.WardrobeSystem && window.WardrobeSystem.registerCustomPlayableChar) {
        window.WardrobeSystem.registerCustomPlayableChar(cc);
      }
    }
    // Restore any previously created custom characters on load
    loadCustomCharsList().forEach((cc) => registerCustomChar(cc));

    // --- Custom Character Creator (Main Start Screen Modal, starts as Just Met!) ---
    const customCharModal = document.getElementById('custom-char-modal');
    const btnOpenCustomChar = document.getElementById('btn-open-custom-char');
    const btnCloseCustomChar = document.getElementById('btn-close-custom-char');
    const customCharStatus = document.getElementById('custom-char-status');
    const ccSpriteSel = document.getElementById('dev-cc-sprite');
    const ccGenderSel = document.getElementById('dev-cc-gender');
    const ccPreviewImg = document.getElementById('dev-cc-preview-img');
    let ccSpriteManuallyPicked = false;
    if (ccSpriteSel && ccPreviewImg) {
      const syncCcPreview = () => { ccPreviewImg.src = ccSpriteSel.value || 'assets/lea_body.png'; };
      ccSpriteSel.addEventListener('change', () => {
        ccSpriteManuallyPicked = true;
        syncCcPreview();
      });
      if (ccGenderSel) {
        ccGenderSel.addEventListener('change', () => {
          if (ccSpriteManuallyPicked) return;
          ccSpriteSel.value = ccGenderSel.value === 'boy' ? 'assets/dawen.png' : 'assets/lea_body.png';
          syncCcPreview();
        });
      }
      syncCcPreview();
    }
    if (btnOpenCustomChar && customCharModal) {
      btnOpenCustomChar.addEventListener('click', () => {
        window.ArcadeAudio.click();
        if (customCharStatus) customCharStatus.textContent = '';
        if (!customCharModal.open) customCharModal.showModal();
      });
    }
    if (btnCloseCustomChar && customCharModal) {
      btnCloseCustomChar.addEventListener('click', () => customCharModal.close());
    }
    if (customCharModal) {
      customCharModal.addEventListener('click', (e) => {
        if (e.target === customCharModal) customCharModal.close();
      });
    }

    const btnDevCcCreate = document.getElementById('btn-dev-cc-create');
    const btnDevCcPlay = document.getElementById('btn-dev-cc-play');
    const btnDevCcClear = document.getElementById('btn-dev-cc-clear');
    function createCustomCharFromForm() {
      const nameInput = document.getElementById('dev-cc-name');
      const powerInput = document.getElementById('dev-cc-power');
      const genderSel = document.getElementById('dev-cc-gender');
      const vibeSel = document.getElementById('dev-cc-vibe');
      const momInput = document.getElementById('dev-cc-mom');
      const dadInput = document.getElementById('dev-cc-dad');
      const spriteSel = document.getElementById('dev-cc-sprite');

      const rawName = (nameInput && nameInput.value || '').trim();
      if (!rawName) {
        if (customCharStatus) customCharStatus.textContent = 'Please enter a name for your custom character!';
        return null;
      }
      const slug = rawName.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '') || 'custom';
      const id = `custom_${slug}_${Date.now().toString(36).slice(-3)}`;
      const gender = (genderSel && genderSel.value) || 'girl';
      const vibe = (vibeSel && vibeSel.value) || 'bold';
      const momName = (momInput && momInput.value || '').trim() || 'Sera';
      const dadName = (dadInput && dadInput.value || '').trim() || 'Rowan';
      const power = (powerInput && powerInput.value || '').trim() || 'Starlight';
      const img = (spriteSel && spriteSel.value) || 'assets/dawen.png';

      const personalityDefaults = (window.PersonalitySystem && window.PersonalitySystem.readCustomCreatorTraits)
        ? window.PersonalitySystem.readCustomCreatorTraits()
        : null;
      const cc = { id, name: rawName, power, gender, vibe, momName, dadName, img, color: '#f472b6', personalityDefaults };
      const list = loadCustomCharsList();
      list.push(cc);
      localStorage.setItem(CUSTOM_CHARS_KEY, JSON.stringify(list));
      registerCustomChar(cc);
      if (window.WardrobeSystem && window.WardrobeSystem.selectChar) {
        window.WardrobeSystem.selectChar(id);
      }

      // Always starts naturally as Just Met (0 points) — no starting relationship cheat!
      if (!state.met.includes(id)) state.met.push(id);
      state.love = { ...(state.love || {}), [id]: 0 };
      state.boyLove = { ...(state.boyLove || {}), [id]: 0 };
      state.leaRel = { ...(state.leaRel || {}), [id]: 'acquaintance' };
      state.boyRel = { ...(state.boyRel || {}), [id]: 'acquaintance' };
      saveState();

      if (els.devCharSelect) {
        const opt = document.createElement('option');
        opt.value = id;
        opt.dataset.customChar = '1';
        opt.textContent = `${rawName} (Custom)`;
        els.devCharSelect.appendChild(opt);
      }
      renderLoveChart();
      if (window.BirdCallAI && window.BirdCallAI.refresh) window.BirdCallAI.refresh();
      window.ArcadeAudio.fanfare();
      if (nameInput) nameInput.value = '';
      if (powerInput) powerInput.value = '';
      if (customCharStatus) {
        customCharStatus.textContent = `✦ Created ${rawName} (${power}) and selected them on the Start Screen!`;
      }
      return cc;
    }
    if (btnDevCcCreate) {
      btnDevCcCreate.addEventListener('click', () => { createCustomCharFromForm(); });
    }
    if (btnDevCcPlay) {
      btnDevCcPlay.addEventListener('click', () => {
        const cc = createCustomCharFromForm();
        if (!cc) return;
        if (customCharModal && customCharModal.open) customCharModal.close();
        startSelectedCharacterStory(1);
      });
    }
    if (btnDevCcClear) {
      btnDevCcClear.addEventListener('click', () => {
        clearAllCustomCharsInMemory();
        if (window.WardrobeSystem && window.WardrobeSystem.clearCustomPlayableChars) {
          window.WardrobeSystem.clearCustomPlayableChars();
        }
        if (hasSavedGame()) saveState();
        renderLoveChart();
        if (window.BirdCallAI && window.BirdCallAI.refresh) window.BirdCallAI.refresh();
        syncStartPageProgressUI();
        window.ArcadeAudio.click();
        if (customCharStatus) customCharStatus.textContent = '🗑 Cleared all custom characters!';
      });
    }
    els.btnDevMaxCh.addEventListener('click', () => {
      const id = els.devCharSelect.value;
      const c = window.CHARACTERS[id];
      if (!c) return;
      const best = computeHighestPossibleForChapters(id);
      if (!state.met.includes(id)) state.met.push(id);
      state.love = { ...(state.love || {}), [id]: best.leaPts };
      state.boyLove = { ...(state.boyLove || {}), [id]: best.otherPts };
      state.leaRel = { ...(state.leaRel || {}), [id]: best.leaRel };
      state.boyRel = { ...(state.boyRel || {}), [id]: best.otherRel };
      saveState();
      syncDevInputsToSelected();
      renderLoveChart();
      window.ArcadeAudio.fanfare();
      els.devStatus.textContent = `Set ${c.name} to highest possible through Chapter ${best.maxChapter}: Lea ${best.leaPts}/100 (${REL_LABELS[best.leaRel]}), ${c.name.split(' ')[0]} ${best.otherPts}/100 (${REL_LABELS[best.otherRel]})!`;
    });
    els.btnDevFullVitals.addEventListener('click', () => {
      state.health = 100;
      state.confidence = 100;
      updateHud();
      saveState();
      window.ArcadeAudio.fanfare();
      els.devStatus.textContent = 'Health & Confidence restored to 100/100!';
    });
    if (els.btnDevBoyBreakup) {
      els.btnDevBoyBreakup.addEventListener('click', () => {
        if (!state.dating) {
          els.devStatus.textContent = 'Lea is not dating anyone right now! Set a boy to "Boyfriend ♥" first.';
          window.ArcadeAudio.click();
          return;
        }
        const boyId = state.dating;
        const cats = (window.ROMANCE_DATA && window.ROMANCE_DATA.categories) || {};
        const otherBoys = Object.keys(cats).filter((id) => cats[id] === 'boy' && id !== boyId);
        const jealousOther = otherBoys.some((otherId) => isCrushRel(getLeaRelType(otherId)));
        triggerBoyBreakup(boyId, jealousOther ? 'jealousy' : 'low_affection');
      });
    }
    if (els.btnDevNpcDate) {
      els.btnDevNpcDate.addEventListener('click', () => {
        const selectedId = els.devCharSelect ? els.devCharSelect.value : null;
        const cats = (window.ROMANCE_DATA && window.ROMANCE_DATA.categories) || {};
        const preferredBoy = selectedId && cats[selectedId] === 'boy' ? selectedId : null;
        const result = startNpcCouple(preferredBoy, true);
        if (result) {
          renderLoveChart();
          window.ArcadeAudio.chime();
          els.devStatus.textContent = `💞 ${result.boyName} & ${result.partner.partnerName} are now dating! Open ♥ Relationships to see.`;
        } else {
          window.ArcadeAudio.click();
          els.devStatus.textContent = 'All other boys are already dating someone!';
        }
      });
    }
  }

  // Expose read-only & helper hooks for the Crystal Bird Live Call AI, Wardrobe & Crush Date modules
  // Wire Crush Gender Preference buttons (Start Page + Settings Modal)
  document.querySelectorAll('[data-crush-pref]').forEach((btn) => {
    btn.addEventListener('click', () => {
      window.ArcadeAudio.click();
      setCrushPreference(btn.getAttribute('data-crush-pref'));
    });
  });
  syncCrushPrefButtons();

  window.NatureGame = {
    resetAllProgress,
    openResetProgressModal,
    getSavedProgressSummary,
    hasSavedProgress: hasAnyStoredProgress,
    getActivePovId,
    getCurrentChapter: getCurrentChapterNum,
    getRomanceLevel,
    getCrushPreference,
    setCrushPreference,
    isCrushTargetAllowed,
    getEligibleCrushIds,
    getPartnerOf: (id) => {
      if (!id) return null;
      if (id === 'lea' && state.dating && window.CHARACTERS[state.dating]) {
        const c = window.CHARACTERS[state.dating];
        return { id: state.dating, name: c.name, shortName: c.name.split(' ')[0] };
      }
      if (state.dating === id) return { id: 'lea', name: 'Lea Tersen', shortName: 'Lea' };
      const gf = getBoyCurrentGirlfriend(id);
      if (gf) return { id: gf.id, name: gf.name, shortName: gf.shortName };
      const bf = getGirlPartnerBoy(id);
      if (bf) return { id: bf.boyId, name: bf.boyName, shortName: bf.boyShort };
      if (id === 'iezen' && state.flags && state.flags.iezenDatingRochin) {
        return { id: 'rochin', name: 'Rochin', shortName: 'Rochin' };
      }
      return null;
    },
    getActiveOtherCouples: () => {
      const list = [];
      if (state.otherDating) {
        for (const [boyId, info] of Object.entries(state.otherDating)) {
          if (info && info.partnerId) {
            list.push({ boyId, partnerId: info.partnerId, partnerName: info.partnerName || info.partnerId, shortName: info.shortName || info.partnerId });
          }
        }
      }
      return list;
    },
    getPairScore: (idA, idB) => {
      const cA = window.CHARACTERS[idA];
      const cB = window.CHARACTERS[idB];
      if (!cA || !cB) return 30;
      const pair = getPairRelationship(
        { id: idA, name: cA.name, shortName: cA.name.split(' ')[0] },
        { id: idB, name: cB.name, shortName: cB.name.split(' ')[0] }
      );
      return Math.round(((pair.aToB.score || 25) + (pair.bToA.score || 25)) / 2);
    },
    updatePairFeelings: (idA, idB, delta, reason) => {
      const cA = window.CHARACTERS[idA];
      const cB = window.CHARACTERS[idB];
      if (!cA || !cB || !delta) return;
      const nameA = cA.name.split(' ')[0];
      const nameB = cB.name.split(' ')[0];
      const pair = getPairRelationship(
        { id: idA, name: cA.name, shortName: nameA },
        { id: idB, name: cB.name, shortName: nameB }
      );
      const nextA = Math.max(0, Math.min(100, (pair.aToB.score || 25) + delta));
      const nextB = Math.max(0, Math.min(100, (pair.bToA.score || 25) + delta));
      const relFor = (sc, prev) => {
        if (sc >= 68) return 'dating';
        if (sc >= 52) return 'big_crush';
        if (sc >= 34) return 'crush';
        if (sc >= 20) return 'friend';
        if (sc <= 8) return 'wary';
        return prev || 'acquaintance';
      };
      const relA = relFor(nextA, pair.aToB.rel);
      const relB = relFor(nextB, pair.bToA.rel);
      if (idA === 'lea' || idB === 'lea') {
        const otherId = idA === 'lea' ? idB : idA;
        const leaScore = idA === 'lea' ? nextA : nextB;
        const otherScore = idA === 'lea' ? nextB : nextA;
        const leaRelNext = idA === 'lea' ? relA : relB;
        const otherRelNext = idA === 'lea' ? relB : relA;
        state.love = { ...(state.love || {}), [otherId]: leaScore };
        state.boyLove = { ...(state.boyLove || {}), [otherId]: otherScore };
        if (state.dating !== otherId) {
          state.leaRel = { ...(state.leaRel || {}), [otherId]: leaRelNext === 'dating' ? 'big_crush' : leaRelNext };
          state.boyRel = { ...(state.boyRel || {}), [otherId]: otherRelNext === 'dating' ? 'big_crush' : otherRelNext };
        }
      } else {
        state.pairOverrides = { ...(state.pairOverrides || {}) };
        delete state.pairOverrides[`${idB}|${idA}`];
        state.pairOverrides[`${idA}|${idB}`] = {
          aToB: {
            rel: relA,
            score: nextA,
            thought: delta > 0
              ? `“After that secret moment with ${nameB}, I can’t stop thinking about them…”`
              : `“Things got super awkward with ${nameB} after we got interrupted.”`,
          },
          bToA: {
            rel: relB,
            score: nextB,
            thought: delta > 0
              ? `“I really like ${nameA}—I hope nobody ruins what we have.”`
              : `“That interruption totally killed the mood with ${nameA}.”`,
          },
        };
      }
      // If a boy+girl pair reaches 'dating' (>= 68) and neither is taken/siblings, make them an official Linnet couple!
      const boys = ['torrence', 'birkz', 'weliem'];
      const girls = ['lea', 'ylera', 'iezen'];
      const boyId = boys.includes(idA) ? idA : (boys.includes(idB) ? idB : null);
      const girlId = girls.includes(idA) ? idA : (girls.includes(idB) ? idB : null);
      const isSiblings = (boyId === 'torrence' && girlId === 'ylera');
      if (getRomanceLevel() > 0 && !isSiblings && delta > 0 && boyId && girlId && nextA >= 68 && nextB >= 68) {
        if (girlId === 'lea' && getActivePovId() !== 'lea' && !state.dating && (!state.otherDating || !state.otherDating[boyId])) {
          state.dating = boyId;
          state.leaRel = { ...(state.leaRel || {}), [boyId]: 'dating' };
          state.boyRel = { ...(state.boyRel || {}), [boyId]: 'dating' };
          showGossipToast('💞 NEW LINNET COUPLE!', `${nameA} & ${nameB} (NPCs) just started dating!`);
        } else if (girlId !== 'lea' && state.dating !== boyId && (!state.otherDating || !state.otherDating[boyId]) && !getGirlPartnerBoy(girlId)) {
          const gChar = window.CHARACTERS[girlId];
          state.otherDating = {
            ...(state.otherDating || {}),
            [boyId]: { partnerId: girlId, partnerName: gChar.name, shortName: gChar.name.split(' ')[0] },
          };
          showGossipToast('💞 NEW LINNET COUPLE!', `${nameA} & ${nameB} just became official after their secret moment!`);
        }
      } else if (getRomanceLevel() > 0 && !isSiblings && delta > 0 && (relA === 'crush' || relA === 'big_crush')) {
        showGossipToast('♥ SPARKS FLYING!', `${nameA} & ${nameB} grew closer (${nextA}/100)!`);
      }
      saveState();
      updateHud();
    },
    getCurrentNodeId: () => state.nodeId,
    hasMet: (id) => Boolean(state.met && state.met.includes(id)),
    saveDateReturnNode: (nodeId, force = false) => {
      if (nodeId && !isTempStoryNode(nodeId) && window.STORY_CH1[nodeId]) {
        // Never overwrite an already-saved forward return node with an earlier node unless forced!
        if (!force && state.dateReturnNodeId && window.STORY_CH1[state.dateReturnNodeId]) return;
        const nObj = window.STORY_CH1[nodeId];
        // If launching from a linear node that already finished, advance straight to its next node instead of rewinding!
        if (nObj && nObj.next && (!nObj.choices || nObj.choices.length === 0) && window.STORY_CH1[nObj.next]) {
          state.dateReturnNodeId = nObj.next;
          state.returnAtEndOfNode = false;
        } else {
          state.dateReturnNodeId = nodeId;
          state.returnAtEndOfNode = true;
        }
        saveState();
      }
    },
    getSavedDateReturnNode: () => state.dateReturnNodeId,
    getCoupleStyle: () => state.coupleStyle,
    setCoupleStyle: (styleId) => {
      state.coupleStyle = styleId;
      saveState();
    },
    isDateOnCooldown,
    setDateCooldown: (povId, targetId) => {
      setDateCooldown(povId, targetId);
      saveState();
      renderLoveChart();
    },
    getDatingTarget: (povId) => getPovDatingTargetId(povId),
    isDatingTarget: (povId, targetId) => getPovDatingTargetId(povId) === targetId,
    getDanceDate: () => state.danceDate,
    getBoyCurrentGirlfriend,
    checkBoyCheatingBreakup,
    applyBirdCallMessageEffect: (targetId, userMsg) => {
      if (!targetId || !userMsg || !window.CHARACTERS[targetId]) return null;
      const povId = getActivePovId();
      const lower = String(userMsg).toLowerCase().trim();
      const targetChar = window.CHARACTERS[targetId];
      const tName = targetChar.name.split(' ')[0];
      const isBoyTarget = ['torrence', 'birkz', 'weliem', 'kaelen', 'dorian'].includes(targetId);
      const isGirlTarget = ['lea', 'ylera', 'iezen'].includes(targetId);
      const isRomPair = (['torrence', 'birkz', 'weliem'].includes(povId) && isGirlTarget) ||
        (['lea', 'ylera', 'iezen'].includes(povId) && isBoyTarget);

      // Anti-spam check: don't reward identical repeated messages
      state.lastBirdMsgByTarget = state.lastBirdMsgByTarget || {};
      if (state.lastBirdMsgByTarget[targetId] === lower) {
        return { delta: 0, note: null };
      }
      state.lastBirdMsgByTarget[targetId] = lower;

      let delta = 0;
      let label = '';
      let isRomanticMsg = false;
      let forceRel = null;

      // 1) Breakup / harsh rejection / mean words
      const harshRe = /\b(hate you|leave me alone|go away|shut up|annoying|stupid|ugly|boring|worst|dont like you|don't like you|not interested|my enemy|never talk to me)\b/i;
      const breakupRe = /\b(break up|we're over|we are over|i'm dumping|dump you|stop dating)\b/i;
      const strongRomRe = /\b(i like you|i love you|crush on you|kiss you|kiss me|go on a date|date me|be my boyfriend|be my girlfriend|go to the dance|dance with me|ask you out|marry me|in love with you)\b/i;
      const sweetFlirtRe = /\b(cute|handsome|pretty|gorgeous|adorable|miss you|missed you|thinking about you|think about you|butterflies|special to me|hold your hand|blush|sweet|favorite person|dream about you|flirt)\b/i;
      const kindRe = /\b(thank you|thanks|thx|ty|awesome|amazing|cool|nice|sorry|apologize|forgive|care about you|proud of you|best friend|glad we met|here for you|good job|funny|smart|kind|sweet|great|wonderful|brilliant|talented|brave|helpful|appreciate|grateful|lucky to know|happy to talk|love hanging out|fun to talk|you're the best|youre the best|you rock|miss hanging out|hope you're okay|hope youre okay|are you okay|how are you|good morning|good night|goodnight|have a great|stay safe|believe in you|trust you|cheer up|feel better|you matter|respect you|admire you|smile|happy|yay|hug|hugs)\b/i;

      if (breakupRe.test(lower) && getPovDatingTargetId(povId) === targetId) {
        handlePovBreakUp(povId, targetId, true);
        saveState();
        updateHud();
        renderLoveChart();
        return { delta: -12, note: `💔 You broke up with ${tName} over the Crystal Bird!` };
      }

      if (harshRe.test(lower)) {
        delta = -8;
        label = 'Hurt';
        if (/\b(hate you|my enemy)\b/i.test(lower)) forceRel = 'enemy';
        else forceRel = 'wary';
      } else if (isRomPair && getRomanceLevel() > 0 && strongRomRe.test(lower)) {
        delta = 15;
        label = 'Flattered ♥';
        isRomanticMsg = true;
      } else if (isRomPair && getRomanceLevel() > 0 && sweetFlirtRe.test(lower)) {
        delta = 12;
        label = 'Blushing ♥';
        isRomanticMsg = true;
      } else if (kindRe.test(lower)) {
        delta = 12;
        label = 'Really Appreciated ♥';
      }

      // Check if player praised a RIVAL crush right on this call!
      const rivals = (isBoyTarget ? ['torrence', 'birkz', 'weliem'] : ['lea', 'ylera', 'iezen'])
        .filter((id) => id !== targetId && id !== povId);
      const mentionedRival = rivals.find((rId) => {
        const rName = window.CHARACTERS[rId] && window.CHARACTERS[rId].name.split(' ')[0].toLowerCase();
        return rName && lower.includes(rName) && /\b(like|love|cute|kiss|date|handsome|pretty|crush|better)\b/i.test(lower);
      });
      if (mentionedRival && isRomPair && getRomanceLevel() > 0) {
        delta = Math.min(delta, -5);
        label = 'Jealous!';
      }

      if (delta === 0) return { delta: 0, note: null };

      const spec = {
        love: { [targetId]: delta },
        boyLove: { [targetId]: delta },
      };
      if (forceRel) {
        spec.setRel = { [targetId]: forceRel };
        spec.setBoyRel = { [targetId]: forceRel };
      } else if (isRomanticMsg) {
        // Only upgrade rel tier naturally when score is high enough
        const curBoyPts = povId === 'lea' ? getBoyLovePoints(targetId) : 30;
        if (getPovDatingTargetId(povId) !== targetId && curBoyPts + delta >= 32) {
          spec.setBoyRel = { [targetId]: (curBoyPts + delta >= 55) ? 'big_crush' : 'crush' };
        }
      }
      applyRelationshipUpdate(spec);
      updateHud();
      renderLoveChart();
      saveState();

      const sign = delta > 0 ? `+${delta}` : `${delta}`;
      let note = `${delta > 0 ? '♥' : '💔'} ${tName} ${sign} (${label})`;
      if (lastCheatingDramaMsg) {
        note += ` — ${lastCheatingDramaMsg}`;
        lastCheatingDramaMsg = null;
      }
      return { delta, note };
    },
    hasKissed: (a, b) => hasKissedPair(a, b),
    markKissed: (a, b) => markKissedPair(a, b),
    getPairInfo: (povId, targetId) => {
      const a = window.CHARACTERS[povId];
      const b = window.CHARACTERS[targetId];
      if (!a || !b) return null;
      return getPairRelationship(
        { id: povId, name: a.name, shortName: a.name.split(' ')[0] },
        { id: targetId, name: b.name, shortName: b.name.split(' ')[0] }
      );
    },
    showDateDeclineMessage: (msg, fromModal) => {
      if (fromModal && els.askoutBanner) {
        els.askoutBanner.textContent = msg;
        els.askoutBanner.className = 'askout-banner';
        els.askoutBanner.classList.remove('hidden');
      } else if (els.dialogueText) {
        els.dialogueText.textContent = msg;
      }
    },
    goToNode,
    onWardrobeUpdated(charId) {
      const birdSub = document.querySelector('#bird-modal .bird-subtitle');
      const meta = window.WardrobeSystem ? window.WardrobeSystem.getSelectedMeta() : null;
      if (birdSub && meta) {
        birdSub.textContent = `Thumbprint Authorized • ${meta.name}`;
      }
      const curNode = window.STORY_CH1[state.nodeId];
      if (curNode && els.titleOverlay.classList.contains('hidden')) {
        renderStageCharacters(resolveStageVisualsForRomance(curNode).stage, curNode.speaker);
      }
      syncStartPageProgressUI();
    },
    getCallableCharacters() {
      const povId = getActivePovId();
      const baseList = povId === 'lea'
        ? ((window.ROMANCE_DATA && window.ROMANCE_DATA.coreRoster) || ['torrence', 'birkz', 'weliem', 'ylera', 'iezen', 'lezel', 'colper', 'jezzy'])
        : ['lea', 'torrence', 'birkz', 'weliem', 'ylera', 'iezen', 'niesea', 'lezel', 'colper', 'jezzy'];
      const extraMet = (state.met || []).filter((id) => id !== povId && !baseList.includes(id) && window.CHARACTERS[id]);
      return [...baseList.filter((id) => id !== povId && window.CHARACTERS[id]), ...extraMet];
    },
    getCharacterContext(charId) {
      const c = window.CHARACTERS[charId];
      if (!c) return null;
      const curNode = window.STORY_CH1[state.nodeId];
      const povId = getActivePovId();
      const povChar = window.CHARACTERS[povId] || window.CHARACTERS.lea;
      const povShort = povChar ? povChar.name.split(' ')[0] : 'Lea';
      const isLeaPov = povId === 'lea';

      let callerRel, callerScore, otherRel, otherScore, isDatingThisChar;
      if (isLeaPov) {
        callerRel = getLeaRelType(charId);
        callerScore = getLeaLovePoints(charId);
        otherRel = getBoyRelType(charId);
        otherScore = getBoyLovePoints(charId);
        isDatingThisChar = state.dating === charId;
      } else {
        const pair = getPairRelationship(
          { id: povId, name: povChar ? povChar.name : 'Lea Tersen', shortName: povShort },
          { id: charId, name: c.name, shortName: c.name.split(' ')[0] }
        );
        callerRel = pair.aToB.rel;
        callerScore = pair.aToB.score;
        otherRel = pair.bToA.rel;
        otherScore = pair.bToA.score;
        isDatingThisChar = Boolean(pair.isDatingEachOther);
      }

      const otherCouple = getOtherDating(charId);
      const girlCouple = getGirlPartnerBoy(charId);
      const leaBf = (!isLeaPov && charId === 'lea' && state.dating && state.dating !== povId && window.CHARACTERS[state.dating])
        ? window.CHARACTERS[state.dating].name
        : null;
      return {
        id: charId,
        name: c.name,
        shortName: c.name.split(' ')[0],
        callerId: povId,
        callerName: povChar ? povChar.name : 'Lea Tersen',
        callerShort: povShort,
        role: c.role || '',
        img: c.img || 'assets/item_bird.png',
        pitch: c.pitch || 430,
        category: (window.ROMANCE_DATA && window.ROMANCE_DATA.categories && window.ROMANCE_DATA.categories[charId]) || 'other',
        leaRel: callerRel,
        leaRelLabel: REL_LABELS[callerRel] || callerRel,
        leaScore: callerScore,
        otherRel,
        otherRelLabel: REL_LABELS[otherRel] || otherRel,
        otherScore,
        dating: getPovDatingTargetId(povId),
        isDatingThisChar,
        coupleStyle: state.coupleStyle || null,
        datingOther: (otherCouple && otherCouple.partnerId !== povId) ? otherCouple.partnerName : leaBf,
        girlDatingBoy: (girlCouple && girlCouple.boyId !== povId) ? girlCouple.boyName : null,
        brokeUpWithLea: Boolean(isLeaPov && state.exes && state.exes[charId] && state.exes[charId].byBoy),
        chapter: (curNode && curNode.chapter) || 1,
        location: (curNode && curNode.locationLabel) || 'Nature',
        mood: state.mood || 'relaxed',
      };
    },
  };

  // Wire Title Screen Romance Off/On switch
  const romBox = document.getElementById('romance-level-box');
  const startRomToggleBtns = document.querySelectorAll('#start-romance-toggle [data-rom-toggle]');
  const romBadge = document.getElementById('romance-level-badge');
  const romDesc = document.getElementById('romance-level-desc');
  function syncRomanceLevelUI(lvl) {
    const normalized = Number(lvl) > 0 ? 2 : 0;
    selectedRomanceLevel = normalized;
    try { localStorage.setItem(ROMANCE_LEVEL_KEY, String(normalized)); } catch (_) {}
    if (state) state.romanceLevel = normalized;
    const labelText = ROMANCE_LEVEL_LABELS[normalized];
    const descText = ROMANCE_LEVEL_DESCS[normalized];
    startRomToggleBtns.forEach((btn) => {
      const isAct = Number(btn.dataset.romToggle) === normalized;
      btn.classList.toggle('active', isAct);
      btn.setAttribute('aria-checked', String(isAct));
    });
    if (romBadge) romBadge.textContent = labelText;
    if (romDesc) romDesc.textContent = descText;
    if (romBox) romBox.dataset.romanceTier = getRomanceTierName(normalized);
    document.body.classList.remove('romance-max-mode');
  }
  syncRomanceLevelUI(selectedRomanceLevel);
  startRomToggleBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      window.ArcadeAudio.click();
      syncRomanceLevelUI(Number(btn.dataset.romToggle));
    });
  });

  const btnWardrobeShop = document.getElementById('btn-wardrobe-shop');
  if (btnWardrobeShop) {
    btnWardrobeShop.addEventListener('click', async () => {
      window.ArcadeAudio.click();
      const wModal = document.getElementById('wardrobe-modal');
      if (wModal && wModal.open) wModal.close();
      if (els.titleOverlay && !els.titleOverlay.classList.contains('hidden')) {
        els.titleOverlay.classList.add('hidden');
      }
      if (window.ScriptLoader && window.ScriptLoader.ensureGameplayModules) {
        await window.ScriptLoader.ensureGameplayModules();
      }
      if (window.ExtraMoments && window.ExtraMoments.launchDressShoppingScene) {
        const yleraScore = getLeaLovePoints('ylera') + getBoyLovePoints('ylera');
        const iezenScore = (state.met && state.met.includes('iezen')) ? (getLeaLovePoints('iezen') + getBoyLovePoints('iezen')) : -1;
        const closestGirl = iezenScore > yleraScore ? 'iezen' : 'ylera';
        const crushBoy = pickDressShoppingBoy();
        window.ExtraMoments.launchDressShoppingScene(closestGirl, crushBoy);
      }
    });
  }

    // --- Family Trust & Punishments Helpers ---
    function getFamilyState() {
      if (!state.family || typeof state.family !== 'object') {
        state.family = { trust: 75, punishments: { grounded: 0, birdConfiscated: 0, curfew: 0 } };
      }
      if (!state.family.punishments) {
        state.family.punishments = { grounded: 0, birdConfiscated: 0, curfew: 0 };
      }
      return state.family;
    }

    function updateFamilyHudChip() {
      const chip = document.getElementById('hud-family-chip');
      if (!chip) return;
      const p = getFamilyState().punishments;
      const active = [];
      if (p.grounded > 0) active.push('🏠 GROUNDED');
      if (p.birdConfiscated > 0) active.push('📵 NO BIRD');
      if (p.curfew > 0) active.push('⏰ CURFEW');
      if (active.length > 0) {
        chip.textContent = active.join(' • ');
        chip.classList.remove('hidden');
      } else {
        chip.classList.add('hidden');
      }
    }

    function adjustFamilyTrust(delta) {
      const f = getFamilyState();
      f.trust = Math.max(0, Math.min(100, (typeof f.trust === 'number' ? f.trust : 75) + delta));
      updateFamilyHudChip();
      saveState();
      return f.trust;
    }

    function applyFamilyPunishment(spec) {
      if (!spec || !spec.type) return;
      const p = getFamilyState().punishments;
      const t = Math.max(1, Number(spec.turns) || 2);
      if (spec.type === 'grounded' || spec.type === 'both' || spec.type === 'all') p.grounded = Math.max(p.grounded || 0, t);
      if (spec.type === 'birdConfiscated' || spec.type === 'both' || spec.type === 'all') p.birdConfiscated = Math.max(p.birdConfiscated || 0, t);
      if (spec.type === 'curfew' || spec.type === 'all') p.curfew = Math.max(p.curfew || 0, t);
      if (window.PersonalitySystem) {
        window.PersonalitySystem.adjustPoints(getActivePovId(), { honesty: -2, loyalty: -1 }, 'Got grounded / punished by parents');
      }
      updateFamilyHudChip();
      saveState();
    }

    function clearFamilyPunishments() {
      const p = getFamilyState().punishments;
      p.grounded = 0;
      p.birdConfiscated = 0;
      p.curfew = 0;
      updateFamilyHudChip();
      saveState();
    }

    function tickFamilyPunishments() {
      const p = getFamilyState().punishments;
      let changed = false;
      ['grounded', 'birdConfiscated', 'curfew'].forEach((k) => {
        if (p[k] > 0) { p[k] -= 1; changed = true; }
      });
      if (changed) updateFamilyHudChip();
    }

    function pickDressShoppingBoy() {
      if (state.dating && window.CHARACTERS[state.dating]) {
        state.lastDressShopBoy = state.dating;
        return state.dating;
      }
      if (state.danceDate && state.danceDate !== 'solo' && window.CHARACTERS[state.danceDate]) {
        state.lastDressShopBoy = state.danceDate;
        return state.danceDate;
      }
      const customBoys = Object.values(window.CHARACTERS || {})
        .filter((c) => c && c.isCustom && c.gender === 'boy')
        .map((c) => c.id);
      const allBoys = ['birkz', 'weliem', 'torrence', 'kaelen', 'dorian', ...customBoys]
        .filter((id) => window.CHARACTERS[id] && (!state.met || state.met.length < 4 || state.met.includes(id) || ['birkz', 'weliem', 'torrence'].includes(id)));
      const scored = allBoys.map((id) => ({ id, score: getLeaLovePoints(id) + getBoyLovePoints(id) }));
      scored.sort((a, b) => b.score - a.score);
      const topScore = scored[0] ? scored[0].score : 0;
      // Include all boys within 12 points of the top score (or all 3 core boys if fresh) so it's NOT always Torrence!
      let contenders = scored.filter((x) => x.score >= topScore - 12).map((x) => x.id);
      if (contenders.length < 2) contenders = ['birkz', 'weliem', 'torrence'].filter((id) => window.CHARACTERS[id]);
      const nonRepeat = contenders.filter((id) => id !== state.lastDressShopBoy);
      const pool = nonRepeat.length > 0 ? nonRepeat : contenders;
      const chosen = pool[Math.floor(Math.random() * pool.length)] || 'birkz';
      state.lastDressShopBoy = chosen;
      return chosen;
    }

    function syncFamilyModalUI() {
      const f = getFamilyState();
      const povId = getActivePovId();
      const fam = (window.FamilySystem && window.FamilySystem.getParentsForPov)
        ? window.FamilySystem.getParentsForPov(povId)
        : { momName: 'Lezel', dadName: 'Colper' };
      const partner = (window.FamilySystem && window.FamilySystem.getActivePartnerOrCrush)
        ? window.FamilySystem.getActivePartnerOrCrush(povId)
        : { name: 'Birkz', isDating: false };
      const subEl = document.getElementById('family-modal-subtitle');
      const scoreEl = document.getElementById('family-trust-score');
      const fillEl = document.getElementById('family-trust-fill');
      const pillEl = document.getElementById('family-trust-pill');
      const punishCard = document.getElementById('family-punish-card');
      const punishBadges = document.getElementById('family-punish-badges');
      const dinnerTitle = document.getElementById('btn-fam-dinner-title');
      const dinnerDesc = document.getElementById('btn-fam-dinner-desc');

      if (subEl) subEl.textContent = `${fam.momName} & ${fam.dadName} • Keep their trust high!`;
      if (scoreEl) scoreEl.textContent = `${f.trust} / 100`;
      if (fillEl) fillEl.style.width = `${f.trust}%`;
      if (pillEl) {
        pillEl.textContent = f.trust >= 80 ? '🌟 Proud & Trusting'
          : f.trust >= 55 ? '💛 Warm & Watching'
          : f.trust >= 30 ? '⚠️ Disappointed'
          : '🚨 Very Disappointed!';
      }
      if (dinnerTitle) dinnerTitle.textContent = partner.isDating ? `DINNER WITH ${partner.name.toUpperCase()}` : `INVITE ${partner.name.toUpperCase()} TO DINNER`;
      if (dinnerDesc) dinnerDesc.textContent = partner.isDating
        ? `Invite your ${partner.name} over for dimpleberry pie—watch how you act in front of Mom & Dad!`
        : `Invite ${partner.name} over for dinner—be polite, or risk getting grounded!`;

      const p = f.punishments;
      const items = [];
      if (p.grounded > 0) items.push(`🏠 Grounded — No Dates (${p.grounded} left)`);
      if (p.birdConfiscated > 0) items.push(`📵 Crystal Bird Confiscated (${p.birdConfiscated} left)`);
      if (p.curfew > 0) items.push(`⏰ Strict Curfew (${p.curfew} left)`);
      if (punishCard && punishBadges) {
        if (items.length > 0) {
          punishCard.classList.remove('hidden');
          punishBadges.innerHTML = items.map((txt) => `<span class="family-punish-badge">${txt}</span>`).join('');
        } else {
          punishCard.classList.add('hidden');
          punishBadges.innerHTML = '';
        }
      }
    }

    const familyModal = document.getElementById('family-modal');
    const btnFamilyHub = document.getElementById('btn-family-hub');
    const hudFamilyChip = document.getElementById('hud-family-chip');
    const btnCloseFamily = document.getElementById('btn-close-family');
    const openFamilyHub = () => {
      window.ArcadeAudio.click();
      syncFamilyModalUI();
      if (familyModal && !familyModal.open) familyModal.showModal();
    };
    if (btnFamilyHub) btnFamilyHub.addEventListener('click', openFamilyHub);
    if (hudFamilyChip) hudFamilyChip.addEventListener('click', openFamilyHub);
    if (btnCloseFamily && familyModal) btnCloseFamily.addEventListener('click', () => familyModal.close());
    if (familyModal) {
      familyModal.addEventListener('click', (e) => { if (e.target === familyModal) familyModal.close(); });
    }
    const wireFamBtn = (btnId, fn) => {
      const b = document.getElementById(btnId);
      if (!b) return;
      b.addEventListener('click', () => {
        window.ArcadeAudio.click();
        if (familyModal && familyModal.open) familyModal.close();
        if (window.FamilySystem) fn();
      });
    };
    wireFamBtn('btn-fam-mom', () => window.FamilySystem.launchMomMoment());
    wireFamBtn('btn-fam-dad', () => window.FamilySystem.launchDadMoment());
    wireFamBtn('btn-fam-dinner', () => window.FamilySystem.launchPartnerDinner());
    wireFamBtn('btn-fam-redeem', () => window.FamilySystem.launchParentRedemption());

    // Hydrate saved progress from localStorage before binding subsystems so Start Page & Personality Studio stay in sync
    const savedOnLoad = loadSavedState();
    if (savedOnLoad) {
      state = savedOnLoad;
    }

    // Bind Personality Points & Living NPC Engine
    if (window.PersonalitySystem && window.PersonalitySystem.bindEngine) {
      window.PersonalitySystem.bindEngine({
        getState: () => state,
        saveState: () => saveState(),
        api: {
          getActivePovId,
          getCurrentNodeId: () => state.nodeId,
          getCurrentChapterNum,
          getRomanceLevel,
          getPovDatingTargetId,
          isBoyCharacter,
          isGirlCharacter,
          getEligibleCrushIds,
          applyRelationshipUpdate,
          applyVitalsDelta,
          showGossipToast,
          renderLoveChart,
          updatePairFeelings: (a, b, d, r) => window.NatureGame.updatePairFeelings(a, b, d, r),
        },
      });
    }

    // Bind Classic & Modern CYOA Mechanics Engine (Satchel, Fate Rolls, Flowchart, Bookmarks, Undo, Log & Endings)
    if (window.CYOAMechanics && window.CYOAMechanics.init) {
      window.CYOAMechanics.init({
        getState: () => state,
        setState: (next) => {
          state = next;
        },
        saveState: (immediate = false) => saveState(immediate),
        api: {
          getActivePovId,
          goToNode,
          advanceDialogue,
          hasMoreLines: hasMoreLinesInNode,
          applyVitalsDelta,
          openBirdModal,
        },
      });
    }

    // Initialize UI
    buildMoodMirror();
    updateHud();
    updateFamilyHudChip();
    syncStartPageProgressUI();
  if (window.ScriptLoader) {
    window.ScriptLoader.scheduleIdlePreload();
  }
})();
