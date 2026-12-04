// Crystal Bird Live Call — In-Browser LLM Module
// Supports: (1) Chrome Built-in AI (LanguageModel), (2) WebLLM (WebGPU local LLM via esm.run),
// and (3) Graceful relationship-aware fallback if WebGPU is unavailable.

const PERSONAS = {
  lea: 'You are Lea, a 13-year-old girl with opalescent mood-changing hair on a voice call. Talk naturally like a real teen—curious, warm, brave, and genuine.',
  torrence: 'You are Torrence, a 13-year-old boy on a voice call. Talk naturally like a real teen—friendly, slightly teasing, warm, and direct. Do not use cringe slang like "dude" or "omg".',
  birkz: 'You are Birkz, a 13-year-old boy on a voice call. Talk naturally like a real teen—warm, funny, kind, and genuine.',
  weliem: 'You are Weliem, a 13-year-old boy on a voice call. Talk naturally like a real teen—calm, sharp, loyal, and to the point.',
  ylera: 'You are Ylera, a 13-year-old girl on a voice call. Talk naturally like a real teen best friend—upbeat, playful, and supportive.',
  iezen: 'You are Iezen, a 13-year-old girl on a voice call. Talk naturally like a real teen—confident, a bit dramatic, and blunt.',
  lezel: 'You are Lezel, a loving, protective mom in Nature on a call. Talk warmly and naturally like a real mom.',
  colper: 'You are Colper, a warm, encouraging dad in Nature on a call. Talk naturally and kindly like a real dad.',
  jezzy: 'You are Jezzy, Lea’s younger brother whispering through a crackly signal. Keep it very short, brave, and real.',
};

const els = {
  charSelect: document.getElementById('call-char-select'),
  modelSelect: document.getElementById('call-model-select'),
  btnLoad: document.getElementById('btn-call-load-llm'),
  statusDot: document.getElementById('call-status-dot'),
  statusText: document.getElementById('call-status-text'),
  avatar: document.getElementById('call-contact-avatar'),
  contactName: document.getElementById('call-contact-name'),
  contactRels: document.getElementById('call-contact-rels'),
  btnClear: document.getElementById('btn-call-clear'),
  messages: document.getElementById('call-messages'),
  quickChips: document.getElementById('call-quick-chips'),
  form: document.getElementById('call-form'),
  input: document.getElementById('call-input'),
  btnSend: document.getElementById('btn-call-send'),
};

// Conversation history per character id: [{ role: 'user'|'assistant', content: string }]
const histories = {};
let activeCharId = 'torrence';
let isGenerating = false;

// In-browser LLM state
let backendMode = 'checking'; // 'builtin' | 'webllm' | 'loading' | 'idle' | 'fallback'
let webllmEngine = null;
let webllmWorker = null;
let loadedModelId = null;
let webllmLoadPromise = null;

function setStatus(mode, text) {
  backendMode = mode;
  if (els.statusText) els.statusText.textContent = text;
  if (els.statusDot) {
    els.statusDot.className = 'call-status-dot';
    if (mode === 'builtin' || mode === 'webllm') els.statusDot.classList.add('ready');
    else if (mode === 'loading') els.statusDot.classList.add('loading');
    else els.statusDot.classList.add('fallback');
  }
  if (els.btnLoad) {
    if (mode === 'builtin') {
      els.btnLoad.textContent = '✓ Built-in AI Active';
      els.btnLoad.disabled = true;
    } else if (mode === 'webllm') {
      els.btnLoad.textContent = '✓ Browser LLM Ready';
      els.btnLoad.disabled = false;
    } else if (mode === 'loading') {
      els.btnLoad.textContent = 'Loading LLM…';
      els.btnLoad.disabled = true;
    } else {
      els.btnLoad.textContent = '⚡ Load Browser LLM';
      els.btnLoad.disabled = false;
    }
  }
}

