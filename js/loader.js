// File:// and HTTP:// safe on-demand script loader for Nature: The Opal's Awakening
// Defers heavy chapter, POV, and side-scene scripts out of the initial start-screen parse path.
(() => {
  const loaded = new Map();

  const GAMEPLAY_SCRIPTS = [
    'js/story-ch2.js?v=cyoa1',
    'js/story-ch3.js?v=cyoa1',
    'js/story-ch4.js?v=cyoa1',
    'js/story-ch5.js?v=cyoa1',
    'js/story-ch6.js?v=cyoa1',
    'js/story-ch7.js?v=cyoa1',
    'js/crush-dates.js?v=audit1',
    'js/romantic-choices.js?v=audit1',
    'js/romance-scenes.js?v=audit1',
    'js/school-dance.js?v=audit1',
    'js/extra-moments.js?v=audit1',
  ];

  const POV_SCRIPTS = {
    torrence: 'js/pov-torrence.js?v=clear6',
    birkz: 'js/pov-birkz.js?v=clear6',
    weliem: 'js/pov-weliem.js?v=clear6',
    ylera: 'js/pov-ylera.js?v=clear6',
    iezen: 'js/pov-iezen.js?v=clear6',
  };

  function loadScript(src) {
    if (!src) return Promise.resolve();
    if (loaded.has(src)) return loaded.get(src);
    const p = new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = src;
      s.async = false;
      s.onload = () => resolve();
      s.onerror = (err) => {
        loaded.delete(src);
        reject(err);
      };
      document.body.appendChild(s);
    });
    loaded.set(src, p);
    return p;
  }

  let gameplayPromise = null;
  function ensureGameplayModules() {
    if (!gameplayPromise) {
      gameplayPromise = Promise.all(GAMEPLAY_SCRIPTS.map(loadScript)).catch((err) => {
        gameplayPromise = null;
        throw err;
      });
    }
    return gameplayPromise;
  }

  function ensurePov(povId) {
    const src = povId && POV_SCRIPTS[povId];
    return src ? loadScript(src) : Promise.resolve();
  }

  function ensureForNode(nodeId) {
    const tasks = [ensureGameplayModules()];
    if (typeof nodeId === 'string' && nodeId.startsWith('pov_')) {
      const parts = nodeId.split('_');
      if (parts[1] && POV_SCRIPTS[parts[1]]) {
        tasks.push(ensurePov(parts[1]));
      }
    }
    return Promise.all(tasks);
  }

  function ensureAllStories() {
    return Promise.all([
      ensureGameplayModules(),
      ...Object.keys(POV_SCRIPTS).map(ensurePov),
    ]);
  }

  // Warm up gameplay modules during browser idle time after start page paints
  function scheduleIdlePreload() {
    const run = () => {
      ensureGameplayModules().catch(() => {});
    };
    if (typeof window.requestIdleCallback === 'function') {
      window.requestIdleCallback(run, { timeout: 2500 });
    } else {
      setTimeout(run, 1200);
    }
  }

  window.ScriptLoader = {
    loadScript,
    ensureGameplayModules,
    ensurePov,
    ensureForNode,
    ensureAllStories,
    scheduleIdlePreload,
  };
})();
