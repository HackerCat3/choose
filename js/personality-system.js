// ============================================================================
// Nature: The Opal's Awakening — Personality Points (0–10) & Living NPC Engine
// Tracks Compassion, Loyalty, Honesty, Courage, Charm & Patience for YOU and
// every non-played character (NPC) across ALL POVs (Lea, Torrence, Birkz,
// Weliem, Ylera, Iezen, and Custom Characters!).
// ============================================================================
(function () {
  const TRAITS = [
    {
      id: 'compassion',
      label: 'Compassion',
      icon: '💛',
      color: '#fb7185',
      glow: 'rgba(251, 113, 133, 0.45)',
      lowLabel: 'Ice-Cold',
      midLabel: 'Warm-Hearted',
      highLabel: 'Golden Heart',
      lowDesc: 'Dismissive and blunt when people hurt or cry; brushes off others’ feelings.',
      midDesc: 'Cares about friends and steps up kindly when it counts.',
      highDesc: 'Deeply empathetic; comforts people effortlessly, heals tension, and earns trust fast.',
    },
    {
      id: 'loyalty',
      label: 'Loyalty',
      icon: '🛡️',
      color: '#10b981',
      glow: 'rgba(16, 185, 129, 0.45)',
      lowLabel: 'Wandering Eye',
      midLabel: 'Steady Ally',
      highLabel: 'Ride-or-Die',
      lowDesc: 'Flaky in drama and prone to wandering eyes or secret side-flings while dating.',
      midDesc: 'Generally faithful and supportive to friends and partners.',
      highDesc: 'Unshakably faithful; defends you fiercely and warns you if anyone betrays your trust.',
    },
    {
      id: 'honesty',
      label: 'Honesty',
      icon: '💎',
      color: '#38bdf8',
      glow: 'rgba(56, 189, 248, 0.45)',
      lowLabel: 'Tangled Web',
      midLabel: 'Selective Truth',
      highLabel: 'Open Book',
      lowDesc: 'Hides secrets, spins excuses, and slips up about dating or sneaking off with someone else!',
      midDesc: 'Mostly truthful, though sometimes hides awkward feelings.',
      highDesc: 'Transparent and direct; tells the blunt truth, admits mistakes, and never plays games.',
    },
    {
      id: 'courage',
      label: 'Courage',
      icon: '🔥',
      color: '#f59e0b',
      glow: 'rgba(245, 158, 11, 0.45)',
      lowLabel: 'Hesitant',
      midLabel: 'Brave',
      highLabel: 'Fearless',
      lowDesc: 'Shrinks back from confrontation and hesitates to confess feelings.',
      midDesc: 'Stands their ground when friends or loved ones need help.',
      highDesc: 'Boldly speaks up, confronts rivals head-on, and makes daring romantic moves.',
    },
    {
      id: 'charm',
      label: 'Charm',
      icon: '✨',
      color: '#c084fc',
      glow: 'rgba(192, 132, 252, 0.45)',
      lowLabel: 'Awkwardly Blunt',
      midLabel: 'Likable',
      highLabel: 'Magnetic',
      lowDesc: 'Foot-in-mouth delivery and prickly phrasing, even when meaning well.',
      midDesc: 'Easy to talk to with natural warmth and humor.',
      highDesc: 'Effortless wit, playful banter, and irresistible social charisma.',
    },
    {
      id: 'patience',
      label: 'Patience',
      icon: '🌊',
      color: '#6366f1',
      glow: 'rgba(99, 102, 241, 0.45)',
      lowLabel: 'Short Fuse',
      midLabel: 'Composed',
      highLabel: 'Zen Anchor',
      lowDesc: 'Quick to snap, flare powers, or erupt into jealous drama.',
      midDesc: 'Keeps a cool head most of the time until seriously provoked.',
      highDesc: 'Calm mediator who forgives smoothly and cools down heated arguments.',
    },
  ];

  const TRAIT_MAP = Object.fromEntries(TRAITS.map((t) => [t.id, t]));
  const TRAIT_IDS = TRAITS.map((t) => t.id);

  // Default 5/10 profile automatically applied to whichever character YOU are playing!
  const PLAYER_DEFAULT_PROFILE = {
    compassion: 5,
    loyalty: 5,
    honesty: 5,
    courage: 5,
    charm: 5,
    patience: 5,
  };

  // Canonical 0–10 starting NPC Personality Points for all non-played characters!
  const BASE_PROFILES = {
    lea: { compassion: 7, loyalty: 8, honesty: 8, courage: 6, charm: 6, patience: 3 },
    weliem: { compassion: 6, loyalty: 7, honesty: 8, courage: 6, charm: 10, patience: 6 },
    birkz: { compassion: 8, loyalty: 7, honesty: 7, courage: 8, charm: 8, patience: 5 },
    ylera: { compassion: 9, loyalty: 7, honesty: 9, courage: 5, charm: 8, patience: 7 },
    torrence: { compassion: 7, loyalty: 7, honesty: 8, courage: 8, charm: 10, patience: 5 },
    iezen: { compassion: 6, loyalty: 7, honesty: 8, courage: 8, charm: 10, patience: 3 },
    kaelen: { compassion: 7, loyalty: 8, honesty: 7, courage: 6, charm: 8, patience: 8 },
    dorian: { compassion: 8, loyalty: 7, honesty: 8, courage: 7, charm: 7, patience: 7 },
    lezel: { compassion: 9, loyalty: 10, honesty: 8, courage: 8, charm: 7, patience: 7 },
    colper: { compassion: 9, loyalty: 10, honesty: 9, courage: 8, charm: 7, patience: 6 },
    niesea: { compassion: 8, loyalty: 9, honesty: 8, courage: 7, charm: 8, patience: 8 },
    jezzy: { compassion: 8, loyalty: 9, honesty: 8, courage: 8, charm: 6, patience: 7 },
    marza: { compassion: 9, loyalty: 9, honesty: 5, courage: 7, charm: 7, patience: 8 },
    dawen: { compassion: 9, loyalty: 9, honesty: 5, courage: 7, charm: 7, patience: 8 },
    inde: { compassion: 7, loyalty: 8, honesty: 9, courage: 8, charm: 7, patience: 9 },
  };

  const VIBE_PROFILES = {
    bold: { compassion: 5, loyalty: 5, honesty: 5, courage: 5, charm: 5, patience: 5 },
    witty: { compassion: 5, loyalty: 5, honesty: 5, courage: 5, charm: 5, patience: 5 },
    warm: { compassion: 5, loyalty: 5, honesty: 5, courage: 5, charm: 5, patience: 5 },
    mysterious: { compassion: 5, loyalty: 5, honesty: 5, courage: 5, charm: 5, patience: 5 },
  };

  const PRESETS = {
    dishonest: { label: '🤥 0/10 Honesty (Slip-Up!)', patch: { honesty: 0, loyalty: 2 } },
    golden: { label: '🌟 Golden Heart (9–10)', patch: { compassion: 10, loyalty: 9, honesty: 9, courage: 8, charm: 8, patience: 9 } },
    chaotic: { label: '🔥 Chaotic Rebel', patch: { compassion: 2, loyalty: 3, honesty: 1, courage: 9, charm: 8, patience: 1 } },
    blunt: { label: '💎 Brutally Honest', patch: { compassion: 4, loyalty: 8, honesty: 10, courage: 9, charm: 2, patience: 3 } },
  };

  const CORE_CAST_IDS = ['lea', 'torrence', 'birkz', 'weliem', 'ylera', 'iezen', 'kaelen', 'dorian', 'lezel', 'colper', 'niesea', 'jezzy'];

  const CORE_FALLBACK_META = {
    lea: { name: 'Lea Tersen', img: 'assets/lea_portrait.png' },
    torrence: { name: 'Torrence Ioe', img: 'assets/torrence.png' },
    birkz: { name: 'Birkz Boston', img: 'assets/birkz.png' },
    weliem: { name: 'Weliem Hungha', img: 'assets/weliem.png' },
    ylera: { name: 'Ylera Ioe', img: 'assets/ylera.png' },
    iezen: { name: 'Iezen Kushinatura', img: 'assets/iezen.png' },
    lezel: { name: 'Lezel Tersen', img: 'assets/lezel.png' },
    colper: { name: 'Colper Tersen', img: 'assets/colper.png' },
    niesea: { name: 'Niesea Ioe', img: 'assets/niesea.png' },
    jezzy: { name: 'Jezzy Tersen', img: 'assets/dawen.png' },
  };

  function getCharAvatarSrc(charId) {
    if (charId === 'lea') return 'assets/lea_portrait.png';
    const c = (window.CHARACTERS && window.CHARACTERS[charId]) || CORE_FALLBACK_META[charId];
    return (c && (c.thumb || c.img)) || 'assets/torrence.png';
  }

  // Ambient NPC activity templates by dominant vibe
  const NPC_ACTIVITIES = {
    lowHonesty: [
      'Hiding their glowing Crystal Bird behind a locker door…',
      'Whispering near the back courtyard stairs and checking over their shoulder',
      'Typing furiously on their Crystal Bird, then locking the screen fast',
      'Rehearsing a suspiciously detailed excuse near Bloom Plaza',
    ],
    lowLoyalty: [
      'Flirting casually by the Bloom fountain while pretending nobody saw',
      'Trading secret notes with someone across the lunchroom',
      'Slipping away from group study to hang out elsewhere',
    ],
    highCompassion: [
      'Sharing warm dimpleberry muffins with a stressed first-year',
      'Helping a classmate gather dropped Energincia notes in the hallway',
      'Checking in kindly on friends outside the infirmary',
    ],
    lowCompassion: [
      'Brushing past hallway gossip with an icy glare',
      'Rolling their eyes at someone’s Synergy Lab mishap',
      'Sitting alone looking completely unbothered by the drama',
    ],
    highLoyalty: [
      'Keeping watch near the purple woods border for Team Jezzy',
      'Shutting down a cafeteria rumor about their close friends',
      'Saving a seat at lunch for the people they trust most',
    ],
    highCourage: [
      'Practicing high-voltage power drills in Synergy Gym',
      'Standing up to upperclassmen in the main Linnet corridor',
      'Scouting clues near the Normal Land mist boundary',
    ],
    lowPatience: [
      'Pacing near Locker 307 with sparks crackling around their sleeves',
      'Snapping back at a loud rumor in the lunchroom',
      'Slamming their locker shut after a tense class',
    ],
    highCharm: [
      'Holding court at Bloom Tea Shop with effortless jokes',
      'Making half the hallway laugh between power studies',
      'Trading playful banter by the sparkling courtyard fountain',
    ],
    balanced: [
      'Reviewing Tidal & Synergy notes by the sunny courtyard bench',
      'Grabbing dimpleberry tea in Bloom between classes',
      'Chatting with classmates near the Linnet lockers',
    ],
  };

  let boundGetState = null;
  let boundSaveState = null;
  let boundApi = null;
  let deltaToastTimer = null;
  let activeStudioTab = 'self';
  let activeFeedFilter = 'all';
  let expandedTunerNpcId = null;
  let lastBeatPick = {};
  let lastFreeTextByChar = {};

  function clampPoint(v) {
    const n = Number(v);
    if (Number.isNaN(n)) return 5;
    return Math.max(0, Math.min(10, Math.round(n)));
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function isTempNodeId(id) {
    return !id || /^(crush_date_|crush_interlude_|rom_scene_|dance_|walkin_|sw_walkin_|mend_|ex_apol_|momdad_|awk_|enemy_mean_|secret_dd_|rival_fight_|spont_boy_|boys_fight_|too_rom_|boy_date_ask_|dress_shop_|locker_snog_|fam_|pers_)/.test(id);
  }

  function getStateObj() {
    if (typeof boundGetState === 'function') return boundGetState();
    return null;
  }

  function triggerSave() {
    if (typeof boundSaveState === 'function') boundSaveState();
  }

  function getActivePovIdSafe() {
    const titleOv = document.getElementById('title-overlay');
    if (titleOv && !titleOv.classList.contains('hidden') && window.WardrobeSystem && typeof window.WardrobeSystem.getSelectedChar === 'function') {
      return window.WardrobeSystem.getSelectedChar() || 'lea';
    }
    if (boundApi && typeof boundApi.getActivePovId === 'function') {
      return boundApi.getActivePovId() || 'lea';
    }
    if (window.NatureGame && typeof window.NatureGame.getActivePovId === 'function') {
      return window.NatureGame.getActivePovId() || 'lea';
    }
    if (window.WardrobeSystem && typeof window.WardrobeSystem.getSelectedChar === 'function') {
      return window.WardrobeSystem.getSelectedChar() || 'lea';
    }
    return 'lea';
  }

  function getCharShortName(id) {
    if (!id) return 'Someone';
    const c = (window.CHARACTERS && window.CHARACTERS[id]) || CORE_FALLBACK_META[id];
    if (c && c.name) return c.name.split(' ')[0];
    const extras = {
      rochin: 'Rochin',
      sera_linwood: 'Sera',
      mirella_vane: 'Mirella',
      talia_fen: 'Talia',
    };
    return extras[id] || (id.charAt(0).toUpperCase() + id.slice(1));
  }

  function getCharFullName(id) {
    const c = (window.CHARACTERS && window.CHARACTERS[id]) || CORE_FALLBACK_META[id];
    if (c && c.name) return c.name;
    const extras = {
      rochin: 'Rochin',
      sera_linwood: 'Sera Linwood',
      mirella_vane: 'Mirella Vane',
      talia_fen: 'Talia Fen',
    };
    return extras[id] || getCharShortName(id);
  }

  const DEFAULTS_VERSION = 2;

  function getDefaultProfile(charId, povIdOverride) {
    const activePov = povIdOverride || getActivePovIdSafe();
    const c = window.CHARACTERS && window.CHARACTERS[charId];
    // The character YOU are playing automatically defaults to 5/10 across all traits
    // (unless a Custom Character had custom non-5 starting sliders chosen in the creator!)
    if (charId && charId === activePov) {
      if (c && c.isCustom && c.personalityDefaults && typeof c.personalityDefaults === 'object') {
        const out = {};
        for (const t of TRAIT_IDS) out[t] = clampPoint(c.personalityDefaults[t] ?? 5);
        return out;
      }
      return { ...PLAYER_DEFAULT_PROFILE };
    }
    if (BASE_PROFILES[charId]) return { ...BASE_PROFILES[charId] };
    if (c && c.personalityDefaults && typeof c.personalityDefaults === 'object') {
      const out = {};
      for (const t of TRAIT_IDS) out[t] = clampPoint(c.personalityDefaults[t] ?? 5);
      return out;
    }
    if (c && c.vibe && VIBE_PROFILES[c.vibe]) return { ...VIBE_PROFILES[c.vibe] };
    if (/^(prof_|coach_|doctor_|lotus_)/.test(charId || '')) {
      return { compassion: 7, loyalty: 8, honesty: 8, courage: 7, charm: 6, patience: 7 };
    }
    if (/^(cc_mom_|cc_dad_|fam_mom_|fam_dad_|ioe_dad)/.test(charId || '')) {
      return { compassion: 9, loyalty: 10, honesty: 8, courage: 8, charm: 7, patience: 7 };
    }
    return { ...PLAYER_DEFAULT_PROFILE };
  }

  function ensureState(stOverride) {
    const st = stOverride || getStateObj();
    if (!st) {
      return {
        defaultsVersion: DEFAULTS_VERSION,
        profiles: {},
        modifiedProfiles: {},
        traitProgress: {},
        recentGainKeys: {},
        npcSecretFlings: {},
        npcActivities: {},
        npcWorldLog: [],
        history: [],
        cooldowns: { slipUp: 0, persEvent: 0, npcTick: 0 },
      };
    }
    if (!st.personality || typeof st.personality !== 'object') {
      st.personality = {};
    }
    const p = st.personality;
    // Migrate older saves seamlessly to v2 defaults (player = 5/10, exact NPC defaults)
    if (p.defaultsVersion !== DEFAULTS_VERSION) {
      p.profiles = {};
      p.modifiedProfiles = {};
      p.traitProgress = {};
      p.recentGainKeys = {};
      p.defaultsVersion = DEFAULTS_VERSION;
    }
    if (!p.profiles || typeof p.profiles !== 'object') p.profiles = {};
    if (!p.modifiedProfiles || typeof p.modifiedProfiles !== 'object') p.modifiedProfiles = {};
    if (!p.traitProgress || typeof p.traitProgress !== 'object') p.traitProgress = {};
    if (!p.recentGainKeys || typeof p.recentGainKeys !== 'object') p.recentGainKeys = {};
    if (!p.npcSecretFlings || typeof p.npcSecretFlings !== 'object') p.npcSecretFlings = {};
    if (!p.npcActivities || typeof p.npcActivities !== 'object') p.npcActivities = {};
    if (!Array.isArray(p.npcWorldLog)) p.npcWorldLog = [];
    if (!Array.isArray(p.history)) p.history = [];
    if (!p.cooldowns || typeof p.cooldowns !== 'object') p.cooldowns = { slipUp: 0, persEvent: 0, npcTick: 0 };
    return p;
  }

  // Balanced earning curve:
  // - 0->6: 1 genuine positive action earns +1 right away (responsive & rewarding!)
  // - 6->8: 2 consistent positive actions per +1 (earned growth)
  // - 8->10: 3 consistent positive actions per +1 (true mastery)
  // Meanwhile, negative choices drop points IMMEDIATELY (-1 to -3) and wipe banked progress!
  function getStepsNeededToGain(currentVal) {
    const v = clampPoint(currentVal);
    if (v >= 10) return Infinity;
    if (v <= 5) return 1; // 0->6: 1 positive deed = +1 immediately
    if (v <= 7) return 2; // 6->7 and 7->8: 2 consistent positive deeds
    return 3; // 8->9 and 9->10: 3 consistent positive deeds
  }

  function getTraitProgress(charId, traitId, stOverride) {
    const p = ensureState(stOverride);
    const pts = getPoints(charId, stOverride);
    const curVal = clampPoint(pts[traitId]);
    const needed = getStepsNeededToGain(curVal);
    if (!Number.isFinite(needed)) return { current: 0, needed: 0, nextTarget: 10 };
    const banked = (p.traitProgress && p.traitProgress[charId] && Number(p.traitProgress[charId][traitId])) || 0;
    return {
      current: Math.max(0, Math.min(needed - 1, Math.floor(banked))),
      needed,
      nextTarget: Math.min(10, curVal + 1),
    };
  }

  function getPoints(charId, stOverride, povIdOverride) {
    const activePov = povIdOverride || getActivePovIdSafe();
    const id = charId || activePov;
    const p = ensureState(stOverride);
    if (!p.modifiedProfiles[id] || !p.profiles[id]) {
      return getDefaultProfile(id, activePov);
    }
    const prof = p.profiles[id];
    const clean = {};
    for (const t of TRAIT_IDS) {
      if (prof[t] === undefined) prof[t] = getDefaultProfile(id, activePov)[t];
      prof[t] = clampPoint(prof[t]);
      clean[t] = prof[t];
    }
    return clean;
  }

  function getTraitTier(val) {
    if (val <= 2) return 'low';
    if (val >= 8) return 'high';
    return 'mid';
  }

  function getTraitTierLabel(traitId, val) {
    const meta = TRAIT_MAP[traitId];
    if (!meta) return '';
    const tier = getTraitTier(val);
    return tier === 'low' ? meta.lowLabel : (tier === 'high' ? meta.highLabel : meta.midLabel);
  }

  function getTraitTierDesc(traitId, val) {
    const meta = TRAIT_MAP[traitId];
    if (!meta) return '';
    const tier = getTraitTier(val);
    return tier === 'low' ? meta.lowDesc : (tier === 'high' ? meta.highDesc : meta.midDesc);
  }

  function showDeltaToast(charId, changes, reason, progressed = []) {
    const hasChanges = Array.isArray(changes) && changes.length > 0;
    const hasProg = Array.isArray(progressed) && progressed.length > 0;
    if (!hasChanges && !hasProg) return;
    let toast = document.getElementById('personality-delta-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'personality-delta-toast';
      toast.className = 'pers-delta-toast hidden';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      const host = document.getElementById('stage-viewport') || document.body;
      host.appendChild(toast);
    }
    const povId = getActivePovIdSafe();
    const who = charId === povId ? `YOU (${getCharShortName(charId)})` : `${getCharShortName(charId)} (NPC)`;
    const sortedChanges = (changes || []).slice().sort((a, b) => a.delta - b.delta); // Losses first so drops jump out!
    const chips = [];
    for (const ch of sortedChanges) {
      if (chips.length >= 3) break;
      const m = TRAIT_MAP[ch.trait];
      const sign = ch.delta > 0 ? `+${ch.delta}` : `${ch.delta}`;
      const cls = ch.delta > 0 ? 'up' : 'down';
      chips.push(`<span class="pers-delta-chip ${cls}" style="--trait-color:${m ? m.color : '#7dd3fc'}">${m ? m.icon : '✦'} ${m ? m.label : ch.trait} ${sign} <em>(${ch.nextVal}/10)</em></span>`);
    }
    for (const pr of (progressed || [])) {
      if (chips.length >= 3) break;
      const m = TRAIT_MAP[pr.trait];
      chips.push(`<span class="pers-delta-chip progress" style="--trait-color:${m ? m.color : '#7dd3fc'}">${m ? m.icon : '✦'} ${m ? m.label : pr.trait} <em>${pr.progress}/${pr.needed} → ${pr.nextTarget}/10</em></span>`);
    }
    toast.innerHTML = `
      <div class="pers-delta-head">
        <span class="pers-delta-who">${escapeHtml(who)}</span>
        ${reason ? `<span class="pers-delta-reason">${escapeHtml(reason)}</span>` : ''}
      </div>
      <div class="pers-delta-chips">${chips.join('')}</div>
    `;
    toast.classList.remove('hidden', 'pop');
    void toast.offsetWidth;
    toast.classList.add('pop');
    clearTimeout(deltaToastTimer);
    deltaToastTimer = setTimeout(() => {
      toast.classList.add('hidden');
      toast.classList.remove('pop');
    }, 3400);
  }

  function addWorldLog(entry) {
    const p = ensureState();
    const povId = getActivePovIdSafe();
    const curCh = (boundApi && boundApi.getCurrentChapterNum) ? boundApi.getCurrentChapterNum() : 1;
    p.npcWorldLog.unshift({
      id: `${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
      ts: Date.now(),
      povId,
      chapter: curCh,
      icon: entry.icon || '✦',
      title: entry.title || 'Linnet Update',
      text: entry.text || '',
      actorId: entry.actorId || null,
      kind: entry.kind || 'npc', // 'self' | 'npc' | 'drama' | 'trait'
    });
    if (p.npcWorldLog.length > 48) p.npcWorldLog.length = 48;
  }

  function ensureMutableProfile(charId) {
    const p = ensureState();
    if (!p.modifiedProfiles[charId] || !p.profiles[charId]) {
      p.profiles[charId] = getDefaultProfile(charId);
    }
    return p;
  }

  function setPoint(charId, traitId, value, opts = {}) {
    if (!charId || !TRAIT_MAP[traitId]) return null;
    const p = ensureMutableProfile(charId);
    const prevVal = clampPoint(p.profiles[charId][traitId]);
    const nextVal = clampPoint(value);
    p.profiles[charId][traitId] = nextVal;
    p.modifiedProfiles[charId] = true;
    if (p.traitProgress && p.traitProgress[charId]) {
      p.traitProgress[charId][traitId] = 0;
    }
    const delta = nextVal - prevVal;
    if (delta !== 0) {
      p.history.unshift({
        ts: Date.now(),
        charId,
        trait: traitId,
        prevVal,
        nextVal,
        delta,
        reason: opts.reason || 'Updated',
      });
      if (p.history.length > 50) p.history.length = 50;
      if (!opts.silent) {
        showDeltaToast(charId, [{ trait: traitId, delta, nextVal }], opts.reason || '');
      }
      if (opts.log !== false) {
        const m = TRAIT_MAP[traitId];
        const povId = getActivePovIdSafe();
        const isSelf = charId === povId;
        addWorldLog({
          icon: m.icon,
          title: `${isSelf ? `YOU (${getCharShortName(charId)})` : `${getCharShortName(charId)} (NPC)`} • ${m.label} ${delta > 0 ? `+${delta}` : delta}`,
          text: `${m.label} shifted ${prevVal}/10 → ${nextVal}/10${opts.reason ? ` (${opts.reason})` : ''}.`,
          actorId: charId,
          kind: isSelf ? 'self' : 'trait',
        });
      }
    }
    syncSecretFlingStatus(charId);
    triggerSave();
    updateHudBadge();
    return nextVal;
  }

  function adjustPoints(charId, deltas, reason = '', opts = {}) {
    if (!charId || !deltas || typeof deltas !== 'object') {
      const empty = [];
      empty.progressed = [];
      return empty;
    }
    const p = ensureState();
    const cur = getPoints(charId);
    const applied = [];
    const progressed = [];
    const isDirect = Boolean(opts.direct);
    const now = Date.now();

    for (const [traitId, rawDelta] of Object.entries(deltas)) {
      if (!TRAIT_MAP[traitId] || !rawDelta) continue;
      const prevVal = clampPoint(cur[traitId]);

      if (rawDelta < 0) {
        // LOSSES: Always immediate at full strength AND wipe any banked positive progress!
        if (p.traitProgress[charId]) {
          p.traitProgress[charId][traitId] = 0;
        }
        const nextVal = clampPoint(prevVal + rawDelta);
        if (nextVal !== prevVal) {
          ensureMutableProfile(charId);
          p.profiles[charId][traitId] = nextVal;
          p.modifiedProfiles[charId] = true;
          const actualDelta = nextVal - prevVal;
          applied.push({ trait: traitId, prevVal, nextVal, delta: actualDelta });
          p.history.unshift({
            ts: now,
            charId,
            trait: traitId,
            prevVal,
            nextVal,
            delta: actualDelta,
            reason: reason || 'Action',
          });
        }
      } else if (isDirect) {
        // Explicit direct shift (e.g., scripted NPC redemption)
        if (p.traitProgress[charId]) {
          p.traitProgress[charId][traitId] = 0;
        }
        const nextVal = clampPoint(prevVal + rawDelta);
        if (nextVal !== prevVal) {
          ensureMutableProfile(charId);
          p.profiles[charId][traitId] = nextVal;
          p.modifiedProfiles[charId] = true;
          const actualDelta = nextVal - prevVal;
          applied.push({ trait: traitId, prevVal, nextVal, delta: actualDelta });
          p.history.unshift({
            ts: now,
            charId,
            trait: traitId,
            prevVal,
            nextVal,
            delta: actualDelta,
            reason: reason || 'Action',
          });
        }
      } else {
        // GAINS: Progressive effort + anti-spam! Single actions give at most 1 effort step.
        if (prevVal >= 10) continue;

        if (opts.dedupKey) {
          p.recentGainKeys[charId] = p.recentGainKeys[charId] || {};
          const dKey = `${opts.dedupKey}:${traitId}`;
          const lastTs = p.recentGainKeys[charId][dKey];
          if (opts.cooldownMs > 0) {
            if (lastTs && (now - lastTs) < opts.cooldownMs) continue;
          } else if (lastTs) {
            continue;
          }
          p.recentGainKeys[charId][dKey] = now;
          const allKeys = Object.keys(p.recentGainKeys[charId]);
          if (allKeys.length > 140) {
            allKeys.slice(0, allKeys.length - 100).forEach((k) => { delete p.recentGainKeys[charId][k]; });
          }
        }

        const needed = getStepsNeededToGain(prevVal);
        p.traitProgress[charId] = p.traitProgress[charId] || {};
        const nextProg = (Number(p.traitProgress[charId][traitId]) || 0) + 1;

        if (nextProg >= needed) {
          p.traitProgress[charId][traitId] = 0;
          const nextVal = clampPoint(prevVal + 1);
          if (nextVal !== prevVal) {
            ensureMutableProfile(charId);
            p.profiles[charId][traitId] = nextVal;
            p.modifiedProfiles[charId] = true;
            applied.push({ trait: traitId, prevVal, nextVal, delta: 1 });
            p.history.unshift({
              ts: now,
              charId,
              trait: traitId,
              prevVal,
              nextVal,
              delta: 1,
              reason: reason || 'Consistent actions',
            });
          }
        } else {
          p.traitProgress[charId][traitId] = nextProg;
          progressed.push({
            trait: traitId,
            curVal: prevVal,
            nextTarget: Math.min(10, prevVal + 1),
            progress: nextProg,
            needed,
            isProgress: true,
          });
        }
      }
    }

    if (p.history.length > 50) p.history.length = 50;
    if (applied.length > 0 || progressed.length > 0) {
      if (!opts.silent) {
        showDeltaToast(charId, applied, reason, progressed);
      }
      if (applied.length > 0 && opts.log !== false) {
        const povId = getActivePovIdSafe();
        const isSelf = charId === povId;
        const summary = applied.map((c) => {
          const m = TRAIT_MAP[c.trait];
          return `${m.icon} ${m.label} ${c.delta > 0 ? `+${c.delta}` : c.delta} (${c.nextVal}/10)`;
        }).join(' • ');
        addWorldLog({
          icon: TRAIT_MAP[applied[0].trait].icon,
          title: `${isSelf ? `YOU (${getCharShortName(charId)})` : `${getCharShortName(charId)} (NPC)`} shifted traits`,
          text: `${summary}${reason ? ` — ${reason}` : ''}`,
          actorId: charId,
          kind: isSelf ? 'self' : 'trait',
        });
      }
      if (applied.length > 0) {
        syncSecretFlingStatus(charId);
      }
      triggerSave();
      updateHudBadge();
    }
    applied.progressed = progressed;
    return applied;
  }

  function resetProfile(charId) {
    const p = ensureState();
    delete p.profiles[charId];
    delete p.modifiedProfiles[charId];
    if (p.traitProgress) delete p.traitProgress[charId];
    if (p.recentGainKeys) delete p.recentGainKeys[charId];
    const fresh = getDefaultProfile(charId);
    syncSecretFlingStatus(charId);
    triggerSave();
    updateHudBadge();
    return fresh;
  }

  function applyPreset(charId, presetKey) {
    const preset = PRESETS[presetKey];
    if (!preset || !charId) return;
    const p = ensureMutableProfile(charId);
    const cur = { ...p.profiles[charId] };
    const changes = [];
    if (p.traitProgress && p.traitProgress[charId]) {
      p.traitProgress[charId] = {};
    }
    for (const [t, val] of Object.entries(preset.patch)) {
      const prevVal = clampPoint(cur[t]);
      const nextVal = clampPoint(val);
      p.profiles[charId][t] = nextVal;
      p.modifiedProfiles[charId] = true;
      if (nextVal !== prevVal) {
        changes.push({ trait: t, prevVal, nextVal, delta: nextVal - prevVal });
      }
    }
    syncSecretFlingStatus(charId);
    if (changes.length) {
      showDeltaToast(charId, changes, preset.label);
      addWorldLog({
        icon: '🎛',
        title: `${getCharShortName(charId)} preset applied`,
        text: `${preset.label} — ${changes.map((c) => `${TRAIT_MAP[c.trait].label}: ${c.nextVal}/10`).join(', ')}`,
        actorId: charId,
        kind: charId === getActivePovIdSafe() ? 'self' : 'trait',
      });
    }
    triggerSave();
    updateHudBadge();
  }

  function getArchetype(charId, ptsOverride) {
    const pts = ptsOverride || getPoints(charId);
    const flags = [];
    if (pts.honesty <= 2) {
      flags.push({ type: 'danger', icon: '🤥', text: `Honesty ${pts.honesty}/10 — Slip-Up & Lying Risk!` });
    } else if (pts.honesty >= 8) {
      flags.push({ type: 'good', icon: '💎', text: `Honesty ${pts.honesty}/10 — Open Book` });
    }
    if (pts.loyalty <= 2) {
      flags.push({ type: 'danger', icon: '💔', text: `Loyalty ${pts.loyalty}/10 — Wandering Heart` });
    } else if (pts.loyalty >= 8) {
      flags.push({ type: 'good', icon: '🛡️', text: `Loyalty ${pts.loyalty}/10 — Ride-or-Die` });
    }
    if (pts.compassion <= 2) {
      flags.push({ type: 'warn', icon: '❄️', text: `Compassion ${pts.compassion}/10 — Ice-Cold` });
    } else if (pts.compassion >= 8) {
      flags.push({ type: 'good', icon: '💛', text: `Compassion ${pts.compassion}/10 — Golden Heart` });
    }
    if (pts.patience <= 2) {
      flags.push({ type: 'warn', icon: '⚡', text: `Patience ${pts.patience}/10 — Short Fuse` });
    }
    if (pts.courage >= 8) {
      flags.push({ type: 'good', icon: '🔥', text: `Courage ${pts.courage}/10 — Fearless` });
    }

    let title = 'Balanced Natural';
    let icon = '✦';
    let badgeClass = 'arch-balanced';
    let summary = 'Adaptable, steady, and shaped by every choice.';

    if (pts.honesty <= 2 && pts.loyalty <= 3) {
      title = 'Two-Faced Charmer';
      icon = '🎭';
      badgeClass = 'arch-danger';
      summary = 'Keeps dangerous secrets, juggles hearts, and risks slipping up mid-sentence!';
    } else if (pts.honesty <= 2) {
      title = 'Secret-Keeper';
      icon = '🤥';
      badgeClass = 'arch-danger';
      summary = 'Dodges tough questions and accidentally lets hidden truths slip out.';
    } else if (pts.loyalty <= 2) {
      title = 'Wandering Heart';
      icon = '💨';
      badgeClass = 'arch-danger';
      summary = 'Hard to pin down—eyes wander easily when temptation walks past.';
    } else if (pts.compassion <= 2 && pts.patience <= 3) {
      title = 'Ice-Storm Rebel';
      icon = '❄️';
      badgeClass = 'arch-warn';
      summary = 'Sharp-tongued, quick to flare powers, and slow to soften.';
    } else if (pts.compassion >= 8 && pts.loyalty >= 8 && pts.honesty >= 8) {
      title = 'Golden Beacon';
      icon = '🌟';
      badgeClass = 'arch-gold';
      summary = 'Radiant, faithful, and completely trustworthy—everyone confides in them.';
    } else if (pts.courage >= 8 && pts.loyalty >= 8) {
      title = 'Fearless Guardian';
      icon = '🛡️';
      badgeClass = 'arch-emerald';
      summary = 'Steps straight into danger for friends and speaks with fierce devotion.';
    } else if (pts.charm >= 8 && pts.compassion >= 7) {
      title = 'Radiant Charmer';
      icon = '✨';
      badgeClass = 'arch-violet';
      summary = 'Warm wit and smooth energy that melts tension everywhere at Linnet.';
    } else if (pts.honesty >= 8 && pts.patience <= 3) {
      title = 'Blunt Firebrand';
      icon = '⚡';
      badgeClass = 'arch-warn';
      summary = 'Brutally honest with a lightning temper—zero filter, zero games.';
    } else if (pts.compassion >= 8 && pts.patience >= 8) {
      title = 'Gentle Peacemaker';
      icon = '🌊';
      badgeClass = 'arch-sky';
      summary = 'Deeply patient and forgiving—calms rivals and heals broken bonds.';
    } else if (pts.courage >= 8 && pts.charm >= 8) {
      title = 'Bold Showstopper';
      icon = '🔥';
      badgeClass = 'arch-gold';
      summary = 'Magnetic, daring, and impossible to ignore in any hallway.';
    } else if (pts.compassion >= 8) {
      title = 'Warm Confidant';
      icon = '💛';
      badgeClass = 'arch-rose';
      summary = 'Always first to notice when someone hurts and pull them close.';
    } else if (pts.honesty >= 8) {
      title = 'True-Word Ally';
      icon = '💎';
      badgeClass = 'arch-sky';
      summary = 'Never sugarcoats and never lies—what they say is what they mean.';
    }

    return { title, icon, badgeClass, summary, flags };
  }

  function getCompatibility(idA, idB) {
    const a = getPoints(idA);
    const b = getPoints(idB);
    let score = 58;
    const notes = [];

    // Shared warmth & loyalty creates powerful synergy
    const avgComp = (a.compassion + b.compassion) / 2;
    const avgLoy = (a.loyalty + b.loyalty) / 2;
    const avgHon = (a.honesty + b.honesty) / 2;
    score += Math.round((avgComp - 5) * 2.5);
    score += Math.round((avgLoy - 5) * 3.0);
    score += Math.round((avgHon - 5) * 2.8);

    // Friction penalties
    const honestyGap = Math.abs(a.honesty - b.honesty);
    if (honestyGap >= 5) {
      score -= 14;
      notes.push(`⚠️ Trust Clash: Honesty gap (${a.honesty}/10 vs ${b.honesty}/10) causes suspicion & slip-ups.`);
    }
    if (b.honesty <= 2 || b.loyalty <= 2) {
      score -= 10;
      notes.push(`🤥 Red Flag: ${getCharShortName(idB)} has low ${b.honesty <= b.loyalty ? `Honesty (${b.honesty}/10)` : `Loyalty (${b.loyalty}/10)`}!`);
    }
    if (a.patience <= 2 && b.patience <= 2) {
      score -= 10;
      notes.push('⚡ Explosive Temper: Both have short fuses—arguments escalate fast!');
    }
    if (a.compassion >= 8 && b.compassion >= 8) {
      score += 8;
      notes.push('💛 Golden Synergy: Mutual warmth makes every scene softer.');
    }
    if (a.loyalty >= 8 && b.loyalty >= 8) {
      score += 8;
      notes.push('🛡️ Ride-or-Die Bond: Unbreakable trust even during Linnet drama.');
    }
    if (a.charm >= 8 || b.charm >= 8) {
      score += 5;
      notes.push('✨ Electric Banter: High Charm keeps sparks flying.');
    }

    score = Math.max(8, Math.min(99, score));
    const label = score >= 82 ? 'Magnetic Match'
      : score >= 65 ? 'Strong Chemistry'
      : score >= 45 ? 'Complicated Sparks'
      : 'Volatile Clash';
    return { score, label, notes };
  }

  // ==========================================================================
  // ALL NON-PLAYED CHARACTERS = LIVE AUTONOMOUS NPCs!
  // ==========================================================================
  function getActiveNpcIds(povIdOverride) {
    const povId = povIdOverride || getActivePovIdSafe();
    const chars = window.CHARACTERS || {};
    const ids = [];
    for (const id of CORE_CAST_IDS) {
      if (id !== povId && (chars[id] || CORE_FALLBACK_META[id])) ids.push(id);
    }
    // Include any custom characters you are NOT currently playing!
    for (const id of Object.keys(chars)) {
      if (id === povId || ids.includes(id)) continue;
      if (chars[id] && chars[id].isCustom) ids.push(id);
    }
    return ids;
  }

  function isNpc(charId) {
    return Boolean(charId && charId !== getActivePovIdSafe());
  }

  function pickSecretOtherFor(partnerId, povId) {
    const isBoy = (id) => (boundApi && boundApi.isBoyCharacter)
      ? boundApi.isBoyCharacter(id)
      : ['torrence', 'birkz', 'weliem', 'kaelen', 'dorian'].includes(id);

    const pBoy = isBoy(partnerId);
    const candidates = pBoy
      ? ['iezen', 'ylera', 'lea', 'sera_linwood', 'mirella_vane', 'talia_fen']
      : ['torrence', 'birkz', 'weliem', 'rochin', 'kaelen', 'dorian'];

    // Include custom characters of complementary/any gender
    const chars = window.CHARACTERS || {};
    for (const cid of Object.keys(chars)) {
      if (chars[cid] && chars[cid].isCustom && !candidates.includes(cid)) {
        candidates.push(cid);
      }
    }

    const filtered = candidates.filter((cid) => {
      if (!cid || cid === partnerId || cid === povId) return false;
      // Siblings Torrence & Ylera NEVER pair!
      if ((partnerId === 'torrence' && cid === 'ylera') || (partnerId === 'ylera' && cid === 'torrence')) return false;
      return true;
    });

    // Prefer a character who exists in window.CHARACTERS so sprites & relationships link seamlessly!
    const known = filtered.filter((cid) => Boolean(chars[cid]));
    const pool = known.length > 0 ? known : filtered;
    const chosenId = pool[0] || (pBoy ? 'sera_linwood' : 'rochin');
    return {
      withId: chosenId,
      withName: getCharFullName(chosenId),
      shortName: getCharShortName(chosenId),
    };
  }

  function getDatingPartnerOf(povId) {
    if (boundApi && typeof boundApi.getPovDatingTargetId === 'function') {
      return boundApi.getPovDatingTargetId(povId);
    }
    if (window.NatureGame && typeof window.NatureGame.getDatingTarget === 'function') {
      return window.NatureGame.getDatingTarget(povId);
    }
    return null;
  }

  function syncSecretFlingStatus(charId) {
    const p = ensureState();
    const povId = getActivePovIdSafe();
    const partnerOfPov = getDatingPartnerOf(povId);
    if (!charId || charId === povId) return;
    const pts = getPoints(charId);
    if (partnerOfPov === charId && (pts.honesty <= 2 || pts.loyalty <= 2)) {
      if (!p.npcSecretFlings[charId]) {
        const other = pickSecretOtherFor(charId, povId);
        p.npcSecretFlings[charId] = {
          ...other,
          slipCount: 0,
          exposed: false,
          startedAt: Date.now(),
        };
      }
    } else if (pts.honesty >= 6 && pts.loyalty >= 6 && p.npcSecretFlings[charId]) {
      delete p.npcSecretFlings[charId];
    }
  }

  function getPartnerSecretFling(partnerId, povId) {
    if (!partnerId) return null;
    const p = ensureState();
    const pts = getPoints(partnerId);
    if (pts.honesty > 2 && pts.loyalty > 2) return null;
    if (!p.npcSecretFlings[partnerId] || p.npcSecretFlings[partnerId].withId === povId) {
      const other = pickSecretOtherFor(partnerId, povId);
      p.npcSecretFlings[partnerId] = {
        ...other,
        slipCount: 0,
        exposed: false,
        startedAt: Date.now(),
      };
    }
    return p.npcSecretFlings[partnerId];
  }

  function pickFresh(key, list) {
    if (!list || !list.length) return null;
    const prev = lastBeatPick[key];
    let idx = Math.floor(Math.random() * list.length);
    if (list.length > 1 && idx === prev) idx = (idx + 1) % list.length;
    lastBeatPick[key] = idx;
    return list[idx];
  }

  function getNpcActivityText(npcId) {
    const p = ensureState();
    const existing = p.npcActivities[npcId];
    if (existing && existing.text) return existing.text;
    return refreshNpcActivity(npcId);
  }

  function refreshNpcActivity(npcId) {
    const p = ensureState();
    const pts = getPoints(npcId);
    const povId = getActivePovIdSafe();
    const partnerOfPov = getDatingPartnerOf(povId);
    let bucket = 'balanced';
    if (partnerOfPov === npcId && pts.honesty <= 2) bucket = 'lowHonesty';
    else if (pts.honesty <= 2) bucket = 'lowHonesty';
    else if (pts.loyalty <= 2) bucket = 'lowLoyalty';
    else if (pts.patience <= 2) bucket = 'lowPatience';
    else if (pts.compassion <= 2) bucket = 'lowCompassion';
    else if (pts.compassion >= 8) bucket = 'highCompassion';
    else if (pts.loyalty >= 8) bucket = 'highLoyalty';
    else if (pts.courage >= 8) bucket = 'highCourage';
    else if (pts.charm >= 8) bucket = 'highCharm';
    const list = NPC_ACTIVITIES[bucket] || NPC_ACTIVITIES.balanced;
    let text = pickFresh(`act_${npcId}_${bucket}`, list);
    if (partnerOfPov === npcId && pts.honesty <= 2) {
      const fling = getPartnerSecretFling(npcId, povId);
      if (fling && Math.random() < 0.65) {
        text = `Quietly hiding a Crystal Bird message from ${fling.shortName}…`;
      }
    }
    p.npcActivities[npcId] = { text, updatedAt: Date.now() };
    return text;
  }

  // ==========================================================================
  // 1) LIVE PERSONALITY-DRIVEN DIALOGUE BEATS IN SCENES (ALL POVs!)
  // ==========================================================================
  function injectPersonalityStoryBeats(node, boxes) {
    if (!node || !Array.isArray(boxes) || isTempNodeId(node.id || (boundApi && boundApi.getCurrentNodeId && boundApi.getCurrentNodeId()))) {
      return boxes;
    }
    const povId = node.pov || getActivePovIdSafe();
    const povShort = getCharShortName(povId);
    const myPts = getPoints(povId);

    const stageIds = Array.isArray(node.stage)
      ? node.stage.map((a) => a && a.id)
      : node.stage ? Object.values(node.stage).map((v) => (typeof v === 'string' ? v : v && v.id)) : [];
    const npcsOnStage = stageIds.filter((id, idx) =>
      id && id !== povId && stageIds.indexOf(id) === idx && window.CHARACTERS && window.CHARACTERS[id]
    );
    if (npcsOnStage.length === 0) return boxes;

    const datingPartnerId = getDatingPartnerOf(povId);

    // PRIORITY 1: Partner with Low Honesty (0–2) or Low Loyalty (0–2) SLIPS UP about dating someone else!
    if (datingPartnerId && npcsOnStage.includes(datingPartnerId)) {
      const pPts = getPoints(datingPartnerId);
      if (pPts.honesty <= 2 || pPts.loyalty <= 2) {
        const slipChance = pPts.honesty === 0 ? 0.95 : (pPts.honesty === 1 ? 0.78 : 0.62);
        if (Math.random() < slipChance) {
          const fling = getPartnerSecretFling(datingPartnerId, povId);
          if (fling) {
            fling.slipCount = (fling.slipCount || 0) + 1;
            const pName = getCharShortName(datingPartnerId);
            const sName = fling.shortName;
            const slipSets = [
              [
                { speaker: datingPartnerId, mood: 'embarrassed', text: `Hey, ${sName}—WAIT!! I mean ${povShort}!! Haha, wow, total brain glitch—why did I just say ${sName}’s name?!` },
                { speaker: null, mood: 'surprised', text: `${pName}’s ears go scarlet as they quickly shove their glowing Crystal Bird into their pocket before you can see the screen.` },
              ],
              [
                { speaker: datingPartnerId, mood: 'nervous', text: `Oh, I can’t walk home after class today—${sName} and I have our date at Bloom Tea—UH, I MEAN, study group!! Totally just a group project with… ten other people!!` },
                { speaker: povId, mood: 'surprised', text: `(Wait a second… did ${pName} just slip up about meeting ${sName}?!)` },
              ],
              [
                { speaker: null, mood: 'surprised', text: `${pName}’s Crystal Bird chimes loudly with a flashing pink heart preview from “${sName} ♥: still on for tonight?”` },
                { speaker: datingPartnerId, mood: 'embarrassed', text: `WHOA—haha, that’s… totally spam! Must be a prank from ${sName}! Anyway, let’s talk about literally anything else, ${povShort}!` },
              ],
              [
                { speaker: datingPartnerId, mood: 'nervous', text: `You’re way cuter when you smile like that, just like when I held ${sName}’s—I MEAN YOUR hand yesterday!! Haha, I totally said “your”!!` },
                { speaker: povId, mood: 'nervous', text: `(${pName}’s Honesty is ${pPts.honesty}/10… they are definitely hiding something about ${sName}!)` },
              ],
            ];
            const picked = pickFresh(`slip_${datingPartnerId}_${povId}`, slipSets);
            addWorldLog({
              icon: '🤥',
              title: `${pName} (NPC) almost slipped up!`,
              text: `With Honesty ${pPts.honesty}/10, ${pName} accidentally let ${sName}’s name slip right in front of ${povShort}!`,
              actorId: datingPartnerId,
              kind: 'drama',
            });
            triggerSave();
            return [...boxes, ...picked];
          }
        }
      }
    }

    // PRIORITY 2: YOU have low Honesty (<=2) — NPCs react with suspicion or catch YOU contradicting yourself!
    const primaryNpcId = npcsOnStage.find((id) => !/^(prof_|coach_|doctor_|lotus_|inde)/.test(id)) || npcsOnStage[0];
    const npcName = getCharShortName(primaryNpcId);
    const npcPts = getPoints(primaryNpcId);

    if (myPts.honesty <= 2 && Math.random() < 0.48) {
      const st = getStateObj();
      const hasSecretSecond = Boolean(povId === 'lea' && st && st.secretDating && st.dating);
      if (hasSecretSecond && (primaryNpcId === st.dating || primaryNpcId === st.secretDating)) {
        const otherId = primaryNpcId === st.dating ? st.secretDating : st.dating;
        const otherShort = getCharShortName(otherId);
        return [
          ...boxes,
          { speaker: povId, mood: 'embarrassed', text: `Wait—don’t worry, ${otherShort}—OH NO, I mean ${npcName}!!` },
          { speaker: primaryNpcId, mood: 'surprised', text: `Hold on… why did you just call me ${otherShort}, ${povShort}?! Your Honesty is ${myPts.honesty}/10—are you hiding something from me?!` },
        ];
      }
      const suspicionLines = [
        { speaker: primaryNpcId, mood: 'nervous', text: `${npcName} narrows their eyes slightly, studying your face: “Wait… are you actually being straight with me, ${povShort}? Lately it’s been hard to tell when you’re telling the truth.”` },
        { speaker: primaryNpcId, mood: 'wary', text: `${npcName} tilts their head skeptically: “Hmm… sure, ${povShort}. Though everyone around Linnet has noticed you’ve been keeping a lot of secrets lately.”` },
      ];
      return [...boxes, pickFresh(`self_dishonest_${primaryNpcId}`, suspicionLines)];
    }

    // PRIORITY 3: NPC's strongest extreme Personality Point (0–2 or 8–10) flavors the scene!
    // Skip ~40% of nodes so dialogue feels lively and natural rather than spammy.
    if (Math.random() > 0.62) return boxes;

    const candidates = [];
    if (npcPts.compassion >= 8) {
      const st = getStateObj();
      const lowVitals = st && ((st.health ?? 100) < 75 || (st.confidence ?? 75) < 65);
      candidates.push({
        key: 'hi_comp',
        lines: lowVitals
          ? [{ speaker: primaryNpcId, mood: 'happy', text: `Hey, ${povShort}—you look a little worn out. Here, take a breather beside me for a second, okay? I’ve got your back.` }]
          : [{ speaker: primaryNpcId, mood: 'happy', text: `Before we go any further, ${povShort}—how are you really holding up? You know you never have to carry everything alone.` }],
        perk: lowVitals ? { health: 4, confidence: 4 } : null,
      });
    }
    if (npcPts.compassion <= 2) {
      candidates.push({
        key: 'lo_comp',
        lines: [{ speaker: primaryNpcId, mood: 'angry', text: `Honestly, ${povShort}, spare me the dramatic feelings—let’s just get through this and move on.` }],
      });
    }
    if (npcPts.loyalty >= 8) {
      // Loyal & honest friend warns you if your partner is sneaking around!
      if (datingPartnerId && datingPartnerId !== primaryNpcId && npcPts.honesty >= 7) {
        const dpPts = getPoints(datingPartnerId);
        if (dpPts.honesty <= 2 || dpPts.loyalty <= 2) {
          const fling = getPartnerSecretFling(datingPartnerId, povId);
          if (fling) {
            candidates.unshift({
              key: 'loyal_warn',
              lines: [
                { speaker: primaryNpcId, mood: 'nervous', text: `Psst, ${povShort}—I’m only telling you this because I’m loyal to you. I saw ${getCharShortName(datingPartnerId)} whispering with ${fling.shortName} behind the lockers earlier… watch your back.` },
              ],
            });
          }
        }
      }
      candidates.push({
        key: 'hi_loy',
        lines: [{ speaker: primaryNpcId, mood: 'happy', text: `Whatever happens next, ${povShort}, I’m sticking right by your side—no switching teams, ever.` }],
      });
    }
    if (npcPts.loyalty <= 2) {
      candidates.push({
        key: 'lo_loy',
        lines: [{ speaker: primaryNpcId, mood: 'relaxed', text: `Yeah, sure, ${povShort}—just don’t expect me to stick around if things get messy. I look out for myself first.` }],
      });
    }
    if (npcPts.honesty >= 8) {
      candidates.push({
        key: 'hi_hon',
        lines: [{ speaker: primaryNpcId, mood: 'relaxed', text: `I’m not going to sugarcoat it, ${povShort}—you deserve the 100% honest version, not polite excuses.` }],
      });
    }
    if (npcPts.honesty <= 2) {
      candidates.push({
        key: 'lo_hon',
        lines: [{ speaker: null, mood: 'nervous', text: `${npcName} glances quickly away while answering, fingers tapping nervously against their Crystal Bird—like they’re leaving out half the story.` }],
      });
    }
    if (npcPts.patience <= 2) {
      candidates.push({
        key: 'lo_pat',
        lines: [{ speaker: primaryNpcId, mood: 'angry', text: `Ugh, can we PLEASE hurry this up already, ${povShort}?! Waiting around makes my powers itch!` }],
      });
    }
    if (npcPts.charm >= 8) {
      candidates.push({
        key: 'hi_chm',
        lines: [{ speaker: primaryNpcId, mood: 'happy', text: `Relax, ${povShort}—stick with me and we’ll make even Linnet’s wildest chaos look effortless.` }],
      });
    }
    if (npcPts.courage >= 8) {
      candidates.push({
        key: 'hi_crg',
        lines: [{ speaker: primaryNpcId, mood: 'happy', text: `Let them try to stop us, ${povShort}. I’m not backing down an inch.` }],
      });
    }

    // Also let YOUR high Compassion / Courage / Loyalty trigger NPC admiration!
    if (myPts.compassion >= 9) {
      candidates.push({
        key: 'self_comp',
        lines: [{ speaker: primaryNpcId, mood: 'happy', text: `You’re seriously the kindest person at Linnet, ${povShort}—everyone notices how much you care.` }],
      });
    }
    if (myPts.loyalty <= 2) {
      candidates.push({
        key: 'self_lo_loy',
        lines: [{ speaker: primaryNpcId, mood: 'nervous', text: `Look, ${povShort}… I want to trust you, I really do—just prove you won’t ditch us when things get tough.` }],
      });
    }

    if (candidates.length === 0) return boxes;
    const chosen = pickFresh(`beat_${primaryNpcId}_${povId}`, candidates);
    if (chosen && chosen.perk && boundApi && boundApi.applyVitalsDelta) {
      boundApi.applyVitalsDelta(chosen.perk.health || 0, chosen.perk.confidence || 0);
    }
    return chosen ? [...boxes, ...chosen.lines] : boxes;
  }

  // ==========================================================================
  // 2) IN-SCENE URGENT PERSONALITY CONFRONTATIONS ONLY (NO GENERIC CLUTTER!)
  // Regular story choices themselves evolve your character points naturally!
  // Only inject an extra button when a Low-Honesty/Loyalty dating partner is
  // actively hiding a secret fling on stage (or a loyal friend tips you off).
  // ==========================================================================
  function getScenePersonalityChoices(node) {
    if (!node || isTempNodeId(node.id || (boundApi && boundApi.getCurrentNodeId && boundApi.getCurrentNodeId()))) {
      return [];
    }
    const povId = node.pov || getActivePovIdSafe();
    const stageIds = Array.isArray(node.stage)
      ? node.stage.map((a) => a && a.id)
      : node.stage ? Object.values(node.stage).map((v) => (typeof v === 'string' ? v : v && v.id)) : [];
    const npcs = stageIds.filter((id, idx) =>
      id && id !== povId && stageIds.indexOf(id) === idx && window.CHARACTERS && window.CHARACTERS[id] &&
      !/^(prof_|coach_|doctor_|lotus_|inde)/.test(id)
    );
    if (npcs.length === 0) return [];

    const datingPartnerId = getDatingPartnerOf(povId);
    const opts = [];

    // 1) If dating an on-stage NPC with Low Honesty (<=2) or Low Loyalty (<=2): offer Catch Slip-Up!
    if (datingPartnerId && npcs.includes(datingPartnerId)) {
      const pPts = getPoints(datingPartnerId);
      if (pPts.honesty <= 2 || pPts.loyalty <= 2) {
        const pName = getCharShortName(datingPartnerId);
        opts.push({
          key: 'slipup_confront',
          icon: '🤥',
          tag: `HONESTY ${pPts.honesty}/10`,
          color: '#38bdf8',
          label: `Notice ${pName} hiding their Crystal Bird & press them on who they’ve been seeing!`,
          run: () => launchPartnerSlipUpScene(datingPartnerId),
        });
        return opts;
      }
    }

    // 2) If a loyal + honest friend is on stage while your partner has <=2 Honesty/Loyalty
    if (datingPartnerId && !npcs.includes(datingPartnerId)) {
      const dpPts = getPoints(datingPartnerId);
      if (dpPts.honesty <= 2 || dpPts.loyalty <= 2) {
        const loyalFriend = npcs.find((id) => {
          const pts = getPoints(id);
          return pts.loyalty >= 7 && pts.honesty >= 7;
        });
        if (loyalFriend) {
          const fName = getCharShortName(loyalFriend);
          const pName = getCharShortName(datingPartnerId);
          opts.push({
            key: 'loyal_tipoff',
            icon: '🛡️',
            tag: `LOYAL ALLY`,
            color: '#10b981',
            label: `Pull ${fName} aside: “Be 100% honest—have you seen ${pName} sneaking around?”`,
            run: () => launchLoyalFriendTipOffScene(loyalFriend, datingPartnerId),
          });
          return opts;
        }
      }
    }

    return opts;
  }

  // ==========================================================================
  // 3) FULL MULTI-CHOICE INTERACTIVE PERSONALITY SCENES (ALL POVs!)
  // ==========================================================================
  function saveReturnSafe(explicitNext) {
    if (!window.NatureGame) return;
    if (explicitNext && !isTempNodeId(explicitNext) && window.NatureGame.saveDateReturnNode) {
      window.NatureGame.saveDateReturnNode(explicitNext, true);
      return;
    }
    const existing = window.NatureGame.getSavedDateReturnNode ? window.NatureGame.getSavedDateReturnNode() : null;
    if (existing && !isTempNodeId(existing)) return;
    const curId = window.NatureGame.getCurrentNodeId ? window.NatureGame.getCurrentNodeId() : null;
    if (curId && !isTempNodeId(curId) && window.NatureGame.saveDateReturnNode) {
      window.NatureGame.saveDateReturnNode(curId);
    }
  }

  function launchPartnerSlipUpScene(partnerId, explicitNext) {
    if (!window.NatureGame || !window.STORY_CH1 || !partnerId || !window.CHARACTERS[partnerId]) return false;
    const povId = getActivePovIdSafe();
    if (partnerId === povId) return false;
    const povShort = getCharShortName(povId);
    const pName = getCharShortName(partnerId);
    const pPts = getPoints(partnerId);
    const fling = getPartnerSecretFling(partnerId, povId) || pickSecretOtherFor(partnerId, povId);
    const sName = fling.shortName;
    const sId = fling.withId;
    saveReturnSafe(explicitNext);

    const stage = [
      { id: povId, x: 32, y: 2, scale: 0.93, pose: 'stand', z: 8 },
      { id: partnerId, x: 68, y: 2, scale: 0.94, pose: 'stand', z: 7 },
    ];

    const willDoubleDownLie = pPts.honesty === 0 && pPts.compassion <= 5;

    Object.assign(window.STORY_CH1, {
      pers_slipup_start: {
        chapter: (boundApi && boundApi.getCurrentChapterNum) ? boundApi.getCurrentChapterNum() : 3,
        pov: povId,
        noKissChoice: true,
        bg: 'assets/bg_linnet_hallway.png',
        locationLabel: `🤥 HONESTY ${pPts.honesty}/10 — ${pName.toUpperCase()} SLIPS UP!`,
        fx: 'rain',
        sfx: 'chime',
        mood: 'surprised',
        stage,
        lines: [
          { speaker: null, mood: 'nervous', text: `Walking down the Linnet corridor with you, ${pName} is smiling way too fast—while frantically tapping replies on their Crystal Bird.` },
          { speaker: partnerId, mood: 'happy', text: `“Haha, yeah! Honestly, walking with you is way better than last night when ${sName} and I snuck out to Bloom Tea Shop—”` },
          { speaker: null, mood: 'surprised', text: `DEAD SILENCE. ${pName} freezes mid-step, eyes going huge as their Crystal Bird chimes AGAIN with a glowing pink heart from ${sName}!` },
          { speaker: partnerId, mood: 'embarrassed', text: `“WAIT!! ${povShort}, I didn’t—I meant ${sName} was just… uh, sitting at ANOTHER table! Totally coincidence! Why are you looking at me like that?!”` },
        ],
        choices: [
          {
            label: `💎 Stay calm & demand the truth: “Stop lying, ${pName}. Look me in the eye—are you dating ${sName} behind my back?”`,
            major: true,
            mood: 'nervous',
            persDelta: { self: { honesty: 1, courage: 1, patience: 1 } },
            next: willDoubleDownLie ? 'pers_slipup_absurd_lie' : 'pers_slipup_confess',
          },
          {
            label: `🎭 Set a smooth trap: “Oh really? Funny—because ${sName} literally just waved at us. Want to ask them together?”`,
            major: true,
            mood: 'surprised',
            persDelta: { self: { charm: 1, courage: 1 } },
            next: 'pers_slipup_trapped',
          },
          {
            label: `🔥 Snap right here: “UNBELIEVABLE!! You have ${pPts.honesty}/10 Honesty and you STILL tried to lie to my face?!”`,
            mood: 'angry',
            persDelta: { self: { patience: -2, compassion: -1 }, target: { id: partnerId, delta: { patience: -1 } } },
            next: 'pers_slipup_explode',
          },
          {
            label: `🌊 Pretend you didn’t hear it (for now): “Uh… sure, ${pName}. Whatever you say.”`,
            mood: 'sad',
            persDelta: { self: { courage: -2, honesty: -2 }, target: { id: partnerId, delta: { honesty: -1 } } },
            next: 'pers_slipup_ignore',
          },
        ],
      },

      pers_slipup_absurd_lie: {
        chapter: (boundApi && boundApi.getCurrentChapterNum) ? boundApi.getCurrentChapterNum() : 3,
        pov: povId,
        noKissChoice: true,
        bg: 'assets/bg_linnet_hallway.png',
        locationLabel: `🤥 CAUGHT IN A TERRIBLE LIE (0/10 HONESTY)!`,
        fx: 'rain',
        mood: 'angry',
        stage,
        lines: [
          { speaker: partnerId, mood: 'embarrassed', text: `“NO!! Okay—fine—I’ll tell you! That’s not ${sName} from school! That’s my cousin’s pet tanuty who is ALSO named ${sName} and somehow learned how to send heart emojis on a Crystal Bird!!”` },
          { speaker: null, mood: 'surprised', text: `Right on cue, the Crystal Bird plays a voice note in ${sName}’s unmistakable voice: “Hey babe, can’t wait to see you after Synergy Lab—don’t tell ${povShort}!”` },
          { speaker: partnerId, mood: 'sad', text: `“…Okay. Fine. I messed up, ${povShort}. I’ve been seeing ${sName} behind your back because I panicked and couldn’t stop lying. What do we do now?”` },
        ],
        choices: [
          {
            label: `💔 Break up on the spot: “We’re DONE, ${pName}. Go be with ${sName}—don’t talk to me again!”`,
            major: true,
            mood: 'angry',
            action: 'pers_slipup_resolve',
            outcome: 'breakup_enemy',
            partnerId,
            secretId: sId,
          },
          {
            label: `💛 Give them one hard chance to change: “End it with ${sName} RIGHT NOW and start telling the truth—or we’re over forever.”`,
            major: true,
            mood: 'nervous',
            action: 'pers_slipup_resolve',
            outcome: 'reform_chance',
            partnerId,
            secretId: sId,
          },
        ],
      },

      pers_slipup_confess: {
        chapter: (boundApi && boundApi.getCurrentChapterNum) ? boundApi.getCurrentChapterNum() : 3,
        pov: povId,
        noKissChoice: true,
        bg: 'assets/bg_linnet_hallway.png',
        locationLabel: `💔 ${pName.toUpperCase()} CRACKS AND CONFESSES!`,
        fx: 'rain',
        mood: 'sad',
        stage,
        lines: [
          { speaker: null, mood: 'sad', text: `${pName}’s shoulders drop completely; the smooth act vanishes as guilt floods their face.` },
          { speaker: partnerId, mood: 'sad', text: `“…I can’t lie to you anymore, ${povShort}. Yes—I’ve been secretly meeting up with ${sName}. It was cowardly and dishonest, and you didn’t deserve that.”` },
          { speaker: partnerId, mood: 'nervous', text: `“If you want to dump me right here, I deserve it. If you somehow give me one chance to cut off ${sName} and earn your trust back… I’ll never lie to you again.”` },
        ],
        choices: [
          {
            label: `💛 Forgive them & help them change: “You finally told the truth. End it with ${sName} today—let’s rebuild honesty together.”`,
            major: true,
            mood: 'happy',
            action: 'pers_slipup_resolve',
            outcome: 'reform_chance',
            partnerId,
            secretId: sId,
          },
          {
            label: `💎 End things cleanly with dignity: “Thanks for finally being honest—but trust is broken. We need to break up.”`,
            major: true,
            mood: 'sad',
            action: 'pers_slipup_resolve',
            outcome: 'breakup_clean',
            partnerId,
            secretId: sId,
          },
          {
            label: `💔 Storm off furious: “You cheated on me with ${sName}?! We are OVER and you’re both my enemies!”`,
            mood: 'angry',
            action: 'pers_slipup_resolve',
            outcome: 'breakup_enemy',
            partnerId,
            secretId: sId,
          },
        ],
      },

      pers_slipup_trapped: {
        chapter: (boundApi && boundApi.getCurrentChapterNum) ? boundApi.getCurrentChapterNum() : 3,
        pov: povId,
        noKissChoice: true,
        bg: 'assets/bg_linnet_hallway.png',
        locationLabel: `🎭 BUSTED BY YOUR OWN TRAP!`,
        fx: 'sparkle',
        mood: 'surprised',
        stage,
        lines: [
          { speaker: partnerId, mood: 'surprised', text: `“WAIT—NO!! Don’t call ${sName} over!! They don’t know I’m still dating YOU either!!”` },
          { speaker: null, mood: 'surprised', text: `Both of you freeze as ${pName} clamps both hands over their mouth—realizing they just confessed EVERYTHING to an empty hallway!` },
          { speaker: povId, mood: 'angry', text: `“${sName} wasn’t even there, ${pName}. You literally just told on yourself.”` },
        ],
        choices: [
          {
            label: `💔 Dump them right here: “Play stupid games, lose both of us. We’re through!”`,
            major: true,
            mood: 'angry',
            action: 'pers_slipup_resolve',
            outcome: 'breakup_enemy',
            partnerId,
            secretId: sId,
          },
          {
            label: `💛 Make them own up & reform: “That was pathetic—but if you tell ${sName} the truth right now, I might forgive you.”`,
            major: true,
            mood: 'nervous',
            action: 'pers_slipup_resolve',
            outcome: 'reform_chance',
            partnerId,
            secretId: sId,
          },
        ],
      },

      pers_slipup_explode: {
        chapter: (boundApi && boundApi.getCurrentChapterNum) ? boundApi.getCurrentChapterNum() : 3,
        pov: povId,
        noKissChoice: true,
        bg: 'assets/bg_linnet_hallway.png',
        locationLabel: `🔥 HALLWAY BLOWUP OVER ${sName.toUpperCase()}!`,
        fx: 'rain',
        sfx: 'rumble',
        mood: 'angry',
        stage,
        lines: [
          { speaker: null, mood: 'angry', text: `Half the corridor goes dead quiet as your voice echoes off the lockers. ${pName} flinches hard, turning pale.` },
          { speaker: partnerId, mood: 'sad', text: `“Okay—FINE!! You caught me! I was sneaking around with ${sName} because I’m awful at being honest! Are you happy now?!”` },
        ],
        choices: [
          {
            label: `💔 “We are SO over, ${pName}!” (Break up & mark Enemies)`,
            major: true,
            mood: 'angry',
            action: 'pers_slipup_resolve',
            outcome: 'breakup_enemy',
            partnerId,
            secretId: sId,
          },
          {
            label: `🌊 Take a deep breath: “I’m furious—but tell me if you actually want to fix who you are.”`,
            mood: 'nervous',
            action: 'pers_slipup_resolve',
            outcome: 'reform_chance',
            partnerId,
            secretId: sId,
          },
        ],
      },

      pers_slipup_ignore: {
        chapter: (boundApi && boundApi.getCurrentChapterNum) ? boundApi.getCurrentChapterNum() : 3,
        pov: povId,
        noKissChoice: true,
        bg: 'assets/bg_linnet_hallway.png',
        locationLabel: `😶 AWKWARD SILENCE IN THE HALLWAY`,
        fx: 'mist',
        mood: 'sad',
        stage,
        lines: [
          { speaker: partnerId, mood: 'happy', text: `“Phew—yeah! Totally nothing! You’re the best, ${povShort}!”` },
          { speaker: null, mood: 'sad', text: `The second you turn around, ${pName} exhales in guilty relief and quietly unlocks their Crystal Bird to text ${sName} again…` },
        ],
        choices: [
          { label: '▶ Return to Story (You let them get away with it… for now)', action: 'return_from_date' },
        ],
      },
    });

    window.NatureGame.goToNode('pers_slipup_start');
    return true;
  }

  function launchPlayerSlipUpScene(partnerId, secretId, explicitNext) {
    if (!window.NatureGame || !window.STORY_CH1 || !partnerId || !window.CHARACTERS[partnerId]) return false;
    const povId = getActivePovIdSafe();
    const povShort = getCharShortName(povId);
    const pName = getCharShortName(partnerId);
    const sName = getCharShortName(secretId);
    const pPts = getPoints(partnerId);
    const myPts = getPoints(povId);
    saveReturnSafe(explicitNext);

    const stage = [
      { id: povId, x: 32, y: 2, scale: 0.93, pose: 'stand', z: 8 },
      { id: partnerId, x: 68, y: 2, scale: 0.94, pose: 'stand', z: 7 },
    ];

    const partnerReaction = pPts.patience <= 2
      ? `“EXCUSE ME?!!” ${pName}’s powers spark wildly in the hallway! “Did you seriously just call me ${sName}?! Your Honesty is ${myPts.honesty}/10—are you sneaking around behind my back?!”`
      : pPts.compassion >= 8
        ? `${pName}’s warm smile vanishes into quiet heartbreak. “${povShort}… you just called me ${sName}. Please—be honest with me right now. Is there someone else?”`
        : `${pName} stops dead in their tracks, arms folding tightly. “Hold on. Why did ${sName}’s name just come out of your mouth, ${povShort}?”`;

    Object.assign(window.STORY_CH1, {
      pers_self_slipup_start: {
        chapter: (boundApi && boundApi.getCurrentChapterNum) ? boundApi.getCurrentChapterNum() : 3,
        pov: povId,
        noKissChoice: true,
        bg: 'assets/bg_linnet_hallway.png',
        locationLabel: `😳 YOUR HONESTY (${myPts.honesty}/10) — YOU SLIPPED UP!`,
        fx: 'rain',
        sfx: 'rumble',
        mood: 'embarrassed',
        stage,
        lines: [
          { speaker: povId, mood: 'happy', text: `“Haha, you’re so sweet, ${sName}—WAIT!! I MEAN ${pName}!!”` },
          { speaker: null, mood: 'embarrassed', text: `Your stomach drops through the floor. You’ve been juggling secrets so long your own tongue finally betrayed you!` },
          { speaker: partnerId, mood: pPts.patience <= 2 ? 'angry' : 'sad', text: partnerReaction },
        ],
        choices: [
          {
            label: `💎 Come completely clean: “I’m sorry, ${pName}—I’ve been lying and seeing ${sName}. I want to be honest with you now.”`,
            major: true,
            mood: 'sad',
            persDelta: { self: { honesty: 1 } },
            next: pPts.compassion >= 7 ? 'pers_self_slipup_forgiven' : 'pers_self_slipup_dumped',
          },
          {
            label: `🤥 Double down on a wild lie: “What?! I was talking about… a new flavor of muffin called ${sName}!”`,
            mood: 'nervous',
            persDelta: { self: { honesty: -3, loyalty: -2 } },
            next: 'pers_self_slipup_dumped',
          },
        ],
      },
      pers_self_slipup_forgiven: {
        chapter: (boundApi && boundApi.getCurrentChapterNum) ? boundApi.getCurrentChapterNum() : 3,
        pov: povId,
        noKissChoice: true,
        bg: 'assets/bg_linnet_hallway.png',
        locationLabel: `💛 ${pName.toUpperCase()}’S COMPASSION (${pPts.compassion}/10) SHINES THROUGH`,
        fx: 'sunlight',
        mood: 'sad',
        stage,
        lines: [
          { speaker: partnerId, mood: 'sad', text: `“That hurts a lot, ${povShort}… but thank you for finally telling me the truth instead of making up another excuse. End things with ${sName}, and let’s rebuild real trust.”` },
        ],
        choices: [{ label: '▶ Return to Story (A first step toward rebuilding Honesty)', action: 'return_from_date' }],
      },
      pers_self_slipup_dumped: {
        chapter: (boundApi && boundApi.getCurrentChapterNum) ? boundApi.getCurrentChapterNum() : 3,
        pov: povId,
        noKissChoice: true,
        bg: 'assets/bg_linnet_hallway.png',
        locationLabel: `💔 CAUGHT LYING — ${pName.toUpperCase()} WALKS AWAY!`,
        fx: 'rain',
        mood: 'sad',
        stage,
        lines: [
          { speaker: partnerId, mood: 'angry', text: `“Save it, ${povShort}. I’m not staying with someone I can’t trust. We’re done.”` },
        ],
        choices: [
          {
            label: '💔 Accept the breakup & return to story',
            action: 'pers_slipup_resolve',
            outcome: 'breakup_clean',
            partnerId,
            secretId,
          },
        ],
      },
    });
    window.NatureGame.goToNode('pers_self_slipup_start');
    return true;
  }

  function launchLoyalFriendTipOffScene(friendId, partnerId, explicitNext) {
    if (!window.NatureGame || !window.STORY_CH1 || !friendId || !partnerId) return false;
    const povId = getActivePovIdSafe();
    const povShort = getCharShortName(povId);
    const fName = getCharShortName(friendId);
    const pName = getCharShortName(partnerId);
    const fPts = getPoints(friendId);
    const pPts = getPoints(partnerId);
    const fling = getPartnerSecretFling(partnerId, povId) || pickSecretOtherFor(partnerId, povId);
    saveReturnSafe(explicitNext);

    const stage = [
      { id: povId, x: 32, y: 2, scale: 0.93, pose: 'stand', z: 8 },
      { id: friendId, x: 68, y: 2, scale: 0.93, pose: 'stand', z: 7 },
    ];

    Object.assign(window.STORY_CH1, {
      pers_tipoff_start: {
        chapter: (boundApi && boundApi.getCurrentChapterNum) ? boundApi.getCurrentChapterNum() : 3,
        pov: povId,
        noKissChoice: true,
        bg: 'assets/bg_bloom_plaza.png',
        locationLabel: `🛡️ LOYALTY ${fPts.loyalty}/10 — ${fName.toUpperCase()} WARNS YOU!`,
        fx: 'mist',
        sfx: 'chime',
        mood: 'nervous',
        stage,
        lines: [
          { speaker: friendId, mood: 'nervous', text: `“Hey, ${povShort}—come over here for a second. I wouldn’t say anything unless I knew for sure, because I’m loyal to you.”` },
          { speaker: friendId, mood: 'sad', text: `“I saw ${pName} sneaking behind Bloom Tea Shop holding hands with ${fling.shortName} yesterday. With ${pName}’s Honesty sitting at ${pPts.honesty}/10… I couldn’t let you walk around not knowing.”` },
        ],
        choices: [
          {
            label: `🔥 Go confront ${pName} RIGHT NOW!`,
            major: true,
            mood: 'angry',
            persDelta: { self: { courage: 1, honesty: 1 }, target: { id: friendId, delta: { loyalty: 1 } } },
            action: 'pers_launch_slipup',
            targetId: partnerId,
          },
          {
            label: `💛 Thank ${fName} warmly: “You’re a true friend—I’ll watch ${pName} closely.”`,
            mood: 'sad',
            persDelta: { self: { compassion: 1, patience: 1 }, target: { id: friendId, delta: { loyalty: 1 } } },
            love: { [friendId]: 8 },
            boyLove: { [friendId]: 8 },
            action: 'return_from_date',
          },
        ],
      },
    });
    window.NatureGame.goToNode('pers_tipoff_start');
    return true;
  }

  function launchPersonalityHangoutScene(npcId, explicitNext) {
    if (!window.NatureGame || !window.STORY_CH1 || !npcId || !window.CHARACTERS[npcId]) return false;
    const povId = getActivePovIdSafe();
    if (npcId === povId) return false;
    const povShort = getCharShortName(povId);
    const nName = getCharShortName(npcId);
    const nPts = getPoints(npcId);
    const myPts = getPoints(povId);
    const arch = getArchetype(npcId, nPts);
    const isDating = getDatingPartnerOf(povId) === npcId;
    saveReturnSafe(explicitNext);

    // If dating a low-Honesty partner, jump straight to their dramatic slip-up!
    if (isDating && (nPts.honesty <= 2 || nPts.loyalty <= 2)) {
      return launchPartnerSlipUpScene(npcId, explicitNext);
    }

    const stage = [
      { id: povId, x: 32, y: 2, scale: 0.93, pose: 'stand', z: 8 },
      { id: npcId, x: 68, y: 2, scale: 0.94, pose: 'stand', z: 7 },
    ];

    // Pick opening vibe from NPC's live Personality Points!
    let opener = `“Hey, ${povShort}! Good timing—I was literally just thinking about you. What’s on your mind?”`;
    let mood = 'happy';
    if (nPts.honesty <= 2) {
      opener = `“Whoa—${povShort}! Haha, I was totally NOT hiding anything behind my back! Why, did someone say something about me?!”`;
      mood = 'nervous';
    } else if (nPts.compassion <= 2) {
      opener = `“Oh, it’s you, ${povShort}. Make it quick—I’m really not in the mood for a long heartfelt speech today.”`;
      mood = 'angry';
    } else if (nPts.patience <= 2) {
      opener = `“Ugh, finally someone interesting! If one more person bumps my locker today I’m gonna lose it, ${povShort}!”`;
      mood = 'angry';
    } else if (nPts.compassion >= 8) {
      opener = `“Hey, ${povShort}! Come sit—I saved you a warm dimpleberry muffin. Seriously, how has your week actually been?”`;
      mood = 'happy';
    } else if (nPts.loyalty >= 8) {
      opener = `“${povShort}! Listen, whatever drama happens at Linnet this week, you know I’ve got your back 100%.”`;
      mood = 'happy';
    } else if (nPts.charm >= 8) {
      opener = `“Well well, look who finally decided to brighten up my hallway! Ready to make some trouble, ${povShort}?”`;
      mood = 'happy';
    }

    Object.assign(window.STORY_CH1, {
      pers_hangout_start: {
        chapter: (boundApi && boundApi.getCurrentChapterNum) ? boundApi.getCurrentChapterNum() : 3,
        pov: povId,
        noKissChoice: true,
        bg: 'assets/bg_bloom_plaza.png',
        locationLabel: `🤖 NPC INTERACTION — ${nName.toUpperCase()} (${arch.icon} ${arch.title.toUpperCase()})`,
        fx: nPts.compassion <= 2 || nPts.patience <= 2 ? 'rain' : 'sunlight',
        sfx: 'chime',
        mood,
        stage,
        lines: [
          { speaker: null, mood, text: `You catch up with ${nName} in Bloom Plaza. (${nName}’s top traits: 💛 ${nPts.compassion}/10 • 🛡️ ${nPts.loyalty}/10 • 💎 ${nPts.honesty}/10)` },
          { speaker: npcId, mood, text: opener },
        ],
        choices: [
          {
            label: `💛 Be genuinely kind & supportive (+Compassion • Warms ${nName})`,
            major: true,
            mood: 'happy',
            love: { [npcId]: 8 },
            boyLove: { [npcId]: 8 },
            persDelta: {
              self: { compassion: 1 },
              target: { id: npcId, delta: { compassion: 1 } },
              dedupKey: `hangout_${npcId}`,
              cooldownMs: 25000,
            },
            next: 'pers_hangout_warm_end',
          },
          {
            label: `💎 Have a 100% honest heart-to-heart (+Honesty • Deepens Trust)`,
            mood: 'relaxed',
            love: { [npcId]: 6 },
            boyLove: { [npcId]: 7 },
            persDelta: {
              self: { honesty: 1 },
              target: { id: npcId, delta: { honesty: 1 } },
              dedupKey: `hangout_${npcId}`,
              cooldownMs: 25000,
            },
            next: 'pers_hangout_honest_end',
          },
          {
            label: `🎭 Tease smoothly & tell a cheeky white lie (+Charm, Honesty -2!)`,
            mood: 'happy',
            love: { [npcId]: nPts.honesty >= 8 ? -4 : 5 },
            boyLove: { [npcId]: nPts.honesty >= 8 ? -5 : 5 },
            persDelta: {
              self: { charm: 1, honesty: -2 },
              target: { id: npcId, delta: { honesty: nPts.honesty <= 5 ? -1 : 0 } },
              dedupKey: `hangout_${npcId}`,
              cooldownMs: 25000,
            },
            next: 'pers_hangout_mischief_end',
          },
          {
            label: `❄️ Brush them off coldly (Compassion -2, Patience -1, Charm -1 • Hardens ${nName})`,
            mood: 'angry',
            love: { [npcId]: -7 },
            boyLove: { [npcId]: -8 },
            persDelta: {
              self: { compassion: -2, patience: -1, charm: -1 },
              target: { id: npcId, delta: { compassion: -1, patience: -1 } },
            },
            next: 'pers_hangout_cold_end',
          },
        ],
      },
      pers_hangout_warm_end: {
        chapter: (boundApi && boundApi.getCurrentChapterNum) ? boundApi.getCurrentChapterNum() : 3,
        pov: povId,
        noKissChoice: true,
        bg: 'assets/bg_bloom_plaza.png',
        locationLabel: `💛 WARM MOMENT WITH ${nName.toUpperCase()}`,
        fx: 'sparkle',
        mood: 'happy',
        stage,
        lines: [
          {
            speaker: npcId,
            mood: 'happy',
            text: nPts.compassion <= 2
              ? `“Hmph… okay, fine, ${povShort}. Maybe you’re not annoying after all. Thanks for actually listening.”`
              : `“You always know the exact right thing to say, ${povShort}. Seriously—you make everyone around you better.”`,
          },
        ],
        choices: [{ label: '▶ Return to Story', action: 'return_from_date' }],
      },
      pers_hangout_honest_end: {
        chapter: (boundApi && boundApi.getCurrentChapterNum) ? boundApi.getCurrentChapterNum() : 3,
        pov: povId,
        noKissChoice: true,
        bg: 'assets/bg_bloom_plaza.png',
        locationLabel: `💎 HONEST TALK WITH ${nName.toUpperCase()}`,
        fx: 'sunlight',
        mood: 'happy',
        stage,
        lines: [
          {
            speaker: npcId,
            mood: 'happy',
            text: nPts.honesty <= 2
              ? `“Whoa… I usually dodge questions like that, ${povShort}, but you made it actually feel safe to tell the truth. I’ll try to be straighter with you from now on.”`
              : `“Refreshing, right? No games, no rumors—just total honesty between us, ${povShort}.”`,
          },
        ],
        choices: [{ label: '▶ Return to Story', action: 'return_from_date' }],
      },
      pers_hangout_mischief_end: {
        chapter: (boundApi && boundApi.getCurrentChapterNum) ? boundApi.getCurrentChapterNum() : 3,
        pov: povId,
        noKissChoice: true,
        bg: 'assets/bg_bloom_plaza.png',
        locationLabel: `🎭 MISCHIEF WITH ${nName.toUpperCase()}`,
        fx: 'sparkle',
        mood: 'happy',
        stage,
        lines: [
          {
            speaker: npcId,
            mood: nPts.honesty >= 8 ? 'nervous' : 'happy',
            text: nPts.honesty >= 8
              ? `“Wait a second, ${povShort}—you’re totally bluffing! Don’t think my ${nPts.honesty}/10 Honesty radar didn’t catch that smirk!”`
              : `“Haha, smooth, ${povShort}!! You almost had me completely fooled—though now I’m keeping an eye on you!”`,
          },
        ],
        choices: [{ label: '▶ Return to Story', action: 'return_from_date' }],
      },
      pers_hangout_cold_end: {
        chapter: (boundApi && boundApi.getCurrentChapterNum) ? boundApi.getCurrentChapterNum() : 3,
        pov: povId,
        noKissChoice: true,
        bg: 'assets/bg_bloom_plaza.png',
        locationLabel: `❄️ TENSION WITH ${nName.toUpperCase()}`,
        fx: 'rain',
        mood: 'angry',
        stage,
        lines: [
          {
            speaker: npcId,
            mood: nPts.patience <= 3 ? 'angry' : 'sad',
            text: nPts.patience <= 3
              ? `“Wow—seriously, ${povShort}?! Fine! Keep that attitude to yourself, I’ve got better places to be!”`
              : `“Ouch… okay, message received, ${povShort}. I’ll give you space.”`,
          },
        ],
        choices: [{ label: '▶ Return to Story', action: 'return_from_date' }],
      },
    });
    window.NatureGame.goToNode('pers_hangout_start');
    return true;
  }

  function launchNpcAutonomousAskOutScene(npcId, explicitNext) {
    if (!window.NatureGame || !window.STORY_CH1 || !npcId || !window.CHARACTERS[npcId]) return false;
    const povId = getActivePovIdSafe();
    if (npcId === povId) return false;
    const povShort = getCharShortName(povId);
    const nName = getCharShortName(npcId);
    const nPts = getPoints(npcId);
    saveReturnSafe(explicitNext);

    const stage = [
      { id: povId, x: 32, y: 2, scale: 0.93, pose: 'stand', z: 8 },
      { id: npcId, x: 68, y: 2, scale: 0.94, pose: 'stand', z: 7 },
    ];

    const askLine = nPts.courage >= 8
      ? `“Listen, ${povShort}—I’m not going to beat around the bush. I’m crazy about you. Will you go out with me?”`
      : nPts.charm >= 8
        ? `“Okay, ${povShort}, real talk—everyone at Linnet can see the sparks between us. Want to make it official and date me?”`
        : `“Hey, ${povShort}… I’ve been working up the nerve all week to ask this. Would you… maybe want to be with me?”`;

    Object.assign(window.STORY_CH1, {
      pers_npc_askout_start: {
        chapter: (boundApi && boundApi.getCurrentChapterNum) ? boundApi.getCurrentChapterNum() : 3,
        pov: povId,
        noKissChoice: true,
        bg: 'assets/bg_bloom_plaza.png',
        locationLabel: `♥ ${nName.toUpperCase()} (NPC) ASKS YOU OUT!`,
        fx: 'sparkle',
        sfx: 'chime',
        mood: 'in_love',
        stage,
        lines: [
          { speaker: null, mood: 'surprised', text: `${nName} catches up to you in Bloom Plaza, eyes shining as they take a breath and step right in front of you.` },
          { speaker: npcId, mood: 'in_love', text: askLine },
        ],
        choices: [
          {
            label: `♥ “YES!! I’d love to date you, ${nName}!”`,
            major: true,
            mood: 'in_love',
            action: 'pers_npc_askout_reply',
            accepted: true,
            targetId: npcId,
          },
          {
            label: `💛 “You’re amazing, ${nName}—let’s stay close friends for now.”`,
            mood: 'happy',
            action: 'pers_npc_askout_reply',
            accepted: false,
            gentle: true,
            targetId: npcId,
          },
          {
            label: `❄️ “No way—not interested.”`,
            mood: 'disappointed',
            action: 'pers_npc_askout_reply',
            accepted: false,
            gentle: false,
            targetId: npcId,
          },
        ],
      },
    });
    window.NatureGame.goToNode('pers_npc_askout_start');
    return true;
  }

  // ==========================================================================
  // 4) CHOICE-DRIVEN TRAIT EVOLUTION (CURATED STORY MAP + BALANCED ANALYZER!)
  // Balanced progression: 0->6 advances +1 per genuine deed, 6->8 takes 2 deeds,
  // 8->10 takes 3 deeds; dishonest, harsh, impulsive, or disloyal choices still
  // drop points IMMEDIATELY (-1 to -3) and wipe banked progress!
  // ==========================================================================
  const STORY_CHOICE_DELTAS = {
    // --- LEA CHAPTER 1 ---
    presents_choice: [
      { match: /green-and-white/i, delta: { patience: 1 }, reason: 'Took a careful approach' },
      { match: /rip open/i, delta: { courage: 1, patience: -1 }, reason: 'Tore in impatiently' },
    ],
    truth_choice: [
      { match: /only thing i want is my real parents/i, delta: { honesty: 1, courage: 1 }, reason: 'Spoke your honest wish' },
      { match: /how could you hide this/i, delta: { honesty: 1, patience: -2 }, reason: 'Lashed out demanding the truth' },
    ],
    inde_reply: [
      { match: /gown\? how fancy/i, delta: { charm: 1, courage: 1 }, reason: 'Witty, fearless comeback' },
      { match: /what does .*hooting/i, delta: { honesty: 1, patience: 1 }, reason: 'Asked direct, honest questions' },
    ],
    testing_rokunze_illusion: [
      { match: /stare rokunze down/i, delta: { courage: 1 }, reason: 'Refused to back down' },
      { match: /breathe through the pain/i, delta: { patience: 1, courage: 1 }, reason: 'Held steady through pain' },
    ],
    plaza_curtains: [
      { match: /gliding dress/i, delta: { charm: 1 }, reason: 'Embraced your style' },
      { match: /ballet-flat/i, delta: { patience: 1 }, reason: 'Appreciated the subtle details' },
    ],
    bedroom_mood_ball: [
      { match: /how did you know/i, delta: { compassion: 1 }, reason: 'Warm, genuine curiosity' },
      { match: /where do you guys sleep/i, delta: { honesty: 1, charm: 1 }, reason: 'Spoke your mind openly' },
    ],
    ylera_room: [
      { match: /bake together sometime/i, delta: { compassion: 1, loyalty: 1 }, reason: 'Warm friendship' },
      { match: /dimpleberry muffin/i, delta: { charm: 1 }, reason: 'Playful enthusiasm' },
    ],
    ylera_linnet: [
      { match: /talk out loud, please/i, delta: { honesty: 1, courage: 1 }, reason: 'Set a clear, honest boundary' },
      { match: /giggle nervously/i, delta: { patience: 1, charm: 1 }, reason: 'Took mind-reading in stride' },
    ],

    // --- LEA CHAPTER 2 ---
    ch2_mood_ball_choice: [
      { match: /snatch the mood ball/i, delta: { courage: 1, patience: -1 }, reason: 'Impulsive grab' },
      { match: /carefully slip/i, delta: { patience: 1 }, reason: 'Thoughtful preparation' },
    ],
    ch2_torrence_wow: [
      { match: /pretend nothing happened/i, delta: { honesty: -2, charm: -1 }, reason: 'Hid your real feelings' },
      { match: /never mention that color/i, delta: { charm: 1, honesty: -1 }, reason: 'Dodged with humor' },
      { match: /kinda cute too/i, delta: { honesty: 1, courage: 1 }, reason: 'Admitted your feelings openly' },
    ],
    ch2_locker_books: [
      { match: /say softly from under your hood/i, delta: { compassion: 1, honesty: 1 }, reason: 'Kind and sincere' },
      { match: /eleven-achievement muscles/i, delta: { charm: 1, courage: 1 }, reason: 'Playful teasing' },
    ],
    ch2_synergy_enter: [
      { match: /shake your head/i, delta: { patience: 1 }, reason: 'Kept your composure' },
      { match: /thinks he['’]s hilarious/i, delta: { charm: 1, courage: 1 }, reason: 'Quick, witty banter' },
    ],
    ch2_giant_bubble: [
      { match: /push past your limit/i, delta: { courage: 1, honesty: -1, patience: -1 }, reason: 'Recklessly hid your strain' },
      { match: /listen to birkz/i, delta: { loyalty: 1, patience: 1 }, reason: 'Trusted your partner' },
    ],
    ch2_iezen_confront: [
      { match: /stay cool/i, delta: { patience: 1, honesty: 1 }, reason: 'Kept calm under fire' },
      { match: /rain['’]s showing/i, delta: { courage: 1, patience: -1 }, reason: 'Snapped back boldly at Iezen' },
    ],
    ch2_lunch_choice_triumph: [
      { match: /walk to lunch with torrence/i, delta: { charm: 1 }, reason: 'Chose Torrence' },
      { match: /walk to lunch with birkz/i, delta: { loyalty: 1 }, reason: 'Stuck with your Synergy partner' },
      { match: /tell both boys to come along/i, delta: { compassion: 1, loyalty: 1 }, reason: 'Kept everyone included' },
    ],
    ch2_both_hands: [
      { match: /sorry i scared you/i, delta: { honesty: 1, compassion: 1 }, reason: 'Owned up sincerely' },
      { match: /thanks for being here/i, delta: { compassion: 1, loyalty: 1 }, reason: 'Warm gratitude' },
    ],

    // --- LEA CHAPTER 3 ---
    ch3_hallway_torrence: [
      { match: /flirt with him/i, delta: { charm: 1, courage: 1 }, reason: 'Playful spark' },
      { match: /keep your cool/i, delta: { patience: 1 }, reason: 'Stayed composed' },
    ],
    ch3_torrence_compliment: [
      { match: /like hanging out with you, too/i, delta: { honesty: 1, compassion: 1 }, reason: 'Shared your real feelings' },
      { match: /thank him and excuse yourself/i, delta: { patience: 1 }, reason: 'Polite, steady boundary' },
    ],
    ch3_woods_enter: [
      { match: /invite birkz to sit/i, delta: { compassion: 1, loyalty: 1 }, reason: 'Welcomed Birkz warmly' },
      { match: /groan playfully/i, delta: { charm: 1 }, reason: 'Playful humor' },
    ],
    ch3_petal_necklace: [
      { match: /let birkz put the necklace on you/i, delta: { compassion: 1, loyalty: 1 }, reason: 'Warm trust' },
      { match: /hug him tight & kiss his cheek/i, delta: { courage: 1, charm: 1 }, reason: 'Open, bold affection' },
      { match: /put it on yourself/i, delta: { patience: 1 }, reason: 'Independent composure' },
    ],

    // --- LEA CHAPTER 4 ---
    ch4_recap_choice: [
      { match: /blasting professor carlevity/i, delta: { honesty: 1, charm: 1 }, reason: 'Admitted your class mishap openly' },
      { match: /no third energy tidal/i, delta: { honesty: 1, courage: 1 }, reason: 'Shared the serious truth with Mom' },
    ],
    ch4_pollution_wince: [
      { match: /press gently/i, delta: { honesty: 1, courage: 1 }, reason: 'Gently sought the truth' },
      { match: /respect her boundary/i, delta: { compassion: 1, patience: 1 }, reason: 'Respected Mom’s feelings' },
    ],
    ch4_lose_child: [
      { match: /promise i['’]ll rest/i, delta: { compassion: 1, loyalty: 1 }, reason: 'Comforted Mom sincerely' },
      { match: /didn['’]t mean to scare you/i, delta: { honesty: 1, compassion: 1 }, reason: 'Reassured Mom honestly' },
    ],
    ch4_love_both: [
      { match: /torrence/i, delta: { honesty: 1 }, reason: 'Admitted your feelings honestly' },
      { match: /birkz/i, delta: { honesty: 1 }, reason: 'Admitted your feelings honestly' },
    ],

    // --- LEA CHAPTER 5 ---
    ch5_weliem_invite: [
      { match: /first date/i, delta: { charm: 1, courage: 1 }, reason: 'Playful boldness' },
      { match: /i['’]ll be there/i, delta: { courage: 1, loyalty: 1 }, reason: 'Stepped up boldly' },
      { match: /refuse suspiciously/i, delta: { compassion: -2, charm: -1, patience: -1 }, reason: 'Shut Weliem down coldly' },
    ],
    ch5_bloom_tea: [
      { match: /fallen for torrence/i, delta: { honesty: 1, courage: 1 }, reason: 'Admitted your crush honestly' },
      { match: /torn between both/i, delta: { honesty: 1, loyalty: -1 }, reason: 'Honest, but torn between two boys' },
      { match: /birkz has totally won you over/i, delta: { honesty: 1, charm: 1 }, reason: 'Shared your heart openly' },
      { match: /drop it, ylera/i, delta: { honesty: -2, patience: -2, compassion: -2 }, reason: 'Snapped defensively at Ylera' },
    ],

    // --- LEA CHAPTER 6 ---
    ch6_colper_hall: [
      { match: /ask softly/i, delta: { patience: 1, honesty: 1 }, reason: 'Asked calmly for the truth' },
      { match: /shout angrily/i, delta: { courage: 1, patience: -2, compassion: -1 }, reason: 'Lost your temper shouting' },
    ],
    ch6_colper_lezel_overhears: [
      { match: /hug lezel softly/i, delta: { compassion: 1, patience: 1 }, reason: 'Comforted Mom before acting' },
      { match: /bolt straight out/i, delta: { patience: -2, compassion: -1, loyalty: -1 }, reason: 'Stormed out on Mom in tears' },
    ],
    ch6_boys_arrive: [
      { match: /let birkz comfort you/i, delta: { honesty: 1, compassion: 1 }, reason: 'Let your real feelings show' },
      { match: /wipe your tears/i, delta: { courage: 1, honesty: -1 }, reason: 'Hid your hurt behind a brave front' },
    ],
    ch6_strategy_talk: [
      { match: /recruit torrence and ylera/i, delta: { loyalty: 1, compassion: 1 }, reason: 'Trusted your wider team' },
      { match: /keep our circle tight/i, delta: { patience: 1, loyalty: -1 }, reason: 'Kept close friends in the dark' },
    ],
    ch6_torrence_question: [
      { match: /choose birkz|choose torrence|choose weliem/i, delta: { honesty: 1, loyalty: 1 }, reason: 'Spoke your heart clearly' },
      { match: /don['’]t want to pick/i, delta: { honesty: 1, loyalty: -1 }, reason: 'Kept options open instead of committing' },
      { match: /let me think about it/i, delta: { patience: 1 }, reason: 'Took time to be sure' },
      { match: /brother to save/i, delta: { loyalty: 1, courage: 1 }, reason: 'Put Jezzy first' },
    ],

    // --- LEA CHAPTER 7 ---
    ch7_start: [
      { match: /having you here helps/i, delta: { compassion: 1, honesty: 1 }, reason: 'Opened up sincerely' },
      { match: /squeeze ylera['’]s hand/i, delta: { loyalty: 1, courage: 1 }, reason: 'Rallied your friends' },
      { match: /take a deep breath/i, delta: { patience: 1, courage: 1 }, reason: 'Focused and steady' },
    ],
    ch7_tidal_study: [
      { match: /weave your glowing water shield/i, delta: { patience: 1, loyalty: 1 }, reason: 'Balanced teamwork' },
      { match: /push your water shield way too hard/i, delta: { patience: -2, loyalty: -1 }, reason: 'Recklessly overpowered the drill' },
      { match: /watch professor rockus/i, delta: { patience: 1, honesty: 1 }, reason: 'Sharp, careful observation' },
    ],
    ch7_iezen_rochin: [
      { match: /tell me about rochin/i, delta: { charm: 1, compassion: 1 }, reason: 'Warm, disarming humor' },
      { match: /actually getting along/i, delta: { honesty: 1, compassion: 1 }, reason: 'Sincere peace-making' },
      { match: /shut her out coldly/i, delta: { compassion: -2, patience: -2, charm: -1 }, reason: 'Shut Iezen out coldly' },
    ],
    ch7_persuade_q1: [
      { match: /they don['’]t hate you/i, delta: { compassion: 1, charm: 1 }, reason: 'Reassured Iezen kindly' },
      { match: /well, only a little/i, delta: { honesty: 1, compassion: -1 }, reason: 'Blunt sting' },
      { match: /i hate you too/i, delta: { compassion: -3, patience: -2, charm: -1 }, reason: 'Cruel outburst' },
    ],
    ch7_persuade_q2: [
      { match: /even torrence/i, delta: { honesty: 1, compassion: 1 }, reason: 'Shared an honest compliment' },
      { match: /sure you are/i, delta: { compassion: 1 }, reason: 'Encouraged Iezen' },
      { match: /smart as me/i, delta: { charm: 1 }, reason: 'Playful straight talk' },
    ],
    ch7_persuade_q3: [
      { match: /i want you to join/i, delta: { honesty: 1, loyalty: 1 }, reason: 'Direct, heartfelt invite' },
      { match: /up to you/i, delta: { patience: 1 }, reason: 'Calm and unpressured' },
      { match: /cute boys/i, delta: { charm: 1, honesty: -1 }, reason: 'Used flattery as bait' },
    ],
    ch7_heart_reflection: [
      { match: /torrence|birkz|weliem/i, delta: { honesty: 1, loyalty: 1 }, reason: 'Honest with your own heart' },
      { match: /save jezzy/i, delta: { loyalty: 1, courage: 1 }, reason: 'Devoted to saving Jezzy' },
    ],

    // --- TORRENCE POV ---
    pov_torrence_start: [
      { match: /trust ylera with the truth/i, delta: { honesty: 1, loyalty: 1 }, reason: 'Trusted Ylera with the truth' },
      { match: /keep it secret/i, delta: { honesty: -2, loyalty: -1 }, reason: 'Kept secrets from Ylera' },
      { match: /play it off with a joke/i, delta: { charm: 1, honesty: -2 }, reason: 'Deflected the truth with a joke' },
    ],
    pov_torrence_ch1_bombshell: [
      { match: /reply politely/i, delta: { compassion: 1, honesty: 1 }, reason: 'Kind, honest reply' },
      { match: /put the bird away/i, delta: { patience: 1, compassion: -1 }, reason: 'Brushed off the call' },
    ],
    pov_torrence_ch2_courtyard: [
      { match: /offer her your hand/i, delta: { compassion: 1, loyalty: 1 }, reason: 'Warm welcome' },
      { match: /strange gray smoke/i, delta: { honesty: 1, courage: 1 }, reason: 'Direct, truthful question' },
      { match: /tease her gently/i, delta: { charm: 1 }, reason: 'Playful charm' },
    ],
    pov_torrence_ch2_lockers: [
      { match: /stand up for lea/i, delta: { courage: 1, loyalty: 1 }, reason: 'Defended Lea boldly' },
      { match: /speak quietly to iezen/i, delta: { compassion: 1, patience: 1 }, reason: 'Handled tension calmly' },
      { match: /break the tension/i, delta: { charm: 1, patience: 1 }, reason: 'Disarmed drama with charm' },
    ],
    pov_torrence_ch2_infirmary: [
      { match: /smile warmly at lea/i, delta: { compassion: 1, loyalty: 1 }, reason: 'Offered warm help' },
      { match: /nod to birkz/i, delta: { loyalty: 1, patience: 1 }, reason: 'Respected teamwork' },
      { match: /brush a damp strand/i, delta: { honesty: 1, compassion: 1 }, reason: 'Showed how much you cared' },
    ],
    pov_torrence_ch3_tidal_study: [
      { match: /promise to help right away/i, delta: { loyalty: 1, courage: 1 }, reason: 'Immediate loyal promise' },
      { match: /offer to scout first/i, delta: { patience: 1, courage: 1 }, reason: 'Steady, careful plan' },
    ],
    pov_torrence_ch3_woods_jealousy: [
      { match: /explain calmly/i, delta: { honesty: 1, patience: 1 }, reason: 'Calm, straightforward truth' },
      { match: /give them space/i, delta: { compassion: 1, patience: 1 }, reason: 'Respectful restraint' },
      { match: /catch lea['’]s eye/i, delta: { charm: 1, patience: -1 }, reason: 'Jealous play for attention' },
    ],
    pov_torrence_ch4_rain_truth: [
      { match: /be honest and kind/i, delta: { honesty: 1, compassion: 1 }, reason: 'Kind, clear honesty' },
      { match: /open up to iezen/i, delta: { honesty: 1, loyalty: 1 }, reason: 'Opened up sincerely' },
      { match: /point to the canister/i, delta: { courage: 1, honesty: 1 }, reason: 'Focused on exposing the danger' },
    ],
    pov_torrence_ch5_bloom_trap: [
      { match: /hold her hand steady/i, delta: { loyalty: 1, courage: 1 }, reason: 'Steady protector' },
      { match: /done hiding it/i, delta: { honesty: 1, courage: 1 }, reason: 'Total open-heart honesty' },
      { match: /kiss her breathlessly/i, delta: { charm: 1, courage: 1 }, reason: 'Daring romantic leap' },
    ],
    pov_torrence_ch6_team_jezzy: [
      { match: /promise on my wind/i, delta: { loyalty: 1, courage: 1 }, reason: 'Unbreakable vow' },
      { match: /turn to iezen/i, delta: { honesty: 1, loyalty: 1 }, reason: 'Honest devotion' },
      { match: /no more secrets/i, delta: { honesty: 1, loyalty: 1 }, reason: 'Team honesty & unity' },
    ],

    // --- BIRKZ POV ---
    pov_birkz_start: [
      { match: /hand it to weliem/i, delta: { honesty: 1, loyalty: 1 }, reason: 'Shared the clue openly' },
      { match: /tuck it into your jacket/i, delta: { honesty: -2, loyalty: -1 }, reason: 'Hid the device from Weliem' },
      { match: /scan the humming device/i, delta: { courage: 1 }, reason: 'Boldly investigated' },
    ],
    pov_birkz_ch2_synergy_anchor: [
      { match: /heavy gravity dome/i, delta: { courage: 1, loyalty: 1 }, reason: 'Stepped up fearlessly' },
      { match: /lift lea safely/i, delta: { compassion: 1, loyalty: 1 }, reason: 'Put Lea’s safety first' },
    ],
    pov_birkz_ch2_infirmary: [
      { match: /invite lea to the woods/i, delta: { compassion: 1, charm: 1 }, reason: 'Warm, thoughtful invite' },
      { match: /talk to torrence/i, delta: { honesty: 1, loyalty: 1 }, reason: 'Shared border clues honestly' },
    ],
    pov_birkz_ch3_ylera_spark: [
      { match: /tease her back/i, delta: { charm: 1, honesty: -1 }, reason: 'Dodged with banter' },
      { match: /trust ylera with the secret/i, delta: { honesty: 1, loyalty: 1 }, reason: 'Trusted Ylera with the truth' },
      { match: /guilty on the crush/i, delta: { honesty: 1, charm: 1 }, reason: 'Admitted your crush openly' },
    ],
    pov_birkz_ch3_petal_necklace: [
      { match: /show her the techie beacon/i, delta: { honesty: 1, courage: 1 }, reason: 'Showed Lea the full truth' },
      { match: /how much you mean to me/i, delta: { honesty: 1, compassion: 1 }, reason: 'Heartfelt warmth' },
      { match: /zero-gravity kiss/i, delta: { charm: 1, courage: 1 }, reason: 'Bold romantic leap' },
    ],
    pov_birkz_ch4_archive_twist: [
      { match: /not covering for anyone/i, delta: { honesty: 1, courage: 1 }, reason: 'Refused to cover up the truth' },
      { match: /copy down the coordinates/i, delta: { patience: 1, honesty: -2 }, reason: 'Played it secretive & sneaky' },
    ],
    pov_birkz_ch5_bloom_crossroads: [
      { match: /find the truth/i, delta: { honesty: 1, loyalty: 1 }, reason: 'Committed to the truth' },
      { match: /honestly, ylera/i, delta: { honesty: 1, loyalty: 1 }, reason: 'Honest appreciation' },
      { match: /call weliem and lea/i, delta: { courage: 1, loyalty: 1 }, reason: 'Rallied the whole team' },
    ],

    // --- WELIEM POV ---
    pov_weliem_start: [
      { match: /show birkz the brass keycard/i, delta: { honesty: 1, loyalty: 1 }, reason: 'Trusted Birkz with the truth' },
      { match: /keep the keycard hidden/i, delta: { honesty: -2, loyalty: -2 }, reason: 'Kept major secrets from Birkz' },
    ],
    pov_weliem_ch2_hallway_collision: [
      { match: /watch your back/i, delta: { compassion: 1, loyalty: 1 }, reason: 'Looked out for Lea' },
      { match: /hear the name jezzy/i, delta: { honesty: 1, loyalty: 1 }, reason: 'Gave Lea an honest lead' },
      { match: /smirk warmly/i, delta: { charm: 1, honesty: -1 }, reason: 'Played mysterious instead of direct' },
    ],
    pov_weliem_ch3_ylera_caught: [
      { match: /tease her to change the subject/i, delta: { charm: 1, honesty: -2 }, reason: 'Deflected with smooth fibs' },
      { match: /tell her the truth quietly/i, delta: { honesty: 1, loyalty: 1 }, reason: 'Told Ylera the truth' },
    ],
    pov_weliem_ch5_pitch_black: [
      { match: /show her the brass keycard/i, delta: { honesty: 1, loyalty: 1 }, reason: 'Revealed everything honestly' },
      { match: /drop your guard/i, delta: { honesty: 1, courage: 1 }, reason: 'Honest vulnerability' },
      { match: /electric kiss/i, delta: { charm: 1, courage: 1 }, reason: 'Bold electric move' },
      { match: /stay focused on the plan/i, delta: { patience: 1, loyalty: 1 }, reason: 'Disciplined teamwork' },
    ],

    // --- YLERA POV ---
    pov_ylera_start: [
      { match: /protect lea quietly/i, delta: { loyalty: 1, compassion: 1 }, reason: 'Fierce friend loyalty' },
      { match: /asking my brother/i, delta: { honesty: 1, courage: 1 }, reason: 'Went straight for the truth' },
    ],
    pov_ylera_ch2_hallway_scan: [
      { match: /gravity boy/i, delta: { charm: 1, courage: 1 }, reason: 'Playful sleuthing' },
      { match: /captain shadow/i, delta: { courage: 1, honesty: 1 }, reason: 'Called Weliem out directly' },
    ],
    pov_ylera_ch3_lunch_sparks: [
      { match: /grin at birkz/i, delta: { charm: 1, loyalty: 1 }, reason: 'Warm partnership' },
      { match: /match weliem['’]s smirk/i, delta: { courage: 1, charm: 1 }, reason: 'Bold teamwork' },
      { match: /work with both of you/i, delta: { loyalty: 1, compassion: 1 }, reason: 'United everyone to protect Lea' },
    ],
    pov_ylera_ch5_fountain_decoy: [
      { match: /grab birkz['’]s hand/i, delta: { loyalty: 1, charm: 1 }, reason: 'Devoted partner' },
      { match: /tug weliem['’]s sleeve/i, delta: { courage: 1, charm: 1 }, reason: 'Fearless charm' },
      { match: /call lea and torrence/i, delta: { honesty: 1, loyalty: 1 }, reason: 'Shared the stolen clue immediately' },
    ],

    // --- IEZEN POV ---
    pov_iezen_start: [
      { match: /fierce front/i, delta: { courage: 1, honesty: -2, compassion: -1 }, reason: 'Hid behind an icy front' },
      { match: /tell ylera the truth/i, delta: { honesty: 1, compassion: 1 }, reason: 'Admitted your real fear honestly' },
    ],
    pov_iezen_ch2_synergy_break: [
      { match: /grab birkz['’]s hand/i, delta: { compassion: 1, patience: 1 }, reason: 'Accepted kindness gracefully' },
      { match: /catch weliem['’]s jacket/i, delta: { courage: 1, loyalty: 1 }, reason: 'Steady trust under pressure' },
    ],
    pov_iezen_ch3_sympor_revelation: [
      { match: /genuine truce/i, delta: { honesty: 1, compassion: 1 }, reason: 'Honest, mature peace-making' },
      { match: /friendly rivalry/i, delta: { courage: 1, charm: 1 }, reason: 'Fair, spirited competition' },
    ],
    pov_iezen_ch4_awning_truth: [
      { match: /torrence/i, delta: { honesty: 1, compassion: 1 }, reason: 'Chose an honest talk' },
      { match: /birkz/i, delta: { compassion: 1, patience: 1 }, reason: 'Appreciated gentle warmth' },
      { match: /weliem/i, delta: { loyalty: 1, courage: 1 }, reason: 'Trusted quiet loyalty' },
    ],
    pov_iezen_ch5_break_crown: [
      { match: /on my own terms/i, delta: { courage: 1, loyalty: 1 }, reason: 'Stood up for yourself & Lea' },
      { match: /stayed for you/i, delta: { honesty: 1, compassion: 1 }, reason: 'Spoke from the heart' },
    ],
  };

  function isNavigationOnlyChoice(choice) {
    if (!choice) return true;
    const navActions = new Set([
      'open_bird', 'open_love', 'open_mood', 'restart', 'go_home',
      'start_ch2', 'start_ch3', 'start_ch4', 'start_ch5', 'start_ch6', 'start_ch7',
      'open_wardrobe', 'open_call', 'return_from_date',
      'launch_school_dance_now', 'dance_pick_date', 'dress_shop_equip',
      'set_couple_style', 'fam_launch_dinner', 'fam_start_parent_breakup',
      // Actions that apply their own exact PersonalitySystem deltas inside engine.js
      'pers_slipup_resolve', 'pers_npc_askout_reply', 'ex_apology_decision',
      'resolve_double_date',
    ]);
    if (choice.action && navActions.has(choice.action)) return true;
    const lbl = String(choice.label || '').trim();
    if (/^(▶|★|✦\s*open|↻|↩|♥\s*open|🎲\s*switch)/i.test(lbl)) return true;
    return false;
  }

  function analyzeStoryChoice(povId, choice, nodeId) {
    if (!povId || !choice) return;
    if (isNavigationOnlyChoice(choice)) return;
    const activeNodeId = nodeId || (boundApi && boundApi.getCurrentNodeId && boundApi.getCurrentNodeId()) || '';

    // 1) Explicit persDelta on the choice takes top priority
    if (choice.persDelta) {
      const pOpts = {};
      if (choice.persDelta.dedupKey) pOpts.dedupKey = choice.persDelta.dedupKey;
      else if (activeNodeId && !isTempNodeId(activeNodeId)) pOpts.dedupKey = `story_${activeNodeId}`;
      if (choice.persDelta.cooldownMs) pOpts.cooldownMs = choice.persDelta.cooldownMs;
      if (choice.persDelta.self) adjustPoints(povId, choice.persDelta.self, 'Story choice', pOpts);
      if (choice.persDelta.target && choice.persDelta.target.id) {
        adjustPoints(choice.persDelta.target.id, choice.persDelta.target.delta, 'Reacted to you', { silent: true });
      }
      return;
    }

    const lblRaw = String(choice.label || '');
    const lbl = lblRaw.toLowerCase();

    // 2) Curated story node+choice map (100% accurate, zero false positives!)
    if (activeNodeId && STORY_CHOICE_DELTAS[activeNodeId]) {
      const rule = STORY_CHOICE_DELTAS[activeNodeId].find((r) => r.match.test(lblRaw));
      if (rule && rule.delta) {
        adjustPoints(povId, rule.delta, rule.reason || 'Story choice', { dedupKey: `story_${activeNodeId}` });
        applyNpcEchoFromChoice(povId, choice);
        return;
      }
    }

    // 3) Balanced fallback analyzer for Family Hub, Custom POV, Dates, Romance Scenes & future chapters
    const losses = {};
    const gains = {};
    let reason = '';

    // A) Honesty vs Deception
    const isDeceptive =
      lblRaw.includes('🤥') ||
      choice.action === 'secret_dd_keep' ||
      /\b(blatant lie|lie straight|lie blatantly|lie smoothly|tell a .*lie|make up a .*lie|spin a .*lie|white lie|pretend nothing|pretend you|keep it secret|keep .*hidden|make excuses|spin an excuse|secretly date|behind .*back|two-time|sneak out|sneak upstairs|ditch dinner|hide the truth|bluff|dodge the question|cover it up|fake it)\b/.test(lbl);

    const isHonest =
      !isDeceptive && (
        /\b(be (completely |100% |brutally )?honest|tell .*the truth|whole .*honestly|full honesty|honest|honestly|truth|confess|admit|own up|sincere apology|truly sorry|i['’]m sorry|sorry i|apologize|won['’]t lie|never lie|straight up|open up|done hiding|drop your guard|tell (mom|dad|you) everything)\b/.test(lbl) ||
        (typeof choice.familyTrust === 'number' && choice.familyTrust >= 10)
      );

    if (isDeceptive) {
      losses.honesty = (losses.honesty || 0) - 2;
      reason = 'Bent the truth';
    } else if (isHonest) {
      gains.honesty = 1;
      reason = 'Chose honesty';
    }
    if (typeof choice.familyTrust === 'number' && choice.familyTrust <= -10) {
      losses.honesty = (losses.honesty || 0) - 1;
      losses.loyalty = (losses.loyalty || 0) - 1;
      if (!reason) reason = 'Broke family trust';
    }

    // B) Compassion vs Cold/Mean (use .includes for surrogate-pair emojis so 🎲/🌸/🎭/💛 NEVER false-match!)
    const isBoundaryChoice = /\b(need more time|give me some space|don['’]t just kiss me)\b/.test(lbl);
    const isHarsh =
      !isBoundaryChoice && (
        lblRaw.includes('💢') ||
        lblRaw.includes('❄️') ||
        /\b(cruel|rude|i hate you|hate you|snap defensively|snap sharply|snap nastily|shut (her|him|them) out|coldly|scoff|shove past|mock|leave me alone|defy them|blame them|glare coldly|freezing glare|brush .*off|ignore (her|him|them)|roll your eyes|dismiss|walk away coldly|not interested)\b/.test(lbl)
      );

    const isWarm =
      !isHarsh && (
        /\b(hug|comfort|forgive|help|protect|save|care about|sweet|gentle|warm|thank|grateful|check on|defend|respect|reassure|cheer up|softly|kindly)\b/.test(lbl) ||
        (/\bkind\b/.test(lbl) && !/\b(what|some|that|this|any)\s+kind\b|\bkind\s+of\b/.test(lbl)) ||
        choice.trait === 'warm'
      );

    if (isHarsh) {
      losses.compassion = (losses.compassion || 0) - 2;
      losses.patience = (losses.patience || 0) - 1;
      losses.charm = (losses.charm || 0) - 1;
      if (!reason) reason = 'Cold / harsh choice';
    } else if (isWarm) {
      gains.compassion = 1;
      if (!reason) reason = 'Showed compassion';
    }

    // C) Loyalty vs Betrayal/Flaking
    const isDisloyal =
      choice.action === 'secret_dd_keep' ||
      /\b(secretly date|behind .*back|two-time|betray|abandon|ditch (them|her|him|dinner|friends)|walk out on|break your promise|leave (her|him|them) hanging|flake|bail on)\b/.test(lbl);
    if (isDisloyal) {
      losses.loyalty = (losses.loyalty || 0) - 2;
      if (!reason) reason = 'Disloyal choice';
    } else if (/\b(got your back|promise|loyal|count me in|together|stick with|never leave|team jezzy|stand by|by your side|stay close|save jezzy|rescue|one team)\b/.test(lbl)) {
      gains.loyalty = 1;
      if (!reason) reason = 'Stood loyal';
    }

    // D) Courage vs Backing Down / Cowardice
    const isTimid = /\b(run away|hide behind|back down|give up|chicken out|pretend you didn['’]t hear|stay silent|say nothing|bail out|too scared)\b/.test(lbl);
    if (isTimid) {
      losses.courage = (losses.courage || 0) - 1;
      if (!reason) reason = 'Backed down';
    } else if (choice.trait === 'bold' || /\b(stand up|speak up|challenge|fight|brave|bold|confront|step in|dare|not scared|fearless|take charge|own terms|not backing down)\b/.test(lbl)) {
      gains.courage = 1;
      if (!reason) reason = 'Acted courageously';
    }

    // E) Charm vs Awkward/Blunt
    const isAwkward = /\b(awkwardly|mumble|grunt|stammer|ruin the mood|snap sharply|glare)\b/.test(lbl);
    if (isAwkward) {
      losses.charm = (losses.charm || 0) - 1;
      if (!reason) reason = 'Awkward / blunt delivery';
    } else if (choice.trait === 'playful' || /\b(flirt|grin|wink|joke|tease|laugh|charm|smooth|smirk|banter|compliment|lighten the mood)\b/.test(lbl)) {
      gains.charm = 1;
      if (!reason) reason = 'Playful charm';
    }

    // F) Patience vs Losing Temper / Rushing
    if (/\b(yell|scream|shout angrily|storm off|furious|explode|slap|punch|bolt straight out|slam|interrupt|snap at|lash out|impatiently|rush)\b/.test(lbl)) {
      losses.patience = (losses.patience || 0) - 2;
      if (!reason) reason = 'Lost patience';
    } else if (/\b(calm|breathe|listen|truce|patient|understand|steady|carefully|stay cool|keep your cool|give them space|respect .*boundary|think about it|relax)\b/.test(lbl)) {
      gains.patience = 1;
      if (!reason) reason = 'Stayed patient';
    }

    // Apply ALL losses immediately + up to 2 fitting positive traits (1 when paired with a trade-off)
    const finalDeltas = { ...losses };
    const gainKeys = Object.keys(gains).filter((k) => !finalDeltas[k]);
    const maxGains = Object.keys(losses).length > 0 ? 1 : 2;
    gainKeys.slice(0, maxGains).forEach((k) => { finalDeltas[k] = 1; });

    if (Object.keys(finalDeltas).length > 0) {
      const dedupKey = activeNodeId ? `story_${activeNodeId}` : null;
      adjustPoints(povId, finalDeltas, reason, dedupKey ? { dedupKey } : {});
    }

    applyNpcEchoFromChoice(povId, choice);
  }

  function applyNpcEchoFromChoice(povId, choice) {
    const loveObj = choice && (choice.love || choice.boyLove);
    if (loveObj && typeof loveObj === 'object') {
      for (const [npcId, val] of Object.entries(loveObj)) {
        if (!npcId || npcId === povId || !window.CHARACTERS || !window.CHARACTERS[npcId]) continue;
        if (val >= 9) {
          adjustPoints(npcId, { compassion: 1 }, `Warmed by ${getCharShortName(povId)}`, { silent: true, log: false });
        } else if (val <= -6) {
          adjustPoints(npcId, { patience: -1 }, `Stung by ${getCharShortName(povId)}`, { silent: true, log: false });
        }
      }
    }
  }

  function analyzeFreeTextInteraction(povId, targetId, typedText, channel = 'scene') {
    if (!povId || !targetId || !typedText) return null;
    const rawStr = String(typedText).trim();
    const low = rawStr.toLowerCase();
    const myPts = getPoints(povId);
    const tPts = getPoints(targetId);
    const povShort = getCharShortName(povId);
    const tName = getCharShortName(targetId);
    const isDating = getDatingPartnerOf(povId) === targetId;
    const myLosses = {};
    const myGains = {};
    const npcDeltas = {};
    let reason = '';

    // 1) NEGATIVE DETECTION FIRST — Easy & immediate to lose points across ALL 6 traits! (Zero cooldown!)
    const selfDeceptive = /\b(i['’]?m lying|i lied|lie to|keep it a secret|don['’]?t tell|dont tell|let['’]?s sneak|pretend we|hide this|none of your business|mind your own business|make up an excuse|white lie|cover for me|stop asking|fake it)\b/.test(low);
    if (selfDeceptive) {
      myLosses.honesty = (myLosses.honesty || 0) - 2;
      npcDeltas.honesty = -1;
      reason = 'Dishonest / secretive words';
    }

    const selfHarsh = /\b(i hate you|hate you|stupid|ugly|shut up|annoying|jerk|idiot|loser|dumb|gross|worst|go away|leave me alone|don['’]?t care|dont care|who cares|pathetic|crybaby|get lost|nobody asked|slap|punch|you['’]?re awful|mean|rude|ignore you)\b/.test(low);
    if (selfHarsh) {
      myLosses.compassion = (myLosses.compassion || 0) - 2;
      myLosses.charm = (myLosses.charm || 0) - 1;
      npcDeltas.patience = -1;
      npcDeltas.compassion = -1;
      if (!reason) reason = 'Harsh / cold words';
    }

    const selfDisloyal = /\b(cheating|seeing someone else|break up|dump you|don['’]?t trust you|dont trust you|ditch you|abandon|betray|backstab|better than you|like someone else|rather be with|not my problem|on your own|flake)\b/.test(low);
    if (selfDisloyal) {
      myLosses.loyalty = (myLosses.loyalty || 0) - 2;
      npcDeltas.loyalty = -1;
      if (!reason) reason = 'Disloyal words';
    }

    const selfTimid = /\b(i give up|too scared|run away|hide from|chicken out|can['’]?t do it|cant do it|i quit|surrender|bail out|not worth fighting)\b/.test(low);
    if (selfTimid) {
      myLosses.courage = (myLosses.courage || 0) - 1;
      if (!reason) reason = 'Backed down';
    }

    const isAllCapsYelling = rawStr.length >= 8 && rawStr === rawStr.toUpperCase() && /[A-Z]{5,}/.test(rawStr);
    const selfImpatient = isAllCapsYelling || /\b(hurry up|shut up|ugh+|stop talking|get to the point|waste of time|sick of|fed up|scream|yell|furious|so mad|pissed|annoyed|whatever)\b/.test(low);
    if (selfImpatient) {
      myLosses.patience = (myLosses.patience || 0) - 2;
      if (isAllCapsYelling) myLosses.charm = (myLosses.charm || 0) - 1;
      npcDeltas.patience = -1;
      if (!reason) reason = isAllCapsYelling ? 'Yelled in all caps' : 'Impatient / snappy words';
    }

    const selfAwkwardRude = /\b(ew+|cringe|weirdo|awkward|lame|boring|meh|stink|gross)\b/.test(low);
    if (selfAwkwardRude) {
      myLosses.charm = (myLosses.charm || 0) - 1;
      if (!reason) reason = 'Rude / awkward comment';
    }

    // 2) POSITIVE DETECTION — Natural & responsive (min 4 chars, not a duplicate repeat, max 1 trait, fair anti-spam cooldown!)
    const repeatKey = `${povId}|${channel}`;
    const isRepeatText = lastFreeTextByChar[repeatKey] === low;
    lastFreeTextByChar[repeatKey] = low;
    const hasLosses = Object.keys(myLosses).length > 0;
    const eligibleForPositive = !hasLosses && !isRepeatText && low.length >= 4;

    if (eligibleForPositive) {
      if (/\b(truth|honest|honestly|confess|admit|sorry|apologize|forgive|won['’]?t lie|never lie|be real with you|straight up)\b/.test(low)) {
        myGains.honesty = 1;
        reason = 'Honest words';
      } else if (/\b(are you okay|care about|here for you|hug|comfort|thank|thanks|sweet|kind|proud of you|love you|cheer up|feel better|appreciate)\b/.test(low)) {
        myGains.compassion = 1;
        npcDeltas.compassion = 1;
        reason = 'Compassionate words';
      } else if (/\b(have your back|got your back|loyal|trust you|never leave|stay with you|faithful|only you|promise|count on me)\b/.test(low)) {
        myGains.loyalty = 1;
        npcDeltas.loyalty = 1;
        reason = 'Loyal words';
      } else if (/\b(brave|protect|fight|stand up|not scared|fearless|dare|face it together|count me in)\b/.test(low)) {
        myGains.courage = 1;
        reason = 'Courageous words';
      } else if (/\b(cute|handsome|pretty|gorgeous|flirt|wink|smooth|funny|laugh|adorable)\b/.test(low)) {
        myGains.charm = 1;
        reason = 'Charming words';
      } else if (/\b(calm|breath|breathe|patient|take your time|no rush|understand|it['’]?s okay|its okay)\b/.test(low)) {
        myGains.patience = 1;
        reason = 'Patient words';
      }
    }

    const myDeltas = hasLosses ? myLosses : myGains;
    const activeNodeId = (boundApi && boundApi.getCurrentNodeId && boundApi.getCurrentNodeId()) || 'scene';
    const gainOpts = channel === 'bird_call'
      ? { dedupKey: `ftxt_bird_${targetId}`, cooldownMs: 25000 }
      : { dedupKey: `ftxt_scene_${activeNodeId}` };

    const appliedSelf = Object.keys(myDeltas).length
      ? adjustPoints(povId, myDeltas, reason || `Spoke to ${tName}`, gainOpts)
      : Object.assign([], { progressed: [] });
    if (Object.keys(npcDeltas).length) {
      adjustPoints(targetId, npcDeltas, `Reacted to ${povShort}`, { silent: true, dedupKey: `npc_ftxt_${activeNodeId}`, cooldownMs: 25000 });
    }

    // 2) Personality-Driven Reply Overrides!
    // A) Dating a partner with Low Honesty (0–2) or Low Loyalty (0–2): SLIP UP right in conversation!
    const askingLoyaltyOrTruth = /\b(cheat|cheating|lying|lie|honest|truth|someone else|who were you|who are you|texting|dating anyone|seeing anyone|secret|loyal|love me|like me|miss you|tonight|after school|busy)\b/.test(low);
    if (isDating && (tPts.honesty <= 2 || tPts.loyalty <= 2)) {
      const fling = getPartnerSecretFling(targetId, povId);
      if (fling && (askingLoyaltyOrTruth || tPts.honesty === 0 || Math.random() < 0.55)) {
        fling.slipCount = (fling.slipCount || 0) + 1;
        const sName = fling.shortName;
        const slipReplies = askingLoyaltyOrTruth
          ? [
              `${tName} laughs way too loudly, ears bright red: “W-what?! Me, hiding something?! No way, ${sName}—WAIT!! I MEAN ${povShort}!! Haha, totally meant ${povShort}!! Why would I even think of ${sName} right now?!” (⚠️ ${tName}’s Honesty is ${tPts.honesty}/10 — they just slipped up!)`,
              `${tName} hastily hides their Crystal Bird screen: “Of course I’m being 100% honest, ${povShort}! I wasn’t at Bloom Tea with ${sName} last night—uh, I mean, I didn’t even KNOW ${sName} likes dimpleberry tea! Forget I said that!!” (⚠️ Honesty ${tPts.honesty}/10 Slip-Up!)`,
            ]
          : [
              `${tName} smiles distractedly while glancing at their Bird: “Haha yeah, totally, ${sName}—OH!! I mean ${povShort}!! Sorry, ${sName} just texted me—I mean, about homework! Totally just homework!” (⚠️ ${tName} has ${tPts.honesty}/10 Honesty!)`,
            ];
        return {
          overrideReply: pickFresh(`txt_slip_${targetId}`, slipReplies),
          appliedSelf,
          triggerSlipUpHint: true,
        };
      }
    }

    // B) Crying / Vulnerable to a Low-Compassion (0–2) NPC -> Cold / Awkward response instead of mushy comfort!
    if (/\b(sob|sobbing|cry|crying|tears|weep|break down|panic|scared|anxious)\b/.test(low) && tPts.compassion <= 2) {
      return {
        overrideReply: `${tName} (Compassion ${tPts.compassion}/10) shifts awkwardly, crossing their arms without stepping closer: “Uh… look, ${povShort}, I’m really not the crying-on-my-shoulder type. Pull yourself together, okay?”`,
        appliedSelf,
      };
    }

    // C) Insulting a Low-Patience (0–2) NPC -> Instant elemental eruption!
    if (/\b(hate|stupid|ugly|shut up|annoying|jerk|idiot)\b/.test(low) && tPts.patience <= 2) {
      return {
        overrideReply: `${tName}’s Patience (${tPts.patience}/10) snaps instantly—power crackling furiously around them! “OH, YOU DID NOT JUST SAY THAT TO ME, ${povShort.toUpperCase()}!! Keep pushing and see what happens!”`,
        appliedSelf,
      };
    }

    // D) Insulting a High-Patience (8–10) + High-Compassion (8–10) NPC -> Calm, disarming maturity!
    if (/\b(hate|stupid|ugly|shut up|annoying|jerk|idiot)\b/.test(low) && tPts.patience >= 8 && tPts.compassion >= 8) {
      return {
        overrideReply: `${tName} (Patience ${tPts.patience}/10, Compassion ${tPts.compassion}/10) doesn’t raise their voice at all—just watches you with calm, steady eyes: “Hey… whatever’s actually making you this angry, ${povShort}, taking it out on me won’t fix it. Breathe for a second.”`,
        appliedSelf,
      };
    }

    // E) If YOUR Honesty is 0–2 and you swear you're telling the truth -> NPC calls you out!
    if (myPts.honesty <= 2 && /\b(i swear|believe me|telling the truth|i promise|honestly|trust me)\b/.test(low)) {
      return {
        overrideReply: `${tName} raises a skeptical eyebrow: “You want me to believe that, ${povShort}? Your Honesty is ${myPts.honesty}/10 right now—you’re going to have to prove it with actions, not words.”`,
        appliedSelf,
      };
    }

    return { overrideReply: null, appliedSelf };
  }

  // ==========================================================================
  // 5) LIVING AUTONOMOUS NPC WORLD SIMULATION (ALL NON-PLAYED CHARACTERS!)
  // ==========================================================================
  function tickNpcWorld(node, force = false) {
    const p = ensureState();
    const povId = getActivePovIdSafe();
    const npcIds = getActiveNpcIds(povId);
    if (npcIds.length === 0) return null;

    if (!force) {
      p.cooldowns.npcTick = Math.max(0, (p.cooldowns.npcTick || 0) - 1);
      if (p.cooldowns.npcTick > 0) return null;
      p.cooldowns.npcTick = 2; // Every 2 normal story transitions, NPCs live & shift!
    }

    // Refresh ambient activities for a few NPCs
    const shuffled = [...npcIds].sort(() => Math.random() - 0.5);
    shuffled.slice(0, 3).forEach((id) => refreshNpcActivity(id));

    // Pick 1–2 student NPCs for a real autonomous world event!
    const studentNpcs = shuffled.filter((id) => !['lezel', 'colper', 'niesea', 'jezzy', 'marza', 'dawen', 'inde'].includes(id));
    if (studentNpcs.length < 2) return null;

    const actorId = studentNpcs[0];
    const otherId = studentNpcs.find((id) =>
      id !== actorId && !((actorId === 'torrence' && id === 'ylera') || (actorId === 'ylera' && id === 'torrence'))
    ) || studentNpcs[1];
    const actorName = getCharShortName(actorId);
    const otherName = getCharShortName(otherId);
    const aPts = getPoints(actorId);
    const oPts = getPoints(otherId);
    const datingWithPov = getDatingPartnerOf(povId);

    let event = null;

    // 1) Low-Honesty or Low-Loyalty NPC dating YOU secretly flirts / texts someone else (varied, never repeats back-to-back!)
    const lastLogTitle = (p.npcWorldLog && p.npcWorldLog[0] && p.npcWorldLog[0].title) || '';
    if (datingWithPov && studentNpcs.includes(datingWithPov) && !lastLogTitle.startsWith('NPC Secret Sighting')) {
      const dpPts = getPoints(datingWithPov);
      if ((dpPts.honesty <= 2 || dpPts.loyalty <= 2) && (force ? Math.random() < 0.55 : Math.random() < 0.55)) {
        const fling = getPartnerSecretFling(datingWithPov, povId);
        if (fling) {
          const dpName = getCharShortName(datingWithPov);
          const sightings = [
            { act: `Secretly meeting ${fling.shortName} near Bloom Tea Shop…`, txt: `While you weren’t looking, ${dpName} (Honesty ${dpPts.honesty}/10) secretly met up with ${fling.shortName} near Bloom!` },
            { act: `Whispering with ${fling.shortName} behind Locker 307…`, txt: `${dpName} (Honesty ${dpPts.honesty}/10) slipped a folded note into ${fling.shortName}’s locker when they thought nobody was watching!` },
            { act: `Hiding a late-night Bird call from ${fling.shortName}…`, txt: `Someone overheard ${dpName} (Honesty ${dpPts.honesty}/10) laughing softly on a secret Crystal Bird call with ${fling.shortName}!` },
          ];
          const pickedSight = pickFresh(`sight_${dpName}`, sightings);
          p.npcActivities[datingWithPov] = { text: pickedSight.act, updatedAt: Date.now() };
          event = {
            icon: '🤥',
            title: `NPC Secret Sighting: ${dpName}`,
            text: pickedSight.txt,
            actorId: datingWithPov,
            kind: 'drama',
            toast: true,
          };
        }
      }
    }

    // 2) Autonomous NPC-to-NPC Personality Event!
    if (!event) {
      if (aPts.honesty <= 3) {
        adjustPoints(actorId, { honesty: -1 }, 'Spun a hallway rumor', { silent: true, log: false });
        adjustPoints(otherId, { loyalty: -1 }, `Distrusted ${actorName}`, { silent: true, log: false });
        if (boundApi && boundApi.updatePairFeelings) boundApi.updatePairFeelings(actorId, otherId, -5, 'npc_lie');
        p.npcActivities[actorId] = { text: `Trying to talk their way out of a fib with ${otherName}`, updatedAt: Date.now() };
        event = {
          icon: '🤥',
          title: `${actorName} (NPC) bent the truth`,
          text: `${actorName} (Honesty ${aPts.honesty}/10) told a sketchy excuse to ${otherName}—${otherName} looked super suspicious! (-1 Honesty)`,
          actorId,
          kind: 'drama',
        };
      } else if (aPts.patience <= 3) {
        adjustPoints(actorId, { patience: -1, compassion: -1 }, `Clashed with ${otherName}`, { silent: true, log: false });
        if (boundApi && boundApi.updatePairFeelings) boundApi.updatePairFeelings(actorId, otherId, -6, 'npc_clash');
        p.npcActivities[actorId] = { text: `Steaming after a sharp clash with ${otherName}`, updatedAt: Date.now() };
        event = {
          icon: '⚡',
          title: `Hallway Clash: ${actorName} & ${otherName}`,
          text: `${actorName} (Patience ${aPts.patience}/10) snapped at ${otherName} by the lockers—sparks flew and their relationship cooled! (-1 Patience, -1 Compassion)`,
          actorId,
          kind: 'drama',
        };
      } else if (aPts.compassion <= 3) {
        adjustPoints(actorId, { compassion: -1, charm: -1 }, `Mocked ${otherName}`, { silent: true, log: false });
        if (boundApi && boundApi.updatePairFeelings) boundApi.updatePairFeelings(actorId, otherId, -5, 'npc_cold');
        p.npcActivities[actorId] = { text: `Brushing past ${otherName} with a frosty smirk`, updatedAt: Date.now() };
        event = {
          icon: '❄️',
          title: `Icy Remark: ${actorName} & ${otherName}`,
          text: `${actorName} (Compassion ${aPts.compassion}/10) brushed off ${otherName} coldly in front of classmates! (-1 Compassion, -1 Charm)`,
          actorId,
          kind: 'drama',
        };
      } else if (aPts.compassion >= 8) {
        adjustPoints(otherId, { compassion: 1 }, `Cheered up by ${actorName}`, { silent: true, log: false });
        if (boundApi && boundApi.updatePairFeelings) boundApi.updatePairFeelings(actorId, otherId, 4, 'npc_kindness');
        p.npcActivities[actorId] = { text: `Sharing snacks & cheering up ${otherName}`, updatedAt: Date.now() };
        event = {
          icon: '💛',
          title: `${actorName} (NPC) helped ${otherName}`,
          text: `${actorName} (Compassion ${aPts.compassion}/10) cheered up ${otherName} after class—steadily warming ${otherName}’s Compassion.`,
          actorId,
          kind: 'npc',
        };
      } else if (aPts.loyalty >= 8) {
        adjustPoints(actorId, { courage: 1 }, `Defended ${otherName}`, { silent: true, log: false });
        if (boundApi && boundApi.updatePairFeelings) boundApi.updatePairFeelings(actorId, otherId, 5, 'npc_loyalty');
        p.npcActivities[actorId] = { text: `Standing up for ${otherName} in the lunchroom`, updatedAt: Date.now() };
        event = {
          icon: '🛡️',
          title: `${actorName} (NPC) defended ${otherName}`,
          text: `${actorName} (Loyalty ${aPts.loyalty}/10) shut down cafeteria rumors about ${otherName}—earning quiet respect.`,
          actorId,
          kind: 'npc',
        };
      } else if (aPts.charm >= 8 && aPts.courage >= 7 && (boundApi && boundApi.getRomanceLevel && boundApi.getRomanceLevel() >= 4)) {
        const romOk = (boundApi && boundApi.isBoyCharacter)
          ? (boundApi.isBoyCharacter(actorId) !== boundApi.isBoyCharacter(otherId))
          : true;
        if (romOk && actorId !== datingWithPov && otherId !== datingWithPov) {
          if (boundApi && boundApi.updatePairFeelings) boundApi.updatePairFeelings(actorId, otherId, 6, 'npc_spark');
          p.npcActivities[actorId] = { text: `Flirting effortlessly with ${otherName} by the fountain`, updatedAt: Date.now() };
          event = {
            icon: '✨',
            title: `Sparks Between NPCs: ${actorName} & ${otherName}`,
            text: `${actorName} (Charm ${aPts.charm}/10) walked ${otherName} to Bloom Tea Shop—everyone at Linnet is whispering!`,
            actorId,
            kind: 'npc',
          };
        }
      }
      if (!event) {
        const traitPick = TRAIT_IDS[Math.floor(Math.random() * TRAIT_IDS.length)];
        const isSlip = Math.random() < 0.50;
        const delta = isSlip ? -1 : 1;
        adjustPoints(actorId, { [traitPick]: delta }, `Autonomous Linnet moment with ${otherName}`, { silent: true, log: false });
        p.npcActivities[actorId] = {
          text: isSlip ? `Having a tense moment with ${otherName} after class` : `Hanging out with ${otherName} between classes`,
          updatedAt: Date.now(),
        };
        const m = TRAIT_MAP[traitPick];
        event = {
          icon: m.icon,
          title: isSlip ? `Tense Moment: ${actorName} & ${otherName}` : `${actorName} & ${otherName} (NPCs)`,
          text: isSlip
            ? `${actorName} got flustered arguing with ${otherName} after Synergy Lab (${actorName}’s ${m.label} -1).`
            : `${actorName} and ${otherName} swapped honest notes after Synergy Lab (${actorName} built ${m.label} effort).`,
          actorId,
          kind: isSlip ? 'drama' : 'npc',
        };
      }
    }

    if (event) {
      addWorldLog(event);
      triggerSave();
      if (event.toast && boundApi && boundApi.showGossipToast) {
        boundApi.showGossipToast(event.title.toUpperCase(), event.text);
      }
    }
    return event;
  }

  // Organic between-scenes personality event trigger (ALL POVs!)
  function maybeTriggerOrganicPersonalityScene(targetNextNodeId) {
    if (!window.NatureGame || !window.STORY_CH1 || isTempNodeId(targetNextNodeId)) return false;
    const p = ensureState();
    p.cooldowns.persEvent = Math.max(0, (p.cooldowns.persEvent || 0) - 1);
    if (p.cooldowns.persEvent > 0) return false;

    const povId = getActivePovIdSafe();
    const myPts = getPoints(povId);
    const partnerId = getDatingPartnerOf(povId);
    const romLvl = (boundApi && boundApi.getRomanceLevel) ? boundApi.getRomanceLevel() : 6;

    // 1) HIGHEST PRIORITY: Dating a Low-Honesty (0–2) or Low-Loyalty (0–2) partner -> Slip-Up Confrontation Scene!
    if (partnerId && romLvl > 0) {
      const pPts = getPoints(partnerId);
      if (pPts.honesty <= 2 || pPts.loyalty <= 2) {
        const chance = pPts.honesty === 0 ? 0.60 : (pPts.honesty === 1 ? 0.42 : 0.28);
        if (Math.random() < chance) {
          p.cooldowns.persEvent = 3;
          triggerSave();
          return launchPartnerSlipUpScene(partnerId, targetNextNodeId);
        }
      }
    }

    // 2) YOU have Low Honesty (0–2) and are secretly double-dating -> YOU slip up!
    const st = getStateObj();
    if (povId === 'lea' && st && st.dating && st.secretDating && myPts.honesty <= 2 && Math.random() < 0.45) {
      p.cooldowns.persEvent = 3;
      triggerSave();
      return launchPlayerSlipUpScene(st.dating, st.secretDating, targetNextNodeId);
    }

    // 3) For NON-LEA POVs (Torrence, Birkz, Weliem, Ylera, Iezen, Custom): Autonomous NPC (including Lea!) asks YOU out!
    if (povId !== 'lea' && !partnerId && romLvl >= 4 && Math.random() < 0.20) {
      const eligible = (boundApi && boundApi.getEligibleCrushIds)
        ? boundApi.getEligibleCrushIds(povId, { includeExtraBoys: false })
        : [];
      const boldAdmirer = eligible.find((npcId) => {
        const nPts = getPoints(npcId);
        const pairScore = (window.NatureGame && window.NatureGame.getPairScore) ? window.NatureGame.getPairScore(povId, npcId) : 30;
        return nPts.courage >= 7 && pairScore >= 46 && !(window.NatureGame.getPartnerOf && window.NatureGame.getPartnerOf(npcId));
      });
      if (boldAdmirer) {
        p.cooldowns.persEvent = 5;
        triggerSave();
        return launchNpcAutonomousAskOutScene(boldAdmirer, targetNextNodeId);
      }
    }

    return false;
  }

  // ==========================================================================
  // 6) ASK-OUT CHANCE & THOUGHT BUBBLE PERSONALITY MODIFIERS
  // ==========================================================================
  function getAskOutModifier(povId, targetId) {
    const myPts = getPoints(povId);
    const tPts = getPoints(targetId);
    let mod = 0;
    // Your Charm & Courage help; your low Honesty/Loyalty hurts trust!
    mod += Math.round((myPts.charm - 5) * 2.5);
    mod += Math.round((myPts.compassion - 5) * 1.5);
    if (myPts.honesty <= 2) mod -= 14;
    if (myPts.loyalty <= 2) mod -= 12;
    // Target's Courage/Compassion affects openness
    mod += Math.round((tPts.compassion - 5) * 1.2);
    return mod;
  }

  function getPersonalityThoughtOverride(povId, otherId, isDating) {
    const oPts = getPoints(otherId);
    const myPts = getPoints(povId);
    const povShort = getCharShortName(povId);
    if (isDating && (oPts.honesty <= 2 || oPts.loyalty <= 2)) {
      const fling = getPartnerSecretFling(otherId, povId);
      const sName = fling ? fling.shortName : 'someone else';
      return `“Okay, stay cool… just don’t accidentally bring up ${sName} in front of ${povShort}…” (🤥 Honesty ${oPts.honesty}/10)`;
    }
    if (oPts.compassion <= 1) {
      return `“Honestly? I don’t do warm and fuzzy—${povShort} can deal with it.” (❄️ Compassion ${oPts.compassion}/10)`;
    }
    if (myPts.honesty <= 2 && oPts.honesty >= 7) {
      return `“I want to trust ${povShort}, I really do… so why does it feel like they’re hiding things from me?”`;
    }
    return null;
  }

  function buildLlmPersonalityPrompt(povId, targetId, isDating) {
    const tPts = getPoints(targetId);
    const myPts = getPoints(povId);
    const tArch = getArchetype(targetId, tPts);
    const myShort = getCharShortName(povId);
    const parts = [
      `Your Personality Points (0-10): Compassion ${tPts.compassion}/10, Loyalty ${tPts.loyalty}/10, Honesty ${tPts.honesty}/10, Courage ${tPts.courage}/10, Charm ${tPts.charm}/10, Patience ${tPts.patience}/10 (Archetype: ${tArch.title}).`,
      `${myShort}'s Personality Points: Compassion ${myPts.compassion}/10, Loyalty ${myPts.loyalty}/10, Honesty ${myPts.honesty}/10.`,
    ];
    if (isDating && (tPts.honesty <= 2 || tPts.loyalty <= 2)) {
      const fling = getPartnerSecretFling(targetId, povId);
      if (fling) {
        parts.push(`CRITICAL: Because your Honesty is ${tPts.honesty}/10, you are secretly seeing ${fling.shortName} behind ${myShort}'s back! Act slightly guilty or nervous and accidentally slip up by mentioning ${fling.shortName}'s name before hurriedly covering it up!`);
      }
    }
    if (tPts.compassion <= 2) parts.push('Act noticeably cold, blunt, and unsympathetic.');
    else if (tPts.compassion >= 8) parts.push('Act genuinely warm, gentle, and deeply caring.');
    if (tPts.patience <= 2) parts.push('You have a very short temper—snap easily.');
    if (tPts.honesty >= 8) parts.push('You are brutally honest and never sugarcoat.');
    if (myPts.honesty <= 2) parts.push(`You suspect ${myShort} hasn't been completely truthful with you lately.`);
    return parts.join(' ');
  }

  // ==========================================================================
  // 7) SVG HEXAGONAL RADAR CHART GENERATOR
  // ==========================================================================
  function buildRadarSvg(pts, size = 210) {
    const cx = size / 2;
    const cy = size / 2;
    const maxR = size * 0.34;
    const levels = [2.5, 5, 7.5, 10];
    const angleFor = (i) => (-Math.PI / 2) + (i * (Math.PI * 2) / TRAITS.length);

    const ringPolys = levels.map((lvl) => {
      const r = (lvl / 10) * maxR;
      const coords = TRAITS.map((_, i) => {
        const a = angleFor(i);
        return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
      }).join(' ');
      return `<polygon points="${coords}" class="radar-ring"/>`;
    }).join('');

    const spokes = TRAITS.map((_, i) => {
      const a = angleFor(i);
      const x2 = (cx + maxR * Math.cos(a)).toFixed(1);
      const y2 = (cy + maxR * Math.sin(a)).toFixed(1);
      return `<line x1="${cx}" y1="${cy}" x2="${x2}" y2="${y2}" class="radar-spoke"/>`;
    }).join('');

    const dataPts = TRAITS.map((t, i) => {
      const v = clampPoint(pts[t.id] ?? 5);
      const r = Math.max(0.08, v / 10) * maxR;
      const a = angleFor(i);
      return {
        x: cx + r * Math.cos(a),
        y: cy + r * Math.sin(a),
        lx: cx + (maxR + 22) * Math.cos(a),
        ly: cy + (maxR + 22) * Math.sin(a),
        t,
        v,
      };
    });

    const dataPoly = dataPts.map((d) => `${d.x.toFixed(1)},${d.y.toFixed(1)}`).join(' ');
    const dots = dataPts.map((d) =>
      `<circle cx="${d.x.toFixed(1)}" cy="${d.y.toFixed(1)}" r="4" fill="${d.t.color}" stroke="#0f172a" stroke-width="1.5"><title>${d.t.label}: ${d.v}/10</title></circle>`
    ).join('');

    const labels = dataPts.map((d) =>
      `<text x="${d.lx.toFixed(1)}" y="${(d.ly + 4).toFixed(1)}" text-anchor="middle" class="radar-label">${d.t.icon} ${d.v}</text>`
    ).join('');

    return `
      <svg class="pers-radar-svg" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="Personality points radar chart">
        <defs>
          <linearGradient id="persRadarGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.48"/>
            <stop offset="50%" stop-color="#c084fc" stop-opacity="0.42"/>
            <stop offset="100%" stop-color="#f472b6" stop-opacity="0.48"/>
          </linearGradient>
        </defs>
        ${ringPolys}
        ${spokes}
        <polygon points="${dataPoly}" fill="url(#persRadarGrad)" stroke="#7dd3fc" stroke-width="2" class="radar-data-poly"/>
        ${dots}
        ${labels}
      </svg>
    `;
  }

  // ==========================================================================
  // 8) UI RENDERING: HUD BADGE, START PREVIEW, PERSONALITY STUDIO MODAL & CARDS
  // ==========================================================================
  function updateHudBadge() {
    const chip = document.getElementById('hud-personality-chip');
    if (!chip) return;
    const povId = getActivePovIdSafe();
    const pts = getPoints(povId);
    const arch = getArchetype(povId, pts);
    chip.innerHTML = `<span class="hud-pers-text">${escapeHtml(arch.title)}</span><span class="hud-pers-mini"> · Hon ${pts.honesty} · Com ${pts.compassion} · Loy ${pts.loyalty}</span>`;
    chip.title = `${getCharShortName(povId)}’s Personality — Click to open [P]`;
    renderStartPersonalityPreview();
  }

  function renderStartPersonalityPreview() {
    const box = document.getElementById('start-personality-preview');
    if (!box) return;
    const selectedId = (window.WardrobeSystem && window.WardrobeSystem.getSelectedChar)
      ? window.WardrobeSystem.getSelectedChar()
      : 'lea';
    const pts = getPoints(selectedId, null, selectedId);
    const arch = getArchetype(selectedId, pts);
    const shortName = getCharShortName(selectedId);
    const pillsHtml = TRAITS.map((t) => {
      const v = pts[t.id];
      const tier = getTraitTier(v);
      return `<span class="start-pers-pill tier-${tier}" style="--trait-color:${t.color}" title="${t.label}: ${v}/10 (${getTraitTierLabel(t.id, v)})">${t.icon} ${t.label.slice(0, 4)} <strong>${v}/10</strong></span>`;
    }).join('');
    box.innerHTML = `
      <div class="start-pers-head">
        <span class="start-pers-arch">${arch.icon} ${escapeHtml(arch.title)}</span>
        <button type="button" class="start-pers-npc-tag start-pers-open-btn" id="btn-start-open-pers" title="Open Personality Points &amp; NPCs Studio">Edit Traits</button>
      </div>
      <div class="start-pers-pills">${pillsHtml}</div>
    `;
    const openBtn = box.querySelector('#btn-start-open-pers');
    if (openBtn) {
      openBtn.addEventListener('click', () => openPersonalityModal('self'));
    }
  }

  function renderLoveCardPersonalityRow(charId, povId) {
    const pts = getPoints(charId);
    const isDating = getDatingPartnerOf(povId) === charId;
    const chips = ['compassion', 'loyalty', 'honesty'].map((tid) => {
      const t = TRAIT_MAP[tid];
      const v = pts[tid];
      const cls = v <= 2 ? 'is-low' : (v >= 8 ? 'is-high' : '');
      return `<span class="love-pers-chip ${cls}" style="--trait-color:${t.color}" title="${t.label}: ${v}/10 (${getTraitTierLabel(tid, v)})">${t.icon} ${t.label}: <strong>${v}/10</strong></span>`;
    }).join('');
    const warn = (isDating && (pts.honesty <= 2 || pts.loyalty <= 2))
      ? `<span class="love-pers-warn">⚠️ Slip-Up Risk!</span>`
      : '';
    return `
      <div class="love-pers-row">
        <span class="npc-role-pill">🤖 NPC</span>
        ${chips}
        ${warn}
      </div>
    `;
  }

  function renderPersonalityModal() {
    const modal = document.getElementById('personality-modal');
    if (!modal || !modal.open) return;

    const povId = getActivePovIdSafe();
    const povName = getCharFullName(povId);
    const povShort = getCharShortName(povId);
    const myPts = getPoints(povId);
    const myArch = getArchetype(povId, myPts);
    const povChar = (window.CHARACTERS && window.CHARACTERS[povId]) || { img: 'assets/lea_body.png' };

    const subEl = document.getElementById('pers-modal-subtitle');
    if (subEl) {
      subEl.textContent = `Playing as ★ ${povName} • Every other character in Nature is a live autonomous NPC`;
    }

    // Tab states
    modal.querySelectorAll('.pers-tab-btn').forEach((btn) => {
      const active = btn.dataset.ptab === activeStudioTab;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    modal.querySelectorAll('.pers-tab-panel').forEach((panel) => {
      const active = panel.dataset.ppanel === activeStudioTab;
      panel.classList.toggle('active', active);
      panel.hidden = !active;
    });

    if (activeStudioTab === 'self') {
      renderSelfPanel(povId, povName, povShort, povChar, myPts, myArch);
    } else if (activeStudioTab === 'npcs') {
      renderNpcsPanel(povId, povShort);
    } else if (activeStudioTab === 'feed') {
      renderFeedPanel(povId);
    }
  }

  function renderSelfPanel(povId, povName, povShort, povChar, pts, arch) {
    const container = document.getElementById('pers-panel-self');
    if (!container) return;

    const partnerId = getDatingPartnerOf(povId);
    const partnerPts = partnerId ? getPoints(partnerId) : null;
    const partnerSlipRisk = Boolean(partnerId && partnerPts && (partnerPts.honesty <= 2 || partnerPts.loyalty <= 2));

    const flagsHtml = arch.flags.map((f) =>
      `<span class="pers-flag-pill flag-${f.type}">${f.icon} ${escapeHtml(f.text)}</span>`
    ).join('');

    const barsHtml = TRAITS.map((t) => {
      const v = pts[t.id];
      const tier = getTraitTier(v);
      const tierLbl = getTraitTierLabel(t.id, v);
      const desc = getTraitTierDesc(t.id, v);
      const prog = getTraitProgress(povId, t.id);
      const segs = Array.from({ length: 10 }, (_, idx) =>
        `<span class="pers-seg ${idx < v ? 'filled' : ''}" style="--trait-color:${t.color}"></span>`
      ).join('');
      const progHint = v < 10
        ? (prog.needed <= 1
          ? `<div class="pers-trait-progress">Next positive action earns <strong>${prog.nextTarget}/10</strong> • Slips drop immediately</div>`
          : `<div class="pers-trait-progress">${prog.current > 0 ? `✦ Progress toward ${prog.nextTarget}/10: <strong>${prog.current}/${prog.needed}</strong>` : `Needs ${prog.needed} consistent actions for ${prog.nextTarget}/10 • Slips drop immediately`}</div>`)
        : `<div class="pers-trait-progress is-max">★ Maxed (10/10) — one careless slip can still drop it!</div>`;
      return `
        <div class="pers-trait-card tier-${tier}" style="--trait-color:${t.color};--trait-glow:${t.glow}">
          <div class="pers-trait-top">
            <span class="pers-trait-name">${t.icon} ${t.label}</span>
            <span class="pers-trait-tier">${escapeHtml(tierLbl)}</span>
            <output class="pers-trait-score" for="self-slider-${t.id}">${v}/10</output>
          </div>
          <div class="pers-seg-bar" aria-hidden="true">${segs}</div>
          ${progHint}
          <p class="pers-trait-desc">${escapeHtml(desc)}</p>
          <div class="pers-slider-row">
            <span class="pers-slider-label">Tune ${t.label}:</span>
            <input type="range" id="self-slider-${t.id}" class="pers-range-input" data-tune-char="${escapeHtml(povId)}" data-tune-trait="${t.id}" min="0" max="10" step="1" value="${v}" aria-label="${povShort} ${t.label} from 0 to 10">
          </div>
        </div>
      `;
    }).join('');

    const presetBtnsHtml = Object.entries(PRESETS).map(([k, pr]) =>
      `<button type="button" class="pers-preset-btn" data-preset-char="${escapeHtml(povId)}" data-preset-key="${k}">${pr.label}</button>`
    ).join('');

    const recentHistory = ensureState().history.filter((h) => h.charId === povId).slice(0, 5);
    const histHtml = recentHistory.length
      ? recentHistory.map((h) => {
          const m = TRAIT_MAP[h.trait];
          const sign = h.delta > 0 ? `+${h.delta}` : `${h.delta}`;
          return `<div class="pers-hist-item"><span>${m ? m.icon : '✦'} <strong>${m ? m.label : h.trait}</strong> ${sign} → ${h.nextVal}/10</span><em>${escapeHtml(h.reason || '')}</em></div>`;
        }).join('')
      : `<div class="pers-hist-empty">Pick honest, kind, loyal, bold, playful, or calm choices in the story to advance ${escapeHtml(povShort)}’s Personality Points live!</div>`;

    container.innerHTML = `
      <div class="pers-hero-card">
        <div class="pers-hero-left">
          <div class="pers-avatar-frame">
            <img src="${escapeHtml(getCharAvatarSrc(povId))}" alt="${escapeHtml(povName)}" class="pers-hero-img">
            <span class="you-role-pill">★ YOU (PLAYING)</span>
          </div>
          <div class="pers-hero-meta">
            <h3 class="pers-hero-name">${escapeHtml(povName)}</h3>
            <span class="pers-arch-badge ${arch.badgeClass}">${arch.icon} ${escapeHtml(arch.title)}</span>
            <p class="pers-hero-summary">${escapeHtml(arch.summary)}</p>
            <div class="pers-flags-wrap">${flagsHtml}</div>
          </div>
        </div>
        <div class="pers-hero-radar">
          ${buildRadarSvg(pts, 196)}
        </div>
      </div>

      ${partnerSlipRisk ? `
        <div class="pers-alert-banner">
          <div>
            <strong>⚠️ PARTNER ALERT: ${escapeHtml(getCharShortName(partnerId))} has ${partnerPts.honesty}/10 Honesty!</strong>
            <p>They are secretly hiding someone else and could slip up at any moment!</p>
          </div>
          <button type="button" class="arcade-btn primary pers-alert-btn" id="btn-pers-trigger-slipup">🤥 Confront Slip-Up Now</button>
        </div>
      ` : ''}

      <div class="pers-traits-grid">${barsHtml}</div>

      <div class="pers-tools-strip">
        <span class="pers-tools-label">QUICK PRESETS (${escapeHtml(povShort.toUpperCase())}):</span>
        <div class="pers-presets-row">
          ${presetBtnsHtml}
          <button type="button" class="pers-preset-btn reset" data-reset-char="${escapeHtml(povId)}">↺ Default (5/10)</button>
        </div>
      </div>

      <div class="pers-history-card">
        <h4>📈 RECENT PERSONALITY SHIFTS (${escapeHtml(povShort.toUpperCase())})</h4>
        <div class="pers-hist-list">${histHtml}</div>
      </div>
    `;

    wireTraitControls(container);
    const slipBtn = container.querySelector('#btn-pers-trigger-slipup');
    if (slipBtn && partnerId) {
      slipBtn.addEventListener('click', () => {
        const modal = document.getElementById('personality-modal');
        if (modal && modal.open) modal.close();
        launchPartnerSlipUpScene(partnerId);
      });
    }
  }

  function renderNpcsPanel(povId, povShort) {
    const container = document.getElementById('pers-panel-npcs');
    if (!container) return;

    const npcIds = getActiveNpcIds(povId);
    const partnerId = getDatingPartnerOf(povId);

    const cardsHtml = npcIds.map((npcId) => {
      const c = (window.CHARACTERS && window.CHARACTERS[npcId]) || CORE_FALLBACK_META[npcId];
      if (!c) return '';
      const pts = getPoints(npcId);
      const arch = getArchetype(npcId, pts);
      const compat = getCompatibility(povId, npcId);
      const activity = getNpcActivityText(npcId);
      const isPartner = partnerId === npcId;
      const slipRisk = isPartner && (pts.honesty <= 2 || pts.loyalty <= 2);
      const npcPartner = (window.NatureGame && window.NatureGame.getPartnerOf) ? window.NatureGame.getPartnerOf(npcId) : null;
      const isExpanded = expandedTunerNpcId === npcId;

      const miniBars = TRAITS.map((t) => {
        const v = pts[t.id];
        const tier = getTraitTier(v);
        return `
          <div class="npc-mini-stat tier-${tier}" style="--trait-color:${t.color}">
            <div class="npc-mini-head">
              <span>${t.icon} ${t.label}</span>
              <strong>${v}/10</strong>
            </div>
            <div class="npc-mini-track"><div class="npc-mini-fill" style="width:${v * 10}%"></div></div>
          </div>
        `;
      }).join('');

      const tunerHtml = isExpanded ? `
        <div class="npc-tuner-drawer">
          <div class="npc-tuner-grid">
            ${TRAITS.map((t) => `
              <label class="npc-tuner-field">
                <span>${t.icon} ${t.label}: <output for="npc-sl-${npcId}-${t.id}">${pts[t.id]}/10</output></span>
                <input type="range" id="npc-sl-${npcId}-${t.id}" class="pers-range-input" data-tune-char="${escapeHtml(npcId)}" data-tune-trait="${t.id}" min="0" max="10" step="1" value="${pts[t.id]}">
              </label>
            `).join('')}
          </div>
          <div class="pers-presets-row">
            ${Object.entries(PRESETS).map(([k, pr]) =>
              `<button type="button" class="pers-preset-btn" data-preset-char="${escapeHtml(npcId)}" data-preset-key="${k}">${pr.label}</button>`
            ).join('')}
            <button type="button" class="pers-preset-btn reset" data-reset-char="${escapeHtml(npcId)}">↺ Reset</button>
          </div>
        </div>
      ` : '';

      return `
        <article class="npc-pers-card ${isPartner ? 'is-partner' : ''} ${slipRisk ? 'is-slip-risk' : ''}">
          <div class="npc-card-top">
            <img src="${escapeHtml(getCharAvatarSrc(npcId))}" alt="${escapeHtml(c.name)}" class="npc-card-avatar">
            <div class="npc-card-head-info">
              <div class="npc-name-row">
                <h4>${escapeHtml(c.name)}</h4>
                <span class="npc-role-pill">🤖 NPC</span>
                ${isPartner ? `<span class="pers-partner-pill">♥ YOUR PARTNER</span>` : (npcPartner ? `<span class="pers-taken-pill">💞 Dating ${escapeHtml(npcPartner.shortName)}</span>` : '')}
              </div>
              <div class="npc-arch-row">
                <span class="pers-arch-badge sm ${arch.badgeClass}">${arch.icon} ${escapeHtml(arch.title)}</span>
                <span class="npc-compat-pill" title="${escapeHtml(compat.notes.join(' '))}">✦ ${compat.score}% ${escapeHtml(compat.label)}</span>
              </div>
              <div class="npc-activity-line">📍 ${escapeHtml(activity)}</div>
            </div>
          </div>

          ${slipRisk ? `
            <div class="npc-slip-warning">
              ⚠️ <strong>LOW HONESTY (${pts.honesty}/10)!</strong> ${escapeHtml(getCharShortName(npcId))} is secretly hiding someone else and will slip up in your scenes!
            </div>
          ` : ''}

          <div class="npc-mini-grid">${miniBars}</div>

          <div class="npc-card-actions">
            <button type="button" class="arcade-btn primary npc-act-btn" data-npc-interact="${escapeHtml(npcId)}">💬 Interact Now</button>
            ${slipRisk ? `<button type="button" class="arcade-btn secondary npc-act-btn danger" data-npc-slipup="${escapeHtml(npcId)}">🤥 Catch Slip-Up!</button>` : ''}
            <button type="button" class="arcade-btn secondary npc-act-btn" data-npc-toggle-tune="${escapeHtml(npcId)}">${isExpanded ? '▲ Hide Sliders' : '🎛 Tune 0–10'}</button>
          </div>
          ${tunerHtml}
        </article>
      `;
    }).join('');

    container.innerHTML = `
      <div class="npc-roster-intro">
        <p>Every character you are <strong>not playing as right now</strong> is simulated as an autonomous <strong>NPC</strong> with live 0–10 Personality Points. Switch POVs anytime—${escapeHtml(povShort)} will become an NPC while keeping their exact traits!</p>
      </div>
      <div class="npc-cards-list">${cardsHtml}</div>
    `;

    wireTraitControls(container);

    container.querySelectorAll('[data-npc-interact]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.npcInteract;
        const modal = document.getElementById('personality-modal');
        if (modal && modal.open) modal.close();
        if (window.ArcadeAudio) window.ArcadeAudio.click();
        ensureStageReadyForScene(() => launchPersonalityHangoutScene(id));
      });
    });

    container.querySelectorAll('[data-npc-slipup]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.npcSlipup;
        const modal = document.getElementById('personality-modal');
        if (modal && modal.open) modal.close();
        if (window.ArcadeAudio) window.ArcadeAudio.click();
        ensureStageReadyForScene(() => launchPartnerSlipUpScene(id));
      });
    });

    container.querySelectorAll('[data-npc-toggle-tune]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (window.ArcadeAudio) window.ArcadeAudio.click();
        const id = btn.dataset.npcToggleTune;
        expandedTunerNpcId = expandedTunerNpcId === id ? null : id;
        renderPersonalityModal();
      });
    });
  }

  function renderFeedPanel(povId) {
    const container = document.getElementById('pers-panel-feed');
    if (!container) return;

    const log = ensureState().npcWorldLog || [];
    const filtered = activeFeedFilter === 'all'
      ? log
      : log.filter((item) => item.kind === activeFeedFilter);

    const itemsHtml = filtered.length > 0
      ? filtered.slice(0, 24).map((item) => `
          <div class="pers-feed-item kind-${escapeHtml(item.kind || 'npc')}">
            <span class="pers-feed-icon">${item.icon || '✦'}</span>
            <div class="pers-feed-body">
              <div class="pers-feed-head">
                <strong>${escapeHtml(item.title)}</strong>
                <span class="pers-feed-meta">Ch ${item.chapter || 1}</span>
              </div>
              <p>${escapeHtml(item.text)}</p>
            </div>
          </div>
        `).join('')
      : `<div class="pers-hist-empty">No world events in this filter yet—keep playing or click <strong>⏩ Simulate NPC World Tick</strong> to watch non-played characters interact live!</div>`;

    container.innerHTML = `
      <div class="pers-feed-toolbar">
        <div class="pers-feed-filters" role="group" aria-label="Filter NPC feed">
          <button type="button" class="rel-filter-btn ${activeFeedFilter === 'all' ? 'active' : ''}" data-feed-filter="all">All</button>
          <button type="button" class="rel-filter-btn ${activeFeedFilter === 'drama' ? 'active' : ''}" data-feed-filter="drama">🔥 Drama &amp; Slip-Ups</button>
          <button type="button" class="rel-filter-btn ${activeFeedFilter === 'npc' ? 'active' : ''}" data-feed-filter="npc">🤖 NPC Life</button>
          <button type="button" class="rel-filter-btn ${activeFeedFilter === 'self' ? 'active' : ''}" data-feed-filter="self">★ Your Shifts</button>
        </div>
        <button type="button" class="arcade-btn primary pers-sim-btn" id="btn-pers-sim-tick">⏩ Simulate NPC World Tick</button>
      </div>
      <div class="pers-feed-list">${itemsHtml}</div>
    `;

    container.querySelectorAll('[data-feed-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (window.ArcadeAudio) window.ArcadeAudio.click();
        activeFeedFilter = btn.dataset.feedFilter || 'all';
        renderFeedPanel(povId);
      });
    });

    const simBtn = container.querySelector('#btn-pers-sim-tick');
    if (simBtn) {
      simBtn.addEventListener('click', () => {
        if (window.ArcadeAudio) window.ArcadeAudio.chime();
        tickNpcWorld(null, true);
        renderFeedPanel(povId);
      });
    }
  }

  function wireTraitControls(root) {
    root.querySelectorAll('.pers-range-input').forEach((slider) => {
      slider.addEventListener('input', () => {
        const charId = slider.dataset.tuneChar;
        const trait = slider.dataset.tuneTrait;
        const val = clampPoint(slider.value);
        setPoint(charId, trait, val, { reason: 'Tuned in Studio', silent: true, log: false });
        const out = root.querySelector(`output[for="${slider.id}"]`);
        if (out) out.textContent = `${val}/10`;
      });
      slider.addEventListener('change', () => {
        if (window.ArcadeAudio) window.ArcadeAudio.click();
        renderPersonalityModal();
        if (boundApi && boundApi.renderLoveChart) boundApi.renderLoveChart();
      });
    });

    root.querySelectorAll('[data-preset-char]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (window.ArcadeAudio) window.ArcadeAudio.chime();
        applyPreset(btn.dataset.presetChar, btn.dataset.presetKey);
        renderPersonalityModal();
        if (boundApi && boundApi.renderLoveChart) boundApi.renderLoveChart();
      });
    });

    root.querySelectorAll('[data-reset-char]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (window.ArcadeAudio) window.ArcadeAudio.click();
        resetProfile(btn.dataset.resetChar);
        renderPersonalityModal();
        if (boundApi && boundApi.renderLoveChart) boundApi.renderLoveChart();
      });
    });
  }

  function ensureStageReadyForScene(cb) {
    const titleOv = document.getElementById('title-overlay');
    if (titleOv && !titleOv.classList.contains('hidden')) {
      titleOv.classList.add('hidden');
      document.body.classList.remove('on-start-page');
    }
    if (window.ScriptLoader && window.ScriptLoader.ensureGameplayModules) {
      window.ScriptLoader.ensureGameplayModules().then(cb).catch(cb);
    } else {
      cb();
    }
  }

  function openPersonalityModal(initialTab = 'self') {
    const modal = document.getElementById('personality-modal');
    if (!modal) return;
    activeStudioTab = initialTab || 'self';
    if (window.ArcadeAudio) window.ArcadeAudio.click();
    if (!modal.open) modal.showModal();
    renderPersonalityModal();
    if (window.ScriptLoader && window.ScriptLoader.ensureGameplayModules) {
      window.ScriptLoader.ensureGameplayModules().then(() => {
        if (modal.open) renderPersonalityModal();
      }).catch(() => {});
    }
  }

  // Developer Cheat Panel personality sync
  function renderDevPersonalityControls(selectedCharId) {
    const host = document.getElementById('dev-personality-grid');
    if (!host || !selectedCharId) return;
    const pts = getPoints(selectedCharId);
    const shortName = getCharShortName(selectedCharId);
    host.innerHTML = `
      <div class="dev-pers-head">
        <span>✦ ${escapeHtml(shortName)}’s Personality Points (0–10)</span>
        <div class="dev-pers-quick">
          <button type="button" class="pers-preset-btn" id="btn-dev-pers-zero-hon">🤥 0 Honesty</button>
          <button type="button" class="pers-preset-btn" id="btn-dev-pers-max">🌟 10/10 All</button>
          <button type="button" class="pers-preset-btn" id="btn-dev-pers-slip">💥 Trigger Slip-Up</button>
        </div>
      </div>
      <div class="dev-pers-sliders">
        ${TRAITS.map((t) => `
          <label class="dev-pers-field">
            <span>${t.icon} ${t.label}: <output for="dev-pers-${t.id}">${pts[t.id]}/10</output></span>
            <input type="range" id="dev-pers-${t.id}" class="pers-range-input" data-dev-trait="${t.id}" min="0" max="10" step="1" value="${pts[t.id]}">
          </label>
        `).join('')}
      </div>
    `;
    host.querySelectorAll('[data-dev-trait]').forEach((sl) => {
      sl.addEventListener('input', () => {
        const val = clampPoint(sl.value);
        setPoint(selectedCharId, sl.dataset.devTrait, val, { reason: 'Dev Cheat', silent: true, log: false });
        const out = host.querySelector(`output[for="${sl.id}"]`);
        if (out) out.textContent = `${val}/10`;
      });
    });
    const zBtn = host.querySelector('#btn-dev-pers-zero-hon');
    if (zBtn) {
      zBtn.addEventListener('click', () => {
        applyPreset(selectedCharId, 'dishonest');
        renderDevPersonalityControls(selectedCharId);
        if (boundApi && boundApi.renderLoveChart) boundApi.renderLoveChart();
      });
    }
    const maxBtn = host.querySelector('#btn-dev-pers-max');
    if (maxBtn) {
      maxBtn.addEventListener('click', () => {
        applyPreset(selectedCharId, 'golden');
        renderDevPersonalityControls(selectedCharId);
        if (boundApi && boundApi.renderLoveChart) boundApi.renderLoveChart();
      });
    }
    const slipBtn = host.querySelector('#btn-dev-pers-slip');
    if (slipBtn) {
      slipBtn.addEventListener('click', () => {
        const devModal = document.getElementById('dev-modal');
        if (devModal && devModal.open) devModal.close();
        setPoint(selectedCharId, 'honesty', 0, { reason: 'Dev Slip-Up Test', silent: true, log: false });
        launchPartnerSlipUpScene(selectedCharId);
      });
    }
  }

  function wireModalChrome() {
    const modal = document.getElementById('personality-modal');
    const btnClose = document.getElementById('btn-close-personality');
    const btnDeck = document.getElementById('btn-personality-hub');
    const hudChip = document.getElementById('hud-personality-chip');

    if (btnDeck) btnDeck.addEventListener('click', () => openPersonalityModal('self'));
    if (hudChip) hudChip.addEventListener('click', () => openPersonalityModal('self'));
    if (btnClose && modal) btnClose.addEventListener('click', () => modal.close());
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.close();
      });
      modal.querySelectorAll('.pers-tab-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (window.ArcadeAudio) window.ArcadeAudio.click();
          activeStudioTab = btn.dataset.ptab || 'self';
          renderPersonalityModal();
        });
      });
    }

    // Wire Custom Character Creator vibe -> starting trait sliders
    const vibeSel = document.getElementById('dev-cc-vibe');
    const syncCcTraits = () => {
      const vibe = (vibeSel && vibeSel.value) || 'bold';
      const prof = VIBE_PROFILES[vibe] || VIBE_PROFILES.bold;
      for (const t of TRAIT_IDS) {
        const sl = document.getElementById(`cc-trait-${t}`);
        const out = document.getElementById(`cc-trait-out-${t}`);
        if (sl) sl.value = String(prof[t]);
        if (out) out.textContent = `${prof[t]}/10`;
      }
    };
    if (vibeSel) {
      vibeSel.addEventListener('change', syncCcTraits);
      syncCcTraits();
    }
    for (const t of TRAIT_IDS) {
      const sl = document.getElementById(`cc-trait-${t}`);
      const out = document.getElementById(`cc-trait-out-${t}`);
      if (sl && out) {
        sl.addEventListener('input', () => { out.textContent = `${sl.value}/10`; });
      }
    }
  }

  function readCustomCreatorTraits() {
    const out = {};
    let found = false;
    for (const t of TRAIT_IDS) {
      const sl = document.getElementById(`cc-trait-${t}`);
      if (sl) {
        out[t] = clampPoint(sl.value);
        found = true;
      }
    }
    return found ? out : null;
  }

  function resetRuntimeCache() {
    lastBeatPick = {};
    lastFreeTextByChar = {};
    expandedTunerNpcId = null;
    activeStudioTab = 'self';
    activeFeedFilter = 'all';
    const modal = document.getElementById('personality-modal');
    if (modal && modal.open) modal.close();
    updateHudBadge();
  }

  function bindEngine(opts) {
    boundGetState = opts.getState;
    boundSaveState = opts.saveState;
    boundApi = opts.api || {};
    wireModalChrome();
    updateHudBadge();
  }

  window.PersonalitySystem = {
    TRAITS,
    TRAIT_MAP,
    TRAIT_IDS,
    BASE_PROFILES,
    VIBE_PROFILES,
    PRESETS,
    bindEngine,
    resetRuntimeCache,
    ensureState,
    getPoints,
    getStepsNeededToGain,
    getTraitProgress,
    setPoint,
    adjustPoints,
    resetProfile,
    applyPreset,
    getTraitTier,
    getTraitTierLabel,
    getArchetype,
    getCompatibility,
    getActiveNpcIds,
    isNpc,
    getPartnerSecretFling,
    injectPersonalityStoryBeats,
    getScenePersonalityChoices,
    launchPartnerSlipUpScene,
    launchPlayerSlipUpScene,
    launchLoyalFriendTipOffScene,
    launchPersonalityHangoutScene,
    launchNpcAutonomousAskOutScene,
    analyzeStoryChoice,
    analyzeFreeTextInteraction,
    tickNpcWorld,
    maybeTriggerOrganicPersonalityScene,
    getAskOutModifier,
    getPersonalityThoughtOverride,
    buildLlmPersonalityPrompt,
    renderLoveCardPersonalityRow,
    renderStartPersonalityPreview,
    renderDevPersonalityControls,
    renderPersonalityModal,
    openPersonalityModal,
    updateHudBadge,
    readCustomCreatorTraits,
    addWorldLog,
  };
})();