async function detectBuiltInAI() {
  try {
    if (typeof window.LanguageModel !== 'undefined' && typeof window.LanguageModel.availability === 'function') {
      const avail = await window.LanguageModel.availability();
      if (avail === 'available' || avail === 'readily') {
        setStatus('builtin', 'Chrome Built-in AI (Gemini Nano) ready!');
        return true;
      }
    }
    if (window.ai && window.ai.languageModel && typeof window.ai.languageModel.capabilities === 'function') {
      const caps = await window.ai.languageModel.capabilities();
      if (caps && caps.available === 'readily') {
        setStatus('builtin', 'Chrome Built-in AI ready!');
        return true;
      }
    }
  } catch (_) {}

  if ('gpu' in navigator) {
    setStatus('idle', 'Instant Chat ready! Click “⚡ Load Browser LLM” anytime for local WebGPU AI.');
  } else {
    setStatus('fallback', 'Instant Character Chat ready (WebGPU not available in this browser).');
  }
  return false;
}

async function loadWebLLM() {
  if (!('gpu' in navigator)) {
    setStatus('fallback', 'WebGPU not supported here — using Instant Character Chat.');
    return null;
  }
  const desiredModel = (els.modelSelect && els.modelSelect.value) || 'Llama-3.2-1B-Instruct-q4f32_1-MLC';
  if (webllmEngine && loadedModelId === desiredModel) {
    setStatus('webllm', `In-Browser LLM Ready (${desiredModel.split('-Instruct')[0]})`);
    return webllmEngine;
  }
  if (webllmLoadPromise) return webllmLoadPromise;

  setStatus('loading', `Loading ${desiredModel.split('-Instruct')[0]} in background worker (safe mode)…`);
  webllmLoadPromise = (async () => {
    try {
      // Verify GPU adapter is actually usable before allocating VRAM
      const adapter = await navigator.gpu.requestAdapter();
      if (!adapter) {
        throw new Error('No WebGPU adapter available');
      }
      if (webllmWorker) {
        try { webllmWorker.terminate(); } catch (_) {}
        webllmWorker = null;
        webllmEngine = null;
      }
      const webllm = await import('https://esm.run/@mlc-ai/web-llm');
      webllmWorker = new Worker('./js/llm-worker.js', { type: 'module' });
      webllmWorker.onerror = (err) => {
        console.warn('LLM worker error:', err);
        webllmEngine = null;
        loadedModelId = null;
        setStatus('fallback', 'GPU memory limit reached — switched safely to Instant Character Chat.');
      };
      const engine = await webllm.CreateWebWorkerMLCEngine(webllmWorker, desiredModel, {
        initProgressCallback: (report) => {
          const pct = typeof report.progress === 'number' ? ` (${Math.round(report.progress * 100)}%)` : '';
          setStatus('loading', `${report.text || 'Loading local AI model…'}${pct}`);
        },
      });
      webllmEngine = engine;
      loadedModelId = desiredModel;
      setStatus('webllm', `In-Browser LLM Ready (${desiredModel.split('-Instruct')[0]})`);
      return engine;
    } catch (err) {
      console.warn('WebLLM load failed, staying on Instant Character Chat:', err);
      if (webllmWorker) {
        try { webllmWorker.terminate(); } catch (_) {}
        webllmWorker = null;
      }
      webllmEngine = null;
      loadedModelId = null;
      setStatus('fallback', 'WebGPU LLM unavailable on this GPU — using Instant Character Chat.');
      return null;
    } finally {
      webllmLoadPromise = null;
    }
  })();

  return webllmLoadPromise;
}

