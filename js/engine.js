// Core CYOA Visual Novel Engine for Nature: The Opal's Awakening
(() => {
  const SAVE_KEY = 'nature_arcade_ch1_save_v1';

  const els = {
    titleOverlay: document.getElementById('title-overlay'),
    titleLeaRig: document.getElementById('title-lea-rig'),
    marqueeKicker: document.getElementById('marquee-kicker'),
    btnNewGame: document.getElementById('btn-new-game'),
    btnPlayCh2: document.getElementById('btn-play-ch2'),
    btnPlayCh3: document.getElementById('btn-play-ch3'),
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
    boyAsksModal: document.getElementById('boy-asks-modal'),
    boyAsksAvatar: document.getElementById('boy-asks-avatar'),
    boyAsksTitle: document.getElementById('boy-asks-title'),
    boyAsksSubtitle: document.getElementById('boy-asks-subtitle'),
    boyAsksText: document.getElementById('boy-asks-text'),
    btnBoyAsksYes: document.getElementById('btn-boy-asks-yes'),
    btnBoyAsksThink: document.getElementById('btn-boy-asks-think'),
    btnBoyAsksNo: document.getElementById('btn-boy-asks-no'),
    vitalHealthFill: document.getElementById('vital-health-fill'),
    vitalHealthNum: document.getElementById('vital-health-num'),
    vitalConfFill: document.getElementById('vital-conf-fill'),
    vitalConfNum: document.getElementById('vital-conf-num'),
    gameoverModal: document.getElementById('gameover-modal'),
    gameoverTitle: document.getElementById('gameover-title'),
    gameoverText: document.getElementById('gameover-text'),
    btnGameoverReplayCh: document.getElementById('btn-gameover-replay-ch'),
    btnGameoverRestart: document.getElementById('btn-gameover-restart'),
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
    if (choice.love || choice.boyLove || choice.setRel || choice.setBoyRel) {
      state.love = { ...(state.love || {}) };
      state.boyLove = { ...(state.boyLove || {}) };
      state.leaRel = { ...(state.leaRel || {}) };
      state.boyRel = { ...(state.boyRel || {}) };
      const starts = (window.ROMANCE_DATA && window.ROMANCE_DATA.startingBoyLove) || {};
      if (choice.love) {
        for (const [boyId, pts] of Object.entries(choice.love)) {
          state.love[boyId] = Math.max(0, Math.min(100, (state.love[boyId] || 0) + pts));
          if (!choice.boyLove || choice.boyLove[boyId] === undefined) {
            const curBoy = state.boyLove[boyId] !== undefined ? state.boyLove[boyId] : (starts[boyId] || 8);
            state.boyLove[boyId] = Math.max(0, Math.min(100, curBoy + pts));
          }
        }
      }
      if (choice.boyLove) {
        for (const [boyId, pts] of Object.entries(choice.boyLove)) {
          const curBoy = state.boyLove[boyId] !== undefined ? state.boyLove[boyId] : (starts[boyId] || 8);
          state.boyLove[boyId] = Math.max(0, Math.min(100, curBoy + pts));
        }
      }
      if (choice.setRel) {
        for (const [boyId, rel] of Object.entries(choice.setRel)) {
          if (state.dating !== boyId) state.leaRel[boyId] = rel;
        }
      }
      if (choice.setBoyRel) {
        for (const [boyId, rel] of Object.entries(choice.setBoyRel)) {
          if (state.dating !== boyId) state.boyRel[boyId] = rel;
        }
      }
    }
    if (choice.achievement) unlockAchievement(choice.achievement);
    if (choice.health || choice.confidence) {
      if (applyVitalsDelta(choice.health || 0, choice.confidence || 0)) return;
    }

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
    if (choice.action === 'start_ch3') {
      startChapter3();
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
      els.marqueeKicker.textContent = node.chapter === 3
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
    if (node.health || node.confidence) {
      if (applyVitalsDelta(node.health || 0, node.confidence || 0)) return;
    }
    saveState();

    // Subtle storyline shift when Lea is currently dating someone!
    let finalDialogueText = node.text;
    if (state.dating && node.datingText && node.datingText[state.dating]) {
      finalDialogueText = `${node.text} ${node.datingText[state.dating]}`;
    }

    const pitch = node.speaker && window.CHARACTERS[node.speaker]
      ? window.CHARACTERS[node.speaker].pitch
      : 430;
    typeText(finalDialogueText, pitch);

    // Check if a boy on stage wants to spontaneously ask Lea out!
    maybeTriggerBoyAsksLeaOut(node);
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

    // Love Chart (auto-discovers every met character marked isLoveInterest: true!)
    renderLoveChart();
  }

  const REL_LABELS = {
    enemy: 'Enemy',
    acquaintance: 'Just Met',
    friend: 'Friend',
    close_friend: 'Close Friend',
    crush: 'Crush',
    big_crush: 'Big Crush',
    dating: 'Boyfriend ♥',
  };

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
    if (boyRel === 'enemy') return 0;
    // Very low chance if his bar is under 50!
    if (boyPts < 50) {
      const tiny = 1 + boyPts * 0.11 + (isCrushRel(boyRel) ? 2 : 0) + (leaPts >= 50 ? 1 : 0);
      return Math.max(1, Math.min(8, Math.round(tiny)));
    }
    // 50+ climbs strongly, especially when his bar is Crush and Lea likes him too!
    const crushBonus = isCrushRel(boyRel) ? 22 : 0;
    const mutualBonus = isCrushRel(leaRel) ? 10 : 0;
    const raw = 22 + crushBonus + mutualBonus + (boyPts - 50) * 0.75 + Math.max(0, leaPts) * 0.14;
    return Math.max(15, Math.min(96, Math.round(raw)));
  }

  function getBoyAsksOutChance(leaPts, boyPts, leaRel, boyRel) {
    if (boyRel === 'enemy') return 0;
    // Very low chance if his bar is under 50 (0% below 30, only 1% from 30-49)!
    if (boyPts < 30) return 0;
    if (boyPts < 50) return isCrushRel(boyRel) ? 2 : 1;
    // 50+ — much higher if his bar is Crush, and even higher if Lea's bar is also Crush!
    if (!isCrushRel(boyRel)) return 3;
    const mutualBonus = isCrushRel(leaRel) ? 8 : 0;
    const raw = 6 + mutualBonus + (boyPts - 50) * 0.45 + Math.max(0, leaPts) * 0.08;
    return Math.max(4, Math.min(38, Math.round(raw)));
  }

  function getBoyThought(boyId, tierKey) {
    const allThoughts = (window.ROMANCE_DATA && window.ROMANCE_DATA.thoughts) || {};
    const pack = allThoughts[boyId] || allThoughts._default || {};
    return pack[tierKey] || pack.friend || '“Lea is pretty interesting.”';
  }

  function getAskOutLines(boyId) {
    const all = (window.ROMANCE_DATA && window.ROMANCE_DATA.askOut) || {};
    return all[boyId] || all._default || {
      accept: '“Yes! I would love to go out with you, Lea.”',
      decline: '“Maybe let’s get to know each other a bit better first?”',
      boyAsksLea: '“Hey Lea… I really like you. Would you go out with me?”',
    };
  }

  function handleBreakUp(boyId) {
    const char = window.CHARACTERS[boyId];
    if (!char || state.dating !== boyId) return;
    window.ArcadeAudio.click();
    state.dating = null;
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
    const leaPts = (state.love && state.love[boyId]) || 0;
    const boyPts = getBoyLovePoints(boyId);
    const leaRel = getLeaRelType(boyId);
    const boyRel = getBoyRelType(boyId);
    const chance = getAskOutAcceptChance(leaPts, boyPts, leaRel, boyRel);
    const roll = Math.random() * 100;
    const lines = getAskOutLines(boyId);
    const previousPartner = state.dating && state.dating !== boyId ? state.dating : null;

    const thinkWindow = boyPts >= 30 ? 18 : 8;
    if (roll < chance) {
      window.ArcadeAudio.fanfare();
      let breakupNote = '';
      if (previousPartner && window.CHARACTERS[previousPartner]) {
        const exName = window.CHARACTERS[previousPartner].name;
        state.leaRel = { ...(state.leaRel || {}), [previousPartner]: 'acquaintance' };
        state.boyRel = { ...(state.boyRel || {}), [previousPartner]: 'enemy' };
        state.boyLove[previousPartner] = Math.max(0, getBoyLovePoints(previousPartner) - 20);
        breakupNote = `<em>(You broke up with ${exName} first—he looks heartbroken!)</em><br>`;
      }
      state.dating = boyId;
      state.leaRel = { ...(state.leaRel || {}), [boyId]: 'dating' };
      state.boyRel = { ...(state.boyRel || {}), [boyId]: 'dating' };
      state.mood = 'in_love';
      state.love[boyId] = Math.min(100, leaPts + 6);
      state.boyLove[boyId] = Math.min(100, boyPts + 6);
      if (els.askoutBanner) {
        els.askoutBanner.innerHTML = `${breakupNote}<strong>♥ ${char.name} said YES! (${chance}% chance)</strong><br>${lines.accept}`;
        els.askoutBanner.classList.remove('hidden');
      }
      if (applyVitalsDelta(0, 12)) return;
    } else if (roll < chance + thinkWindow) {
      window.ArcadeAudio.click();
      state.mood = 'nervous';
      if (els.askoutBanner) {
        els.askoutBanner.innerHTML = `<strong>${char.name} wants to think about it… (${chance}% accept chance)</strong><br>${lines.thinkAboutIt || '“Can I think about it for a bit, Lea?”'}`;
        els.askoutBanner.classList.remove('hidden');
      }
      if (applyVitalsDelta(0, 2)) return;
    } else {
      window.ArcadeAudio.click();
      state.mood = 'embarrassed';
      state.boyLove[boyId] = Math.max(0, boyPts - 2);
      if (els.askoutBanner) {
        els.askoutBanner.innerHTML = `<strong>Not quite yet… (${chance}% chance)</strong><br>${lines.decline}`;
        els.askoutBanner.classList.remove('hidden');
      }
      if (applyVitalsDelta(0, -10)) return;
    }
    updateHud();
    saveState();
    renderLoveChart();
  }

  let pendingBoyAskerId = null;

  function maybeTriggerBoyAsksLeaOut(node) {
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
        if (!els.boyAsksModal.open) els.boyAsksModal.showModal();
        break;
      }
    }
  }

  function renderLoveChart() {
    if (!els.loveChartList) return;
    const loveMap = state.love || {};
    const metBoys = Object.entries(window.CHARACTERS)
      .filter(([id, c]) => c && c.isLoveInterest && state.met.includes(id))
      .map(([id, c]) => ({
        id,
        char: c,
        leaPts: loveMap[id] || 0,
        boyPts: getBoyLovePoints(id),
        isDating: state.dating === id,
      }))
      .sort((a, b) => (b.isDating ? 1 : 0) - (a.isDating ? 1 : 0) || b.leaPts - a.leaPts);

    els.loveChartList.innerHTML = '';
    if (metBoys.length === 0) {
      if (els.loveChartSummary) {
        els.loveChartSummary.textContent = 'You haven’t met any boys yet—keep playing and they’ll appear here automatically!';
      }
      return;
    }

    const maxLeaPts = Math.max(...metBoys.map((b) => b.leaPts));
    const leaders = metBoys.filter((b) => b.leaPts === maxLeaPts && maxLeaPts > 0);
    if (els.loveChartSummary) {
      if (state.dating && window.CHARACTERS[state.dating]) {
        els.loveChartSummary.textContent = `♥ Lea is currently dating ${window.CHARACTERS[state.dating].name}!`;
      } else if (maxLeaPts <= 0) {
        els.loveChartSummary.textContent = 'Make choices to see how Lea’s feelings—and each boy’s thoughts of her—evolve!';
      } else if (leaders.length > 1) {
        els.loveChartSummary.textContent = `It’s a tie between ${leaders.map((l) => l.char.name.split(' ')[0]).join(' & ')}!`;
      } else {
        els.loveChartSummary.textContent = `Lea currently likes ${leaders[0].char.name} the most!`;
      }
    }

    const scaleMax = 100;
    metBoys.forEach((entry) => {
      const leaRelKey = getLeaRelType(entry.id);
      const boyRelKey = getBoyRelType(entry.id);
      const leaLabel = REL_LABELS[leaRelKey] || 'Friend';
      const boyLabel = REL_LABELS[boyRelKey] || 'Friend';
      const leaPct = Math.min(100, Math.round((Math.max(0, entry.leaPts) / scaleMax) * 100));
      const boyPct = Math.min(100, Math.round((Math.max(0, entry.boyPts) / scaleMax) * 100));
      const acceptChance = getAskOutAcceptChance(entry.leaPts, entry.boyPts, leaRelKey, boyRelKey);
      const thought = getBoyThought(entry.id, boyRelKey);
      const isLeader = entry.isDating || (maxLeaPts > 0 && entry.leaPts === maxLeaPts);

      const card = document.createElement('div');
      card.className = isLeader ? 'love-card is-leader' : 'love-card';
      card.innerHTML = `
        <img class="love-avatar" src="${entry.char.img}" alt="${entry.char.name}">
        <div class="love-info">
          <div class="love-top-row">
            <span class="love-name">${entry.char.name}</span>
            <span class="rel-pill rel-${leaRelKey}">${leaLabel}</span>
          </div>

          <div class="love-meter-row">
            <span>Lea’s feelings</span>
            <strong>${leaLabel} (${entry.leaPts}/100)</strong>
          </div>
          <div class="love-bar-track rel-${leaRelKey}"><div class="love-bar-fill rel-${leaRelKey}" style="width:${leaPct}%"></div></div>

          <div class="love-meter-row">
            <span>${entry.char.name.split(' ')[0]}’s feelings for Lea</span>
            <strong>${boyLabel} (${entry.boyPts}/100)</strong>
          </div>
          <div class="love-bar-track rel-${boyRelKey}"><div class="love-bar-fill rel-${boyRelKey}" style="width:${boyPct}%"></div></div>

          <div class="boy-thought-bubble">${thought}</div>

          <div class="love-card-footer">
            ${entry.isDating
              ? `<button type="button" class="breakup-btn" data-breakup="${entry.id}">💔 BREAK UP</button>`
              : (state.thinkingAbout && state.thinkingAbout[entry.id])
                ? `<button type="button" class="askout-btn" data-answer-yes="${entry.id}">♥ SAY YES TO HIM</button>`
                : `<button type="button" class="askout-btn" data-askout="${entry.id}">${state.dating ? '♥ ASK OUT (SWITCH)' : '♥ ASK OUT'}</button>`}
            <span class="askout-chance">
              ${entry.isDating ? 'Boyfriend & Girlfriend!' : (state.thinkingAbout && state.thinkingAbout[entry.id]) ? 'He asked you out — you’re thinking about it!' : `Accept chance: ${acceptChance}%`}
            </span>
          </div>
        </div>
      `;
      const askBtn = card.querySelector('[data-askout]');
      if (askBtn) {
        askBtn.addEventListener('click', () => handleLeaAsksBoyOut(entry.id));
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
      const breakupBtn = card.querySelector('.breakup-btn');
      if (breakupBtn) {
        breakupBtn.addEventListener('click', () => handleBreakUp(entry.id));
      }
      els.loveChartList.appendChild(card);
    });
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

  function startChapter3() {
    window.ArcadeAudio.click();
    state = {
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
    };
    saveState();
    els.titleOverlay.classList.add('hidden');
    goToNode('ch3_start');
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
  if (els.btnPlayCh3) els.btnPlayCh3.addEventListener('click', startChapter3);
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

  els.btnBird.addEventListener('click', () => openBirdModal('achievements'));
  if (els.btnLoveChart) els.btnLoveChart.addEventListener('click', () => {
    if (els.askoutBanner) els.askoutBanner.classList.add('hidden');
    openBirdModal('love');
  });
  if (els.btnBoyAsksYes) {
    els.btnBoyAsksYes.addEventListener('click', () => {
      if (pendingBoyAskerId) {
        window.ArcadeAudio.fanfare();
        state.dating = pendingBoyAskerId;
        state.mood = 'in_love';
        state.love[pendingBoyAskerId] = Math.min(25, ((state.love && state.love[pendingBoyAskerId]) || 0) + 3);
        state.boyLove[pendingBoyAskerId] = Math.min(25, getBoyLovePoints(pendingBoyAskerId) + 3);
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
        state.thinkingAbout = { ...(state.thinkingAbout || {}), [pendingBoyAskerId]: true };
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
        state.boyLove[pendingBoyAskerId] = Math.max(-10, getBoyLovePoints(pendingBoyAskerId) - 2);
        saveState();
      }
      els.boyAsksModal.close();
    });
  }
  if (els.btnGameoverReplayCh) {
    els.btnGameoverReplayCh.addEventListener('click', () => {
      const curNode = window.STORY_CH1[state.nodeId];
      const ch = curNode && curNode.chapter ? curNode.chapter : 1;
      els.gameoverModal.close();
      if (ch === 3) startChapter3();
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
