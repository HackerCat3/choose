// ============================================================================
// Nature: The Opal's Awakening — Story Adaptivity & Intrigue Engine
// Makes the story remember choices, adapt character staging, surface quiet
// memory callbacks, and unlock earned investigative/ally choices across
// Chapters 1–7 — without altering any existing story dialogue.
// ============================================================================
(function () {
  const ALLY_IDS = ['torrence', 'birkz', 'weliem', 'ylera', 'iezen'];

  // Narrative flags automatically recorded when visiting key nodes
  const NODE_MEMORY_FLAGS = {
    inde_prophecy_secret: { adapt_inde_warning: true },
    testing_rokunze_resist: { adapt_rokunze_endured: true },
    ch2_react_careful: { adapt_mood_ball_safe: true },
    ch2_react_snatch: { adapt_mood_ball_dropped: true },
    ch2_synergy_landing: { adapt_synergy_control: true },
    ch2_blackout: { adapt_synergy_overdrive: true },
    ch3_petal_necklace: { adapt_has_petal_memory: true },
    ch4_pollution_deep_trust: { adapt_lezel_trust: true },
    ch5_weliem_react_yes: { adapt_weliem_trusted: true },
    ch5_weliem_react_flirt: { adapt_weliem_trusted: true },
    ch5_weliem_refuse: { adapt_weliem_guarded: true },
    ch6_colper_jezzy: { adapt_colper_secret: true },
    ch7_rockus_slip_clue: { adapt_rockus_clue: true },
    ch7_torrence_idea: { adapt_rockus_clue: true },
    ch7_iezen_pass: { adapt_iezen_ally: true },
    ch7_iezen_rival_route: { adapt_iezen_rival: true },
  };

  function getTraitVal(traitKey) {
    if (!window.PersonalitySystem || !window.PersonalitySystem.getPoints) return 5;
    const pts = window.PersonalitySystem.getPoints('lea');
    return pts && typeof pts[traitKey] === 'number' ? pts[traitKey] : 5;
  }

  function hasItem(itemId) {
    return Boolean(window.CYOAMechanics && window.CYOAMechanics.hasItem && window.CYOAMechanics.hasItem(itemId));
  }

  function getClosestAlly(state) {
    if (!state) return null;
    if (state.dating && ALLY_IDS.includes(state.dating)) {
      const c = window.CHARACTERS && window.CHARACTERS[state.dating];
      return { id: state.dating, name: c ? c.name.split(' ')[0] : state.dating, score: 100 };
    }
    let best = null;
    for (const id of ALLY_IDS) {
      const loveA = Number((state.love && state.love[id]) || 0);
      const loveB = Number((state.boyLove && state.boyLove[id]) || 0);
      const score = loveA + loveB;
      if (score > 0 && (!best || score > best.score)) {
        const c = window.CHARACTERS && window.CHARACTERS[id];
        best = { id, name: c ? c.name.split(' ')[0] : id, score };
      }
    }
    return best;
  }

  function recordNodeVisit(nodeId, state) {
    if (!nodeId || !state) return;
    const grants = NODE_MEMORY_FLAGS[nodeId];
    if (!grants) return;
    state.flags = state.flags || {};
    Object.assign(state.flags, grants);
  }

  // Quiet 1-line margin memory callbacks (never alters existing dialogue text)
  function getMemoryCue(nodeId, state) {
    if (!nodeId || !state) return '';
    const f = state.flags || {};
    const ally = getClosestAlly(state);

    switch (nodeId) {
      case 'testing_rokunze_illusion':
        if (f.adapt_inde_warning) return 'Earlier, Inde warned you about making the right mistakes.';
        break;
      case 'testing_1000':
        if (f.adapt_gienza_watched) return 'Lotus Gienza is still watching you more closely than the others.';
        break;
      case 'ch2_energincia_enter':
        if (f.adapt_mood_ball_safe) return 'Your mood ball sits warm and intact at the bottom of your bag.';
        if (f.adapt_mood_ball_dropped) return 'You still remember the clatter of the mood ball stand this morning.';
        break;
      case 'ch2_giant_bubble':
        if (f.adapt_rokunze_endured) return 'Holding steady against Rokunze’s illusion taught you not to panic first.';
        break;
      case 'ch3_rockus_enter':
        if (f.adapt_inde_warning) return 'Something in Professor Rockus’s guarded tone recalls Inde’s warning.';
        break;
      case 'ch4_lose_child':
        if (f.adapt_lezel_trust || f.adapt_noticed_lezel_secret) return 'Lezel’s hesitation earlier makes sense now.';
        break;
      case 'ch5_brother_reveal':
        if (f.adapt_weliem_trusted) return 'Choosing to trust Weliem in the hallway led straight to this.';
        if (f.adapt_techie_normal_link) return 'The Normal Land connection you noticed earlier is starting to fit together.';
        break;
      case 'ch6_strategy_talk':
        if (ally) return `Of everyone here, you trust ${ally.name} most to keep this quiet.`;
        break;
      case 'ch7_tidal_study':
        if (f.adapt_colper_secret) return 'Knowing what Colper hid about Jezzy changes how you watch Professor Rockus.';
        break;
      case 'ch7_persuade_intro':
        if (f.adapt_rockus_clue) return 'You still remember Rockus’s exact words: not that he didn’t know, only that he wouldn’t say.';
        break;
      case 'ch7_heart_reflection':
        if (f.adapt_ally_plan && ally) return `${ally.name} already promised to help you follow the next lead.`;
        break;
      default:
        break;
    }
    return '';
  }

  // Subtle relationship-aware stage positioning (closer for trusted allies, further for wary rivals)
  function adaptStageActors(stageList, state) {
    if (!Array.isArray(stageList) || !state) return stageList;
    const leaActor = stageList.find((a) => a && a.id === 'lea');
    if (!leaActor) return stageList;

    return stageList.map((actor) => {
      if (!actor || actor.id === 'lea' || typeof actor.x !== 'number') return actor;
      const rel = (state.leaRel && state.leaRel[actor.id]) || (state.boyRel && state.boyRel[actor.id]) || '';
      const dir = actor.x > leaActor.x ? -1 : 1; // direction toward Lea
      let shift = 0;
      if (state.dating === actor.id || rel === 'dating' || rel === 'best_friend' || rel === 'close_friend') {
        shift = dir * 2.5;
      } else if (rel === 'enemy' || rel === 'wary') {
        shift = -dir * 2.5;
      }
      if (!shift) return actor;
      const nextX = Math.max(12, Math.min(88, Math.round((actor.x + shift) * 10) / 10));
      return { ...actor, x: nextX };
    });
  }

  // Earned, context-sensitive investigative/tactical choices unlocked by earlier decisions, items, traits, or allies
  function getAdaptiveChoices(nodeId, node, state) {
    if (!nodeId || !state) return [];
    const f = state.flags || {};
    const out = [];

    if (nodeId === 'testing_rokunze_illusion' && f.adapt_inde_warning && !f.adapt_gienza_watched) {
      out.push({
        id: 'adapt_watch_gienza',
        tag: 'Insight',
        label: 'Glance past Rokunze at Lotus Gienza instead',
        mood: 'determined',
        confidence: 4,
        flag: 'adapt_gienza_watched',
        traitDelta: { patience: 1 },
        note: 'For a split second, Lotus Gienza’s hand tightens on her cloak as if she wants to stop Rokunze. Whatever Inde meant about you, Gienza knows more than she’s saying.',
      });
    }

    if (nodeId === 'ch2_locker_books' && (f.adapt_mood_ball_safe || hasItem('mood_ball')) && !f.adapt_checked_mood_ball) {
      out.push({
        id: 'adapt_check_mood_ball',
        tag: 'Mood Ball',
        label: 'Touch the mood ball in your bag to steady your nerves',
        mood: 'relaxed',
        confidence: 5,
        flag: 'adapt_checked_mood_ball',
        traitDelta: { patience: 1 },
        note: 'The sphere feels cool against your fingers inside your bag. Your hair settles back toward calm green before Torrence notices.',
      });
    }

    if (nodeId === 'ch2_iezen_confront' && (f.adapt_synergy_control || getTraitVal('patience') >= 6) && !f.adapt_noticed_iezen_motive) {
      out.push({
        id: 'adapt_read_iezen',
        tag: 'Insight',
        label: 'Notice where Iezen keeps glancing while she talks',
        mood: 'relaxed',
        confidence: 4,
        flag: 'adapt_noticed_iezen_motive',
        traitDelta: { patience: 1 },
        note: 'Her eyes keep flicking past you toward Torrence. She isn’t really angry about your score—she’s worried about losing his attention.',
      });
    }

    if (nodeId === 'ch3_woods_enter' && (f.adapt_inde_warning || f.adapt_gienza_watched) && !f.adapt_linnet_prophecy_rumor) {
      out.push({
        id: 'adapt_ask_birkz_inde',
        tag: 'Mystery',
        label: 'Ask Birkz if students ever talk about Inde’s readings',
        mood: 'curious',
        confidence: 3,
        flag: 'adapt_linnet_prophecy_rumor',
        love: { birkz: 3 },
        boyLove: { birkz: 3 },
        note: 'Birkz lowers his voice. “Almost nobody gets a reading every year. If Inde called you something specific, the Lotuses definitely noticed.”',
      });
    }

    if (nodeId === 'ch4_pollution_wince' && (f.adapt_mood_ball_safe || getTraitVal('honesty') >= 6) && !f.adapt_noticed_lezel_secret) {
      out.push({
        id: 'adapt_read_lezel',
        tag: 'Insight',
        label: 'Watch Lezel’s hands—she stopped herself from saying something',
        mood: 'curious',
        confidence: 3,
        flag: 'adapt_noticed_lezel_secret',
        traitDelta: { honesty: 1 },
        note: 'Lezel’s fingers tighten around her sleeve for a second. Whatever happened in the Normal Land isn’t just history to her—it’s personal.',
      });
    }

    if (nodeId === 'ch5_weliem_invite' && (f.adapt_noticed_lezel_secret || f.adapt_lezel_trust) && !f.adapt_techie_normal_link) {
      out.push({
        id: 'adapt_link_normal_land',
        tag: 'Clue',
        label: 'Ask Weliem if this is connected to what happened in the Normal Land',
        mood: 'determined',
        confidence: 4,
        flag: 'adapt_techie_normal_link',
        love: { weliem: 4 },
        boyLove: { weliem: 4 },
        note: 'Weliem’s expression sharpens. “You already figured that much out? Then you definitely need to hear the rest.”',
      });
    }

    if (nodeId === 'ch6_strategy_talk' && !f.adapt_ally_plan) {
      const ally = getClosestAlly(state);
      if (ally) {
        const allyPlans = {
          torrence: {
            label: 'Ask Torrence to listen for clues around Tidal Study',
            note: 'Torrence nods once. “Rockus talks to the older Tidals after class. I’ll hang back and see what slips.”',
          },
          birkz: {
            label: 'Ask Birkz to watch who leaves the faculty hall after lessons',
            note: 'Birkz agrees right away. “Nobody pays attention to me floating my books in the hall. I’ll keep an eye out.”',
          },
          weliem: {
            label: 'Ask Weliem to check the edge of the Normal border again',
            note: 'Weliem nods grimly. “If the Techies moved anything recently, there’ll be tracks. I’ll check tonight.”',
          },
          ylera: {
            label: 'Ask Ylera if she can check the older Linnet records',
            note: 'Ylera lowers her voice. “Give me one free period and I’ll see what’s still in the archive room.”',
          },
          iezen: {
            label: 'Ask Iezen what the upperclassmen say about Professor Rockus',
            note: 'Iezen thinks for a second, then nods. “People talk around me. I’ll find out who Rockus used to teach.”',
          },
        };
        const plan = allyPlans[ally.id];
        if (plan) {
          out.push({
            id: `adapt_ally_${ally.id}`,
            tag: ally.name,
            label: plan.label,
            mood: 'determined',
            confidence: 4,
            flag: 'adapt_ally_plan',
            love: { [ally.id]: 4 },
            boyLove: { [ally.id]: 4 },
            note: plan.note,
          });
        }
      }
    }

    if (nodeId === 'ch7_rockus_question' && (f.adapt_ally_plan || f.adapt_linnet_prophecy_rumor) && !f.adapt_rockus_flinched) {
      out.push({
        id: 'adapt_watch_rockus',
        tag: 'Clue',
        label: 'Watch Professor Rockus’s face when the Normal Land comes up',
        mood: 'determined',
        confidence: 5,
        flag: 'adapt_rockus_flinched',
        traitDelta: { honesty: 1 },
        note: 'Rockus doesn’t look angry—he looks careful, like someone weighing whether saying too much will put a student in danger.',
      });
    }

    return out.slice(0, 1);
  }

  window.StoryAdaptivity = {
    recordNodeVisit,
    getMemoryCue,
    adaptStageActors,
    getAdaptiveChoices,
    getClosestAlly,
  };
})();