function buildSystemPrompt(ctx, userMsg = '') {
  const caller = ctx.callerShort || 'Lea';
  const persona = PERSONAS[ctx.id] || `You are ${ctx.shortName}, talking naturally on a call.`;
  let relLine = '';

  if (ctx.isDatingThisChar) {
    relLine = `You and ${caller} are dating and you really like them. Be sweet, warm, and a little playful.`;
  } else if (ctx.datingOther) {
    relLine = `You are dating ${ctx.datingOther}, not ${caller}. Be friendly and casual with ${caller} as a friend.`;
  } else if (ctx.girlDatingBoy) {
    relLine = `You are dating ${ctx.girlDatingBoy}. Talk warmly with ${caller}.`;
  } else if (ctx.brokeUpWithLea) {
    relLine = `You and ${caller} recently broke up, so you are a bit careful and polite.`;
  } else if (ctx.otherRel === 'big_crush' || ctx.otherRel === 'crush') {
    relLine = `You have a crush on ${caller}. Be extra nice, a tiny bit nervous, and warm.`;
  } else if (ctx.otherRel === 'family' || ctx.category === 'family') {
    relLine = `You are ${caller}’s loving family. Be warm and caring.`;
  } else if (ctx.otherRel === 'enemy' || ctx.otherRel === 'wary') {
    relLine = `You are annoyed or guarded around ${caller}. Keep replies short and slightly cold.`;
  } else if (ctx.otherRel === 'best_friend' || ctx.otherRel === 'close_friend') {
    relLine = `You and ${caller} are close friends. Be warm, relaxed, and easygoing.`;
  } else {
    relLine = `You and ${caller} are classmates getting to know each other. Be casual and friendly.`;
  }

  // Only inject relevant world lore when the user actually brings it up (prevents random topic jumps!)
  const low = String(userMsg || '').toLowerCase();
  const loreBits = [];
  if (/tanut|seeislow|welmelut|muffin|pie|snack|food|pet/.test(low)) {
    loreBits.push('Tanuties and seeislows are cute creatures; welmeluts, dimpleberry muffins, and bomb pies are snacks.');
  }
  if (/techie|jezzy|brother|pollut/.test(low)) {
    loreBits.push('The Techies are the enemies behind the pollution and Lea’s missing brother Jezzy.');
  }
  const loreLine = loreBits.length ? ` Context: ${loreBits.join(' ')}` : '';

  return `${persona} You are talking to ${caller}. ${relLine}${loreLine} Reply directly to what ${caller} just said in 1-2 short natural sentences. If they ask you to pick between two things, always pick one and give a fun opinion—never say "personal preference" or "it depends". Never bring up random unrelated topics.`;
}

function buildFewShotExamples(ctx) {
  const n = ctx.shortName.toLowerCase();
  const caller = ctx.callerShort || 'Lea';
  if (ctx.isDatingThisChar) {
    return [
      { role: 'user', content: `${n}?` },
      { role: 'assistant', content: `Yeah, ${caller}? Everything okay?` },
      { role: 'user', content: 'do you like rain or sun better' },
      { role: 'assistant', content: 'Sun, definitely—way better for hanging out outside with you.' },
    ];
  }
  if (ctx.otherRel === 'crush' || ctx.otherRel === 'big_crush') {
    return [
      { role: 'user', content: `${n}?` },
      { role: 'assistant', content: `Yeah, ${caller}? What’s up?` },
      { role: 'user', content: 'do you like rain or sun better' },
      { role: 'assistant', content: 'Sun for sure—though honestly I don’t mind rain if I’m hanging out with you.' },
    ];
  }
  if (ctx.otherRel === 'enemy' || ctx.otherRel === 'wary') {
    return [
      { role: 'user', content: `${n}?` },
      { role: 'assistant', content: `Yeah? What do you want, ${caller}?` },
    ];
  }
  if (ctx.otherRel === 'family' || ctx.category === 'family') {
    return [
      { role: 'user', content: `${n}?` },
      { role: 'assistant', content: `Yes, ${caller}? Everything okay?` },
    ];
  }
  return [
    { role: 'user', content: `${n}?` },
    { role: 'assistant', content: `Yeah, what’s up ${caller}?` },
    { role: 'user', content: 'do you like rain or sun better' },
    { role: 'assistant', content: 'Definitely sun—rain just ruins my hair. Why?' },
  ];
}

