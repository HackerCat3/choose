// Core CYOA Visual Novel Engine for Nature: The Opal's Awakening
(() => {
  const SAVE_KEY = 'nature_arcade_ch1_save_v1';

  const els = {
    titleOverlay: document.getElementById('title-overlay'),
    titleLeaRig: document.getElementById('title-lea-rig'),
    marqueeKicker: document.getElementById('marquee-kicker'),
    btnNewGame: document.getElementById('btn-new-game'),
    btnPlayCh2: document.getElementById('btn-play-ch2'),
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
    speakerTag: document.getElementById('speaker-tag'),
    dialogueMoodPill: document.getElementById('dialogue-mood-pill'),
    dialogueClickArea: document.getElementById('dialogue-click-area'),
    dialogueText: document.getElementById('dialogue-text'),
    advanceCaret: document.getElementById('advance-caret'),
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
    if (!type || type === 'none') return;
    const count = type === 'bubbles' ? 8 : 12;
    for (let i = 0; i < count; i++) {
      let node;
      if (type === 'bubbles') {
        node = document.createElement('img');
        node.src = 'assets/fx_bubble.png';
        node.className = 'fx-particle fx-bubble';
      } else {
        node = document.createElement('div');
        node.className = `fx-particle ${type === 'snow' ? 'fx-snow' : 'fx-mote'}`;
      }
      node.style.left = `${(i * 13 + 7) % 92}%`;
      node.style.animationDuration = `${3.5 + (i % 4) * 1.1}s`;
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

      if (charId === 'lea') {
        const leaRig = createLeaRigElement(state.mood);
        if (state.mood !== state._lastRenderedMood) {
          leaRig.classList.add('mood-pop');
        }
        state._lastRenderedMood = state.mood;
        body.appendChild(leaRig);
      } else if (window.CHARACTERS[charId]) {
        const img = document.createElement('img');
        img.className = 'char-sprite';
        img.src = window.CHARACTERS[charId].img;
        img.alt = window.CHARACTERS[charId].name;
        body.appendChild(img);
      }

      wrap.appendChild(body);

      if (activeSpeaker) {
        if (activeSpeaker === charId) wrap.classList.add('speaking');
        else wrap.classList.add('dimmed');
      }

      container.appendChild(wrap);
    }
  }

  // --- Typewriter & Dialogue ---
  function finishTyping() {
    clearInterval(typingTimer);
    typingTimer = null;
    isTyping = false;
    document.body.classList.remove('is-typing');
    els.dialogueText.textContent = fullText;
    const node = window.STORY_CH1[state.nodeId];
    if (node && node.choices && node.choices.length > 0) {
      renderChoices(node.choices);
      els.advanceCaret.classList.add('hidden');
    } else if (node && resolveNextNode(node)) {
      els.advanceCaret.classList.remove('hidden');
    }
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
    const val = state.flags ? state.flags[cond.flag] : undefined;
    if ('not' in cond) return val !== cond.not;
    return val === cond.value;
  }

  function resolveNextNode(item) {
    if (item && Array.isArray(item.nextIf)) {
      for (const rule of item.nextIf) {
        if (matchesCondition(rule)) return rule.next;
      }
    }
    return item ? item.next : null;
  }

  function renderChoices(choices) {
    els.choicesList.innerHTML = '';
    const visibleChoices = choices.filter((c) => matchesCondition(c.showIf));
    visibleChoices.forEach((choice, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = choice.major ? 'choice-btn choice-major' : 'choice-btn';
      const badge = choice.major ? '<span class="major-tag">BIG CHOICE</span> ' : '';
      btn.innerHTML = `<span class="choice-key">${idx + 1}</span>${badge}${choice.label}`;
      btn.addEventListener('click', () => handleChoice(choice));
      els.choicesList.appendChild(btn);
    });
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
    if (choice.achievement) unlockAchievement(choice.achievement);

    if (choice.action === 'open_bird') {
      openBirdModal();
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

    // Visuals
    els.stageBg.src = node.bg;
    els.hudLocation.textContent = node.locationLabel || 'NATURE';
    if (els.marqueeKicker) {
      els.marqueeKicker.textContent = node.chapter === 2
        ? 'ANTIGRAVITY ARCADE • CHAPTER 2: FIRST DAY AT LINNET'
        : 'ANTIGRAVITY ARCADE • CHAPTER 1: THE OPAL\'S AWAKENING';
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

    // Speaker header
    if (node.speaker && window.CHARACTERS[node.speaker]) {
      els.speakerTag.textContent = window.CHARACTERS[node.speaker].name.toUpperCase();
      els.speakerTag.classList.remove('hidden');
    } else {
      els.speakerTag.classList.add('hidden');
    }

    const moodInfo = window.LEA_MOODS[state.mood] || window.LEA_MOODS.relaxed;
    els.dialogueMoodPill.textContent = `HAIR: ${moodInfo.colorName.toUpperCase()} (${moodInfo.label})`;
    els.dialogueMoodPill.style.borderColor = moodInfo.hex;
    els.dialogueMoodPill.classList.remove('hidden');

    updateHud();
    saveState();

    const pitch = node.speaker && window.CHARACTERS[node.speaker]
      ? window.CHARACTERS[node.speaker].pitch
      : 430;
    typeText(node.text, pitch);
  }

  function advanceDialogue() {
    if (!els.titleOverlay.classList.contains('hidden')) return;
    if (els.birdModal.open || els.moodModal.open) return;
    if (isTyping) {
      finishTyping();
      return;
    }
    const node = window.STORY_CH1[state.nodeId];
    const targetNext = resolveNextNode(node);
    if (node && targetNext && (!node.choices || node.choices.length === 0)) {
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
  }

  function openBirdModal() {
    window.ArcadeAudio.click();
    renderBirdModal();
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
  function startNewGame() {
    window.ArcadeAudio.click();
    state = defaultState();
    saveState();
    els.titleOverlay.classList.add('hidden');
    goToNode('start');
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
  els.btnNewGame.addEventListener('click', startNewGame);
  if (els.btnPlayCh2) els.btnPlayCh2.addEventListener('click', startChapter2);
  els.btnContinue.addEventListener('click', continueSavedGame);
  els.dialogueClickArea.addEventListener('click', advanceDialogue);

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

  els.btnBird.addEventListener('click', openBirdModal);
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
      const target = tabBtn.dataset.tab;
      document.querySelectorAll('.bird-tab').forEach((t) => {
        const active = t === tabBtn;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });
      document.querySelectorAll('.bird-panel').forEach((panel) => {
        const active = panel.id === `tab-${target}`;
        panel.classList.toggle('active', active);
        panel.hidden = !active;
      });
    });
  });

  // Keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    if (e.key === 'b' || e.key === 'B') {
      if (els.birdModal.open) els.birdModal.close();
      else openBirdModal();
      return;
    }
    if (els.birdModal.open || els.moodModal.open) return;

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

  // Initialize UI
  buildMoodMirror();
  updateHud();
  if (loadSavedState()) {
    els.btnContinue.classList.remove('hidden');
  }
})();
