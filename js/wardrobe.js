// Character Sampler & Pixel-Art Wardrobe Dress-Up Studio
// Supports all 6 playable characters: Lea, Weliem, Birkz, Ylera, Torrence, Iezen
// Plus layered crisp pixel-art capes, tunics, dresses, jerkins, cuffed shirts, boots, heels & accessories!

(() => {
  const STORAGE_KEY = 'nature_wardrobe_v1';

  const PLAYABLE_CHARS = [
    { id: 'lea', name: 'Lea Tersen', short: 'Lea', power: 'Bubbling • Water • Opal', img: 'assets/lea_body.png', thumb: 'assets/lea_portrait.png', isLeaRig: true, blurb: 'Opalescent mood hair & unprecedented 1000 score.' },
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
    { id: 'prince_doublet', label: 'Prince Doublet' },
    { id: 'wind_jacket', label: 'Wind Jacket' },
    { id: 'shadow_coat', label: 'Shadow Coat' },
    { id: 'gravity_hoodie', label: 'Academy Hoodie' },
    { id: 'gala_suit', label: 'Gala Suit' },
    { id: 'ranger_tunic', label: 'Ranger Tunic' },
    { id: 'linnet_tunic', label: 'Linnet Tunic' },
    { id: 'cuffed_shirt', label: 'Cuffed Shirt' },
    { id: 'leather_jerkin', label: 'Leather Jerkin' },
    { id: 'explorer_vest', label: 'Explorer Vest' },
    { id: 'full_sunburst_garden', label: 'Sunburst Garden', fullLea: 'assets/wardrobe/lea_full_sunburst_garden.png?v=f1' },
    { id: 'full_petal_gown', label: 'Rose Petal Gown', fullLea: 'assets/wardrobe/lea_full_petal_gown.png?v=f4' },
    { id: 'full_starry_dress', label: 'Starlight Dress', fullLea: 'assets/wardrobe/lea_full_starry_dress.png?v=f4' },
    { id: 'full_linnet_royal', label: 'Royal Emerald', fullLea: 'assets/wardrobe/lea_full_linnet_royal.png?v=f1' },
    { id: 'full_bloom_lavender', label: 'Bloom Lavender', fullLea: 'assets/wardrobe/lea_full_bloom_lavender.png?v=f1' },
    { id: 'full_shadow_ranger', label: 'Shadow Ranger', fullLea: 'assets/wardrobe/lea_full_shadow_ranger.png?v=f1' },
    { id: 'full_sunburst_dress', label: 'Golden Gala', fullLea: 'assets/wardrobe/lea_full_sunburst_dress.png?v=f4' },
  ];

  const SHOES = [
    { id: 'default', label: 'Canon Shoes' },
    { id: 'runner_sneakers', label: 'Speed Boots' },
    { id: 'dress_shoes', label: 'Gala Boots' },
    { id: 'tall_boots', label: 'Tall Boots' },
    { id: 'ankle_boots', label: 'Lace-Up Boots' },
    { id: 'sparkle_heels', label: 'Sparkling Heels' },
    { id: 'mist_slippers', label: 'Mist Slippers' },
  ];

  const ACCESSORIES = [
    { id: 'none', label: 'None' },
    { id: 'wind_scarf', label: 'Cozy Scarf' },
    { id: 'royal_brooch', label: 'Crest Pin' },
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

  function getFullLeaSpec(outfit, charId = data.charId) {
    if (charId !== 'lea' || !outfit || !outfit.top) return null;
    const found = TOPS.find((t) => t.id === outfit.top && t.fullLea);
    return found || null;
  }

  function isPaperDollNeeded(outfit, charId = data.charId) {
    if (!outfit) return false;
    if (getFullLeaSpec(outfit, charId)) return false; // Full seamless Lea sprite replaces body directly!
    const hasTop = outfit.top && outfit.top !== 'default' && !TOPS.some((t) => t.id === outfit.top && t.fullLea);
    return outfit.cape !== 'none' || hasTop || outfit.shoes !== 'default';
  }

  function getBaseImg(charId, outfit) {
    const meta = getCharMeta(charId);
    if (meta.isCustom) return meta.img;
    const fullSpec = getFullLeaSpec(outfit, charId);
    if (fullSpec) return fullSpec.fullLea;
    if (isPaperDollNeeded(outfit, charId)) {
      return `assets/wardrobe/base_${meta.id}.png`;
    }
    return meta.img;
  }

  function buildLayerImg(src, filterCss, cls = '') {
    const style = filterCss && filterCss !== 'none' ? ` style="filter:${filterCss}"` : '';
    return `<img class="wardrobe-layer-img ${cls}" src="${src}" alt="" decoding="async"${style}>`;
  }

  // Back layer (rendered BEHIND base body): capes & cloaks (skipped when using a full seamless Lea outfit sprite!)
  function buildBackLayerHtml(outfit, charId = data.charId) {
    if (!outfit || !outfit.cape || outfit.cape === 'none') return '';
    if (getFullLeaSpec(outfit, charId)) return '';
    const filter = getPaletteFilter(outfit.palette);
    return buildLayerImg(`assets/wardrobe/cape_${outfit.cape}.png?v=boys1`, filter, 'wardrobe-cape-img');
  }

  // Front layers (rendered IN FRONT of base body & hair): shoes -> top/dress/jerkin -> cape shoulder mantle -> accessory
  function buildFrontLayerHtml(outfit, charId = data.charId) {
    if (!outfit) return '';
    const filter = getPaletteFilter(outfit.palette);
    const isFullLea = Boolean(getFullLeaSpec(outfit, charId));
    const isLeaOnlyTop = TOPS.some((t) => t.id === outfit.top && t.fullLea);
    const parts = [];
    if (!isFullLea && outfit.shoes && outfit.shoes !== 'default') {
      parts.push(buildLayerImg(`assets/wardrobe/shoes_${outfit.shoes}.png?v=boys1`, filter, 'wardrobe-shoes-img'));
    }
    if (!isFullLea && !isLeaOnlyTop && outfit.top && outfit.top !== 'default') {
      parts.push(buildLayerImg(`assets/wardrobe/top_${outfit.top}.png?v=boys1`, filter, 'wardrobe-top-img'));
    }
    if (!isFullLea && outfit.cape && outfit.cape !== 'none') {
      parts.push(buildLayerImg(`assets/wardrobe/cape_front_${outfit.cape}.png?v=boys1`, filter, 'wardrobe-cape-front-img'));
    }
    if (outfit.accessory && outfit.accessory !== 'none') {
      // Keep canonical jewel/petal/gold/flower/scarf colors crisp without hue-shifting
      parts.push(buildLayerImg(`assets/wardrobe/acc_${outfit.accessory}.png?v=boys1`, 'none', 'wardrobe-acc-img'));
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
        if (otherSpriteEl.getAttribute('src') !== baseSrc) otherSpriteEl.src = baseSrc;
        otherSpriteEl.alt = charMeta.name;
        otherSpriteEl.classList.remove('hidden');
      }
    }
    if (backEl) {
      const nextBack = buildBackLayerHtml(data.outfit);
      if (backEl.dataset.lastHtml !== nextBack) {
        backEl.dataset.lastHtml = nextBack;
        backEl.innerHTML = nextBack;
      }
    }
    if (overlayEl) {
      const nextFront = buildFrontLayerHtml(data.outfit);
      if (overlayEl.dataset.lastHtml !== nextFront) {
        overlayEl.dataset.lastHtml = nextFront;
        overlayEl.innerHTML = nextFront;
      }
    }
  }

  let titleSamplerCharCount = -1;
  let wardrobeModalInitialized = false;
  let wardrobeCharCount = -1;

  function onSelectChar(charId) {
    if (window.ArcadeAudio) window.ArcadeAudio.click();
    data.charId = charId;
    saveData();
    syncTitleSamplerState();
    const modal = document.getElementById('wardrobe-modal');
    if (modal && modal.open) syncWardrobeModalState();
    notifyEngine();
  }

  function onSelectOutfitPart(key, val) {
    if (window.ArcadeAudio) window.ArcadeAudio.click();
    data.outfit[key] = val;
    data.customized = true;
    saveData();
    syncWardrobeModalState();
    syncTitleSamplerState();
    notifyEngine();
  }

  function syncTitleSamplerState() {
    const grid = document.getElementById('char-sampler-grid');
    const metaEl = document.getElementById('char-sampler-meta');
    const leaRig = document.getElementById('title-lea-rig');
    const otherImg = document.getElementById('title-other-sprite');
    const overlay = document.getElementById('title-outfit-overlay');
    if (!grid) return;

    const btns = grid.children;
    for (let i = 0; i < btns.length; i++) {
      const btn = btns[i];
      const active = btn.dataset.charId === data.charId;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-checked', String(active));
    }

    const active = getCharMeta(data.charId);
    if (metaEl) metaEl.textContent = `${active.name} • ${active.power}`;
    const btnStart = document.getElementById('btn-new-game');
    if (btnStart) {
      btnStart.textContent = active.id === 'lea'
        ? 'Start Chapter 1 (Lea)'
        : `Start ${active.short}’s Story`;
    }
    applyPreviewToRig(leaRig, otherImg, overlay);
    if (window.PersonalitySystem && window.PersonalitySystem.renderStartPersonalityPreview) {
      window.PersonalitySystem.renderStartPersonalityPreview();
    }
  }

  function renderTitleSampler() {
    const grid = document.getElementById('char-sampler-grid');
    if (!grid) return;

    if (titleSamplerCharCount !== PLAYABLE_CHARS.length) {
      titleSamplerCharCount = PLAYABLE_CHARS.length;
      const frag = document.createDocumentFragment();
      for (const c of PLAYABLE_CHARS) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'sampler-char-btn';
        btn.dataset.charId = c.id;
        btn.setAttribute('role', 'radio');
        btn.innerHTML = `<img src="${c.thumb || c.img}" alt="" class="sampler-char-thumb" decoding="async"><span>${c.short}</span>`;
        frag.appendChild(btn);
      }
      grid.replaceChildren(frag);
      if (!grid.dataset.delegated) {
        grid.dataset.delegated = '1';
        grid.addEventListener('click', (e) => {
          const btn = e.target.closest('.sampler-char-btn');
          if (btn && btn.dataset.charId) onSelectChar(btn.dataset.charId);
        });
      }
    }
    syncTitleSamplerState();
  }

  const PART_PREFIX = { cape: 'cape', top: 'top', shoes: 'shoes', accessory: 'acc' };

  function buildPillGroupOnce(containerId, items, key) {
    const el = document.getElementById(containerId);
    if (!el) return;
    if (el.dataset.built) return;
    el.dataset.built = '1';
    const prefix = PART_PREFIX[key] || key;
    const frag = document.createDocumentFragment();
    for (const item of items) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'wardrobe-pill wardrobe-item-card';
      btn.dataset.value = item.id;
      const isNone = item.id === 'none' || item.id === 'default';
      if (isNone) {
        btn.innerHTML = `<span class="wardrobe-item-icon wardrobe-item-none">${item.id === 'default' ? '✦' : '∅'}</span><span class="wardrobe-item-label">${item.label}</span>`;
      } else if (item.fullLea) {
        btn.dataset.leaOnly = '1';
        btn.innerHTML = `<span class="wardrobe-item-icon"><img src="${item.fullLea}" alt="" loading="lazy" decoding="async" class="wardrobe-thumb-img no-tint"></span><span class="wardrobe-item-label">${item.label}</span>`;
      } else {
        const src = `assets/wardrobe/${prefix}_${item.id}.png?v=boys1`;
        btn.innerHTML = `<span class="wardrobe-item-icon"><img src="${src}" alt="" loading="lazy" decoding="async" class="wardrobe-thumb-img${key === 'accessory' ? ' no-tint' : ''}"></span><span class="wardrobe-item-label">${item.label}</span>`;
      }
      frag.appendChild(btn);
    }
    el.replaceChildren(frag);
    el.addEventListener('click', (e) => {
      const btn = e.target.closest('.wardrobe-pill');
      if (btn && btn.dataset.value) onSelectOutfitPart(key, btn.dataset.value);
    });
  }

  function syncItemThumbTints() {
    const filter = getPaletteFilter(data.outfit.palette);
    const imgs = document.querySelectorAll('#wardrobe-modal .wardrobe-thumb-img:not(.no-tint)');
    for (let i = 0; i < imgs.length; i++) {
      imgs[i].style.filter = filter === 'none' ? '' : filter;
    }
  }

  function syncPillGroupActive(containerId, activeVal) {
    const el = document.getElementById(containerId);
    if (!el) return;
    const btns = el.children;
    for (let i = 0; i < btns.length; i++) {
      btns[i].classList.toggle('active', btns[i].dataset.value === activeVal);
    }
  }

  function syncWardrobeModalState() {
    const strip = document.getElementById('wardrobe-char-strip');
    if (strip) {
      const chips = strip.children;
      for (let i = 0; i < chips.length; i++) {
        chips[i].classList.toggle('active', chips[i].dataset.charId === data.charId);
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

    syncPillGroupActive('wardrobe-capes', data.outfit.cape);
    syncPillGroupActive('wardrobe-tops', data.outfit.top);
    // Hide Lea-only full-body dress sprites when dressing boys/other characters!
    const topsEl = document.getElementById('wardrobe-tops');
    if (topsEl) {
      const isLea = data.charId === 'lea';
      for (let i = 0; i < topsEl.children.length; i++) {
        const b = topsEl.children[i];
        if (b.dataset.leaOnly === '1') b.classList.toggle('hidden', !isLea);
      }
    }
    syncPillGroupActive('wardrobe-shoes', data.outfit.shoes);
    syncPillGroupActive('wardrobe-accessories', data.outfit.accessory);

    const palRow = document.getElementById('wardrobe-palettes');
    if (palRow) {
      const swatches = palRow.children;
      for (let i = 0; i < swatches.length; i++) {
        swatches[i].classList.toggle('active', swatches[i].dataset.palette === data.outfit.palette);
      }
    }
    syncItemThumbTints();

    const confirmBtn = document.getElementById('btn-wardrobe-confirm');
    if (confirmBtn) {
      confirmBtn.textContent = confirmCallback
        ? `▶ START ADVENTURE AS ${active.short.toUpperCase()}`
        : `✓ SAVE ${active.short.toUpperCase()}’S OUTFIT`;
    }
  }

  function renderWardrobeModal() {
    const strip = document.getElementById('wardrobe-char-strip');
    if (strip && wardrobeCharCount !== PLAYABLE_CHARS.length) {
      wardrobeCharCount = PLAYABLE_CHARS.length;
      const frag = document.createDocumentFragment();
      for (const c of PLAYABLE_CHARS) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'wardrobe-char-chip';
        btn.dataset.charId = c.id;
        btn.innerHTML = `<img src="${c.thumb || c.img}" alt="" loading="lazy" decoding="async"><span>${c.short}</span>`;
        frag.appendChild(btn);
      }
      strip.replaceChildren(frag);
      if (!strip.dataset.delegated) {
        strip.dataset.delegated = '1';
        strip.addEventListener('click', (e) => {
          const btn = e.target.closest('.wardrobe-char-chip');
          if (btn && btn.dataset.charId) onSelectChar(btn.dataset.charId);
        });
      }
    }

    if (!wardrobeModalInitialized) {
      wardrobeModalInitialized = true;
      buildPillGroupOnce('wardrobe-capes', CAPES, 'cape');
      buildPillGroupOnce('wardrobe-tops', TOPS, 'top');
      buildPillGroupOnce('wardrobe-shoes', SHOES, 'shoes');
      buildPillGroupOnce('wardrobe-accessories', ACCESSORIES, 'accessory');

      const tabsEl = document.getElementById('wardrobe-tabs');
      if (tabsEl && !tabsEl.dataset.delegated) {
        tabsEl.dataset.delegated = '1';
        tabsEl.addEventListener('click', (e) => {
          const tab = e.target.closest('.wardrobe-tab');
          if (!tab || !tab.dataset.wtab) return;
          if (window.ArcadeAudio) window.ArcadeAudio.click();
          const target = tab.dataset.wtab;
          tabsEl.querySelectorAll('.wardrobe-tab').forEach((t) => {
            const on = t.dataset.wtab === target;
            t.classList.toggle('active', on);
            t.setAttribute('aria-selected', String(on));
          });
          document.querySelectorAll('#wardrobe-modal .wardrobe-panel').forEach((p) => {
            p.classList.toggle('active', p.dataset.wpanel === target);
          });
        });
      }

      const palRow = document.getElementById('wardrobe-palettes');
      if (palRow) {
        const frag = document.createDocumentFragment();
        for (const p of PALETTES) {
          const sw = document.createElement('button');
          sw.type = 'button';
          sw.className = 'wardrobe-swatch';
          sw.dataset.palette = p.id;
          sw.style.background = `linear-gradient(135deg, ${p.main} 55%, ${p.accent} 100%)`;
          sw.title = p.label;
          sw.setAttribute('aria-label', p.label);
          frag.appendChild(sw);
        }
        palRow.replaceChildren(frag);
        palRow.addEventListener('click', (e) => {
          const sw = e.target.closest('.wardrobe-swatch');
          if (sw && sw.dataset.palette) onSelectOutfitPart('palette', sw.dataset.palette);
        });
      }
    }

    syncWardrobeModalState();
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
        const allowedTops = TOPS.filter((t) => t.id !== 'default' && (data.charId === 'lea' || !t.fullLea));
        data.outfit = {
          cape: pick(CAPES),
          top: pick(allowedTops.length ? allowedTops : TOPS),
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

  function registerCustomPlayableChar(cc) {
    if (!cc || !cc.id || !cc.name) return;
    if (PLAYABLE_CHARS.some((c) => c.id === cc.id)) return;
    PLAYABLE_CHARS.push({
      id: cc.id,
      name: cc.name,
      short: cc.name.split(' ')[0],
      power: cc.power || 'Custom Power',
      img: cc.img || 'assets/dawen.png',
      blurb: `Custom Linnet student with ${cc.power || 'unique'} magic!`,
      isCustom: true,
    });
    renderTitleSampler();
  }

  function clearCustomPlayableChars() {
    for (let i = PLAYABLE_CHARS.length - 1; i >= 0; i -= 1) {
      if (PLAYABLE_CHARS[i].isCustom) PLAYABLE_CHARS.splice(i, 1);
    }
    if (!PLAYABLE_CHARS.some((c) => c.id === data.charId)) {
      data.charId = 'lea';
      saveData();
    }
    wardrobeCharCount = -1;
    titleSamplerCharCount = -1;
    renderTitleSampler();
    syncTitleSamplerState();
  }

  function applyOutfitPreset(preset) {
    if (!preset) return;
    data.outfit = { ...defaultOutfit(), ...data.outfit, ...preset };
    data.customized = true;
    saveData();
    syncTitleSamplerState();
    const modal = document.getElementById('wardrobe-modal');
    if (modal && modal.open) syncWardrobeModalState();
    notifyEngine();
  }

  function resetAll() {
    for (let i = PLAYABLE_CHARS.length - 1; i >= 0; i -= 1) {
      if (PLAYABLE_CHARS[i].isCustom) PLAYABLE_CHARS.splice(i, 1);
    }
    data = { charId: 'lea', outfit: defaultOutfit(), customized: false };
    try { localStorage.removeItem(STORAGE_KEY); } catch (_) {}
    const modal = document.getElementById('wardrobe-modal');
    if (modal && modal.open) modal.close();
    wardrobeCharCount = -1;
    titleSamplerCharCount = -1;
    renderTitleSampler();
    syncTitleSamplerState();
    notifyEngine();
  }

  window.WardrobeSystem = {
    PLAYABLE_CHARS,
    getSelectedChar: () => data.charId,
    setSelectedChar: (id) => {
      if (!id || data.charId === id) return;
      data.charId = id;
      saveData();
      syncTitleSamplerState();
      const modal = document.getElementById('wardrobe-modal');
      if (modal && modal.open) syncWardrobeModalState();
    },
    getSelectedMeta: () => getCharMeta(data.charId),
    getOutfit: () => ({ ...data.outfit }),
    applyOutfitPreset,
    hasCustomized: () => data.customized,
    isPaperDollNeeded,
    getBaseImg,
    buildBackLayerHtml,
    buildFrontLayerHtml,
    buildOutfitSvg,
    openStudio,
    renderTitleSampler,
    registerCustomPlayableChar,
    clearCustomPlayableChars,
    resetAll,
    selectChar: onSelectChar,
  };

  document.addEventListener('DOMContentLoaded', () => {
    renderTitleSampler();
    initEvents();
  });
})();
