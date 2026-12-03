// Character Sampler & Pixel-Art Wardrobe Dress-Up Studio
// Supports all 6 playable characters: Lea, Weliem, Birkz, Ylera, Torrence, Iezen
// Plus layered crisp pixel-art capes, tunics, dresses, jerkins, cuffed shirts, boots, heels & accessories!

(() => {
  const STORAGE_KEY = 'nature_wardrobe_v1';

  const PLAYABLE_CHARS = [
    { id: 'lea', name: 'Lea Tersen', short: 'Lea', power: 'Bubbling • Water • Opal', img: 'assets/lea_body.png', isLeaRig: true, blurb: 'Opalescent mood hair & unprecedented 1000 score.' },
    { id: 'weliem', name: 'Weliem Hungha', short: 'Weliem', power: 'Darkness • Speed', img: 'assets/weliem.png', blurb: 'Fastest runner at Linnet on a mission against the Techies.' },
    { id: 'birkz', name: 'Birkz Boston', short: 'Birkz', power: 'Gravity', img: 'assets/birkz.png', blurb: 'Warm, funny, and fiercely loyal with Gravity magic.' },
    { id: 'ylera', name: 'Ylera Ioe', short: 'Ylera', power: 'Mist', img: 'assets/ylera.png', blurb: 'Bubbly Mist-weaver, master baker & unstoppable matchmaker.' },
    { id: 'torrence', name: 'Torrence Ioe', short: 'Torrence', power: 'Wind • Tidal', img: 'assets/torrence.png', blurb: 'Charming Tidal student with silver-and-blue wind energy.' },
    { id: 'iezen', name: 'Iezen Kushinatura', short: 'Iezen', power: 'Rain', img: 'assets/iezen.png', blurb: 'Bold Rain manipulator with serious Linnet ambition.' },
  ];

  const CAPES = [
    { id: 'none', label: 'No Cape' },
    { id: 'forest_cape', label: 'Forest Cape' },
    { id: 'starry_cloak', label: 'Starry Mist Cloak' },
    { id: 'royal_cape', label: 'Royal Gold Cape' },
    { id: 'shadow_hood', label: 'Shadow Cloak' },
    { id: 'petal_mantle', label: 'Petal Mantle' },
  ];

  const TOPS = [
    { id: 'default', label: 'Canon Outfit' },
    { id: 'cuffed_shirt', label: 'Cuffed Shirt' },
    { id: 'linnet_tunic', label: 'Linnet Tunic' },
    { id: 'leather_jerkin', label: 'Leather Jerkin' },
    { id: 'nature_dress', label: 'Flowing Dress' },
    { id: 'petal_gown', label: 'Petal Gown' },
    { id: 'explorer_vest', label: 'Explorer Vest' },
  ];

  const SHOES = [
    { id: 'default', label: 'Canon Shoes' },
    { id: 'tall_boots', label: 'Tall Boots' },
    { id: 'ankle_boots', label: 'Lace-Up Boots' },
    { id: 'sparkle_heels', label: 'Sparkling Heels' },
    { id: 'mist_slippers', label: 'Mist Slippers' },
  ];

  const ACCESSORIES = [
    { id: 'none', label: 'None' },
    { id: 'opal_pendant', label: 'Opal Pendant' },
    { id: 'petal_necklace', label: 'Petal Necklace' },
    { id: 'gold_sash', label: 'Golden Sash' },
    { id: 'flower_crown', label: 'Flower Crown' },
  ];

  const PALETTES = [
    { id: 'emerald', label: 'Forest Emerald', main: '#16a34a', shade: '#14532d', accent: '#fde047', light: '#86efac' },
    { id: 'sky', label: 'Sky Silver', main: '#0284c7', shade: '#0c4a6e', accent: '#e0f2fe', light: '#7dd3fc' },
    { id: 'violet', label: 'Twilight Violet', main: '#7c3aed', shade: '#3b0764', accent: '#f5d0fe', light: '#c4b5fd' },
    { id: 'rose', label: 'Rose Petal', main: '#e11d48', shade: '#881337', accent: '#fde68a', light: '#fda4af' },
    { id: 'gold', label: 'Sunburst Gold', main: '#d97706', shade: '#78350f', accent: '#fef08a', light: '#fcd34d' },
    { id: 'shadow', label: 'Midnight Shadow', main: '#334155', shade: '#0f172a', accent: '#38bdf8', light: '#94a3b8' },
    { id: 'teal', label: 'Ocean Teal', main: '#0d9488', shade: '#134e4a', accent: '#99f6e4', light: '#5eead4' },
    { id: 'copper', label: 'Autumn Copper', main: '#b45309', shade: '#451a03', accent: '#fed7aa', light: '#fb923c' },
  ];

  function defaultOutfit() {
    return {
      cape: 'none',
      top: 'default',
      shoes: 'default',
      accessory: 'none',
      palette: 'emerald',
    };
  }

  function loadSaved() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { charId: 'lea', outfit: defaultOutfit(), customized: false };
      const parsed = JSON.parse(raw);
      return {
        charId: PLAYABLE_CHARS.some((c) => c.id === parsed.charId) ? parsed.charId : 'lea',
        outfit: { ...defaultOutfit(), ...(parsed.outfit || {}) },
        customized: Boolean(parsed.customized),
      };
    } catch (_) {
      return { charId: 'lea', outfit: defaultOutfit(), customized: false };
    }
  }

  let data = loadSaved();
  let confirmCallback = null;

  function saveData() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (_) {}
  }

  function getPalette(id) {
    return PALETTES.find((p) => p.id === id) || PALETTES[0];
  }

  function getCharMeta(id) {
    return PLAYABLE_CHARS.find((c) => c.id === id) || PLAYABLE_CHARS[0];
  }

  const PALETTE_FILTERS = {
    emerald: 'none',
    sky: 'hue-rotate(62deg) saturate(1.15) brightness(1.08)',
    violet: 'hue-rotate(132deg) saturate(1.1) brightness(1.0)',
    rose: 'hue-rotate(202deg) saturate(1.2) brightness(1.04)',
    gold: 'hue-rotate(-96deg) saturate(1.3) brightness(1.16)',
    shadow: 'hue-rotate(70deg) saturate(0.28) brightness(0.68)',
    teal: 'hue-rotate(30deg) saturate(1.08) brightness(1.02)',
    copper: 'hue-rotate(-116deg) saturate(1.18) brightness(0.92)',
  };

  function getPaletteFilter(paletteId) {
    return PALETTE_FILTERS[paletteId] || 'none';
  }

  function isPaperDollNeeded(outfit) {
    if (!outfit) return false;
    return outfit.cape !== 'none' || outfit.top !== 'default' || outfit.shoes !== 'default';
  }

  function getBaseImg(charId, outfit) {
    const meta = getCharMeta(charId);
    if (isPaperDollNeeded(outfit)) {
      return `assets/wardrobe/base_${meta.id}.png`;
    }
    return meta.img;
  }

  function buildLayerImg(src, filterCss, cls = '') {
    const style = filterCss && filterCss !== 'none' ? ` style="filter:${filterCss}"` : '';
    return `<img class="wardrobe-layer-img ${cls}" src="${src}" alt=""${style}>`;
  }

  // Back layer (rendered BEHIND base body): capes & cloaks
  function buildBackLayerHtml(outfit) {
    if (!outfit || !outfit.cape || outfit.cape === 'none') return '';
    const filter = getPaletteFilter(outfit.palette);
    return buildLayerImg(`assets/wardrobe/cape_${outfit.cape}.png`, filter, 'wardrobe-cape-img');
  }

  // Front layers (rendered IN FRONT of base body): shoes -> top/dress/jerkin -> accessory
  function buildFrontLayerHtml(outfit) {
    if (!outfit) return '';
    const filter = getPaletteFilter(outfit.palette);
    const parts = [];
    if (outfit.shoes && outfit.shoes !== 'default') {
      parts.push(buildLayerImg(`assets/wardrobe/shoes_${outfit.shoes}.png`, filter, 'wardrobe-shoes-img'));
    }
    if (outfit.top && outfit.top !== 'default') {
      parts.push(buildLayerImg(`assets/wardrobe/top_${outfit.top}.png`, filter, 'wardrobe-top-img'));
    }
    if (outfit.accessory && outfit.accessory !== 'none') {
      // Keep canonical jewel/petal/gold/flower colors crisp without hue-shifting
      parts.push(buildLayerImg(`assets/wardrobe/acc_${outfit.accessory}.png`, 'none', 'wardrobe-acc-img'));
    }
    return parts.join('');
  }

  // Legacy alias kept for compatibility
  function buildOutfitSvg(outfit) {
    return buildFrontLayerHtml(outfit);
  }

  function ensureBackLayerEl(stageEl) {
    if (!stageEl) return null;
    let backEl = stageEl.querySelector('.outfit-back-layer');
    if (!backEl) {
      backEl = document.createElement('div');
      backEl.className = 'outfit-back-layer';
      backEl.setAttribute('aria-hidden', 'true');
      stageEl.insertBefore(backEl, stageEl.firstChild);
    }
    return backEl;
  }

  function applyPreviewToRig(leaRigEl, otherSpriteEl, overlayEl) {
    const charMeta = getCharMeta(data.charId);
    const stageEl = overlayEl ? overlayEl.parentElement : (leaRigEl ? leaRigEl.parentElement : null);
    const backEl = ensureBackLayerEl(stageEl);
    const baseSrc = getBaseImg(charMeta.id, data.outfit);

    if (charMeta.isLeaRig) {
      if (leaRigEl) {
        leaRigEl.classList.remove('hidden');
        const bodyImg = leaRigEl.querySelector('.lea-body-img');
        if (bodyImg && bodyImg.getAttribute('src') !== baseSrc) {
          bodyImg.src = baseSrc;
        }
      }
      if (otherSpriteEl) otherSpriteEl.classList.add('hidden');
    } else {
      if (leaRigEl) leaRigEl.classList.add('hidden');
      if (otherSpriteEl) {
        otherSpriteEl.src = baseSrc;
        otherSpriteEl.alt = charMeta.name;
        otherSpriteEl.classList.remove('hidden');
      }
    }
    if (backEl) {
      backEl.innerHTML = buildBackLayerHtml(data.outfit);
    }
    if (overlayEl) {
      overlayEl.innerHTML = buildFrontLayerHtml(data.outfit);
    }
  }

  function renderTitleSampler() {
    const grid = document.getElementById('char-sampler-grid');
    const metaEl = document.getElementById('char-sampler-meta');
    const leaRig = document.getElementById('title-lea-rig');
    const otherImg = document.getElementById('title-other-sprite');
    const overlay = document.getElementById('title-outfit-overlay');
    if (!grid) return;

    grid.innerHTML = '';
    for (const c of PLAYABLE_CHARS) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `sampler-char-btn${data.charId === c.id ? ' active' : ''}`;
      btn.setAttribute('role', 'radio');
      btn.setAttribute('aria-checked', String(data.charId === c.id));
      btn.innerHTML = `<img src="${c.img}" alt="" class="sampler-char-thumb"><span>${c.short}</span>`;
      btn.addEventListener('click', () => {
        if (window.ArcadeAudio) window.ArcadeAudio.click();
        data.charId = c.id;
        saveData();
        renderTitleSampler();
        renderWardrobeModal();
        notifyEngine();
      });
      grid.appendChild(btn);
    }

    const active = getCharMeta(data.charId);
    if (metaEl) metaEl.textContent = `${active.name} • ${active.power}`;
    const btnStart = document.getElementById('btn-new-game');
    if (btnStart) {
      btnStart.textContent = active.id === 'lea'
        ? '▶ CHAPTER 1 (LEA)'
        : `▶ PLAY ${active.short.toUpperCase()}’S STORY`;
    }
    applyPreviewToRig(leaRig, otherImg, overlay);
  }

  function renderPillGroup(containerId, items, key) {
    const el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML = '';
    for (const item of items) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `wardrobe-pill${data.outfit[key] === item.id ? ' active' : ''}`;
      btn.textContent = item.label;
      btn.addEventListener('click', () => {
        if (window.ArcadeAudio) window.ArcadeAudio.click();
        data.outfit[key] = item.id;
        data.customized = true;
        saveData();
        renderWardrobeModal();
        renderTitleSampler();
        notifyEngine();
      });
      el.appendChild(btn);
    }
  }

  function renderWardrobeModal() {
    const strip = document.getElementById('wardrobe-char-strip');
    if (strip) {
      strip.innerHTML = '';
      for (const c of PLAYABLE_CHARS) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `wardrobe-char-chip${data.charId === c.id ? ' active' : ''}`;
        btn.innerHTML = `<img src="${c.img}" alt=""><span>${c.short}</span>`;
        btn.addEventListener('click', () => {
          if (window.ArcadeAudio) window.ArcadeAudio.click();
          data.charId = c.id;
          saveData();
          renderWardrobeModal();
          renderTitleSampler();
          notifyEngine();
        });
        strip.appendChild(btn);
      }
    }

    const active = getCharMeta(data.charId);
    const nameEl = document.getElementById('wardrobe-char-name');
    const powerEl = document.getElementById('wardrobe-char-power');
    if (nameEl) nameEl.textContent = active.name;
    if (powerEl) powerEl.textContent = active.power;

    applyPreviewToRig(
      document.getElementById('wardrobe-lea-rig'),
      document.getElementById('wardrobe-other-sprite'),
      document.getElementById('wardrobe-outfit-overlay')
    );

    renderPillGroup('wardrobe-capes', CAPES, 'cape');
    renderPillGroup('wardrobe-tops', TOPS, 'top');
    renderPillGroup('wardrobe-shoes', SHOES, 'shoes');
    renderPillGroup('wardrobe-accessories', ACCESSORIES, 'accessory');

    const palRow = document.getElementById('wardrobe-palettes');
    if (palRow) {
      palRow.innerHTML = '';
      for (const p of PALETTES) {
        const sw = document.createElement('button');
        sw.type = 'button';
        sw.className = `wardrobe-swatch${data.outfit.palette === p.id ? ' active' : ''}`;
        sw.style.background = `linear-gradient(135deg, ${p.main} 55%, ${p.accent} 100%)`;
        sw.title = p.label;
        sw.setAttribute('aria-label', p.label);
        sw.addEventListener('click', () => {
          if (window.ArcadeAudio) window.ArcadeAudio.click();
          data.outfit.palette = p.id;
          data.customized = true;
          saveData();
          renderWardrobeModal();
          renderTitleSampler();
          notifyEngine();
        });
        palRow.appendChild(sw);
      }
    }

    const confirmBtn = document.getElementById('btn-wardrobe-confirm');
    if (confirmBtn) {
      confirmBtn.textContent = confirmCallback
        ? `▶ START ADVENTURE AS ${active.short.toUpperCase()}`
        : `✓ SAVE ${active.short.toUpperCase()}’S OUTFIT`;
    }
  }

  function notifyEngine() {
    if (window.NatureGame && typeof window.NatureGame.onWardrobeUpdated === 'function') {
      window.NatureGame.onWardrobeUpdated(data.charId, data.outfit);
    }
  }

  function openStudio(onConfirm = null) {
    confirmCallback = typeof onConfirm === 'function' ? onConfirm : null;
    renderWardrobeModal();
    const modal = document.getElementById('wardrobe-modal');
    if (modal && !modal.open) modal.showModal();
  }

  function initEvents() {
    const modal = document.getElementById('wardrobe-modal');
    const btnTitle = document.getElementById('btn-open-wardrobe-title');
    const btnDeck = document.getElementById('btn-wardrobe');
    const btnClose = document.getElementById('btn-close-wardrobe');
    const btnRand = document.getElementById('btn-wardrobe-random');
    const btnReset = document.getElementById('btn-wardrobe-reset');
    const btnConfirm = document.getElementById('btn-wardrobe-confirm');

    if (btnTitle) {
      btnTitle.addEventListener('click', () => {
        if (window.ArcadeAudio) window.ArcadeAudio.click();
        openStudio(() => {
          const startBtn = document.getElementById('btn-new-game');
          if (startBtn) startBtn.click();
        });
      });
    }
    if (btnDeck) {
      btnDeck.addEventListener('click', () => {
        if (window.ArcadeAudio) window.ArcadeAudio.click();
        openStudio(null);
      });
    }
    if (btnClose && modal) {
      btnClose.addEventListener('click', () => modal.close());
    }
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.close();
      });
    }
    if (btnRand) {
      btnRand.addEventListener('click', () => {
        if (window.ArcadeAudio) window.ArcadeAudio.chime();
        const pick = (arr) => arr[Math.floor(Math.random() * arr.length)].id;
        data.outfit = {
          cape: pick(CAPES),
          top: pick(TOPS.filter((t) => t.id !== 'default')),
          shoes: pick(SHOES.filter((s) => s.id !== 'default')),
          accessory: pick(ACCESSORIES),
          palette: pick(PALETTES),
        };
        data.customized = true;
        saveData();
        renderWardrobeModal();
        renderTitleSampler();
        notifyEngine();
      });
    }
    if (btnReset) {
      btnReset.addEventListener('click', () => {
        if (window.ArcadeAudio) window.ArcadeAudio.click();
        data.outfit = defaultOutfit();
        saveData();
        renderWardrobeModal();
        renderTitleSampler();
        notifyEngine();
      });
    }
    if (btnConfirm && modal) {
      btnConfirm.addEventListener('click', () => {
        if (window.ArcadeAudio) window.ArcadeAudio.fanfare();
        data.customized = true;
        saveData();
        notifyEngine();
        modal.close();
        const cb = confirmCallback;
        confirmCallback = null;
        if (cb) cb();
      });
    }
  }

  window.WardrobeSystem = {
    PLAYABLE_CHARS,
    getSelectedChar: () => data.charId,
    getSelectedMeta: () => getCharMeta(data.charId),
    getOutfit: () => ({ ...data.outfit }),
    hasCustomized: () => data.customized,
    isPaperDollNeeded,
    getBaseImg,
    buildBackLayerHtml,
    buildFrontLayerHtml,
    buildOutfitSvg,
    openStudio,
    renderTitleSampler,
  };

  document.addEventListener('DOMContentLoaded', () => {
    renderTitleSampler();
    initEvents();
  });
})();
