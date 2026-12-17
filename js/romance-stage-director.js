// ============================================================================
// Nature: The Opal's Awakening — Stop-Motion Romance Scene Player
// Plays multi-frame hand-drawn pixel-art stop-motion sequences on #stage-bg
// (and cleanly falls back to style-locked single-frame kiss CGs until each
// couple/tier/location's multi-frame stop-motion sequence is generated).
// ============================================================================
(() => {
  let activeTimer = null;
  let isStopMotionActive = false;
  let cachedViewport = null;
  let cachedStageBg = null;
  let cachedContainer = null;
  const preloadedFrames = new Set();

  function getRefs() {
    if (!cachedViewport) cachedViewport = document.getElementById('stage-viewport');
    if (!cachedStageBg) cachedStageBg = document.getElementById('stage-bg');
    if (!cachedContainer) cachedContainer = document.getElementById('stage-characters');
    return { viewport: cachedViewport, stageBg: cachedStageBg, container: cachedContainer };
  }

  // Multi-frame stop-motion sequences (ONLY 100% visually consistent frame-chained sequences!)
  const STOPMOTION_SEQUENCES = {
    'lea|torrence:eyeroll': [
      'assets/stopmotion/lea_torrence_eyeroll_f1.png',
      'assets/stopmotion/lea_torrence_eyeroll_f2.png',
      'assets/stopmotion/lea_torrence_eyeroll_f3.png?v=chain1',
    ],
    'lea|torrence:snog': [
      'assets/stopmotion/lea_torrence_eyeroll_f1.png',
      'assets/stopmotion/lea_torrence_eyeroll_f2.png',
      'assets/stopmotion/lea_torrence_eyeroll_f3.png?v=chain1',
    ],
    'lea|torrence:sweet': [
      'assets/stopmotion/lea_torrence_sweet_f1.png',
      'assets/stopmotion/lea_torrence_sweet_f2.png',
      'assets/stopmotion/lea_torrence_sweet_f3.png?v=chain1',
    ],
    'lea|torrence:tender': [
      'assets/stopmotion/lea_torrence_sweet_f1.png',
      'assets/stopmotion/lea_torrence_sweet_f2.png',
      'assets/stopmotion/lea_torrence_sweet_f3.png?v=chain1',
    ],
    'birkz|lea:snog': [
      'assets/stopmotion/lea_birkz_snog_f1.png',
      'assets/stopmotion/lea_birkz_snog_f2.png',
      'assets/stopmotion/lea_birkz_snog_f3.png',
    ],
    'birkz|lea:eyeroll': [
      'assets/stopmotion/lea_birkz_eyeroll_f1.png',
      'assets/stopmotion/lea_birkz_eyeroll_f2.png',
      'assets/stopmotion/lea_birkz_eyeroll_f3.png',
    ],
    'birkz|lea:sweet': [
      'assets/stopmotion/lea_birkz_sweet_f1.png',
      'assets/stopmotion/lea_birkz_sweet_f2.png?v=chain1',
      'assets/stopmotion/lea_birkz_sweet_f3.png?v=chain1',
    ],
    'birkz|lea:tender': [
      'assets/stopmotion/lea_birkz_sweet_f1.png',
      'assets/stopmotion/lea_birkz_sweet_f2.png?v=chain1',
      'assets/stopmotion/lea_birkz_sweet_f3.png?v=chain1',
    ],
    'lea|weliem:snog': [
      'assets/stopmotion/lea_weliem_snog_f1.png',
      'assets/stopmotion/lea_weliem_snog_f2.png',
      'assets/stopmotion/lea_weliem_snog_f3.png',
    ],
    'lea|weliem:eyeroll': [
      'assets/stopmotion/lea_weliem_snog_f1.png',
      'assets/stopmotion/lea_weliem_snog_f2.png',
      'assets/stopmotion/lea_weliem_snog_f3.png',
    ],
    'lea|weliem:sweet': [
      'assets/stopmotion/lea_weliem_sweet_f1.png',
      'assets/stopmotion/lea_weliem_sweet_f2.png?v=chain1',
      'assets/stopmotion/lea_weliem_sweet_f3.png?v=chain1',
    ],
    'lea|weliem:tender': [
      'assets/stopmotion/lea_weliem_sweet_f1.png',
      'assets/stopmotion/lea_weliem_sweet_f2.png?v=chain1',
      'assets/stopmotion/lea_weliem_sweet_f3.png?v=chain1',
    ],
    'birkz|ylera': [
      'assets/stopmotion/birkz_ylera_kiss_f1.png',
      'assets/stopmotion/birkz_ylera_kiss_f2.png?v=chain2',
      'assets/stopmotion/birkz_ylera_kiss_f3.png',
    ],
    'weliem|ylera': [
      'assets/stopmotion/weliem_ylera_kiss_f1.png',
      'assets/stopmotion/weliem_ylera_kiss_f2.png',
      'assets/stopmotion/weliem_ylera_kiss_f3.png',
    ],
  };

  // Style-locked single-frame hand-drawn kiss scenes
  const SINGLE_KISS_SCENES = {
    'birkz|lea': 'assets/scene_ch6_birkz_hug.png?v=style2',
    'lea|torrence': 'assets/scene_ch6_torrence_promise.png?v=style2',
    'lea|weliem': 'assets/scene_ch6_weliem_oath.png?v=style2',
    'iezen|torrence': 'assets/scene_pov_torrence_iezen.png?v=style2',
    'birkz|ylera': 'assets/scene_pov_birkz_ylera.png?v=style2',
  };

  function computeRomanceTier(opts = {}) {
    const romLvl = typeof opts.romLvl === 'number' ? opts.romLvl : 6;
    const action = String(opts.action || 'kiss').toLowerCase();
    const coupleStyle = String(opts.coupleStyle || '');
    const isDating = Boolean(opts.isDating);

    if (
      action === 'dip_kiss' ||
      action === 'swoon' ||
      action === 'eyeroll' ||
      (action === 'snog' && romLvl >= 9) ||
      (coupleStyle === 'loud_proud' && /kiss|snog/.test(action)) ||
      (romLvl >= 10 && /kiss|snog|long_kiss/.test(action))
    ) {
      return { tier: 4, key: 'eyeroll', badge: '💘 EYE-ROLL-WORTHY ROMANCE' };
    }
    if (
      action === 'snog' ||
      action === 'long_kiss' ||
      (romLvl >= 7 && /kiss/.test(action)) ||
      (isDating && romLvl >= 6 && /kiss/.test(action))
    ) {
      return { tier: 3, key: 'snog', badge: '🔥 EMBRACED SNOGGING' };
    }
    if (
      action === 'lip_peck' ||
      action === 'hug' ||
      action === 'dance' ||
      (romLvl >= 4 && /kiss/.test(action))
    ) {
      return { tier: 2, key: 'tender', badge: '♥ SWEET KISS' };
    }
    return { tier: 1, key: 'sweet', badge: '♥ LIGHT PECK' };
  }

  function clear() {
    isStopMotionActive = false;
    if (activeTimer) {
      clearInterval(activeTimer);
      activeTimer = null;
    }
    const { viewport } = getRefs();
    if (viewport && viewport.classList.contains('rom-scene-active')) {
      viewport.classList.remove(
        'rom-scene-active',
        'rom-tier-sweet',
        'rom-tier-tender',
        'rom-tier-snog',
        'rom-tier-eyeroll'
      );
    }
  }

  function playStopMotion(frames, frameMs = 550) {
    const { stageBg, container } = getRefs();
    if (!stageBg || !Array.isArray(frames) || frames.length === 0) return false;

    clear();
    isStopMotionActive = true;
    if (container) container.replaceChildren();

    for (let i = 0; i < frames.length; i++) {
      const src = frames[i];
      if (!preloadedFrames.has(src)) {
        preloadedFrames.add(src);
        const img = new Image();
        img.decoding = 'async';
        img.src = src;
      }
    }

    let idx = 0;
    if (stageBg.getAttribute('src') !== frames[0]) {
      stageBg.src = frames[0];
    }
    if (frames.length > 1) {
      activeTimer = setInterval(() => {
        idx = (idx + 1) % frames.length;
        stageBg.src = frames[idx];
      }, frameMs);
    }
    return true;
  }

  function play(opts = {}) {
    const {
      povId = 'lea',
      targetId,
      action = 'kiss',
      romLvl = 6,
      isDating = false,
      coupleStyle = '',
    } = opts;

    if (!targetId || targetId === povId) return false;
    const isKissAction = /kiss|peck|snog|dip|swoon/.test(String(action || '').toLowerCase());
    if (!isKissAction) return false;

    const pairKey = [povId, targetId].sort().join('|');
    const tierSpec = computeRomanceTier({ romLvl, action, coupleStyle, isDating });

    const seq =
      STOPMOTION_SEQUENCES[`${pairKey}:${tierSpec.key}`] ||
      STOPMOTION_SEQUENCES[pairKey];
    if (seq && seq.length > 0) {
      return playStopMotion(seq, tierSpec.tier >= 3 ? 480 : 600);
    }

    const single = SINGLE_KISS_SCENES[pairKey];
    if (single) {
      return playStopMotion([single], 600);
    }

    return false;
  }

  window.RomanceStageDirector = {
    play,
    playStopMotion,
    clear,
    isActive: () => isStopMotionActive,
    computeRomanceTier,
    STOPMOTION_SEQUENCES,
  };
})();
