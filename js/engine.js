// Core CYOA Visual Novel Engine for Nature: The Opal's Awakening
(() => {
  const SAVE_KEY = 'nature_arcade_ch1_save_v1';
  const ROMANCE_LEVEL_KEY = 'nature_romance_level_v1';
  const ROMANCE_LEVEL_LABELS = {
    0: '0/10 • No Romance (Pure Friendship)',
    1: '1/10 • Tiny Hints Only',
    2: '2/10 • Very Subtle Sparks',
    3: '3/10 • Gentle Slow-Burn',
    4: '4/10 • Light Crushes',
    5: '5/10 • Balanced Story & Romance',
    6: '6/10 • Classic Nature Romance',
    7: '7/10 • High Romance & Crushes',
    8: '8/10 • Sweet Drama & Flirting',
    9: '9/10 • Intense Confessions',
    10: '10/10 • Full Dating & Romance ♥',
  };

  function loadSavedRomanceLevel() {
    try {
      const v = Number(localStorage.getItem(ROMANCE_LEVEL_KEY));
      if (!Number.isNaN(v) && v >= 0 && v <= 10) return Math.round(v);
    } catch (_) {}
    return 7;
  }

  let selectedRomanceLevel = loadSavedRomanceLevel();

  function getRomanceLevel() {
    if (typeof state !== 'undefined' && state && typeof state.romanceLevel === 'number') {
      return Math.max(0, Math.min(10, Math.round(state.romanceLevel)));
    }
    return selectedRomanceLevel;
  }

  function getRomanceGainMultiplier() {
    const lvl = getRomanceLevel();
    if (lvl === 0) return 0;
    if (lvl <= 2) return 0.55;
    if (lvl <= 4) return 0.8;
    if (lvl <= 6) return 1.0;
    if (lvl <= 8) return 1.25;
    if (lvl === 9) return 1.5;
    return 1.8;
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
    btnContinue: document.getElementById('btn-continue'),
    crtScreen: document.getElementById('crt-screen'),
    stageViewport: document.getElementById('stage-viewport'),
    stageBg: document.getElementById('stage-bg'),
    stageFx: document.getElementById('stage-fx'),
    slotLeft: document.getElementById('slot-left'),
    slotCenter: document.getElementById('slot-center'),
    slotRight: document.getElementById('slot-right'),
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

  function defaultState() {
    return {
      nodeId: 'start',
      mood: 'relaxed',
      score: null,
      school: 'Unassigned',
      opalUnlocked: false,
      achievements: [],
      met: ['lea'],
      visitedLocations: ['normal_home'],
      traits: { bold: 0, curious: 0, warm: 0, playful: 0 },
      flags: {},
      love: {},
      boyLove: {},
      leaRel: {},
      boyRel: {},
      dating: null,
      askedByBoy: {},
      thinkingAbout: {},
      boyThinking: {},
      exes: {},
      rejectedBoy: {},
      otherDating: {},
      datingTension: 0,
      scenesDating: 0,
      scenesSinceNpcDate: 0,
      npcEventChapter: 0,
      appliedRelNodes: {},
      firstKissed: {},
      romanceLevel: selectedRomanceLevel,
      health: 100,
      confidence: 75,
    };
  }

  let state = defaultState();
  let typingTimer = null;
  let fullText = '';
  let isTyping = false;
  let toastTimer = null;

  // --- Save / Load ---
  function saveState() {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  function loadSavedState() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (parsed && parsed.nodeId && window.STORY_CH1[parsed.nodeId]) {
        return { ...defaultState(), ...parsed };
      }
    } catch (_) {}
    return null;
  }

  // --- Mood Helper ---
  function applyMoodToRig(rigEl, moodKey) {
    const mood = window.LEA_MOODS[moodKey] || window.LEA_MOODS.relaxed;
    rigEl.style.setProperty('--lea-hair-color', mood.hex);
    rigEl.dataset.mood = moodKey;
    const filterKey = rigEl.dataset.filter || 'stage';
    const floodEl = document.getElementById(`lea-hair-flood-${filterKey}`);
    if (floodEl) {
      floodEl.setAttribute('flood-color', mood.hex);
    }
    const faceImg = rigEl.querySelector('.lea-face-img');
    if (faceImg) faceImg.src = mood.face;
  }

  function updateHud() {
    const mood = window.LEA_MOODS[state.mood] || window.LEA_MOODS.relaxed;
    els.hudMoodSwatch.style.backgroundColor = mood.hex;
    els.hudMoodLabel.textContent = `${mood.label.toUpperCase()} (${mood.colorName.toUpperCase()})`;

    if (state.opalUnlocked) {
      els.hudPendantImg.src = 'assets/item_pendant_opal.png';
      els.hudScore.textContent = `SCORE: ${state.score}`;
      els.hudPendant.classList.add('opal-unlocked');
    } else {
      els.hudPendantImg.src = 'assets/item_pendant_white.png';
      els.hudScore.textContent = 'SCORE: ---';
      els.hudPendant.classList.remove('opal-unlocked');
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
  }

  function applyVitalsDelta(healthDelta = 0, confDelta = 0) {
    if (healthDelta) state.health = Math.max(0, Math.min(100, (state.health ?? 100) + healthDelta));
    if (confDelta) state.confidence = Math.max(0, Math.min(100, (state.confidence ?? 75) + confDelta));
    updateHud();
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
    if (els.birdModal && els.birdModal.open) els.birdModal.close();
    if (els.moodModal && els.moodModal.open) els.moodModal.close();
    if (els.boyAsksModal && els.boyAsksModal.open) els.boyAsksModal.close();
    if (els.boyBreakupModal && els.boyBreakupModal.open) els.boyBreakupModal.close();

    if (reason === 'health') {
      els.gameoverTitle.textContent = 'LEA RAN OUT OF HEALTH!';
      els.gameoverText.textContent = 'Lea pushed her body and energy way too far and collapsed. You must replay the chapter to keep her safe!';
    } else {
      els.gameoverTitle.textContent = 'LEA LOST ALL CONFIDENCE!';
      els.gameoverText.textContent = 'Overwhelmed and doubting herself, Lea couldn’t keep going. You must replay the chapter and rebuild her confidence!';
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
    els.toastTitle.textContent = window.ACHIEVEMENTS[id].title;
    els.toast.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => els.toast.classList.add('hidden'), 3200);
  }

  // --- Ambient Stage FX ---
  function renderFx(type) {
    els.stageFx.innerHTML = '';
    if (!type || type === 'none' || type === 'bubbles') return;
    const count = 10;
    for (let i = 0; i < count; i++) {
      const node = document.createElement('div');
      node.className = `fx-particle ${type === 'snow' ? 'fx-snow' : 'fx-mote'}`;
      node.style.left = `${(i * 13 + 7) % 92}%`;
      node.style.animationDuration = `${4 + (i % 4) * 1.1}s`;
      node.style.animationDelay = `${(i % 5) * 0.6}s`;
      els.stageFx.appendChild(node);
    }
  }

  // --- Character Staging ---
  function createLeaRigElement(moodKey) {
    const rig = document.createElement('div');
    rig.className = 'lea-rig char-sprite';
    rig.dataset.filter = 'stage';
    rig.innerHTML = `
      <img class="lea-layer lea-hair-img lea-hair-stage" src="assets/lea_hair_mask.png" alt="">
      <img class="lea-layer lea-body-img" src="assets/lea_body.png" alt="Lea">
      <img class="lea-layer lea-face-img" src="assets/lea_face_relaxed.png" alt="">
    `;
    applyMoodToRig(rig, moodKey);
    return rig;
  }

  function renderStageCharacters(stageSpec = {}, activeSpeaker = null) {
    const container = document.getElementById('stage-characters');
    if (!container) return;
    container.innerHTML = '';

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

      const selectedPlayable = window.WardrobeSystem ? window.WardrobeSystem.getSelectedChar() : 'lea';
      const activeOutfit = window.WardrobeSystem ? window.WardrobeSystem.getOutfit() : null;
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

      container.appendChild(wrap);
    }
  }

  // --- Typewriter & Turn-by-Turn Dialogue ---
  let activeLines = null;
  let activeLineIdx = 0;

  function hasMoreLinesInNode() {
    return Array.isArray(activeLines) && activeLineIdx < activeLines.length - 1;
  }

  function finishTyping() {
    clearInterval(typingTimer);
    typingTimer = null;
    isTyping = false;
    document.body.classList.remove('is-typing');
    els.dialogueText.textContent = fullText;
    const node = window.STORY_CH1[state.nodeId];
    if (hasMoreLinesInNode()) {
      els.advanceCaret.classList.remove('hidden');
      return;
    }
    if (node && node.choices && node.choices.length > 0) {
      renderChoices(node.choices);
      els.advanceCaret.classList.add('hidden');
    } else if (node && resolveNextNode(node)) {
      els.advanceCaret.classList.remove('hidden');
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
    if (lineMood && lineMood !== state.mood) {
      state.mood = lineMood;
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
    } else {
      els.speakerTag.classList.add('hidden');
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
    renderStageCharacters(node.stage, speakerId);
    updateRomanceCueBanner(node, speakerId);
    renderRomanceQuickBar(node);
  }

  function getStageRomanticTargets(node) {
    if (!node || !node.stage) return [];
    const povId = getActivePovId();
    const isBoyPov = povId === 'torrence' || povId === 'birkz' || povId === 'weliem';
    const stageIds = Array.isArray(node.stage)
      ? node.stage.map((a) => a && a.id)
      : Object.values(node.stage).map((v) => (typeof v === 'string' ? v : v && v.id));
    return stageIds.filter((id, idx) => {
      if (!id || id === povId || stageIds.indexOf(id) !== idx) return false;
      if ((povId === 'torrence' && id === 'ylera') || (povId === 'ylera' && id === 'torrence')) return false;
      if (isBoyPov) return id === 'lea' || id === 'ylera' || id === 'iezen';
      return id === 'torrence' || id === 'birkz' || id === 'weliem';
    });
  }

  function getPairKeySorted(a, b) {
    return [a, b].sort().join('|');
  }

  function hasKissedPair(a, b) {
    return Boolean(state.firstKissed && state.firstKissed[getPairKeySorted(a, b)]);
  }

  function markKissedPair(a, b) {
    state.firstKissed = { ...(state.firstKissed || {}), [getPairKeySorted(a, b)]: true };
  }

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

    if (explicitBad || hasTeacher || isPublicBadBg) {
      return { ok: false, reason: 'public', isDatingNow, otherRel, otherPts };
    }
    if (isDatingNow) {
      return { ok: true, reason: 'dating', isDatingNow, otherRel, otherPts };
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
      // BAD TIMING — negative relationship impact!
      window.ArcadeAudio.click();
      state.mood = 'embarrassed';
      applyRelationshipUpdate({
        love: { [targetId]: -3 },
        boyLove: { [targetId]: -10 },
      });
      applyVitalsDelta(0, -6);
      saveState();
      const awkwardMsg = timing.reason === 'public'
        ? `${tName} blinks and gently steps back, glancing around nervously. “Whoa—${caller}, wait… not right here in front of everyone!” (Awkward timing: -10 feelings)`
        : timing.reason === 'too_soon'
          ? `${tName} freezes and pulls back, looking totally caught off guard. “Uh… ${caller}, we barely know each other yet! That’s way too fast.” (Too soon: -10 feelings)`
          : `${tName} gently catches your shoulders and steps back with a tense smile. “${caller}… I really care about you, I’m just not ready for that right now.” (Not the right time: -10 feelings)`;
      els.dialogueText.textContent = awkwardMsg;
      updateHud();
      updateRomanceCueBanner(node, targetId);
      return;
    }

    // RIGHT MOMENT!
    window.ArcadeAudio.fanfare();
    state.mood = 'in_love';
    const firstTime = !hasKissedPair(povId, targetId);
    markKissedPair(povId, targetId);
    const pts = kissKind === 'long_kiss' ? 14 : 15;
    applyRelationshipUpdate({
      love: { [targetId]: pts },
      boyLove: { [targetId]: pts },
      setRel: { [targetId]: timing.isDatingNow ? 'dating' : 'big_crush' },
      setBoyRel: { [targetId]: timing.isDatingNow ? 'dating' : 'big_crush' },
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
      els.dialogueText.textContent = `${tName} holds your hands, leans close, and shares a long, sweet, heart-melting kiss with you—${flair}! When you finally pull back, ${tName} smiles softly: “I never want this moment to end, ${caller}.”`;
    } else if (firstTime) {
      els.dialogueText.textContent = `Everything goes quiet as you and ${tName} lean in and share your very first kiss—${flair}! Both of you blush bright pink, and ${tName} whispers with a dizzy grin: “Whoa… I’m so glad that was with you, ${caller}.”`;
    } else {
      els.dialogueText.textContent = `You lean in and share a sweet kiss with ${tName}—${flair}! ${tName} smiles warmly, holding your hand a little tighter.`;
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
    const pitch = speakerId && window.CHARACTERS[speakerId]
      ? window.CHARACTERS[speakerId].pitch
      : 430;
    typeText(line.text, pitch);
  }

  function typeText(text, pitch = 440) {
    clearInterval(typingTimer);
    fullText = text;
    isTyping = true;
    document.body.classList.add('is-typing');
    els.dialogueText.textContent = '';
    els.choicesList.innerHTML = '';
    els.advanceCaret.classList.add('hidden');

    let i = 0;
    typingTimer = setInterval(() => {
      i += 1;
      els.dialogueText.textContent = fullText.slice(0, i);
      if (i % 3 === 0 && fullText[i - 1] !== ' ') {
        window.ArcadeAudio.blip(pitch);
      }
      if (i >= fullText.length) {
        finishTyping();
      }
    }, 18);
  }

  function matchesCondition(cond) {
    if (!cond) return true;
    const romLvl = getRomanceLevel();
    if (typeof cond.minRomance === 'number' && romLvl < cond.minRomance) return false;
    if (typeof cond.maxRomance === 'number' && romLvl > cond.maxRomance) return false;
    if (!cond.flag) return true;
    const val = state.flags ? state.flags[cond.flag] : undefined;
    if ('not' in cond) return val !== cond.not;
    return val === cond.value;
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
    if (choice.romanticOnly) return true;
    if (choice.setRel && Object.values(choice.setRel).some((r) => r === 'crush' || r === 'big_crush' || r === 'dating')) return true;
    if (choice.setBoyRel && Object.values(choice.setBoyRel).some((r) => r === 'crush' || r === 'big_crush' || r === 'dating')) return true;
    if (/flirt|confess|kiss|date me|choose (birkz|torrence|weliem)/i.test(choice.label || '')) return true;
    return false;
  }

  function renderChoices(choices) {
    els.choicesList.innerHTML = '';
    const romLvl = getRomanceLevel();
    let visibleChoices = choices.filter((c) => {
      if (typeof c.minRomance === 'number' && romLvl < c.minRomance) return false;
      if (typeof c.maxRomance === 'number' && romLvl > c.maxRomance) return false;
      return matchesCondition(c.showIf);
    });
    if (romLvl === 0) {
      const nonRom = visibleChoices.filter((c) => !isPurelyRomanticChoice(c));
      if (nonRom.length > 0) visibleChoices = nonRom;
    }
    visibleChoices.forEach((choice, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = choice.major ? 'choice-btn choice-major' : 'choice-btn';
      const romTag = (typeof choice.minRomance === 'number' && choice.minRomance >= 8)
        ? '<span class="major-tag">♥ ROMANCE</span> '
        : '';
      const badge = choice.major ? '<span class="major-tag">BIG CHOICE</span> ' : romTag;
      btn.innerHTML = `<span class="choice-key">${idx + 1}</span>${badge}${choice.label}`;
      btn.addEventListener('click', () => handleChoice(choice));
      els.choicesList.appendChild(btn);
    });

    // Inject a contextual First Kiss / Long Kiss choice ONLY in real choice moments (not every random line!)
    const curNode = window.STORY_CH1[state.nodeId];
    if (curNode && romLvl >= 8 && !curNode.noKissChoice) {
      const targets = getStageRomanticTargets(curNode);
      if (targets.length === 1) {
        const targetId = targets[0];
        const targetChar = window.CHARACTERS[targetId];
        const povId = getActivePovId();
        const isDatingNow = getPovDatingTargetId(povId) === targetId;
        const alreadyKissed = hasKissedPair(povId, targetId);
        const alreadyHasKissChoice = visibleChoices.some((c) => /kiss/i.test(c.label || ''));
        if (targetChar && !alreadyHasKissChoice) {
          const tName = targetChar.name.split(' ')[0];
          let kissKind = null;
          let kissLabel = null;
          if (isDatingNow && romLvl >= 9) {
            kissKind = 'long_kiss';
            kissLabel = `Share a long, sweet kiss with ${tName}`;
          } else if (!alreadyKissed && romLvl >= 8) {
            kissKind = 'first_kiss';
            kissLabel = `Lean in for your first kiss with ${tName}`;
          } else if (alreadyKissed && romLvl >= 10) {
            kissKind = 'sweet_kiss';
            kissLabel = `Share a sweet kiss with ${tName}`;
          }
          if (kissKind && kissLabel) {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'choice-btn';
            const nextIdx = visibleChoices.length + 1;
            btn.innerHTML = `<span class="choice-key">${nextIdx}</span><span class="major-tag">♥ MOMENT</span> ${kissLabel}`;
            btn.addEventListener('click', () => {
              handleContextualKiss(curNode, targetId, kissKind);
              btn.remove();
            });
            els.choicesList.appendChild(btn);
          }
        }
      }
    }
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
      if (pts <= 0) return pts;
      const isRom = catsMap[id] === 'boy' || id === 'lea';
      if (!isRom || romLvl === 0) return pts;
      return Math.max(1, Math.round(pts * romMult));
    };
    const sanitizeRelForRomanceLevel = (rel) => {
      if (romLvl === 0 && (rel === 'crush' || rel === 'big_crush' || rel === 'dating')) {
        return 'best_friend';
      }
      return rel;
    };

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
            state.datingTension = (state.datingTension || 0) + 1;
          }
        }
        if (pts !== 0 && window.CHARACTERS[id]) {
          const sign = pts > 0 ? `+${pts}` : `${pts}`;
          changedNames.push(`${window.CHARACTERS[id].name.split(' ')[0]} ${sign}`);
        }
      }
    }
    if (spec.boyLove) {
      for (const [id, pts] of Object.entries(spec.boyLove)) {
        const curOther = state.boyLove[id] !== undefined ? state.boyLove[id] : (startsBoy[id] || 4);
        state.boyLove[id] = Math.max(0, Math.min(100, curOther + pts));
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

    // Track live POV-to-other pair changes so "Any Two" & POV Relationships update dynamically!
    const activePov = getActivePovId();
    if (activePov && activePov !== 'lea') {
      state.pairOverrides = { ...(state.pairOverrides || {}) };
      const touchedIds = new Set([
        ...Object.keys(spec.love || {}),
        ...Object.keys(spec.boyLove || {}),
        ...Object.keys(spec.setRel || {}),
        ...Object.keys(spec.setBoyRel || {}),
      ]);
      for (const targetId of touchedIds) {
        if (!targetId || targetId === activePov || targetId === 'lea') continue;
        const pA = { id: activePov, name: (window.CHARACTERS[activePov] && window.CHARACTERS[activePov].name) || activePov, shortName: ((window.CHARACTERS[activePov] && window.CHARACTERS[activePov].name) || activePov).split(' ')[0] };
        const pB = { id: targetId, name: (window.CHARACTERS[targetId] && window.CHARACTERS[targetId].name) || targetId, shortName: ((window.CHARACTERS[targetId] && window.CHARACTERS[targetId].name) || targetId).split(' ')[0] };
        const cur = getPairRelationship(pA, pB);
        const dA = (spec.love && spec.love[targetId]) || 0;
        const dB = (spec.boyLove && spec.boyLove[targetId] !== undefined) ? spec.boyLove[targetId] : dA;
        const newA = {
          ...cur.aToB,
          score: Math.max(0, Math.min(100, (cur.aToB.score || 0) + dA)),
          rel: (spec.setRel && spec.setRel[targetId]) || cur.aToB.rel,
        };
        const newB = {
          ...cur.bToA,
          score: Math.max(0, Math.min(100, (cur.bToA.score || 0) + dB)),
          rel: (spec.setBoyRel && spec.setBoyRel[targetId]) || cur.bToA.rel,
        };
        state.pairOverrides[`${activePov}|${targetId}`] = { aToB: newA, bToA: newB };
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
    window.ArcadeAudio.click();
    if (choice.sfx && window.ArcadeAudio[choice.sfx]) {
      window.ArcadeAudio[choice.sfx]();
    }
    if (choice.mood) state.mood = choice.mood;
    if (choice.trait && state.traits[choice.trait] !== undefined) {
      state.traits[choice.trait] += 1;
    }
    if (choice.setFlags) {
      state.flags = { ...(state.flags || {}), ...choice.setFlags };
    }
    applyRelationshipUpdate(choice);
    if (choice.achievement) unlockAchievement(choice.achievement);
    if (choice.health || choice.confidence) {
      if (applyVitalsDelta(choice.health || 0, choice.confidence || 0)) return;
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
    const targetNext = resolveNextNode(choice);
    if (targetNext) {
      goToNode(targetNext);
    }
  }

  function goToNode(nodeId) {
    const node = window.STORY_CH1[nodeId];
    if (!node) return;
    state.nodeId = nodeId;

    if (node.mood) state.mood = node.mood;
    if (node.setFlags) {
      state.flags = { ...(state.flags || {}), ...node.setFlags };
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
    if (node.pov && node.pov !== 'lea' && node.chapter) {
      syncCanonLeaRelationshipsForChapter(node.chapter);
    }
    state.appliedRelNodes = state.appliedRelNodes || {};
    if (!state.appliedRelNodes[nodeId] && (node.love || node.boyLove || node.setRel || node.setBoyRel)) {
      state.appliedRelNodes[nodeId] = true;
      applyRelationshipUpdate(node);
    }

    // Visuals
    els.stageBg.src = node.bg;
    els.hudLocation.textContent = node.locationLabel || 'NATURE';
    if (els.marqueeKicker) {
      els.marqueeKicker.textContent = node.chapter === 6
        ? 'NATURE • CHAPTER 6: SECRETS OF THE TECHIES'
        : node.chapter === 5
          ? 'NATURE • CHAPTER 5: SPIDERS, DARKNESS & BLOOM TEA'
          : node.chapter === 4
            ? 'NATURE • CHAPTER 4: FIVE BOTTLES & HEART-TO-HEART'
            : node.chapter === 3
              ? 'NATURE • CHAPTER 3: LUNCH, POWER STUDIES & PURPLE PETALS'
              : node.chapter === 2
                ? 'NATURE • CHAPTER 2: FIRST DAY AT LINNET'
                : 'NATURE • CHAPTER 1: THE OPAL\'S AWAKENING';
    }
    renderFx(node.fx);
    renderStageCharacters(node.stage, node.speaker);

    // Effects
    if (node.sfx && window.ArcadeAudio[node.sfx]) {
      window.ArcadeAudio[node.sfx]();
    }
    if (node.shake) {
      els.stageViewport.classList.remove('stage-shake');
      void els.stageViewport.offsetWidth;
      els.stageViewport.classList.add('stage-shake');
    }
    if (node.opalFlash) {
      els.stageViewport.classList.remove('opal-flash');
      void els.stageViewport.offsetWidth;
      els.stageViewport.classList.add('opal-flash');
    }

    // Item reveal
    if (node.item) {
      els.itemRevealImg.src = node.item.img;
      els.itemRevealLabel.textContent = node.item.label;
      els.itemReveal.classList.remove('hidden');
    } else {
      els.itemReveal.classList.add('hidden');
    }

    // Speaker header + Romance Cue Banner + Turn-by-turn lines or single text
    if (els.dialoguePanel) els.dialoguePanel.scrollTop = 0;

    if (Array.isArray(node.lines) && node.lines.length > 0) {
      const visibleLines = node.lines.filter((ln) => !ln.showIf || matchesRelHint(ln.showIf));
      activeLines = visibleLines.length > 0 ? visibleLines : [node.lines[0]];
      activeLineIdx = 0;
      updateHud();
      if (node.health || node.confidence) {
        if (applyVitalsDelta(node.health || 0, node.confidence || 0)) return;
      }
      saveState();
      showCurrentLine(node);
    } else {
      activeLines = null;
      activeLineIdx = 0;
      applySpeakerUI(node, node.speaker, null);
      updateHud();
      if (node.health || node.confidence) {
        if (applyVitalsDelta(node.health || 0, node.confidence || 0)) return;
      }
      saveState();

      // Subtle & noticeable storyline shifts based on dating, crushes, and friendships!
      let finalDialogueText = node.text;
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

      const pitch = node.speaker && window.CHARACTERS[node.speaker]
        ? window.CHARACTERS[node.speaker].pitch
        : 430;
      typeText(finalDialogueText, pitch);
    }

    // Check if Lea's boyfriend breaks up with her, resolve pending proposals, or let another boy ask her out / start dating around her!
    const breakupTriggered = maybeTriggerBoyBreaksUp(node);
    if (!breakupTriggered) {
      if (!resolvePendingThinking(node)) {
        maybeTriggerBoyAsksLeaOut(node);
      }
      maybeTriggerOtherBoyDating(node);
    }
  }

  function advanceDialogue() {
    if (!els.titleOverlay.classList.contains('hidden')) return;
    if (els.birdModal.open || els.moodModal.open) return;
    if (els.devModal && els.devModal.open) return;
    if (els.boyAsksModal && els.boyAsksModal.open) return;
    if (els.boyBreakupModal && els.boyBreakupModal.open) return;
    if (els.gameoverModal && els.gameoverModal.open) return;
    if (isTyping) {
      finishTyping();
      return;
    }
    const node = window.STORY_CH1[state.nodeId];
    if (!node) return;
    if (hasMoreLinesInNode()) {
      window.ArcadeAudio.click();
      activeLineIdx += 1;
      showCurrentLine(node);
      return;
    }
    const targetNext = resolveNextNode(node);
    if (targetNext && (!node.choices || node.choices.length === 0)) {
      window.ArcadeAudio.click();
      goToNode(targetNext);
    }
  }

  // --- Crystal Bird Modal ---
  function renderBirdModal() {
    els.birdPendantImg.src = state.opalUnlocked
      ? 'assets/item_pendant_opal.png'
      : 'assets/item_pendant_white.png';
    els.birdRank.textContent = getRankTitle(state.achievements.length);
    els.birdScore.textContent = state.score ? `${state.score} / 1000` : 'Pending';
    els.birdSchool.textContent = state.school;

    const topTraits = Object.entries(state.traits)
      .filter(([, v]) => v > 0)
      .sort((a, b) => b[1] - a[1])
      .map(([k]) => k.charAt(0).toUpperCase() + k.slice(1));
    els.birdTraits.textContent = topTraits.length ? topTraits.slice(0, 2).join(' • ') : 'Awakening';

    els.birdAchCount.textContent = String(state.achievements.length);
    els.birdAchList.innerHTML = '';
    if (state.achievements.length === 0) {
      els.birdAchList.innerHTML = '<li class="achievement-item"><span>No achievements yet—keep exploring Chapter 1!</span></li>';
    } else {
      state.achievements.forEach((id) => {
        const ach = window.ACHIEVEMENTS[id];
        if (!ach) return;
        const li = document.createElement('li');
        li.className = 'achievement-item';
        li.innerHTML = `<strong>★ ${ach.title}</strong><span>${ach.desc}</span>`;
        els.birdAchList.appendChild(li);
      });
    }

    // Hooting Log
    els.birdHootingList.innerHTML = '';
    state.met.forEach((charId) => {
      const c = window.CHARACTERS[charId];
      if (!c) return;
      const card = document.createElement('div');
      card.className = 'hooting-card';
      card.innerHTML = `
        <img src="${c.img}" alt="${c.name}">
        <div>
          <h4>${c.name}</h4>
          <p>${c.bio}</p>
        </div>
      `;
      els.birdHootingList.appendChild(card);
    });

    // Misting Map
    els.birdMistingList.innerHTML = '';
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
      els.birdMistingList.appendChild(btn);
    });

    // Love Chart (auto-discovers every met character marked isLoveInterest: true!)
    renderLoveChart();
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

  function getAskOutAcceptChance(leaPts, boyPts, leaRel, boyRel) {
    const romLvl = getRomanceLevel();
    if (romLvl === 0 || boyRel === 'enemy') return 0;
    const romBonus = romLvl <= 2 ? -10 : romLvl <= 4 ? -5 : romLvl <= 6 ? 0 : romLvl <= 8 ? 10 : romLvl === 9 ? 20 : 30;
    const clampChance = (val, minV, maxV) => Math.max(minV, Math.min(maxV, Math.round(val + romBonus)));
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

  function handleBreakUp(boyId) {
    const char = window.CHARACTERS[boyId];
    if (!char || state.dating !== boyId) return;
    window.ArcadeAudio.click();
    const curNode = window.STORY_CH1[state.nodeId];
    const curCh = (curNode && curNode.chapter) || 1;
    state.dating = null;
    state.datingTension = 0;
    state.boyLove = state.boyLove || {};
    state.exes = { ...(state.exes || {}), [boyId]: { byBoy: false, chapter: curCh } };
    state.leaRel = { ...(state.leaRel || {}), [boyId]: 'friend' };
    state.boyRel = { ...(state.boyRel || {}), [boyId]: 'acquaintance' };
    state.boyLove[boyId] = Math.max(0, getBoyLovePoints(boyId) - 12);
    state.mood = 'sad';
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
    const existingCouple = getOtherDating(boyId);
    if (existingCouple) {
      window.ArcadeAudio.click();
      if (els.askoutBanner) {
        els.askoutBanner.innerHTML = `<strong>💞 ${char.name} is already dating ${existingCouple.partnerName}!</strong><br>You can’t ask him out while he’s in a relationship with someone else.`;
        els.askoutBanner.classList.remove('hidden');
      }
      return;
    }
    const leaPts = (state.love && state.love[boyId]) || 0;
    const boyPts = getBoyLovePoints(boyId);
    const leaRel = getLeaRelType(boyId);
    const boyRel = getBoyRelType(boyId);
    const chance = getAskOutAcceptChance(leaPts, boyPts, leaRel, boyRel);
    const roll = Math.random() * 100;
    const lines = getAskOutLines(boyId);
    const previousPartner = state.dating && state.dating !== boyId ? state.dating : null;

    const introLine = lines.leaAsksIntro ? `${lines.leaAsksIntro}<br><br>` : '';
    const thinkWindow = boyPts >= 30 ? 18 : 8;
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
      state.mood = 'embarrassed';
      state.boyLove[boyId] = Math.max(0, boyPts - 2);
      if (previousPartner) {
        state.datingTension = (state.datingTension || 0) + 3;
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

    for (const boyId of candidates) {
      if (!window.CHARACTERS[boyId]) continue;
      if (!force && !state.met.includes(boyId)) continue;
      if (state.dating === boyId) continue;
      if (getOtherDating(boyId)) continue;
      if (!force && ((state.thinkingAbout && state.thinkingAbout[boyId]) || (state.boyThinking && state.boyThinking[boyId]))) continue;

      const partnerOptions = (couplesTable[boyId] || []).filter((p) => {
        if (takenPartners.has(p.partnerId)) return false;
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
    const curCh = (node && node.chapter) || 1;
    if (!node || curCh < 2) return false;
    state.scenesSinceNpcDate = (state.scenesSinceNpcDate || 0) + 1;
    // Keep NPC dating & breakups occasional: at least 10 scenes apart and at most 1 automatic event per chapter
    if (state.scenesSinceNpcDate < 10) return false;
    if (state.npcEventChapter === curCh) return false;

    const couplesTable = (window.ROMANCE_DATA && window.ROMANCE_DATA.otherCouples) || {};
    const boyIds = Object.keys(couplesTable).filter((id) => state.met.includes(id) && window.CHARACTERS[id]);

    // 1) Try starting a new couple for an eligible single boy
    const eligible = boyIds.filter((boyId) => {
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
          state.dating = boyId;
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
    if (getRomanceLevel() <= 2) return;
    if (!els.boyAsksModal || state.dating) return;
    if (!node || !node.stage) return;
    const stageIds = Array.isArray(node.stage)
      ? node.stage.map((a) => a.id)
      : Object.values(node.stage).map((v) => (typeof v === 'string' ? v : v && v.id));

    state.askedByBoy = state.askedByBoy || {};
    for (const boyId of stageIds) {
      const c = window.CHARACTERS[boyId];
      if (!c || !c.isLoveInterest || !state.met.includes(boyId)) continue;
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
      const otherSide = { rel: oRel, score: oScore, thought: otherThought };
      return leaFirst
        ? { aToB: leaSide, bToA: otherSide, isDatingEachOther: state.dating === other.id }
        : { aToB: otherSide, bToA: leaSide, isDatingEachOther: state.dating === other.id };
    }

    // 2) Check if they are LIVE-dating each other right now in state.otherDating!
    const aDatingB = state.otherDating && state.otherDating[personA.id] && state.otherDating[personA.id].partnerId === personB.id;
    const bDatingA = state.otherDating && state.otherDating[personB.id] && state.otherDating[personB.id].partnerId === personA.id;
    if (aDatingB || bDatingA) {
      const boy = aDatingB ? personA : personB;
      const girl = aDatingB ? personB : personA;
      const spec = getCoupleSpec(boy.id, girl.id);
      const boySide = {
        rel: 'dating',
        score: 84,
        thought: (spec && spec.boyThought) || `“Really glad ${girl.shortName} and I started dating!”`,
      };
      const girlSide = {
        rel: 'dating',
        score: 86,
        thought: (spec && spec.girlThought) || `“Dating ${boy.shortName} has been the best part of the semester at Linnet!”`,
      };
      return aDatingB
        ? { aToB: boySide, bToA: girlSide, isDatingEachOther: true }
        : { aToB: girlSide, bToA: boySide, isDatingEachOther: true };
    }

    // 2.5) Check live pair overrides earned during POV storylines
    const overrides = state.pairOverrides || {};
    const ovFwd = `${personA.id}|${personB.id}`;
    const ovRev = `${personB.id}|${personA.id}`;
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
    const curNode = window.STORY_CH1[state.nodeId];
    if (curNode && curNode.pov) return curNode.pov;
    if (window.WardrobeSystem) return window.WardrobeSystem.getSelectedChar() || 'lea';
    return 'lea';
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

  function handlePovAskOut(povId, targetId) {
    if (povId === 'lea') {
      handleLeaAsksBoyOut(targetId);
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
    const chance = getAskOutAcceptChance(pair.aToB.score, pair.bToA.score, pair.aToB.rel, pair.bToA.rel);
    const accepted = (Math.random() * 100) < chance;

    if (accepted) {
      window.ArcadeAudio.fanfare();
      // End any previous relationship of povId
      const prevPartner = getPovDatingTargetId(povId);
      if (prevPartner && prevPartner !== targetId) {
        handlePovBreakUp(povId, prevPartner, true);
      }
      if (targetId === 'lea') {
        state.dating = povId;
        state.leaRel = { ...(state.leaRel || {}), [povId]: 'dating' };
        state.boyRel = { ...(state.boyRel || {}), [povId]: 'dating' };
        state.love = { ...(state.love || {}), [povId]: Math.max(getLeaLovePoints(povId), 68) };
        state.boyLove = { ...(state.boyLove || {}), [povId]: Math.max(getBoyLovePoints(povId), 68) };
      } else {
        const isBoyPov = povId === 'torrence' || povId === 'birkz' || povId === 'weliem';
        const boyId = isBoyPov ? povId : targetId;
        const girlId = isBoyPov ? targetId : povId;
        const girlChar = window.CHARACTERS[girlId];
        state.otherDating = {
          ...(state.otherDating || {}),
          [boyId]: {
            partnerId: girlId,
            partnerName: girlChar ? girlChar.name : girlId,
            shortName: girlChar ? girlChar.name.split(' ')[0] : girlId,
          },
        };
        state.pairOverrides = {
          ...(state.pairOverrides || {}),
          [`${povId}|${targetId}`]: {
            aToB: { rel: 'dating', score: Math.max(pair.aToB.score || 0, 74), thought: `“Dating ${targetShort} is the best thing that’s happened at Linnet!”` },
            bToA: { rel: 'dating', score: Math.max(pair.bToA.score || 0, 74), thought: `“I’m so happy ${povShort} asked me out!”` },
          },
        };
      }
      saveState();
      renderLoveChart();
      if (els.askoutBanner) {
        els.askoutBanner.textContent = `♥ ${targetShort} said YES! “I’d love to go out with you, ${povShort}!” You two are officially dating!`;
        els.askoutBanner.className = 'askout-banner success';
        els.askoutBanner.classList.remove('hidden');
      }
    } else {
      window.ArcadeAudio.click();
      if (els.askoutBanner) {
        els.askoutBanner.textContent = `“${povShort}… you’re really special to me, I’m just not ready for that yet. Can we stay friends for now?” (Accept chance was ${chance}%)`;
        els.askoutBanner.className = 'askout-banner';
        els.askoutBanner.classList.remove('hidden');
      }
    }
  }

  function handlePovBreakUp(povId, targetId, silent = false) {
    if (povId === 'lea') {
      handleBreakUp(targetId);
      return;
    }
    const targetChar = window.CHARACTERS[targetId];
    const targetShort = targetChar ? targetChar.name.split(' ')[0] : targetId;
    if (targetId === 'lea' && state.dating === povId) {
      state.dating = null;
      state.leaRel = { ...(state.leaRel || {}), [povId]: 'wary' };
      state.boyRel = { ...(state.boyRel || {}), [povId]: 'wary' };
    } else {
      const isBoyPov = povId === 'torrence' || povId === 'birkz' || povId === 'weliem';
      const boyId = isBoyPov ? povId : targetId;
      if (state.otherDating && state.otherDating[boyId]) {
        const nextOther = { ...state.otherDating };
        delete nextOther[boyId];
        state.otherDating = nextOther;
      }
      if (state.pairOverrides) {
        const nextOv = { ...state.pairOverrides };
        delete nextOv[`${povId}|${targetId}`];
        delete nextOv[`${targetId}|${povId}`];
        state.pairOverrides = nextOv;
      }
    }
    if (!silent) {
      window.ArcadeAudio.click();
      saveState();
      renderLoveChart();
      if (els.askoutBanner) {
        els.askoutBanner.textContent = `💔 You and ${targetShort} broke up. Things feel a little quiet between you two right now.`;
        els.askoutBanner.className = 'askout-banner';
        els.askoutBanner.classList.remove('hidden');
      }
    }
  }

  function renderLoveChart() {
    if (!els.loveChartList) return;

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
      rosterList = (window.ROMANCE_DATA && window.ROMANCE_DATA.coreRoster) || ['torrence', 'birkz', 'weliem', 'ylera', 'iezen', 'lezel', 'colper', 'jezzy'];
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

    // Show active couples around Linnet (including Lea's relationship when playing another POV!)
    if (els.linnetCouplesBox) {
      const couplesList = [];
      if (!isLeaPov && state.dating && window.CHARACTERS[state.dating]) {
        couplesList.push({ a: window.CHARACTERS[state.dating].name, b: 'Lea Tersen' });
      }
      for (const [bId, c] of Object.entries(state.otherDating || {})) {
        if (!c) continue;
        const bName = (window.CHARACTERS[bId] && window.CHARACTERS[bId].name) || bId;
        couplesList.push({ a: bName, b: c.partnerName });
      }
      if (couplesList.length > 0) {
        const itemsHtml = couplesList
          .map((cp) => `<div class="linnet-couple-item">💞 <span><strong>${cp.a}</strong> ♥ <strong>${cp.b}</strong></span></div>`)
          .join('');
        els.linnetCouplesBox.innerHTML = `<strong>COUPLES AROUND LINNET</strong>${itemsHtml}`;
        els.linnetCouplesBox.classList.remove('hidden');
      } else {
        els.linnetCouplesBox.classList.add('hidden');
      }
    }

    const isBoyPov = povId === 'torrence' || povId === 'birkz' || povId === 'weliem';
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
      const isRomanticTarget = isBoyPov ? entry.category === 'girl' : entry.category === 'boy';
      const isLeader = isRomanticTarget && (entry.isDating || (maxLeaBoyPts > 0 && entry.leaPts === maxLeaBoyPts));

      let extraPillHtml = '';
      if (takenByOther) {
        extraPillHtml = `<span class="taken-pill">💞 Dating ${takenByOther.shortName}</span>`;
      } else if (isLeaPov && entry.isBoy && !entry.isDating && state.exes && state.exes[entry.id]) {
        extraPillHtml = `<span class="rel-pill rel-wary">💔 Ex</span>`;
      }

      let footerHtml = '';
      if (isRomanticTarget && getRomanceLevel() > 0) {
        const acceptChance = getAskOutAcceptChance(entry.leaPts, entry.otherPts, leaRelKey, otherRelKey);
        footerHtml = `
          <div class="love-card-footer">
            ${entry.isDating
              ? `<button type="button" class="breakup-btn" data-breakup="${entry.id}">💔 BREAK UP</button>`
              : takenByOther
                ? `<button type="button" class="askout-btn" disabled>💞 DATING ${takenByOther.shortName.toUpperCase()}</button>`
                : (isLeaPov && state.thinkingAbout && state.thinkingAbout[entry.id])
                  ? `<button type="button" class="askout-btn" data-answer-yes="${entry.id}">♥ SAY YES TO HIM</button>`
                  : `<button type="button" class="askout-btn" data-askout="${entry.id}">${povCurrentPartner ? '♥ ASK OUT (SWITCH)' : '♥ ASK OUT'}</button>`}
            <span class="askout-chance">
              ${entry.isDating
                ? 'Boyfriend & Girlfriend!'
                : takenByOther
                  ? `Taken — dating ${takenByOther.partnerName}`
                  : (isLeaPov && state.thinkingAbout && state.thinkingAbout[entry.id])
                    ? 'He asked you out — you’re thinking about it!'
                    : `Accept chance: ${acceptChance}%`}
            </span>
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

          <div class="boy-thought-bubble">${thought}</div>
          ${footerHtml}
        </div>
      `;

      const askBtn = card.querySelector('[data-askout]');
      if (askBtn) askBtn.addEventListener('click', () => handlePovAskOut(povId, entry.id));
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
      const breakupBtn = card.querySelector('.breakup-btn');
      if (breakupBtn) breakupBtn.addEventListener('click', () => handlePovBreakUp(povId, entry.id));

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
    document.querySelectorAll('.bird-tab').forEach((t) => {
      const active = t.dataset.tab === target;
      t.classList.toggle('active', active);
      t.setAttribute('aria-selected', String(active));
    });
    document.querySelectorAll('.bird-panel').forEach((panel) => {
      const active = panel.id === `tab-${target}`;
      panel.classList.toggle('active', active);
      panel.hidden = !active;
    });
  }

  function openBirdModal(initialTab = null) {
    window.ArcadeAudio.click();
    renderBirdModal();
    if (initialTab) selectBirdTab(initialTab);
    if (!els.birdModal.open) els.birdModal.showModal();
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
    const mood = window.LEA_MOODS[moodKey] || window.LEA_MOODS.happy;
    applyMoodToRig(els.mirrorLeaRig, moodKey);
    els.mirrorCaption.textContent = `${mood.label.toUpperCase()} — ${mood.colorName}`;
    els.moodButtonsGrid.querySelectorAll('.mood-pick-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.mood === moodKey);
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
    state.love = { ...(state.love || {}) };
    state.boyLove = { ...(state.boyLove || {}) };
    state.leaRel = { ...(state.leaRel || {}) };
    state.boyRel = { ...(state.boyRel || {}) };

    const relRank = (r) => ['enemy', 'wary', 'acquaintance', 'friend', 'close_friend', 'best_friend', 'family', 'crush', 'big_crush', 'dating'].indexOf(r);
    const bumpScore = (bag, id, minVal) => {
      if ((bag[id] || 0) < minVal) bag[id] = minVal;
    };
    const bumpRel = (bag, id, minRel) => {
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

  function startSelectedCharacterStory(chapterNum = 1) {
    const selected = window.WardrobeSystem ? window.WardrobeSystem.getSelectedChar() : 'lea';
    window.ArcadeAudio.click();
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
        state = {
          ...defaultState(),
          nodeId: targetNode,
          mood: 'happy',
          score: 1000,
          school: 'Linnet',
          opalUnlocked: true,
          met: ['lea', 'lezel', 'colper', 'niesea', 'ylera', 'torrence', 'birkz', 'iezen', 'weliem', 'prof_rockus', 'prof_sympor', 'coach_semenaia', 'doctor_leazi'],
        };
        syncCanonLeaRelationshipsForChapter((window.STORY_CH1[targetNode] && window.STORY_CH1[targetNode].chapter) || chapterNum);
        saveState();
        els.titleOverlay.classList.add('hidden');
        goToNode(targetNode);
        return;
      }
    }
    state = defaultState();
    saveState();
    els.titleOverlay.classList.add('hidden');
    goToNode('start');
  }

  function startNewGame() {
    startSelectedCharacterStory(1);
  }

  function startChapter2() {
    window.ArcadeAudio.click();
    state = {
      ...defaultState(),
      nodeId: 'ch2_start',
      mood: 'nervous',
      score: 1000,
      school: 'Linnet',
      opalUnlocked: true,
      achievements: [
        'coming_to_nature',
        'becoming_natural',
        'power_1',
        'power_2',
        'power_3',
        'becoming_tidal',
        'becoming_elemental',
        'unsurpassed_score',
      ],
      met: ['lea', 'marza', 'dawen', 'lezel', 'colper', 'inde', 'lotus_hamphley', 'lotus_depaitiea', 'lotus_gienza', 'lotus_rokunze', 'lotus_merabel', 'niesea', 'ylera'],
      visitedLocations: ['normal_home', 'tersen_mansion', 'bloom', 'inde_hall', 'testing', 'plaza', 'bedroom', 'mist_house'],
    };
    saveState();
    els.titleOverlay.classList.add('hidden');
    goToNode('ch2_start');
  }

  function seedPostMeetTorrenceState(base) {
    return {
      ...base,
      love: { ...(base.love || {}), torrence: 8 },
      boyLove: { ...(base.boyLove || {}), torrence: 6 },
      leaRel: { ...(base.leaRel || {}), torrence: 'friend' },
      boyRel: { ...(base.boyRel || {}), torrence: 'friend' },
    };
  }

  function startChapter3() {
    window.ArcadeAudio.click();
    state = seedPostMeetTorrenceState({
      ...defaultState(),
      nodeId: 'ch3_start',
      mood: 'nervous',
      score: 1000,
      school: 'Linnet',
      opalUnlocked: true,
      achievements: [
        'coming_to_nature',
        'becoming_natural',
        'power_1',
        'power_2',
        'power_3',
        'becoming_tidal',
        'becoming_elemental',
        'unsurpassed_score',
      ],
      met: ['lea', 'marza', 'dawen', 'lezel', 'colper', 'inde', 'lotus_hamphley', 'lotus_depaitiea', 'lotus_gienza', 'lotus_rokunze', 'lotus_merabel', 'niesea', 'ylera', 'torrence', 'birkz', 'iezen', 'prof_carlevity', 'coach_semenaia', 'doctor_leazi'],
      visitedLocations: ['normal_home', 'tersen_mansion', 'bloom', 'inde_hall', 'testing', 'plaza', 'bedroom', 'mist_house', 'linnet_hall', 'energincia', 'synergy_gym', 'infirmary'],
    });
    saveState();
    els.titleOverlay.classList.add('hidden');
    goToNode('ch3_start');
  }

  function startChapter4() {
    window.ArcadeAudio.click();
    state = seedPostMeetTorrenceState({
      ...defaultState(),
      nodeId: 'ch4_start',
      mood: 'relaxed',
      score: 1000,
      school: 'Linnet',
      opalUnlocked: true,
      achievements: [
        'coming_to_nature',
        'becoming_natural',
        'power_1',
        'power_2',
        'power_3',
        'becoming_tidal',
        'becoming_elemental',
        'unsurpassed_score',
      ],
      met: ['lea', 'marza', 'dawen', 'lezel', 'colper', 'inde', 'lotus_hamphley', 'lotus_depaitiea', 'lotus_gienza', 'lotus_rokunze', 'lotus_merabel', 'niesea', 'ylera', 'torrence', 'birkz', 'iezen', 'prof_carlevity', 'coach_semenaia', 'doctor_leazi', 'prof_rockus', 'prof_sympor', 'prof_zain'],
      visitedLocations: ['normal_home', 'tersen_mansion', 'bloom', 'inde_hall', 'testing', 'plaza', 'bedroom', 'mist_house', 'linnet_hall', 'energincia', 'synergy_gym', 'infirmary', 'lunchroom', 'tidal_study', 'bubbling_study', 'elemental_study', 'woods_clearing'],
    });
    saveState();
    els.titleOverlay.classList.add('hidden');
    goToNode('ch4_start');
  }

  function startChapter5() {
    window.ArcadeAudio.click();
    state = seedPostMeetTorrenceState({
      ...defaultState(),
      nodeId: 'ch5_start',
      mood: 'surprised',
      score: 1000,
      school: 'Linnet',
      opalUnlocked: true,
      achievements: [
        'coming_to_nature',
        'becoming_natural',
        'power_1',
        'power_2',
        'power_3',
        'becoming_tidal',
        'becoming_elemental',
        'unsurpassed_score',
      ],
      met: ['lea', 'marza', 'dawen', 'lezel', 'colper', 'inde', 'lotus_hamphley', 'lotus_depaitiea', 'lotus_gienza', 'lotus_rokunze', 'lotus_merabel', 'niesea', 'ylera', 'torrence', 'birkz', 'iezen', 'prof_carlevity', 'coach_semenaia', 'doctor_leazi', 'prof_rockus', 'prof_sympor', 'prof_zain'],
      visitedLocations: ['normal_home', 'tersen_mansion', 'bloom', 'inde_hall', 'testing', 'plaza', 'bedroom', 'mist_house', 'linnet_hall', 'energincia', 'synergy_gym', 'infirmary', 'lunchroom', 'tidal_study', 'bubbling_study', 'elemental_study', 'woods_clearing', 'bedroom_evening'],
    });
    saveState();
    els.titleOverlay.classList.add('hidden');
    goToNode('ch5_start');
  }

  function startChapter6() {
    window.ArcadeAudio.click();
    state = seedPostMeetTorrenceState({
      ...defaultState(),
      nodeId: 'ch6_start',
      mood: 'nervous',
      score: 1000,
      school: 'Linnet',
      opalUnlocked: true,
      achievements: [
        'coming_to_nature',
        'becoming_natural',
        'power_1',
        'power_2',
        'power_3',
        'becoming_tidal',
        'becoming_elemental',
        'unsurpassed_score',
      ],
      met: ['lea', 'marza', 'dawen', 'lezel', 'colper', 'inde', 'lotus_hamphley', 'lotus_depaitiea', 'lotus_gienza', 'lotus_rokunze', 'lotus_merabel', 'niesea', 'ylera', 'torrence', 'birkz', 'iezen', 'weliem', 'prof_carlevity', 'coach_semenaia', 'doctor_leazi', 'prof_rockus', 'prof_sympor', 'prof_zain'],
      visitedLocations: ['normal_home', 'tersen_mansion', 'bloom', 'inde_hall', 'testing', 'plaza', 'bedroom', 'mist_house', 'linnet_hall', 'energincia', 'synergy_gym', 'infirmary', 'lunchroom', 'tidal_study', 'bubbling_study', 'elemental_study', 'woods_clearing', 'bedroom_evening', 'bloom_tea'],
    });
    saveState();
    els.titleOverlay.classList.add('hidden');
    goToNode('ch6_start');
  }

  function continueSavedGame() {
    const saved = loadSavedState();
    if (!saved) {
      startNewGame();
      return;
    }
    window.ArcadeAudio.click();
    state = saved;
    els.titleOverlay.classList.add('hidden');
    goToNode(state.nodeId);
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
  els.btnContinue.addEventListener('click', continueSavedGame);
  if (els.dialoguePanel) {
    els.dialoguePanel.addEventListener('click', (e) => {
      if (e.target.closest('.choice-btn, .rom-quick-btn')) return;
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
      els.btnTheme.textContent = isLight ? '☾ DARK' : '☀ LIGHT';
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

  els.btnCrt.addEventListener('click', () => {
    const on = els.crtScreen.classList.toggle('crt-enabled');
    els.btnCrt.textContent = `CRT: ${on ? 'ON' : 'OFF'}`;
    els.btnCrt.setAttribute('aria-pressed', String(on));
    window.ArcadeAudio.click();
  });

  els.btnSfx.addEventListener('click', () => {
    const nextVal = !window.ArcadeAudio.isEnabled();
    window.ArcadeAudio.setEnabled(nextVal);
    els.btnSfx.textContent = `SFX: ${nextVal ? 'ON' : 'OFF'}`;
    els.btnSfx.setAttribute('aria-pressed', String(nextVal));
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
        state.dating = boyId;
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
      els.gameoverModal.close();
      if (ch === 5) startChapter5();
      else if (ch === 4) startChapter4();
      else if (ch === 3) startChapter3();
      else if (ch === 2) startChapter2();
      else startNewGame();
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

  els.btnRestart.addEventListener('click', () => {
    window.ArcadeAudio.click();
    startNewGame();
  });

  // Bird modal tabs
  document.querySelectorAll('.bird-tab').forEach((tabBtn) => {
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
    if (e.key === 'b' || e.key === 'B') {
      if (els.birdModal.open) els.birdModal.close();
      else openBirdModal();
      return;
    }
    if (els.birdModal.open || els.moodModal.open) return;
    if (els.devModal && els.devModal.open) return;
    if (els.boyAsksModal && els.boyAsksModal.open) return;
    if (els.boyBreakupModal && els.boyBreakupModal.open) return;
    if (els.gameoverModal && els.gameoverModal.open) return;

    if (e.key === ' ' || e.key === 'Enter') {
      if (document.activeElement && document.activeElement.tagName === 'BUTTON') return;
      e.preventDefault();
      advanceDialogue();
    } else if (/^[1-4]$/.test(e.key)) {
      const idx = Number(e.key) - 1;
      const btns = els.choicesList.querySelectorAll('.choice-btn');
      if (btns[idx]) btns[idx].click();
    }
  });

  // Animate title screen Lea hair through a few cheerful moods!
  const titleMoodCycle = ['happy', 'relaxed', 'surprised', 'in_love', 'nervous'];
  let titleMoodIdx = 0;
  applyMoodToRig(els.titleLeaRig, 'happy');
  setInterval(() => {
    if (els.titleOverlay.classList.contains('hidden')) return;
    titleMoodIdx = (titleMoodIdx + 1) % titleMoodCycle.length;
    applyMoodToRig(els.titleLeaRig, titleMoodCycle[titleMoodIdx]);
  }, 2400);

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
    if (cat === 'girl') {
      return ['enemy', 'wary', 'acquaintance', 'friend', 'close_friend', 'best_friend'];
    }
    return ['enemy', 'wary', 'acquaintance', 'friend', 'close_friend', 'best_friend', 'crush', 'big_crush', 'dating'];
  }

  function populateDevPanel() {
    if (!els.devCharSelect) return;
    const roster = (window.ROMANCE_DATA && window.ROMANCE_DATA.coreRoster) || ['torrence', 'birkz', 'weliem', 'ylera', 'iezen', 'lezel', 'colper', 'jezzy'];
    const validIds = roster.filter((id) => window.CHARACTERS[id]);
    const prev = els.devCharSelect.value;
    els.devCharSelect.innerHTML = validIds
      .map((id) => `<option value="${id}">${window.CHARACTERS[id].name}</option>`)
      .join('');
    if (prev && validIds.includes(prev)) els.devCharSelect.value = prev;
    syncDevInputsToSelected();
  }

  function syncDevInputsToSelected() {
    if (!els.devCharSelect) return;
    const id = els.devCharSelect.value;
    const c = window.CHARACTERS[id];
    if (!c) return;
    const shortName = c.name.split(' ')[0];
    const allowed = getAllowedRelTypes(id);
    const relOpts = allowed
      .map((k) => `<option value="${k}">${REL_LABELS[k] || k}</option>`)
      .join('');
    els.devLeaRel.innerHTML = relOpts;
    els.devOtherRel.innerHTML = relOpts;

    const lp = getLeaLovePoints(id);
    const op = getBoyLovePoints(id);
    const curLeaRel = getLeaRelType(id);
    const curOtherRel = getBoyRelType(id);

    els.devLeaRange.value = String(lp);
    els.devLeaVal.textContent = String(lp);
    els.devLeaRel.value = allowed.includes(curLeaRel) ? curLeaRel : allowed[0];

    els.devOtherRange.value = String(op);
    els.devOtherLabel.innerHTML = `${shortName}’s feelings for Lea: <strong id="dev-other-val">${op}</strong>/100`;
    els.devOtherVal = document.getElementById('dev-other-val');
    els.devOtherRel.value = allowed.includes(curOtherRel) ? curOtherRel : allowed[0];

    els.btnDevMaxCh.textContent = `★ Do highest possible based on chapters for ${shortName}`;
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

      state.leaRel[id] = chosenLeaRel;
      state.boyRel[id] = chosenOtherRel;
      saveState();
      syncDevInputsToSelected();
      renderLoveChart();
      const curNode = window.STORY_CH1[state.nodeId];
      if (curNode) updateRomanceCueBanner(curNode, curNode.speaker);
      window.ArcadeAudio.click();
      els.devStatus.textContent = `Updated ${c.name}! Open ♥ Relationships to see the changes.`;
    });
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

  // Expose read-only & helper hooks for the Crystal Bird Live Call AI & Wardrobe modules
  window.NatureGame = {
    onWardrobeUpdated(charId) {
      const birdSub = document.querySelector('#bird-modal .bird-subtitle');
      const meta = window.WardrobeSystem ? window.WardrobeSystem.getSelectedMeta() : null;
      if (birdSub && meta) {
        birdSub.textContent = `Thumbprint Authorized • ${meta.name}`;
      }
      const curNode = window.STORY_CH1[state.nodeId];
      if (curNode && els.titleOverlay.classList.contains('hidden')) {
        renderStageCharacters(curNode.stage, curNode.speaker);
      }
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
        datingOther: (otherCouple && otherCouple.partnerId !== povId) ? otherCouple.partnerName : leaBf,
        girlDatingBoy: (girlCouple && girlCouple.boyId !== povId) ? girlCouple.boyName : null,
        brokeUpWithLea: Boolean(isLeaPov && state.exes && state.exes[charId] && state.exes[charId].byBoy),
        chapter: (curNode && curNode.chapter) || 1,
        location: (curNode && curNode.locationLabel) || 'Nature',
        mood: state.mood || 'relaxed',
      };
    },
  };

  // Wire Title Screen Romance Level (0-10) slider
  const romSlider = document.getElementById('romance-level-slider');
  const romBadge = document.getElementById('romance-level-badge');
  function syncRomanceLevelUI(lvl) {
    const clamped = Math.max(0, Math.min(10, Math.round(Number(lvl) || 0)));
    selectedRomanceLevel = clamped;
    try { localStorage.setItem(ROMANCE_LEVEL_KEY, String(clamped)); } catch (_) {}
    if (state) state.romanceLevel = clamped;
    if (romSlider) romSlider.value = String(clamped);
    if (romBadge) romBadge.textContent = ROMANCE_LEVEL_LABELS[clamped] || `${clamped}/10`;
  }
  if (romSlider) {
    syncRomanceLevelUI(selectedRomanceLevel);
    romSlider.addEventListener('input', () => {
      syncRomanceLevelUI(romSlider.value);
    });
  }

  // Initialize UI
  buildMoodMirror();
  updateHud();
  if (loadSavedState()) {
    els.btnContinue.classList.remove('hidden');
  }
})();
