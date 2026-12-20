// Crystal Bird Live Call — Fast, Smart, Character-Specific Chat + Optional In-Browser LLM
// Supports: (1) Chrome Built-in AI (LanguageModel), (2) Optional WebLLM (only when user clicks Load),
// and (3) Instant Character-Specific Conversational Engine (20+ intents, gossip, comfort, banter, zero repetition).
(() => {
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

const CALL_HISTORY_KEY = 'nature_bird_calls_v1';
const MAX_STORED_MSGS_PER_THREAD = 60;

function loadStoredHistories() {
  try {
    const raw = localStorage.getItem(CALL_HISTORY_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    const clean = {};
    for (const [k, arr] of Object.entries(parsed)) {
      if (!Array.isArray(arr)) continue;
      const valid = arr
        .filter((m) => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
        .slice(-MAX_STORED_MSGS_PER_THREAD);
      if (valid.length > 0) clean[k] = valid;
    }
    return clean;
  } catch (_) {
    return {};
  }
}

const histories = loadStoredHistories();
const recentFallbackByKey = {};

function saveHistories() {
  try {
    const compact = {};
    for (const [k, arr] of Object.entries(histories)) {
      if (Array.isArray(arr) && arr.length > 0) {
        compact[k] = arr.slice(-MAX_STORED_MSGS_PER_THREAD);
      }
    }
    if (Object.keys(compact).length === 0) {
      localStorage.removeItem(CALL_HISTORY_KEY);
    } else {
      localStorage.setItem(CALL_HISTORY_KEY, JSON.stringify(compact));
    }
  } catch (_) {}
}

function clearAllHistories() {
  Object.keys(histories).forEach((k) => { delete histories[k]; });
  Object.keys(recentFallbackByKey).forEach((k) => { delete recentFallbackByKey[k]; });
  activeCharId = 'torrence';
  try { localStorage.removeItem(CALL_HISTORY_KEY); } catch (_) {}
  refresh();
}

function hasStoredHistory() {
  return Object.values(histories).some((arr) => Array.isArray(arr) && arr.length > 0);
}
let activeCharId = 'torrence';
let isGenerating = false;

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
    setStatus('idle', 'Instant Crystal Bird Chat ready! (Optional: click “⚡ Load Browser LLM” for local AI.)');
  } else {
    setStatus('fallback', 'Instant Crystal Bird Chat ready!');
  }
  return false;
}

async function loadWebLLM() {
  if (!('gpu' in navigator)) {
    setStatus('fallback', 'WebGPU not supported here — using Instant Crystal Bird Chat.');
    return null;
  }
  const desiredModel = (els.modelSelect && els.modelSelect.value) || 'Llama-3.2-1B-Instruct-q4f32_1-MLC';
  if (webllmEngine && loadedModelId === desiredModel) {
    setStatus('webllm', `In-Browser LLM Ready (${desiredModel.split('-Instruct')[0]})`);
    return webllmEngine;
  }
  if (webllmLoadPromise) return webllmLoadPromise;

  setStatus('loading', `Loading ${desiredModel.split('-Instruct')[0]} in background worker…`);
  webllmLoadPromise = (async () => {
    try {
      const adapter = await navigator.gpu.requestAdapter();
      if (!adapter) throw new Error('No WebGPU adapter available');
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
        setStatus('fallback', 'GPU memory limit reached — switched safely to Instant Crystal Bird Chat.');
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
      console.warn('WebLLM load failed, staying on Instant Crystal Bird Chat:', err);
      if (webllmWorker) {
        try { webllmWorker.terminate(); } catch (_) {}
        webllmWorker = null;
      }
      webllmEngine = null;
      loadedModelId = null;
      setStatus('fallback', 'WebGPU LLM unavailable — using Instant Crystal Bird Chat.');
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
    const csNote = ctx.coupleStyle === 'loud_proud'
      ? ' You are a Loud & Proud couple who loves showing off how into each other you are!'
      : ctx.coupleStyle === 'secret'
        ? ' You are in a thrilling secret romance—nobody at Linnet knows yet!'
        : ctx.coupleStyle === 'private'
          ? ' You are a sweet, private couple who keeps your romance tender and just between the two of you.'
          : ctx.coupleStyle === 'playful'
            ? ' You are a playful, teasing couple who banters and flirts nonstop!'
            : '';
    relLine = `You and ${caller} are dating and you really like them. Be sweet, warm, and a little playful.${csNote}`;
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

  const low = String(userMsg || '').toLowerCase();
  const loreBits = [];
  if (/tanut|seeislow|welmelut|muffin|pie|snack|food|pet/.test(low)) {
    loreBits.push('Tanuties and seeislows are cute creatures; welmeluts, dimpleberry muffins, and bomb pies are snacks.');
  }
  if (/techie|jezzy|brother|pollut/.test(low)) {
    loreBits.push('The Techies are the enemies behind the pollution and Lea’s missing brother Jezzy.');
  }
  const loreLine = loreBits.length ? ` Context: ${loreBits.join(' ')}` : '';
  const persLine = (window.PersonalitySystem && window.PersonalitySystem.buildLlmPersonalityPrompt)
    ? ` ${window.PersonalitySystem.buildLlmPersonalityPrompt(ctx.callerId || 'lea', ctx.id, Boolean(ctx.isDatingThisChar))}`
    : '';

  return `${persona} You are talking to ${caller}. ${relLine}${persLine}${loreLine} Reply directly to what ${caller} just said in 1-2 short natural sentences. If they ask you to pick between two things, always pick one and give a fun opinion—never say "personal preference" or "it depends". Never bring up random unrelated topics.`;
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

function pickNonRepeating(hKey, options) {
  if (!options || !options.length) return '';
  const recent = recentFallbackByKey[hKey] || [];
  const fresh = options.filter((o) => !recent.includes(o));
  const pool = fresh.length ? fresh : options;
  const chosen = pool[Math.floor(Math.random() * pool.length)];
  recentFallbackByKey[hKey] = [...recent.slice(-5), chosen];
  return chosen;
}

function generateSmartFallbackReply(ctx, userMsg) {
  const raw = String(userMsg || '').trim();
  const msg = raw.toLowerCase();
  const id = ctx.id;
  const s = ctx.shortName;
  const caller = ctx.callerShort || 'Lea';
  const isLeaCaller = !ctx.callerId || ctx.callerId === 'lea';
  const romLvl = (window.NatureGame && window.NatureGame.getRomanceLevel) ? window.NatureGame.getRomanceLevel() : 5;
  const noRom = romLvl === 0;
  const hKey = getHistoryKey(ctx);
  const isHostile = ctx.otherRel === 'enemy' || ctx.otherRel === 'wary';
  const isCrush = !noRom && (ctx.otherRel === 'big_crush' || ctx.otherRel === 'crush');
  const isDating = !noRom && Boolean(ctx.isDatingThisChar);

  if (id === 'jezzy') {
    return pickNonRepeating(hKey, isLeaCaller ? [
      `*kzzzt—* “L-Lea? Is that really my big sister? I’m hiding near the tall silver towers—be careful of the Techies… *static*”`,
      `*crackle* “Lea!! Don’t let Mom and Dad worry too much, okay? I’m being brave… hurry! *static*”`,
      `*kzzzt* “I can hear the Techies walking outside—I’ll keep my Bird hidden till you find me, Lea!”`,
    ] : [
      `*kzzzt—* “H-hello? ${caller}? Please tell my sister Lea I’m okay—watch out for the Techies… *static*”`,
      `*crackle* “${caller}, please hurry and tell Lea I’m staying hidden!”`,
    ]);
  }

  // 0) Personality Points (0–10) dynamic reply overrides (slip-ups, cold compassion, short temper, blunt truth!)
  if (ctx._persOverrideReply) {
    return ctx._persOverrideReply;
  }
  if (window.PersonalitySystem) {
    const tPts = window.PersonalitySystem.getPoints(id);
    if (isDating && (tPts.honesty <= 2 || tPts.loyalty <= 2)) {
      const fling = window.PersonalitySystem.getPartnerSecretFling(id, ctx.callerId || 'lea');
      if (fling && (tPts.honesty === 0 || Math.random() < 0.6)) {
        return `“Haha yeah, totally, ${fling.shortName}—WAIT!! I MEAN ${caller}!! Sorry, uh, ${fling.shortName} just walked past—I mean, bad signal!!” (⚠️ ${s}’s Honesty is ${tPts.honesty}/10!)`;
      }
    }
    if (tPts.compassion <= 2 && /sad|cry|upset|hurt|scared|worried|bad day/.test(msg)) {
      return `“Look, ${caller}, I’m not really the pep-talk type. You’ll get over it.” (❄️ Compassion ${tPts.compassion}/10)`;
    }
    if (tPts.honesty >= 8 && /honest|truth|think of me/.test(msg)) {
      return `“Alright, 100% straight truth with zero sugarcoating, ${caller}: I genuinely respect you, and you never have to guess where you stand with me.” (💎 Honesty ${tPts.honesty}/10)`;
    }
  }

  // 1) Hostile / Rude / Mean / Breakup messages
  if (/\b(shut up|shut|hate you|stupid|idiot|annoying|go away|leave me alone|ugly|loser|jerk|break up|dumping you|we're done|we are done)\b/.test(msg)) {
    const rudeMap = {
      torrence: [
        `Torrence’s smile vanishes on the Crystal Bird screen. “Whoa—okay, ${caller}. If you’re going to talk to me like that, you can call me back when you cool off.”`,
        `“Seriously, ${caller}? That was cold. Don’t call my Bird just to snap at me.”`,
      ],
      birkz: [
        `Birkz blinks, looking genuinely hurt. “Hey… ${caller}, what did I even do? You don’t have to be mean to me.”`,
        `“Ouch. Okay… I’ll give you some space, ${caller}. Call me when you want to talk for real.”`,
      ],
      weliem: [
        `Weliem’s expression turns ice-flat. “Don’t waste my time calling me just to start a fight, ${caller}.”`,
        `“Say whatever you want, ${caller}. I’m hanging up until you act like yourself again.”`,
      ],
      ylera: [
        `Ylera gasps so loud the Bird mic clips. “EXCUSE ME?! ${caller}, what has gotten into you?! That actually hurt my feelings!”`,
        `“Whoa, chill out ${caller}! I’m your friend—don’t take your bad mood out on me!”`,
      ],
      iezen: [
        `A tiny thundercloud cracks right behind Iezen on screen. “Excuse me?! You did NOT just call my Bird to talk to me like that, ${caller}. Goodbye!”`,
        `“Oh, PLEASE. Keep talking like that and see how fast I block your thumbprint, ${caller}.”`,
      ],
      lezel: [
        `Lezel frowns softly on the Bird screen. “${caller}, sweetheart… I know things have been stressful, but please don’t snap at your mom like that. Tell me what’s really wrong.”`,
      ],
      colper: [
        `Colper sighs gently. “Hey, take a breath, kiddo. Whatever’s got you upset, we’ll figure it out together.”`,
      ],
    };
    return pickNonRepeating(hKey, rudeMap[id] || [
      `${s} stiffens on the screen. “Whoa—that was pretty harsh, ${caller}. Let’s talk when you’ve cooled down.”`,
    ]);
  }

  // 2) Crying / Sad / Scared / Worried / Heartbroken
  if (/\b(cry|crying|sob|sobbing|sad|scared|terrified|worried|heartbroken|depressed|lonely|hurt|nightmare|anxious|stressed|overwhelmed|breakup)\b/.test(msg)) {
    if (isHostile) {
      return pickNonRepeating(hKey, [
        `${s} hesitates, their cold expression cracking for a second. “Look… we’re not exactly best friends right now, ${caller}, but are you actually okay?”`,
        `“Hey… even if I’m still mad at you, take a deep breath, ${caller}. You’re going to get through this.”`,
      ]);
    }
    const comfortMap = {
      torrence: [
        `Torrence leans right up to his Bird, voice dropping soft and steady. “Hey, hey—breathe, ${caller}. Don’t cry, okay? Stay right where you are—I’m Misting over with warm cider in two minutes.”`,
        `“I hate hearing you upset like this, ${caller}. Whatever happened, you don’t have to face it alone—I’ve got you.”`,
      ],
      birkz: [
        `Birkz’s eyes go wide with instant worry. “Oh no—${caller}, please don’t cry! I’m grabbing a whole box of dimpleberry muffins and coming right over, okay? You’re not alone.”`,
        `“Hey, listen to my voice, ${caller}. Take one slow breath with me. Whatever’s hurting you, we’re going to fix it together.”`,
      ],
      weliem: [
        `Weliem’s guarded look softens completely. “Hey. Look at me on the screen, ${caller}. Tell me who or what upset you—I’m not letting anyone hurt you.”`,
        `“You don’t have to pretend you’re fine with me, ${caller}. Stay on the line as long as you need.”`,
      ],
      ylera: [
        `Ylera practically lunges at her Crystal Bird. “NOOO ${caller}!! Who made you cry?! Tell me RIGHT NOW—I’m Misting straight to your room with blankets and snacks!”`,
        `“Hey, bestie, I’ve got you!! Don’t even try to hide it—let it all out, I’m right here!”`,
      ],
      iezen: [
        `The little raincloud over Iezen softens into warm mist. “Hey… don’t cry, ${caller}. Seriously, you’re way stronger than whatever’s messing with your head right now. Talk to me.”`,
      ],
      lezel: [
        `Lezel’s face fills with fierce motherly warmth. “Oh, my sweet ${caller}… come home right now, or let me Mist straight to you. Nobody gets to make you feel this way.”`,
      ],
      colper: [
        `Colper’s voice is warm and rock-steady. “I’m right here, kiddo. Take all the time you need—your mom and I are always in your corner.”`,
      ],
    };
    return pickNonRepeating(hKey, comfortMap[id] || [
      `${s} leans closer to the screen with genuine concern. “Hey, ${caller}… take a deep breath. I’m right here—tell me what happened.”`,
    ]);
  }

  // 3) Apologies
  if (/\b(sorry|apologize|my bad|forgive me|i messed up|didn't mean to)\b/.test(msg)) {
    if (isHostile) {
      return pickNonRepeating(hKey, [
        `${s} studies you quietly through the Bird glow. “Okay… I appreciate you actually saying sorry, ${caller}. Give me a little time, alright?”`,
        `“Alright, ${caller}. That’s a start. Just prove you mean it next time we see each other at Linnet.”`,
      ]);
    }
    return pickNonRepeating(hKey, [
      `${s} softens immediately with a warm smile. “Hey, don’t beat yourself up, ${caller}—we’re totally okay.”`,
      `“Apology accepted, ${caller}! Honestly, I’m just glad you called.”`,
    ]);
  }

  // 4) "A or B" choice questions — ALWAYS pick one with personality!
  const orMatch = raw.match(/\b([a-zA-Z0-9'\- ]{2,28})\s+or\s+([a-zA-Z0-9'\- ]{2,28})\??$/i);
  if (orMatch) {
    const optA = orMatch[1].replace(/^(do you like|would you rather|which is better|should i pick|do you prefer|is)\s+/i, '').trim();
    const optB = orMatch[2].replace(/\?+$/, '').trim();
    const pickFirst = (id.length + raw.length) % 2 === 0;
    const chosen = pickFirst ? optA : optB;
    const other = pickFirst ? optB : optA;
    return pickNonRepeating(hKey, [
      `“Definitely ${chosen}! No contest—${other} doesn’t even come close, ${caller}.”`,
      `“Ooh, ${chosen} for sure! Wait—don’t tell me you’re team ${other}, ${caller}?”`,
      `“100% ${chosen}. Anyone picking ${other} is crazy, haha.”`,
    ]);
  }

  // 5) Asking about another character (Gossip / Tea!)
  const otherNames = ['torrence', 'birkz', 'weliem', 'ylera', 'iezen', 'lea', 'rochin', 'kaelen', 'dorian', 'rockus', 'semenaia'];
  const mentioned = otherNames.find((n) => n !== id && new RegExp(`\\b${n}\\b`, 'i').test(msg));
  if (mentioned) {
    const cap = mentioned[0].toUpperCase() + mentioned.slice(1);
    if (mentioned === 'rockus') {
      return pickNonRepeating(hKey, [
        `“Professor Rockus? Honestly, he gives me the creeps, ${caller}. Something about the way he talks about Techies is super suspicious.”`,
        `“Shh—don’t say Rockus too loud on Bird! I swear he’s hiding way more than he lets on in class.”`,
      ]);
    }
    if (mentioned === 'semenaia') {
      return `“Coach Semenaia nearly made me run twenty laps in Synergy Gym today—my legs are still shaking!”`;
    }
    if (isDating && !noRom && ['torrence', 'birkz', 'weliem', 'lea', 'ylera', 'iezen'].includes(mentioned)) {
      return pickNonRepeating(hKey, [
        `${s} raises an eyebrow playfully. “Ooh, why are you asking me about ${cap}, ${caller}? Should I be jealous right now?”`,
        `“${cap} is cool and all, ${caller}… just as long as you remember who your favorite person at Linnet is!”`,
      ]);
    }
    const gossipLines = {
      torrence: `“Torrence acts all cool and breezy, but half the hallway loses their minds when he walks past—and he gets way shyer than he admits!”`,
      birkz: `“Birkz is literally the sweetest guy at Linnet—every time he gets flustered, pebbles start floating off the floor around his boots!”`,
      weliem: `“Weliem tries to act all mysterious and stoic, ${caller}, but he’s fiercely loyal once he actually trusts you.”`,
      ylera: `“Ylera knows EVERY piece of gossip at Linnet five minutes before it even happens—and she’s already planning three matchmaking schemes!”`,
      iezen: `“Iezen acts tough with her little thundercloud, ${caller}, but deep down she actually cares way more than she lets on.”`,
      lea: `“Lea? Scoring 1000 on her very first day AND having opalescent mood hair—she’s basically a Linnet legend already!”`,
      rochin: `“Rochin? Oh, Iezen talks about him nonstop whenever she thinks nobody is listening!”`,
    };
    if (gossipLines[mentioned]) return gossipLines[mentioned];
    return `“${cap}? They’ve been all over the Linnet hallways lately—why, did something happen with ${cap}, ${caller}?”`;
  }

  // 6) Romantic / Flirting / Kissing / Missing you / Asking feelings
  if (/\b(like me|love me|i love you|i like you|miss you|missed you|kiss|snog|hug|cuddle|crush|date|dating|boyfriend|girlfriend|think of me|feel about me|marry|cute|handsome|pretty|gorgeous|hot|locker)\b/.test(msg)) {
    if (noRom) {
      return pickNonRepeating(hKey, [
        `“Haha, you’re one of my favorite friends at Linnet, ${caller}! Always got your back.”`,
        `“Best squad in Nature, ${caller}—glad we’re on the same team!”`,
      ]);
    }
    if (isDating) {
      return pickNonRepeating(hKey, [
        `${s} grins so wide their cheeks turn pink on screen. “Stop it, ${caller}—you’re going to make me blush right in the hallway! I’m crazy about you.”`,
        `“Are you kidding, ${caller}? Counting down the minutes till I can see you in person again… maybe sneak away from class for five minutes?”`,
        `“Hearing you say that on Bird just made my whole week, ${caller}. You’re literally the best thing that’s happened to me at Linnet.”`,
      ]);
    }
    if (ctx.datingOther) {
      return `“Hey, ${caller}… you’re awesome, really—but I’m dating ${ctx.datingOther} right now. Hope we can stay cool as friends, okay?”`;
    }
    if (ctx.brokeUpWithLea) {
      return `“Look, ${caller}… breaking up wasn’t easy for me either. I still care about you, I just need a little time to sort my head out.”`;
    }
    if (isCrush) {
      return pickNonRepeating(hKey, [
        `${s} freezes, ears turning bright crimson on the Crystal Bird screen! “W-wait, ${caller}—you can’t just say stuff like that out of nowhere!! …Wait, do you actually mean it?”`,
        `“Okay, my heart is literally pounding right now, ${caller}… you mean way more to me than just a friend, alright?”`,
      ]);
    }
    if (ctx.category === 'family') {
      return `“Love you too, ${caller}! Always in your corner, no matter what.”`;
    }
    if (isHostile) {
      return `“Whoa—slow down, ${caller}. We’re definitely not on that level right now.”`;
    }
    return pickNonRepeating(hKey, [
      `${s} blinks, smiling shyly. “Whoa, smooth move, ${caller}—are you trying to make me blush over Crystal Bird?”`,
      `“You’re honestly way braver and sweeter than anyone else at Linnet, ${caller}. Keep talking like that and I’m going to start getting ideas!”`,
    ]);
  }

  // 7) Opal Moon Dance / Outfits / Dresses
  if (/\b(dance|ball|masquerade|gala|dress|outfit|wardrobe|wear|prom|slow dance)\b/.test(msg)) {
    return pickNonRepeating(hKey, isDating ? [
      `“I CANNOT wait for the Opal Moon Dance with you, ${caller}—save every single slow song for me, deal?”`,
      `“Whatever you wear to the dance, ${caller}, you’re going to outshine every lantern in Bloom Plaza!”`,
    ] : [
      `“Everyone at Linnet is obsessed with the Opal Moon Dance right now! Ylera’s already tried on like seven outfits, ${caller}.”`,
      `“Are you going to the Opal Moon Dance, ${caller}? Word is the theme changes every single night—it’s going to be wild!”`,
    ]);
  }

  // 8) Techies / Jezzy / Mission / Spiders / Woods
  if (/\b(techie|techies|jezzy|brother|pollution|mission|plan|woods|spider|darkness|normal land)\b/.test(msg)) {
    if (id === 'lezel') return `Lezel’s face pales on screen. “${caller}, please promise me you won’t go near the Techies or the dark woods alone!”`;
    if (id === 'colper') return `“The Techies cover their tracks well, kiddo. Keep your friends close and don’t take reckless risks, okay?”`;
    if (id === 'weliem') return `“I’ve been tracking every Techie rumor around the border, ${caller}. Stick close to me—we’re bringing Jezzy home.”`;
    if (id === 'birkz') return `“My parents are quietly asking around about the Techies too. Whatever we find, ${caller}, I’m right beside you.”`;
    return pickNonRepeating(hKey, [
      `“I’m keeping my ears open for any clue about the Techies and Jezzy, ${caller}—the second I hear anything, I’m Misting straight to you!”`,
      `“Between the purple woods and Professor Rockus acting shady, something big is definitely coming, ${caller}. Stay sharp!”`,
    ]);
  }

  // 9) Powers / Magic / Classes / School / Homework / Food
  if (/\b(power|magic|opal|wind|gravity|shadow|mist|rain|tidal|elemental|class|study|school|linnet|homework|teacher|food|muffin|pie|hungry|lunch|snack)\b/.test(msg)) {
    return pickNonRepeating(hKey, [
      `“Haha, don’t even remind me about Power Studies, ${caller}—I almost blasted my notebook across the room today! Want to grab dimpleberry muffins later?”`,
      `“Linnet classes are intense, right? At least lunchroom pastries make surviving Professor Rockus’s lectures worth it!”`,
      `“Honestly, watching your powers grow has been wild, ${caller}. Let’s practice together in the courtyard after class!”`,
    ]);
  }

  // 10) Greetings / "What are you up to?" / "Where are you?"
  if (/^(hi|hey|hello|yo|sup|hiya|good morning|good night|morning|night)\b|what are you (doing|up to)|where are you|how are you|how's it going|what's up/.test(msg)) {
    if (isHostile) {
      return pickNonRepeating(hKey, [
        `“Oh, it’s you, ${caller}. What do you want?”`,
        `“I’m busy right now, ${caller}. Make it quick.”`,
      ]);
    }
    if (isDating) {
      return pickNonRepeating(hKey, [
        `“Hey, you! I was literally staring at my Crystal Bird hoping you’d call. What are you up to, ${caller}?”`,
        `“Just hanging out by the Bloom lanterns thinking about you, ${caller}! Miss me already?”`,
      ]);
    }
    if (isCrush) {
      return pickNonRepeating(hKey, [
        `“H-hey, ${caller}! I was just—uh, totally not waiting for you to call or anything! What’s going on?”`,
        `“Hey ${caller}! Just dodging Ylera in the hallway—so glad you called!”`,
      ]);
    }
    return pickNonRepeating(hKey, [
      `“Hey ${caller}! Just hanging out in Bloom Plaza grabbing a warm dimpleberry muffin—what’s going on?”`,
      `“Hey! Perfect timing, ${caller}—I was just taking a break from Power Studies. What’s up?”`,
    ]);
  }

  // 11) General Questions ("?", why, how, who, when, what)
  if (raw.endsWith('?') || /^(what|why|how|who|when|where|can|will|do|are|is|should)\b/.test(msg)) {
    if (isHostile) {
      return pickNonRepeating(hKey, [
        `“Why are you asking me, ${caller}? Figure it out yourself.”`,
        `“Honestly, I don’t really feel like chatting right now, ${caller}.”`,
      ]);
    }
    const qMap = {
      torrence: [
        `Torrence tilts his head with a warm smirk. “Good question, ${caller}—honestly, I’d say trust your gut and go for the bold move.”`,
        `“Hmm… knowing Linnet? Expect the unexpected, ${caller}. Want me to back you up?”`,
      ],
      birkz: [
        `Birkz grins warmly. “Honestly, ${caller}, I think you’ve got way better instincts than you give yourself credit for! What do you think?”`,
        `“Haha, you always ask the best questions, ${caller}. Whatever you decide, I’m on your team.”`,
      ],
      weliem: [
        `Weliem thinks for a beat. “Keep it simple, ${caller}. Don’t overthink it—just watch who actually shows up for you.”`,
        `“Straight answer? Trust the people who’ve had your back from day one, ${caller}.”`,
      ],
      ylera: [
        `Ylera gasps with sparkling eyes. “OOOOH okay, hear me out ${caller}—I have THREE theories about that and they’re all iconic!”`,
        `“Wait—are we spilling tea right now?! Tell me EVERYTHING, ${caller}!”`,
      ],
      iezen: [
        `Iezen raises an eyebrow smoothly. “Obviously I’ve got the smartest answer for that, ${caller}—just don’t act surprised when I’m right.”`,
      ],
    };
    return pickNonRepeating(hKey, qMap[id] || [
      `“Hmm, honestly ${caller}? I’d say go with whatever feels right to you—and tell me how it turns out!”`,
      `“Good question, ${caller}! Let’s talk about it in person at Bloom Plaza later!”`,
    ]);
  }

  // 12) Natural, character-specific conversational replies (NO MORE "wait what do u mean lol?")
  if (isHostile) {
    return pickNonRepeating(hKey, [
      `“Uh-huh. Look, ${caller}, if that’s all, I’ve got places to be.”`,
      `“Cool story, ${caller}. Call me when you actually have something important to say.”`,
    ]);
  }
  const naturalMap = {
    torrence: [
      `Torrence laughs softly through the Bird, wind rustling behind him. “Haha, you’re hilarious, ${caller}—seriously, talking to you always makes my day way better.”`,
      `“Wait, hold on—say more about that, ${caller}! You can’t just drop that and leave me hanging.”`,
      `“Honestly, only you would bring that up out of nowhere, ${caller}. Meet me by the courtyard arches later?”`,
    ],
    birkz: [
      `Birkz chuckles warmly, a couple tiny pebbles floating behind his shoulder on screen. “Haha, I love how random our calls get, ${caller}. Tell me more!”`,
      `“That actually makes total sense, ${caller}! Wait—are you free after Power Studies to hang out?”`,
      `“You always know how to make me smile, ${caller}. Seriously, best call of the day.”`,
    ],
    weliem: [
      `A rare, quiet smirk crosses Weliem’s face. “Fair point, ${caller}. You’re sharper than half the upperclassmen at Linnet.”`,
      `“Got it. Keep me posted, ${caller}—my Bird’s always on if you need backup.”`,
      `“Heh. You’ve got a way of making even a crazy day at Linnet feel lighter, ${caller}.”`,
    ],
    ylera: [
      `Ylera squeals happily in a puff of pastel Mist. “WAIT A SECOND ${caller}—I am SO glad you told me that!! We need a full emergency snack-and-gossip session tonight!”`,
      `“OMG stop, ${caller}, that’s iconic!! Tell me the next part right now!!”`,
      `“Honestly, you and I have the best conversations in all of Nature, ${caller}!”`,
    ],
    iezen: [
      `Iezen smirks with a tiny glint of amusement. “Okay, I’ll admit it—that was actually pretty entertaining, ${caller}. Go on.”`,
      `“Hmph… fair enough, ${caller}. You’re definitely not boring, I’ll give you that.”`,
    ],
    lezel: [
      `Lezel smiles warmly on screen. “I love hearing your voice, ${caller}. Make sure you’re eating enough and getting rest between classes, okay?”`,
      `“That sounds wonderful, sweetheart. Come tell your dad and me all about it at dinner!”`,
    ],
    colper: [
      `Colper grins proudly. “Sounds like you’re handling Linnet like a pro, ${caller}! Keep it up, kiddo.”`,
      `“Haha, I’m glad you called to tell me, ${caller}. Your mom and I are so proud of you.”`,
    ],
  };
  return pickNonRepeating(hKey, naturalMap[id] || [
    `${s} smiles warmly on the Crystal Bird screen. “Haha, tell me more about that, ${caller}—I’m all ears!”`,
    `“Honestly, calling you is way more fun than studying, ${caller}. What else is going on?”`,
  ]);
}

async function generateReply(ctx, userMsg, onToken) {
  const systemPrompt = buildSystemPrompt(ctx, userMsg);
  const rawHist = histories[getHistoryKey(ctx)] || [];
  // Exclude the trailing user message that sendMessage() just pushed so we never send it twice!
  const trimmedHist = (rawHist.length > 0 && rawHist[rawHist.length - 1].role === 'user' && rawHist[rawHist.length - 1].content === userMsg)
    ? rawHist.slice(0, -1)
    : rawHist;
  const hist = trimmedHist.slice(-6);

  // Tier 1: Chrome Built-in AI (instant if already available)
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
        const caller = ctx.callerShort || 'Lea';
        const convo = hist.map((m) => `${m.role === 'user' ? caller : ctx.shortName}: ${m.content}`).join('\n');
        const prompt = convo ? `${convo}\n${caller}: ${userMsg}\n${ctx.shortName}:` : `${caller}: ${userMsg}\n${ctx.shortName}:`;
        const out = await session.prompt(prompt);
        if (session.destroy) session.destroy();
        const cleaned = String(out || '').trim();
        if (cleaned) {
          onToken(cleaned);
          return cleaned;
        }
      }
    } catch (err) {
      console.warn('Built-in AI error, falling back:', err);
    }
  }

  // Tier 2: WebLLM (ONLY if the user explicitly loaded it — never stall a message with a 1GB download!)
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
        max_tokens: 70,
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

  // Tier 3: Instant Character-Specific Smart Reply
  const fallback = generateSmartFallbackReply(ctx, userMsg);
  onToken(fallback);
  return fallback;
}

function getHistoryKey(ctx) {
  return `${(ctx && ctx.callerId) || 'lea'}->${(ctx && ctx.id) || activeCharId}`;
}

function renderQuickChips(ctx) {
  if (!els.quickChips || !ctx) return;
  const romLvl = (window.NatureGame && window.NatureGame.getRomanceLevel) ? window.NatureGame.getRomanceLevel() : 5;
  const noRom = romLvl === 0;
  let chips = [];
  if (ctx.id === 'jezzy') {
    chips = [
      { label: 'Jezzy, are you okay?!', msg: 'Jezzy, are you okay? Where are you?!' },
      { label: 'We’re coming to save you!', msg: 'Hang in there—we have a plan to save you from the Techies!' },
    ];
  } else if (ctx.category === 'family') {
    chips = [
      { label: 'Hey! How’s home?', msg: 'Hey! How is everything at home?' },
      { label: 'Any news about Jezzy?', msg: 'Have you heard any news about Jezzy or the Techies?' },
      { label: 'I miss you!', msg: 'I miss you so much!' },
    ];
  } else if (ctx.otherRel === 'enemy' || ctx.otherRel === 'wary') {
    chips = [
      { label: 'I’m sorry—can we talk?', msg: 'Hey… I’m sorry about how things went. Can we talk?' },
      { label: 'Why are you mad at me?', msg: 'Be honest—why are you so mad at me?' },
      { label: 'Any news on the Techies?', msg: 'Have you heard anything new about the Techies?' },
    ];
  } else if (!noRom && ctx.isDatingThisChar) {
    chips = [
      { label: '♥ I miss you!', msg: 'I miss you already! What are you up to?' },
      { label: '✨ Ready for the dance?', msg: 'Are you excited for the Opal Moon Dance with me?' },
      { label: 'Spill some Linnet tea!', msg: 'What’s the latest gossip about Ylera or Torrence?' },
    ];
  } else if (!noRom) {
    chips = [
      { label: 'What do you think of me?', msg: 'Be honest… what do you really think of me?' },
      { label: '✨ Excited for the dance?', msg: 'Are you going to the Opal Moon Dance?' },
      { label: 'Any news on the Techies?', msg: 'Have you heard anything new about the Techies or Jezzy?' },
    ];
  } else {
    chips = [
      { label: 'What are you up to?', msg: 'Hey! What are you up to right now?' },
      { label: 'Any news on the Techies?', msg: 'Have you heard anything new about the Techies or Jezzy?' },
      { label: 'Sun or rain?', msg: 'Quick question—do you like sun or rain better?' },
    ];
  }

  const frag = document.createDocumentFragment();
  chips.forEach((c) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'call-chip';
    btn.dataset.msg = c.msg;
    btn.textContent = c.label;
    frag.appendChild(btn);
  });
  els.quickChips.replaceChildren(frag);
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
    const persSnap = window.PersonalitySystem
      ? (() => {
          const pp = window.PersonalitySystem.getPoints(ctx.id);
          return ` • 🤖 NPC (💛${pp.compassion} 🛡️${pp.loyalty} 💎${pp.honesty})`;
        })()
      : '';
    els.contactRels.textContent = `${caller} → ${ctx.shortName}: ${ctx.leaRelLabel} (${ctx.leaScore}) • ${ctx.shortName} → ${caller}: ${ctx.otherRelLabel} (${ctx.otherScore})${extra}${persSnap}`;
  }
  renderQuickChips(ctx);
}

function createMessageBubble(role, senderLabel, content, extraClass = '') {
  const bubble = document.createElement('div');
  bubble.className = `call-bubble ${role === 'user' ? 'from-lea' : 'from-other'}${extraClass ? ` ${extraClass}` : ''}`;
  const label = document.createElement('div');
  label.className = 'call-bubble-sender';
  label.textContent = senderLabel;
  const body = document.createElement('div');
  body.className = 'call-bubble-text';
  body.textContent = content;
  bubble.appendChild(label);
  bubble.appendChild(body);
  return { bubble, body };
}

function renderMessages() {
  if (!els.messages || !window.NatureGame) return;
  const ctx = window.NatureGame.getCharacterContext(activeCharId);
  const callerUpper = (ctx && ctx.callerShort ? ctx.callerShort : 'Lea').toUpperCase();
  const hist = histories[getHistoryKey(ctx)] || [];

  if (hist.length === 0 && ctx) {
    const intro = document.createElement('div');
    intro.className = 'call-empty-hint';
    intro.textContent = ctx.id === 'jezzy'
      ? 'Weak Crystal Bird signal detected… type a message to see if it reaches Jezzy.'
      : `Connected to ${ctx.name}’s Crystal Bird as ${ctx.callerShort || 'Lea'}! Type anything—gossip, romance, questions, or vent!`;
    els.messages.replaceChildren(intro);
    return;
  }

  const frag = document.createDocumentFragment();
  const otherUpper = ctx ? ctx.shortName.toUpperCase() : 'THEM';
  for (let i = 0; i < hist.length; i++) {
    const m = hist[i];
    const { bubble } = createMessageBubble(
      m.role,
      m.role === 'user' ? `YOU (${callerUpper})` : otherUpper,
      m.content
    );
    frag.appendChild(bubble);
  }
  els.messages.replaceChildren(frag);
  els.messages.scrollTop = els.messages.scrollHeight;
}

function refresh() {
  if (!window.NatureGame || !els.charSelect) return;
  const ids = window.NatureGame.getCallableCharacters();
  const prev = els.charSelect.value || activeCharId;
  const frag = document.createDocumentFragment();
  for (let i = 0; i < ids.length; i++) {
    const id = ids[i];
    const c = window.CHARACTERS[id];
    const opt = document.createElement('option');
    opt.value = id;
    opt.textContent = c ? c.name : id;
    frag.appendChild(opt);
  }
  els.charSelect.replaceChildren(frag);
  if (prev && ids.includes(prev)) activeCharId = prev;
  else if (ids.length) activeCharId = ids[0];
  els.charSelect.value = activeCharId;
  renderContactHeader();
  renderMessages();
}

async function sendMessage(text) {
  const clean = String(text || '').trim();
  if (!clean || isGenerating || !window.NatureGame) return;
  const targetId = activeCharId;
  const ctx = window.NatureGame.getCharacterContext(targetId);
  if (!ctx) return;

  isGenerating = true;
  if (els.input) els.input.value = '';
  if (els.btnSend) els.btnSend.disabled = true;

  const hKey = getHistoryKey(ctx);
  const wasEmpty = !histories[hKey] || histories[hKey].length === 0;
  histories[hKey] = histories[hKey] || [];
  histories[hKey].push({ role: 'user', content: clean });
  saveHistories();

  const callerUpper = (ctx.callerShort || 'Lea').toUpperCase();
  if (wasEmpty) els.messages.replaceChildren();
  const { bubble: userBubble } = createMessageBubble('user', `YOU (${callerUpper})`, clean);
  els.messages.appendChild(userBubble);
  if (window.ArcadeAudio) window.ArcadeAudio.click();

  const { bubble: replyBubble, body } = createMessageBubble('assistant', ctx.shortName.toUpperCase(), '…', 'streaming');
  els.messages.appendChild(replyBubble);
  els.messages.scrollTop = els.messages.scrollHeight;

  try {
    // Shift Personality Points based on what YOU said on the Crystal Bird!
    let persCallRes = null;
    if (window.PersonalitySystem && window.PersonalitySystem.analyzeFreeTextInteraction) {
      persCallRes = window.PersonalitySystem.analyzeFreeTextInteraction(ctx.callerId || 'lea', targetId, clean, 'bird_call');
      if (persCallRes && persCallRes.overrideReply) {
        ctx._persOverrideReply = persCallRes.overrideReply;
      }
    }
    const finalReply = await generateReply(ctx, clean, (partial) => {
      if (activeCharId === targetId) {
        body.textContent = partial;
        els.messages.scrollTop = els.messages.scrollHeight;
      }
    });
    if (activeCharId === targetId) {
      replyBubble.classList.remove('streaming');
    }
    histories[hKey].push({ role: 'assistant', content: finalReply });
    saveHistories();
    if (window.ArcadeAudio) window.ArcadeAudio.chime();

    const persApplied = (persCallRes && persCallRes.appliedSelf) || [];
    const persProg = (persApplied && persApplied.progressed) || [];
    if ((persApplied.length > 0 || persProg.length > 0) && els.messages && activeCharId === targetId) {
      const hasDrop = persApplied.some((c) => c.delta < 0);
      const pPill = document.createElement('div');
      pPill.className = 'call-rel-pill';
      pPill.style.cssText = hasDrop
        ? 'align-self:center;font-size:11px;padding:4px 10px;border-radius:999px;margin:2px 0 6px;font-weight:700;background:rgba(239,68,68,0.2);border:1px solid rgba(248,113,113,0.6);color:#fecaca;'
        : 'align-self:center;font-size:11px;padding:4px 10px;border-radius:999px;margin:2px 0 6px;font-weight:700;background:rgba(56,189,248,0.18);border:1px solid rgba(125,211,252,0.55);color:#bae6fd;';
      const parts = [
        ...persApplied.map((c) => {
          const m = window.PersonalitySystem && window.PersonalitySystem.TRAIT_MAP[c.trait];
          return `${m ? m.icon : ''} ${m ? m.label : c.trait} ${c.delta > 0 ? `+${c.delta}` : c.delta} (${c.nextVal}/10)`;
        }),
        ...persProg.map((pr) => {
          const m = window.PersonalitySystem && window.PersonalitySystem.TRAIT_MAP[pr.trait];
          return `${m ? m.icon : ''} ${m ? m.label : pr.trait} effort ${pr.progress}/${pr.needed} → ${pr.nextTarget}/10`;
        }),
      ];
      pPill.textContent = '✦ Personality: ' + parts.join(' • ');
      els.messages.appendChild(pPill);
      els.messages.scrollTop = els.messages.scrollHeight;
      renderContactHeader();
    }

    if (window.NatureGame && window.NatureGame.applyBirdCallMessageEffect) {
      const fx = window.NatureGame.applyBirdCallMessageEffect(targetId, clean);
      if (fx && fx.note && els.messages && activeCharId === targetId) {
        const pill = document.createElement('div');
        pill.className = 'call-rel-pill';
        pill.style.cssText = 'align-self:center;font-size:11px;padding:4px 10px;border-radius:999px;margin:2px 0 6px;font-weight:700;' +
          (fx.delta > 0
            ? 'background:rgba(236,72,153,0.18);border:1px solid rgba(244,114,182,0.5);color:#f9a8d4;'
            : 'background:rgba(239,68,68,0.18);border:1px solid rgba(248,113,113,0.5);color:#fca5a5;');
        pill.textContent = fx.note;
        els.messages.appendChild(pill);
        els.messages.scrollTop = els.messages.scrollHeight;
        renderContactHeader();
      }
    }
  } finally {
    isGenerating = false;
    if (els.btnSend) els.btnSend.disabled = false;
    if (els.input) els.input.focus();
  }
}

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
    saveHistories();
    renderMessages();
  });
}
if (els.quickChips) {
  els.quickChips.addEventListener('click', (e) => {
    const chip = e.target.closest('.call-chip');
    if (chip) sendMessage(chip.dataset.msg || chip.textContent);
  });
}
if (els.form) {
  els.form.addEventListener('submit', (e) => {
    e.preventDefault();
    sendMessage(els.input ? els.input.value : '');
  });
}

function isAiReady() {
  return Boolean(backendMode === 'builtin' || webllmEngine);
}

async function generateInSceneReply(targetId, userMsg, sceneLabel, onToken) {
  if (!window.NatureGame) return null;
  const ctx = window.NatureGame.getCharacterContext(targetId);
  if (!ctx) return null;
  if (!isAiReady()) return null;
  const scenePrompt = `[IN-PERSON SCENE AT ${sceneLabel || 'LINNET'} — NOT A PHONE CALL] ${ctx.callerShort || 'Lea'} just said/did to you in person: "${userMsg}". React naturally, realistically, and in-character in 1–3 vivid sentences (show-don't-tell actions + spoken dialogue). Never give a generic smile if they are upset, rude, or worried.`;
  try {
    return await generateReply(ctx, scenePrompt, onToken);
  } catch (err) {
    return null;
  }
}

window.BirdCallAI = {
  refresh,
  loadWebLLM,
  generateInSceneReply,
  isAiReady,
  clearAllHistories,
  hasStoredHistory,
};
detectBuiltInAI();
refresh();
})();