function generateSmartFallbackReply(ctx, userMsg) {
  const msg = userMsg.toLowerCase();
  const s = ctx.shortName;

  if (ctx.id === 'jezzy') {
    return `*kzzzt—* “L-Lea? Is that really my big sister? Don’t worry about me—be careful of the Techies… *static* …I’ll wait for you!”`;
  }

  const askingLike = /like me|love me|crush|date|boyfriend|girlfriend|think of me|feel about me/.test(msg);
  const askingTechies = /techie|jezzy|brother|pollution|mission|plan/.test(msg);
  const greeting = /^(hi|hey|hello|sup|yo|what's up|how are you)/.test(msg);

  if (askingLike) {
    if (ctx.isDatingThisChar) {
      return `“Are you kidding, Lea? You’re my girlfriend—I’m completely crazy about you. Calling you on Bird is literally the best part of my day!”`;
    }
    if (ctx.datingOther) {
      return `“Hey, Lea… you’re awesome, really—but I’m dating ${ctx.datingOther} right now. Hope we can still be cool as friends, okay?”`;
    }
    if (ctx.brokeUpWithLea) {
      return `“Look, Lea… breaking up wasn’t easy for me either. I still care about you as a person, I just think we need some space right now.”`;
    }
    if (ctx.girlDatingBoy) {
      return `“You’re great, Lea! Oh—and by the way, things with ${ctx.girlDatingBoy} have been going SO well lately!”`;
    }
    if (ctx.otherRel === 'big_crush' || ctx.otherRel === 'crush') {
      return `“W-wait, you’re asking me that out of nowhere?!” ${s} blushes bright red on the Crystal Bird screen. “Look… you mean a whole lot more to me than just a friend, okay?”`;
    }
    if (ctx.category === 'family') {
      return `“Lea, you’re my family—I love you more than anything in Nature or the Normal Land, and I’m so proud of you.”`;
    }
    if (ctx.otherRel === 'enemy' || ctx.otherRel === 'wary') {
      return `“Honestly? I’m still figuring you out, Lea. Let’s see how things go before we get too cozy.”`;
    }
    if (ctx.otherRel === 'best_friend' || ctx.otherRel === 'close_friend') {
      return `“You’re one of my absolute favorite people at Linnet, Lea! You know I’ve always got your back.”`;
    }
    return `“You’re really cool, Lea—way braver and funnier than I expected from the girl who scored 1000!”`;
  }

  if (askingTechies) {
    if (ctx.id === 'lezel') {
      return `Lezel’s face pales on the Bird screen. “Lea, please—don’t go near anything involving the Techies or the Normal Land. Promise me you’ll stay safe!”`;
    }
    if (ctx.id === 'colper') {
      return `“I wish I knew more, kiddo… the Techies hide their tracks well. Just promise me you won’t go chasing them alone, okay?”`;
    }
    if (ctx.id === 'weliem') {
      return `“My parents are digging into every rumor about the Techies right now. Stick with me, Lea—we’re bringing Jezzy home.”`;
    }
    if (ctx.id === 'birkz') {
      return `“My parents are already asking around about the Techies. Whatever happens, Lea, I’m right beside you.”`;
    }
    return `“I’m asking around about the Techies and Jezzy as fast as I can—the second I hear anything, I’m Misting straight to you!”`;
  }

  if (greeting) {
    if (ctx.isDatingThisChar) {
      return `“Hey, gorgeous! I was literally just hoping my Bird would chime with your face. What’s up, Lea?”`;
    }
    if (ctx.otherRel === 'crush' || ctx.otherRel === 'big_crush') {
      return `“H-hey, Lea! I was just thinking about you—uh, I mean, thinking about Linnet! What’s going on?”`;
    }
    if (ctx.otherRel === 'enemy' || ctx.otherRel === 'wary') {
      return `“Oh, it’s you, Lea. What do you want?”`;
    }
    return `“Hey, Lea! Good to see your face on my Bird—what’s going on?”`;
  }

  if (ctx.isDatingThisChar) {
    return `wait really?? haha okay tell me everything, I’m listening`;
  }
  if (ctx.otherRel === 'crush' || ctx.otherRel === 'big_crush') {
    return `wait what lol? honestly I’m just glad u called me tbh`;
  }
  if (ctx.otherRel === 'enemy' || ctx.otherRel === 'wary') {
    return `uh… okay? not really sure what u mean tbh`;
  }
  return `wait what do u mean lol?`;
}

async function generateReply(ctx, userMsg, onToken) {
  const systemPrompt = buildSystemPrompt(ctx, userMsg);
  const hist = (histories[getHistoryKey(ctx)] || []).slice(-6);

  // Tier 1: Chrome Built-in AI
  if (backendMode === 'builtin') {
    try {
      let session = null;
      if (typeof window.LanguageModel !== 'undefined' && typeof window.LanguageModel.create === 'function') {
        session = await window.LanguageModel.create({
          initialPrompts: [{ role: 'system', content: systemPrompt }],
        });
      } else if (window.ai && window.ai.languageModel) {
        session = await window.ai.languageModel.create({ systemPrompt });
      }
      if (session) {
        const convo = hist.map((m) => `${m.role === 'user' ? 'Lea' : ctx.shortName}: ${m.content}`).join('\n');
        const prompt = convo ? `${convo}\nLea: ${userMsg}\n${ctx.shortName}:` : `Lea: ${userMsg}\n${ctx.shortName}:`;
        const out = await session.prompt(prompt);
        if (session.destroy) session.destroy();
        const cleaned = String(out || '').trim();
        if (cleaned) {
          onToken(cleaned);
          return cleaned;
        }
      }
    } catch (err) {
      console.warn('Built-in AI error, trying WebLLM/fallback:', err);
    }
  }

  // Tier 2: Spontaneous In-Browser WebGPU LLM (runs safely in background Web Worker!)
  if (!webllmEngine && 'gpu' in navigator && backendMode !== 'fallback') {
    onToken('Connecting to Crystal Bird AI… (first load takes a few seconds, then it’s cached!)');
    await loadWebLLM();
  }
  if (webllmEngine) {
    try {
      const messages = [
        { role: 'system', content: systemPrompt },
        ...buildFewShotExamples(ctx),
        ...hist,
        { role: 'user', content: userMsg },
      ];
      const stream = await webllmEngine.chat.completions.create({
        messages,
        temperature: 0.65,
        max_tokens: 55,
        frequency_penalty: 0.6,
        presence_penalty: 0.5,
        stream: true,
      });
      let full = '';
      for await (const chunk of stream) {
        const delta = chunk.choices && chunk.choices[0] && chunk.choices[0].delta && chunk.choices[0].delta.content;
        if (delta) {
          full += delta;
          onToken(full);
        }
      }
      const cleaned = full.trim().replace(/^["“]+|["”]+$/g, '');
      if (cleaned) {
        onToken(cleaned);
        return cleaned;
      }
    } catch (err) {
      console.warn('WebLLM generation error:', err);
    }
  }

  // Tier 3: Instant Smart Relationship-Aware Fallback
  const fallback = generateSmartFallbackReply(ctx, userMsg);
  onToken(fallback);
  return fallback;
}

function getHistoryKey(ctx) {
  return `${(ctx && ctx.callerId) || 'lea'}->${(ctx && ctx.id) || activeCharId}`;
}

function renderContactHeader() {
  if (!window.NatureGame) return;
  const ctx = window.NatureGame.getCharacterContext(activeCharId);
  if (!ctx) return;
  const caller = ctx.callerShort || 'Lea';
  if (els.avatar) {
    els.avatar.src = ctx.img;
    els.avatar.alt = ctx.name;
  }
  if (els.contactName) els.contactName.textContent = ctx.name;
  if (els.contactRels) {
    const extra = ctx.datingOther
      ? ` • 💞 Dating ${ctx.datingOther}`
      : ctx.girlDatingBoy
        ? ` • 💞 Dating ${ctx.girlDatingBoy}`
        : ctx.brokeUpWithLea
          ? ' • 💔 Ex'
          : '';
    els.contactRels.textContent = `${caller} → ${ctx.shortName}: ${ctx.leaRelLabel} (${ctx.leaScore}) • ${ctx.shortName} → ${caller}: ${ctx.otherRelLabel} (${ctx.otherScore})${extra}`;
  }
}

function renderMessages() {
  if (!els.messages || !window.NatureGame) return;
  const ctx = window.NatureGame.getCharacterContext(activeCharId);
  const callerUpper = (ctx && ctx.callerShort ? ctx.callerShort : 'Lea').toUpperCase();
  const hist = histories[getHistoryKey(ctx)] || [];
  els.messages.innerHTML = '';

  if (hist.length === 0 && ctx) {
    const intro = document.createElement('div');
    intro.className = 'call-empty-hint';
    intro.textContent = ctx.id === 'jezzy'
      ? 'Weak Crystal Bird signal detected… type a message to see if it reaches Jezzy.'
      : `Connected to ${ctx.name}’s Crystal Bird as ${ctx.callerShort || 'Lea'}! Type anything you want to say below.`;
    els.messages.appendChild(intro);
    return;
  }

  for (const m of hist) {
    const bubble = document.createElement('div');
    bubble.className = `call-bubble ${m.role === 'user' ? 'from-lea' : 'from-other'}`;
    const label = document.createElement('div');
    label.className = 'call-bubble-sender';
    label.textContent = m.role === 'user' ? `YOU (${callerUpper})` : (ctx ? ctx.shortName.toUpperCase() : 'THEM');
    const body = document.createElement('div');
    body.className = 'call-bubble-text';
    body.textContent = m.content;
    bubble.appendChild(label);
    bubble.appendChild(body);
    els.messages.appendChild(bubble);
  }
  els.messages.scrollTop = els.messages.scrollHeight;
}

function refresh() {
  if (!window.NatureGame || !els.charSelect) return;
  const ids = window.NatureGame.getCallableCharacters();
  const prev = els.charSelect.value || activeCharId;
  els.charSelect.innerHTML = ids
    .map((id) => {
      const c = window.CHARACTERS[id];
      return `<option value="${id}">${c ? c.name : id}</option>`;
    })
    .join('');
  if (prev && ids.includes(prev)) activeCharId = prev;
  else if (ids.length) activeCharId = ids[0];
  els.charSelect.value = activeCharId;
  renderContactHeader();
  renderMessages();
}

async function sendMessage(text) {
  const clean = String(text || '').trim();
  if (!clean || isGenerating || !window.NatureGame) return;
  const ctx = window.NatureGame.getCharacterContext(activeCharId);
  if (!ctx) return;

  isGenerating = true;
  if (els.input) els.input.value = '';
  if (els.btnSend) els.btnSend.disabled = true;

  const hKey = getHistoryKey(ctx);
  histories[hKey] = histories[hKey] || [];
  histories[hKey].push({ role: 'user', content: clean });
  renderMessages();
  if (window.ArcadeAudio) window.ArcadeAudio.click();

  // Create live streaming bubble for character reply
  const replyBubble = document.createElement('div');
  replyBubble.className = 'call-bubble from-other streaming';
  const label = document.createElement('div');
  label.className = 'call-bubble-sender';
  label.textContent = ctx.shortName.toUpperCase();
  const body = document.createElement('div');
  body.className = 'call-bubble-text';
  body.textContent = '…';
  replyBubble.appendChild(label);
  replyBubble.appendChild(body);
  els.messages.appendChild(replyBubble);
  els.messages.scrollTop = els.messages.scrollHeight;

  try {
    const finalReply = await generateReply(ctx, clean, (partial) => {
      body.textContent = partial;
      els.messages.scrollTop = els.messages.scrollHeight;
    });
    replyBubble.classList.remove('streaming');
    histories[hKey].push({ role: 'assistant', content: finalReply });
    if (window.ArcadeAudio) window.ArcadeAudio.chime();
  } finally {
    isGenerating = false;
    if (els.btnSend) els.btnSend.disabled = false;
    if (els.input) els.input.focus();
  }
}

// Wire UI events
if (els.charSelect) {
  els.charSelect.addEventListener('change', () => {
    activeCharId = els.charSelect.value;
    if (window.ArcadeAudio) window.ArcadeAudio.click();
    renderContactHeader();
    renderMessages();
  });
}
if (els.btnLoad) {
  els.btnLoad.addEventListener('click', () => {
    if (window.ArcadeAudio) window.ArcadeAudio.click();
    loadWebLLM();
  });
}
if (els.btnClear) {
  els.btnClear.addEventListener('click', () => {
    if (window.ArcadeAudio) window.ArcadeAudio.click();
    const ctx = window.NatureGame ? window.NatureGame.getCharacterContext(activeCharId) : null;
    histories[getHistoryKey(ctx)] = [];
    renderMessages();
  });
}
if (els.quickChips) {
  els.quickChips.querySelectorAll('.call-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      sendMessage(chip.dataset.msg || chip.textContent);
    });
  });
}
if (els.form) {
  els.form.addEventListener('submit', (e) => {
    e.preventDefault();
    sendMessage(els.input ? els.input.value : '');
  });
}

window.BirdCallAI = { refresh, loadWebLLM };
detectBuiltInAI();
refresh();
