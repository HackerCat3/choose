// ============================================================================
// Nature: The Opal's Awakening — Ex-Apology Scenes, Mom & Dad (Lezel & Colper)
// Scenes, and Very Awkward Moments!
// ============================================================================
(function () {
  function isTempNodeId(id) {
    return !id || /^(crush_date_|crush_interlude_|rom_scene_|dance_|walkin_|sw_walkin_|mend_|ex_apol_|momdad_|awk_|enemy_mean_|secret_dd_|rival_fight_|spont_boy_|boys_fight_|too_rom_|boy_date_ask_|dress_shop_|locker_snog_|fam_|pers_)/.test(id);
  }

  function saveReturnSafe(explicitNext) {
    if (!window.NatureGame) return;
    if (explicitNext && !isTempNodeId(explicitNext) && window.NatureGame.saveDateReturnNode) {
      window.NatureGame.saveDateReturnNode(explicitNext, true);
      return;
    }
    const existing = window.NatureGame.getSavedDateReturnNode ? window.NatureGame.getSavedDateReturnNode() : null;
    if (existing && !isTempNodeId(existing)) return; // Never overwrite a forward return node with an older node!
    const curId = window.NatureGame.getCurrentNodeId ? window.NatureGame.getCurrentNodeId() : null;
    if (curId && !isTempNodeId(curId) && window.NatureGame.saveDateReturnNode) {
      window.NatureGame.saveDateReturnNode(curId);
    }
  }

  function hasMet(id) {
    if (!id) return false;
    if (!window.NatureGame || !window.NatureGame.hasMet) return false;
    return Boolean(window.NatureGame.hasMet(id));
  }

  function hasMetAll(ids) {
    return Array.isArray(ids) && ids.every((id) => hasMet(id));
  }

  function getActiveChapter() {
    if (window.NatureGame && window.NatureGame.getCurrentChapter) {
      return window.NatureGame.getCurrentChapter();
    }
    return undefined;
  }

  // ==========================================================================
  // 1) YOUR EX COMES TO MEND THE RELATIONSHIP — YOU DECIDE TO FORGIVE OR NOT!
  // ==========================================================================
  function launchExApologyScene(exId) {
    if (!window.NatureGame || !window.STORY_CH1 || !window.CHARACTERS[exId]) return false;
    if (!hasMet(exId)) return false;
    const povId = window.NatureGame.getActivePovId ? window.NatureGame.getActivePovId() : 'lea';
    if (exId === povId) return false; // Never let a character apologize to their own clone!
    const povChar = window.CHARACTERS[povId] || window.CHARACTERS.lea;
    const exChar = window.CHARACTERS[exId];
    const caller = povChar ? povChar.name.split(' ')[0] : 'Lea';
    const exName = exChar.name.split(' ')[0];
    saveReturnSafe();

    const stage = [
      { id: povId, x: 34, y: 2, scale: 0.93, pose: 'stand', z: 8 },
      { id: exId, x: 67, y: 2, scale: 0.94, pose: 'stand', z: 7 },
    ];

    Object.assign(window.STORY_CH1, {
      ex_apol_start: {
        chapter: 6,
        pov: povId,
        noKissChoice: true,
        bg: 'assets/bg_bloom_plaza.png',
        locationLabel: `💔 YOUR EX APPROACHES — ${exName.toUpperCase()} WANTS TO TALK`,
        fx: 'rain',
        mood: 'surprised',
        sfx: 'chime',
        stage,
        lines: [
          { speaker: null, mood: 'surprised', text: `As you step into Bloom Plaza, someone hurries up beside you and stops two steps away, looking nervous and genuinely regretful—it’s ${exName}.` },
          { speaker: exId, mood: 'sad', text: `Wait—${caller}, please don’t walk away yet. I know I really messed up, and I hate how things ended between us.` },
          { speaker: null, mood: 'nervous', text: `${exName} holds out a warm dimpleberry pastry as a quiet peace offering, eyes full of sincere remorse.` },
          { speaker: exId, mood: 'sad', text: `I’m truly sorry for hurting you, ${caller}. I don’t expect everything to magically be fixed… I just wanted to ask if you could ever forgive me.` },
        ],
        choices: [
          {
            label: `🤝 “I forgive you, ${exName}… let’s start fresh as friends.”`,
            major: true,
            mood: 'happy',
            action: 'ex_apology_decision',
            decision: 'forgive_friends',
            targetId: exId,
          },
          {
            label: `♥ “I forgive you… and honestly, I still miss you a lot.”`,
            major: true,
            mood: 'in_love',
            action: 'ex_apology_decision',
            decision: 'forgive_crush',
            targetId: exId,
          },
          {
            label: `❄️ “I hear you, ${exName}… I need more time before I can trust you again.”`,
            mood: 'nervous',
            action: 'ex_apology_decision',
            decision: 'need_time',
            targetId: exId,
          },
          {
            label: `😠 “No. You hurt me too badly—leave me alone.”`,
            mood: 'angry',
            action: 'ex_apology_decision',
            decision: 'refuse',
            targetId: exId,
          },
        ],
      },
    });
    window.NatureGame.goToNode('ex_apol_start');
    return true;
  }

  // ==========================================================================
  // 2) MOM & DAD (LEZEL & COLPER) SCENES!
  // ==========================================================================
  const MOM_DAD_SCENES = [
    {
      id: 'momdad_breakfast',
      bg: 'assets/bg_normal_home.png',
      locationLabel: '🏠 TERSEN KITCHEN — MOM & DAD INTERROGATION!',
      fx: 'sunlight',
      lines: (caller, crushName) => [
        { speaker: null, mood: 'embarrassed', text: `At breakfast, you’re smiling down at your Crystal Bird when you suddenly realize BOTH Lezel and Colper have completely stopped eating and are staring straight at you!` },
        { speaker: 'lezel', mood: 'happy', text: `OH!! Colper, look at that smile!! ${caller} is DEFINITELY texting a cute boy—is it ${crushName}?!` },
        { speaker: 'colper', mood: 'surprised', text: `WHOA—hold everything! Who’s ${crushName}?! Does he have good grades? Does he know I have a very stern dad-stare?!` },
        { speaker: 'lezel', mood: 'happy', text: `Colper, stop scaring her!! Sweetheart, you HAVE to invite him over for dinner—I’ll make dimpleberry pie and bring out your baby photos!` },
      ],
      choices: (crushName) => [
        {
          label: `😳 “MOM!! DAD!! STOP!! Nobody is seeing my baby photos!!”`,
          mood: 'embarrassed',
          love: { lezel: 5, colper: 5 },
          endText: `Lezel bursts out laughing and hugs you tight while Colper grins proudly: “Too late, kiddo—I already framed the one where you’re wearing a bowl on your head!”`,
        },
        {
          label: `Smile shyly: “Okay fine… ${crushName} is actually really sweet.”`,
          mood: 'in_love',
          love: { lezel: 8, colper: 6 },
          endText: `Lezel squeals happily and claps her hands while Colper clears his throat trying to look tough—before softening with a huge dad-smile: “Well… if he makes you smile like that, he’s welcome at our table anytime.”`,
        },
      ],
    },
    {
      id: 'momdad_dad_talk',
      bg: 'assets/bg_mansion_hall.png',
      locationLabel: '🏠 TERSEN MANSION — COLPER’S OVERPROTECTIVE DAD TALK',
      fx: 'sunlight',
      lines: (caller, crushName) => [
        { speaker: 'colper', mood: 'nervous', text: `Hey ${caller}, got a second? Your mom told me all about the boys at Linnet—especially ${crushName}.` },
        { speaker: null, mood: 'embarrassed', text: `Colper hands you a freshly packed lunch bag, then tries to put on his most serious, dramatic dad-face.` },
        { speaker: 'colper', mood: 'happy', text: `Just remember: if ANY boy at Linnet ever makes you cry, you tell me immediately—I may not have Opal powers, but I can lecture a thirteen-year-old into another dimension.` },
        { speaker: 'lezel', mood: 'happy', text: `From the doorway, Lezel laughs loudly: “Colper!! Let the poor girl go to school before she turns as red as a tomato!”` },
      ],
      choices: () => [
        {
          label: `Hug Colper tight: “Best dad in Nature AND the Normal Land!”`,
          mood: 'happy',
          love: { colper: 10, lezel: 6 },
          endText: `Colper’s tough-dad act melts in half a second as he wraps both arms around you, beaming ear-to-ear!`,
        },
        {
          label: `Laugh: “Dad, I have Opal powers—I think I can handle a boy!”`,
          mood: 'happy',
          love: { colper: 7, lezel: 8 },
          endText: `Lezel high-fives you right in front of Colper as he chuckles: “Fair point, kiddo! Still keeping the dad-lecture ready just in case!”`,
        },
      ],
    },
    {
      id: 'momdad_baby_photos',
      bg: 'assets/bg_normal_home.png',
      locationLabel: '🏠 FAMILY DINNER — THE BABY PHOTO DISASTER!',
      fx: 'sparkle',
      lines: (caller, crushName) => [
        { speaker: null, mood: 'embarrassed', text: `You’re sitting in the living room when Lezel casually walks in carrying a giant velvet photo album—smiling way too innocently!` },
        { speaker: 'lezel', mood: 'happy', text: `Oh! Look what I found, ${caller}—the photo of you at age four trying to make bubbles in the spaghetti bowl! Should I send this to Ylera and ${crushName} on the Crystal Bird?!` },
        { speaker: 'colper', mood: 'happy', text: `Ooh, don’t forget page twelve—the one where she wore her rain boots on her hands for a whole week!` },
      ],
      choices: () => [
        {
          label: `😱 Lunge dramatically across the couch to rescue the photo album!`,
          mood: 'embarrassed',
          love: { lezel: 7, colper: 7 },
          endText: `You dive for the album while Lezel and Colper laugh so hard they’re in tears—winding up in a giant family group hug on the couch!`,
        },
        {
          label: `Play it cool: “Honestly, rain boots on my hands was high fashion.”`,
          mood: 'happy',
          love: { lezel: 8, colper: 9 },
          endText: `Colper erupts in laughter and gives you a proud thumbs-up: “That’s my daughter! Zero shame!”`,
        },
      ],
    },
  ];

  // ==========================================================================
  // 3) VERY AWKWARD MOMENTS!
  // ==========================================================================
  const AWKWARD_SCENES = [
    {
      id: 'awk_voicenote',
      bg: 'assets/bg_linnet_hallway.png',
      locationLabel: '😳 MAXIMUM CRINGE — ACCIDENTAL CRYSTAL BIRD VOICE NOTE!',
      fx: 'sparkle',
      lines: (caller, crushName, crushId) => [
        { speaker: null, mood: 'embarrassed', text: `OH NO. You just sat on your Crystal Bird—and watched in pure, slow-motion horror as it recorded you muttering “Ugh, why does ${crushName} have to be SO ridiculously cute?!” and SENT IT STRAIGHT TO ${crushName.toUpperCase()}!!` },
        { speaker: null, mood: 'embarrassed', text: `Two seconds later, ${crushName} rounds the corner listening to their glowing Crystal Bird—your own voice echoing at FULL VOLUME down the hallway!!` },
        { speaker: crushId, mood: 'surprised', text: `Uh… ${caller}?! Did you just send me a voice note calling me… “ridiculously cute”?!` },
      ],
      choices: (crushName, crushId) => [
        {
          label: `😳 “THAT WAS YLERA DOING AN IMPRESSION OF ME!! BYE!!” (Flee!)`,
          mood: 'embarrassed',
          love: { [crushId]: 5 },
          boyLove: { [crushId]: 6 },
          endText: `${crushName} bursts out laughing as you speed-walk away turning neon red: “Nice try, ${caller}—I’m saving that voice note FOREVER!!”`,
        },
        {
          label: `Own it through the cringe: “…Okay fine, YES! Pretend I sounded way cooler saying it!”`,
          mood: 'in_love',
          love: { [crushId]: 9 },
          boyLove: { [crushId]: 10 },
          endText: `${crushName}’s stunned grin turns into a bright, flattered blush: “Honestly? Best accidental message I’ve ever gotten.”`,
        },
      ],
    },
    {
      id: 'awk_mirror_speech',
      bg: 'assets/bg_linnet_hallway.png',
      locationLabel: '😳 CAUGHT TALKING TO YOURSELF IN THE MIRROR!',
      fx: 'sunlight',
      lines: (caller, crushName, crushId) => [
        { speaker: null, mood: 'embarrassed', text: `Thinking the hallway is totally empty, you practice your smoothest smile in a tall polished window: “Hey ${crushName}, no big deal, just casually being awesome and definitely NOT thinking about you…”` },
        { speaker: null, mood: 'surprised', text: `Then you freeze. In the reflection, ${crushName} has been standing right behind you with their arms crossed and a huge grin the ENTIRE TIME!!` },
        { speaker: crushId, mood: 'happy', text: `So… “casually being awesome,” huh? How long have you been practicing that speech, ${caller}?` },
      ],
      choices: (crushName, crushId) => [
        {
          label: `😳 Cover your face in both hands: “Please pretend I just evaporated into Mist.”`,
          mood: 'embarrassed',
          love: { [crushId]: 6 },
          boyLove: { [crushId]: 7 },
          endText: `${crushName} laughs warmly and gently pulls your hands away from your face: “Don’t disappear—I actually thought it was super cute!”`,
        },
        {
          label: `Finger-guns awkwardly: “And… did it work?!”`,
          mood: 'happy',
          love: { [crushId]: 8 },
          boyLove: { [crushId]: 9 },
          endText: `${crushName} cracks up laughing, shaking their head: “One hundred percent. Best speech in Linnet history.”`,
        },
      ],
    },
    {
      id: 'awk_lunch_trip',
      bg: 'assets/bg_lunchroom.png',
      locationLabel: '😳 LUNCHROOM TRAY CATASTROPHE!',
      fx: 'sparkle',
      lines: (caller, crushName, crushId) => [
        { speaker: null, mood: 'surprised', text: `Walking past ${crushName}’s table trying to look super cool, your bootlace snags—your dimpleberry muffin launches three feet into the air and lands SPLAT right on top of your own head as you stumble straight into ${crushName}’s arms!!` },
        { speaker: null, mood: 'embarrassed', text: `Forty students in the lunchroom go dead silent. A single crumb rolls slowly down your nose while ${crushName} stares at you barely inches away!` },
        { speaker: crushId, mood: 'happy', text: `Uh… smooth landing, ${caller}. You’ve got a little… muffin right there.` },
      ],
      choices: (crushName, crushId) => [
        {
          label: `😳 Laugh hysterically through the humiliation: “I meant to do that!!”`,
          mood: 'happy',
          love: { [crushId]: 8 },
          boyLove: { [crushId]: 9 },
          endText: `${crushName} bursts out laughing, gently brushing the muffin crumb off your hair while the whole lunchroom applauds your recovery!`,
        },
        {
          label: `Whisper mortified: “Please let me borrow your jacket to hide my face…”`,
          mood: 'embarrassed',
          love: { [crushId]: 7 },
          boyLove: { [crushId]: 7 },
          endText: `${crushName} grins and drapes their sleeve playfully over your head to shield you from Ylera’s giggling across the room!`,
        },
      ],
    },
    {
      id: 'awk_wrong_name',
      bg: 'assets/bg_elemental_chamber.png',
      locationLabel: '😳 DEAD SILENCE IN CLASS — WRONG WORD!!',
      fx: 'wind',
      lines: (caller, crushName, crushId) => [
        { speaker: null, mood: 'embarrassed', text: `In the middle of dead-silent Power Study, Professor Rockus hands back your water-shield notes. “Thanks, Mom!”` },
        { speaker: null, mood: 'surprised', text: `The entire classroom freezes for three agonizing seconds. Professor Rockus slowly raises one eyebrow while ${crushName} bites their lip so hard they nearly fall out of their chair trying not to laugh!` },
        { speaker: crushId, mood: 'happy', text: `${crushName} leans over whispering through stifled giggles: “Did you seriously just call Professor Rockus MOM?!”` },
      ],
      choices: (crushName, crushId) => [
        {
          label: `😳 Sink completely under your desk: “I am transferring schools immediately.”`,
          mood: 'embarrassed',
          love: { [crushId]: 7 },
          boyLove: { [crushId]: 8 },
          endText: `${crushName} slides a tiny folded note under your desk with a laughing face drawn on it: “Don’t transfer—I’d miss you too much!”`,
        },
        {
          label: `Whisper back grinning: “Hey, at least I made you laugh!”`,
          mood: 'happy',
          love: { [crushId]: 8 },
          boyLove: { [crushId]: 8 },
          endText: `${crushName} grins warmly, hiding their smile behind their textbook for the rest of class.`,
        },
      ],
    },
  ];

  function launchMomDadScene(seenMap) {
    if (!window.NatureGame || !window.STORY_CH1) return false;
    const povId = window.NatureGame.getActivePovId ? window.NatureGame.getActivePovId() : 'lea';
    if (povId !== 'lea') return false; // Lezel & Colper are Lea's parents!
    // Never fire before Lea has met Lezel, Colper, and at least one Linnet peer
    if (!hasMetAll(['lezel', 'colper'])) return false;
    const activeCh = getActiveChapter();
    if (typeof activeCh === 'number' && activeCh < 2) return false;

    const partner = window.NatureGame.getDatingTarget ? window.NatureGame.getDatingTarget('lea') : null;
    const metBoys = ['torrence', 'birkz', 'weliem'].filter((id) => window.CHARACTERS[id] && hasMet(id));
    const crushId = (partner && hasMet(partner)) ? partner : metBoys[0];
    if (!crushId) return false; // Never talk about a boy Lea hasn't met yet!

    const unseen = MOM_DAD_SCENES.filter((s) => {
      if (seenMap && seenMap[s.id]) return false;
      // Baby-photos scene mentions Ylera by name — require having met Ylera
      if (s.id === 'momdad_baby_photos' && !hasMet('ylera')) return false;
      return true;
    });
    if (!unseen.length) return false;
    const sc = unseen[Math.floor(Math.random() * unseen.length)];
    if (seenMap) seenMap[sc.id] = true;
    saveReturnSafe();

    const crushName = (window.CHARACTERS[crushId] && window.CHARACTERS[crushId].name.split(' ')[0]) || crushId;
    const stage = [
      { id: 'lezel', x: 22, y: 2, scale: 0.92, pose: 'stand', z: 7 },
      { id: 'lea', x: 50, y: 2, scale: 0.92, pose: 'stand', z: 8 },
      { id: 'colper', x: 78, y: 2, scale: 0.93, pose: 'stand', z: 7 },
    ];

    const choices = sc.choices(crushName).map((ch, i) => {
      const endId = `momdad_${sc.id}_end_${i}`;
      window.STORY_CH1[endId] = {
        chapter: activeCh,
        pov: 'lea',
        noKissChoice: true,
        bg: sc.bg,
        locationLabel: sc.locationLabel,
        fx: sc.fx,
        mood: ch.mood || 'happy',
        stage,
        lines: [{ speaker: null, mood: ch.mood || 'happy', text: ch.endText }],
        choices: [{ label: 'Return to Main Story', action: 'return_from_date' }],
      };
      return { label: ch.label, mood: ch.mood, love: ch.love, next: endId };
    });

    window.STORY_CH1[`momdad_${sc.id}`] = {
      chapter: activeCh,
      pov: 'lea',
      noKissChoice: true,
      bg: sc.bg,
      locationLabel: sc.locationLabel,
      fx: sc.fx,
      mood: 'embarrassed',
      sfx: 'chime',
      stage,
      lines: sc.lines('Lea', crushName),
      choices,
    };
    window.NatureGame.goToNode(`momdad_${sc.id}`);
    return true;
  }

  function launchAwkwardMoment(seenMap) {
    if (!window.NatureGame || !window.STORY_CH1) return false;
    const activeCh = getActiveChapter();
    if (typeof activeCh === 'number' && activeCh < 2) return false;
    const povId = window.NatureGame.getActivePovId ? window.NatureGame.getActivePovId() : 'lea';
    const povChar = window.CHARACTERS[povId] || window.CHARACTERS.lea;
    const caller = povChar ? povChar.name.split(' ')[0] : 'Lea';

    const eligible = (window.NatureGame.getEligibleCrushIds)
      ? window.NatureGame.getEligibleCrushIds(povId, { includeExtraBoys: false })
      : (['torrence', 'birkz', 'weliem'].includes(povId) ? ['lea', 'ylera', 'iezen'] : ['torrence', 'birkz', 'weliem'])
          .filter((id) => !((povId === 'torrence' && id === 'ylera') || (povId === 'ylera' && id === 'torrence')));
    const pool = eligible.filter((id) => window.CHARACTERS[id] && hasMet(id));
    const partner = window.NatureGame.getDatingTarget ? window.NatureGame.getDatingTarget(povId) : null;
    const crushId = (partner && hasMet(partner)) ? partner : pool[0];
    if (!crushId) return false; // Never fire with an unmet or ineligible character!

    const unseen = AWKWARD_SCENES.filter((s) => {
      if (seenMap && seenMap[s.id]) return false;
      // Gate scenes that explicitly name Ylera or Professor Rockus
      if ((s.id === 'awk_butt_dial' || s.id === 'awk_muffin_head') && !hasMet('ylera')) return false;
      if (s.id === 'awk_teacher_mom' && !hasMet('prof_rockus')) return false;
      return true;
    });
    if (!unseen.length) return false;
    const sc = unseen[Math.floor(Math.random() * unseen.length)];
    if (seenMap) seenMap[sc.id] = true;
    saveReturnSafe();

    const crushName = (window.CHARACTERS[crushId] && window.CHARACTERS[crushId].name.split(' ')[0]) || crushId;

    const stage = [
      { id: povId, x: 35, y: 2, scale: 0.93, pose: 'stand', z: 8 },
      { id: crushId, x: 67, y: 2, scale: 0.94, pose: 'stand', z: 7 },
    ];

    const choices = sc.choices(crushName, crushId).map((ch, i) => {
      const endId = `awk_${sc.id}_end_${i}`;
      window.STORY_CH1[endId] = {
        chapter: activeCh,
        pov: povId,
        noKissChoice: true,
        bg: sc.bg,
        locationLabel: sc.locationLabel,
        fx: sc.fx,
        mood: ch.mood || 'embarrassed',
        stage,
        lines: [{ speaker: null, mood: ch.mood || 'happy', text: ch.endText }],
        choices: [{ label: 'Return to Main Story', action: 'return_from_date' }],
      };
      return { label: ch.label, mood: ch.mood, love: ch.love, boyLove: ch.boyLove, next: endId };
    });

    window.STORY_CH1[`awk_${sc.id}`] = {
      chapter: activeCh,
      pov: povId,
      noKissChoice: true,
      bg: sc.bg,
      locationLabel: sc.locationLabel,
      fx: sc.fx,
      mood: 'embarrassed',
      sfx: 'click',
      stage,
      lines: sc.lines(caller, crushName, crushId),
      choices,
    };
    window.NatureGame.goToNode(`awk_${sc.id}`);
    return true;
  }

  // ==========================================================================
  // 4) EMOTIONAL POST-BREAKUP COLPER & LEZEL SCENES (ZERO REPEATED DIALOGUE!)
  // ==========================================================================
  const BREAKUP_PARENT_SCENES = [
    {
      id: 'bup_kitchen_cocoa',
      bg: 'assets/bg_normal_home.png',
      locationLabel: '🏠 TERSEN KITCHEN — RAIN ON THE WINDOW',
      fx: 'rain',
      lines: (exName) => [
        { speaker: null, mood: 'sad', text: `Rain taps softly against the kitchen glass as you sit curled at the table, your opalescent hair dimmed to a muted, aching blue. You didn’t even hear the hallway floorboards creak until a warm mug of spiced cocoa slides gently in front of your hands.` },
        { speaker: 'colper', mood: 'sad', text: `Colper pulls out the chair beside you—none of his usual dad-jokes today, just quiet, steady warmth. “Hey, kiddo. Your mom told me about ${exName}. You don’t have to pretend you’re okay in here.”` },
        { speaker: 'lezel', mood: 'sad', text: `Lezel sits on your other side and gently wraps a soft knit shawl around your shoulders, resting her cheek briefly against your hair. “Oh, sweetheart… first heartbreak feels like the whole chest is hollow, doesn’t it?”` },
        { speaker: 'colper', mood: 'relaxed', text: `“Listen to me, Lea. It hurts this much because you care deeply—and that’s never something to be ashamed of. Anyone who couldn’t see how rare you are didn’t deserve your heart.”` },
      ],
      choices: (exName) => [
        {
          label: `Lean into Lezel and let the tears finally fall: “It just hurts so much…”`,
          mood: 'sad',
          health: 8,
          confidence: 8,
          love: { lezel: 10, colper: 10 },
          endText: `Lezel holds you close without rushing a single second while Colper rests a warm, steady hand over yours until your breathing finally steadies.`,
        },
        {
          label: `Wrap both hands around the cocoa: “Thank you… I don’t know what I’d do without you two.”`,
          mood: 'relaxed',
          health: 8,
          confidence: 10,
          love: { lezel: 10, colper: 10 },
          endText: `Colper smiles softly, eyes shining: “You’ll never have to find out, kiddo. We’re always right here.”`,
        },
      ],
    },
    {
      id: 'bup_porch_moon',
      bg: 'assets/bg_mansion_hall.png',
      locationLabel: '🌙 TERSEN MANSION — QUIET TALK UNDER THE OPAL MOON',
      fx: 'sparkle',
      lines: (exName) => [
        { speaker: null, mood: 'sad', text: `Silver moonlight spills through the tall hall windows as you stare quietly at the floor, replaying every sharp word from the breakup with ${exName}.` },
        { speaker: 'lezel', mood: 'sad', text: `Lezel steps quietly beside you and takes your cold fingers between both of her warm palms. “When I was your age, I cried for three whole days over a boy who wasn’t worth half a tear.”` },
        { speaker: 'colper', mood: 'happy', text: `Colper drapes a folded blanket across your shoulders with a gentle, crooked smile. “And look how lucky she got later! Seriously, Lea—take as long as you need to be sad or angry. Just don’t let ${exName} dim that bright spark of yours.”` },
      ],
      choices: () => [
        {
          label: `Pull both Mom and Dad into a tight hug: “I’m going to be okay.”`,
          mood: 'happy',
          health: 10,
          confidence: 10,
          love: { lezel: 10, colper: 10 },
          endText: `Your opalescent hair warms from deep sad blue back to soft, hopeful pearl-gold inside their embrace.`,
        },
        {
          label: `Wipe your eyes firmly: “No boy is ever making me feel this small again.”`,
          mood: 'relaxed',
          health: 6,
          confidence: 12,
          love: { lezel: 9, colper: 11 },
          endText: `Colper nods proudly, squeezing your shoulder: “That’s our daughter. Head held high, Lea.”`,
        },
      ],
    },
    {
      id: 'bup_bedroom_knock',
      bg: 'assets/bg_lea_bedroom.png',
      locationLabel: '🏠 LEA’S BEDROOM — LATE-NIGHT CHECK-IN',
      fx: 'sparkle',
      lines: (exName) => [
        { speaker: null, mood: 'sad', text: `A soft, hesitant knock sounds at your bedroom door. Lezel peeks in carrying a plate of warm buttered dimpleberry toast, with Colper standing right behind her holding a glowing lantern.` },
        { speaker: 'lezel', mood: 'sad', text: `“We noticed your Crystal Bird went silent all evening, sweetheart. Mind if we sit with you for a minute?”` },
        { speaker: 'colper', mood: 'sad', text: `Colper sits gently at the foot of your bed, his voice soft and honest. “I know we can’t fix what happened with ${exName}… I just didn’t want you sitting up here feeling alone in the dark.”` },
      ],
      choices: () => [
        {
          label: `Make room on the bed for both of them: “Stay and talk with me for a while?”`,
          mood: 'relaxed',
          health: 10,
          confidence: 10,
          love: { lezel: 12, colper: 12 },
          endText: `For the next hour, the three of you sit together sharing warm toast and quiet stories until the ache in your chest finally softens.`,
        },
        {
          label: `Smile faintly through your tears: “Just knowing you checked on me helps so much.”`,
          mood: 'happy',
          health: 8,
          confidence: 10,
          love: { lezel: 10, colper: 10 },
          endText: `Lezel kisses your forehead gently and leaves the warm lantern glowing softly on your nightstand before closing the door.`,
        },
      ],
    },
  ];

  function launchPostBreakupParentsScene(exId, seenMap) {
    if (!window.NatureGame || !window.STORY_CH1) return false;
    const povId = window.NatureGame.getActivePovId ? window.NatureGame.getActivePovId() : 'lea';
    if (povId !== 'lea') return false;
    const unseen = BREAKUP_PARENT_SCENES.filter((s) => !seenMap || !seenMap[s.id]);
    if (!unseen.length) return false; // Never repeat dialogue!
    const sc = unseen[0];
    if (seenMap) seenMap[sc.id] = true;
    saveReturnSafe();

    const exName = (exId && window.CHARACTERS[exId] && window.CHARACTERS[exId].name.split(' ')[0]) || 'him';
    const stage = [
      { id: 'lezel', x: 22, y: 2, scale: 0.92, pose: 'stand', z: 7 },
      { id: 'lea', x: 50, y: 2, scale: 0.92, pose: 'stand', z: 8 },
      { id: 'colper', x: 78, y: 2, scale: 0.93, pose: 'stand', z: 7 },
    ];

    const choices = sc.choices(exName).map((ch, i) => {
      const endId = `bup_${sc.id}_end_${i}`;
      window.STORY_CH1[endId] = {
        chapter: 6,
        pov: 'lea',
        noKissChoice: true,
        bg: sc.bg,
        locationLabel: sc.locationLabel,
        fx: sc.fx,
        mood: ch.mood || 'relaxed',
        stage,
        lines: [{ speaker: null, mood: ch.mood || 'relaxed', text: ch.endText }],
        choices: [{ label: '▶ Return to Story', action: 'return_from_date' }],
      };
      return { label: ch.label, mood: ch.mood, health: ch.health, confidence: ch.confidence, love: ch.love, next: endId };
    });

    window.STORY_CH1[`bup_${sc.id}`] = {
      chapter: 6,
      pov: 'lea',
      noKissChoice: true,
      bg: sc.bg,
      locationLabel: sc.locationLabel,
      fx: sc.fx,
      mood: 'sad',
      sfx: 'chime',
      stage,
      lines: sc.lines(exName),
      choices,
    };
    window.NatureGame.goToNode(`bup_${sc.id}`);
    return true;
  }

  // ==========================================================================
  // 5) MEAN / HOSTILE ENCOUNTERS FROM PEOPLE WHO DISLIKE YOU!
  // ==========================================================================
  const POWER_SABOTAGE_DESC = {
    torrence: (caller) => ({
      setup: `Torrence catches your eye across the courtyard, his mouth twisting into a cold smirk. He flicks two fingers—and a sudden, freezing whip of Wind tears your Synergy Lab folder straight out of your hands, flinging your carefully written pages right into a muddy puddle!`,
      taunt: `“Oops. Guess even the wind can’t stand being near you, ${caller}. Have fun fishing that out.”`,
    }),
    iezen: (caller) => ({
      setup: `Without a word of warning, a dense, ice-cold thundercloud snaps into existence directly over ONLY your head in the middle of the crowded hallway—dumping a soaking torrent of freezing rain straight down your hair and uniform while half the corridor gasps and laughs!`,
      taunt: `“Aw, look—you’re dripping all over the floor, ${caller}. Maybe try staying out of my sight next time.”`,
    }),
    birkz: (caller) => ({
      setup: `Birkz doesn’t even look at you as he walks past—just drops a heavy, deliberate pulse of Gravity straight onto your backpack. The strap snaps with a loud crack, crashing every single book, quill, and binder onto the stone floor right in front of everyone!`,
      taunt: `“Careful, ${caller}. Wouldn’t want everyone seeing how easily you fall apart.”`,
    }),
    weliem: (caller) => ({
      setup: `As you reach into your locker, a cold ripple of Shadow cuts across your wrist—and Weliem slams the heavy metal locker door shut half an inch from your fingers with a deafening BANG, pinning your coat sleeve inside!`,
      taunt: `“Stop hovering around me, ${caller}. Nobody here is impressed by you.”`,
    }),
    ylera: (caller) => ({
      setup: `Ylera flicks her wrist and sends a shimmering ribbon of pastel Mist curling right above your head—sculpting a cruel, exaggerated caricature of your face making a silly grimace so half the hallway bursts into snickers!`,
      taunt: `“Oh, relax, ${caller}—don’t be so dramatic. Everyone was already thinking it anyway.”`,
    }),
    lea: (caller) => ({
      setup: `A sharp splash of freezing Water snaps off Lea’s fingertips straight across your open notebook, smearing every line of ink into a ruined blue blur as she glares past you!`,
      taunt: `“Whoops—my hand slipped, ${caller}. Guess you’ll have to redo the whole thing.”`,
    }),
  };

  const ENEMY_MEAN_SCENES = [
    {
      id: 'enemy_hallway_trip',
      bg: 'assets/bg_linnet_hallway.png',
      locationLabel: '💢 LINNET HALLWAY — DELIBERATE TRIP IN FRONT OF EVERYONE!',
      fx: 'wind',
      entryHealth: -4,
      entryConf: -10,
      lines: (caller, enemyName, enemyId) => [
        { speaker: null, mood: 'surprised', text: `The hallway is packed between classes when ${enemyName} steps directly into your path—and deliberately sticks a boot right across your ankle! Your feet fly out from under you and you hit the stone tiles hard, books and notes skidding in every direction.` },
        { speaker: null, mood: 'embarrassed', text: `A dozen students gasp and stop dead in their tracks. Your palms sting against the cold floor as ${enemyName} leans down just enough for everyone nearby to hear, grinning without a trace of warmth.` },
        { speaker: enemyId, mood: 'angry', text: `“Watch where you’re going, ${caller}. Honestly, it’s embarrassing watching you stumble around Linnet like you don’t even belong here.”` },
      ],
      choices: (caller, enemyName, enemyId, allyName) => [
        {
          label: `🔥 Scramble up and fire back loud enough for the whole hall: “At least I don’t have to trip people to feel big, ${enemyName}!”`,
          mood: 'angry',
          confidence: 8,
          love: { [enemyId]: -5 },
          boyLove: { [enemyId]: -5 },
          endText: `Your voice cuts cleanly across the silent hallway. Two older students actually snort in agreement, and ${enemyName}’s smug smirk snaps into an ugly scowl before they storm off muttering under their breath.`,
        },
        {
          label: `⚡ Snap a burst of your Natural power right back at ${enemyName}’s boots!`,
          mood: 'angry',
          health: -2,
          confidence: 6,
          love: { [enemyId]: -8 },
          boyLove: { [enemyId]: -8 },
          endText: `A sharp flash of Natural energy sends ${enemyName} stumbling backward into the lockers with a yelp! Before they can retaliate, Coach Semenaia’s whistle blasts down the corridor: “HEY!! Break it up—BOTH of you, move it!”`,
        },
        {
          label: `❄️ Stand up slowly, brush off your sleeve, and give ${enemyName} an icy, dead-calm stare.`,
          mood: 'relaxed',
          confidence: 10,
          love: { [enemyId]: -3 },
          boyLove: { [enemyId]: -4 },
          endText: `You don’t raise your voice or flinch once: “Are you done embarrassing yourself, ${enemyName}?” The hallway goes quiet—and for once, it’s ${enemyName} whose ears burn red before turning away stiffly.`,
        },
        {
          label: `💔 Keep your head down, scoop up your scattered books with stinging eyes, and hurry away.`,
          mood: 'sad',
          health: -3,
          confidence: -8,
          love: { [enemyId]: -4 },
          boyLove: { [enemyId]: -2 },
          endText: `Your throat tightens as you slip around the corner out of sight. ${allyName ? `A moment later, ${allyName} hurries up beside you, gently touching your arm: “Hey—I saw what ${enemyName} did. That was so cruel, ${caller}. Are you okay?”` : `You take a shaky breath against the cold stone wall, vowing not to let ${enemyName} break you.`}`,
        },
      ],
    },
    {
      id: 'enemy_power_sabotage',
      bg: 'assets/bg_linnet_hallway.png',
      locationLabel: '⚡ POWER SABOTAGE — CRUEL NATURAL AMBUSH!',
      fx: 'rain',
      entryHealth: -3,
      entryConf: -10,
      lines: (caller, enemyName, enemyId) => {
        const custom = POWER_SABOTAGE_DESC[enemyId]
          ? POWER_SABOTAGE_DESC[enemyId](caller)
          : {
              setup: `${enemyName} steps out from beside the archway and unleashes a nasty, targeted burst of their Natural power—knocking your notes and supplies soaking wet across the hallway tiles in front of a crowd!`,
              taunt: `“Oops—didn’t see you there, ${caller}. Not that anyone else notices you either.”`,
            };
        return [
          { speaker: null, mood: 'surprised', text: custom.setup },
          { speaker: enemyId, mood: 'angry', text: custom.taunt },
          { speaker: null, mood: 'angry', text: `Nearby students stare in stunned silence while ${enemyName} crosses their arms, daring you to do something about it.` },
        ];
      },
      choices: (caller, enemyName, enemyId, allyName) => [
        {
          label: `🔥 Call them out fiercely: “Is sabotaging people the only way you can win, ${enemyName}? Pathetic.”`,
          mood: 'angry',
          confidence: 8,
          love: { [enemyId]: -6 },
          boyLove: { [enemyId]: -6 },
          endText: `${enemyName}’s jaw clenches hard as whispers ripple through the crowd—nobody’s laughing at you anymore; they’re staring straight at ${enemyName}.`,
        },
        {
          label: `⚡ Unleash your own power right back—let’s see how ${enemyName} likes it!`,
          mood: 'angry',
          health: -3,
          confidence: 7,
          love: { [enemyId]: -9 },
          boyLove: { [enemyId]: -9 },
          endText: `Your Natural power flares brightly and blasts straight back at ${enemyName}, soaking their sleeves and ruffling their hair! Professor Rockus bursts out of the classroom door looking thunderous: “ENOUGH! No powers in the hallway—I don’t care who started it!”`,
        },
        {
          label: `❄️ Smile coldly: “Thanks for proving to everyone exactly what kind of person you are.”`,
          mood: 'relaxed',
          confidence: 10,
          love: { [enemyId]: -4 },
          boyLove: { [enemyId]: -5 },
          endText: `Your calm, freezing composure completely steals ${enemyName}’s satisfaction. Their smirk dies instantly as you walk right past them with your chin high.`,
        },
        {
          label: `💔 Bite your lip trying not to cry and gather your ruined things in silence.`,
          mood: 'sad',
          health: -3,
          confidence: -8,
          love: { [enemyId]: -4 },
          boyLove: { [enemyId]: -2 },
          endText: `Your hands tremble as you rescue what’s left of your pages. ${allyName ? `${allyName} immediately kneels beside you to help pick them up, glaring after ${enemyName}: “Don’t listen to a word they said, ${caller}. I’ll help you rewrite every page.”` : `The cold ache sits heavy in your chest as you hurry toward your next class.`}`,
        },
      ],
    },
    {
      id: 'enemy_cruel_rumors',
      bg: 'assets/bg_bloom_plaza.png',
      locationLabel: '🐍 BLOOM PLAZA — CAUGHT SPREADING VICIOUS RUMORS!',
      fx: 'wind',
      entryHealth: 0,
      entryConf: -9,
      lines: (caller, enemyName, enemyId, allyName) => [
        { speaker: null, mood: 'surprised', text: `As you round the fountain at Bloom Plaza, you freeze—${enemyName} is leaning in close to ${allyName || 'two classmates'}, whispering loudly enough for half the courtyard to catch every poisonous word about YOU.` },
        { speaker: enemyId, mood: 'angry', text: `“…honestly, ${caller} only acts nice when they want attention. Everybody knows they’re totally fake behind closed doors—I wouldn’t trust a single word out of their mouth.”` },
        { speaker: null, mood: 'sad', text: `${allyName || 'The classmates'} glance over and spot you standing right there, going awkwardly quiet as ${enemyName} turns around with a shameless, mocking smirk.` },
      ],
      choices: (caller, enemyName, enemyId, allyName) => [
        {
          label: `🔥 Step right into the circle: “Funny how you have plenty to say behind my back, ${enemyName}—say it to my face.”`,
          mood: 'angry',
          confidence: 9,
          love: { [enemyId]: -6 },
          boyLove: { [enemyId]: -6 },
          endText: `${enemyName} falters for half a second, caught red-handed. ${allyName ? `${allyName} frowns at ${enemyName}: “Wait—you were making all that up? Not cool.”` : `The classmates exchange awkward looks and drift away, leaving ${enemyName} glaring alone.`}`,
        },
        {
          label: `❄️ Raise one eyebrow icily: “Obsessed with me much, ${enemyName}? Didn’t know I lived in your head rent-free.”`,
          mood: 'relaxed',
          confidence: 10,
          love: { [enemyId]: -4 },
          boyLove: { [enemyId]: -5 },
          endText: `Someone nearby actually stifles a laugh. ${enemyName}’s cheeks flush with furious embarrassment as you turn on your heel without giving them another second.`,
        },
        {
          label: `⚡ Let your power crackle warningly at your fingertips: “Spread one more lie about me and see what happens.”`,
          mood: 'angry',
          confidence: 7,
          love: { [enemyId]: -8 },
          boyLove: { [enemyId]: -8 },
          endText: `The air snaps sharply with Natural energy; ${enemyName} takes an involuntary half-step back before scowling darkly and muttering, “Whatever.”`,
        },
        {
          label: `💔 Turn around fast before anyone sees your eyes watering.`,
          mood: 'sad',
          health: -2,
          confidence: -8,
          love: { [enemyId]: -5 },
          boyLove: { [enemyId]: -2 },
          endText: `The sting of hearing your name twisted into lies burns all the way back to the courtyard steps. ${allyName ? `Moments later, ${allyName} catches up to you looking genuinely sorry: “Hey, ${caller}—I didn’t believe a word ${enemyName} said, okay? They’re just being bitter.”` : `You wrap your arms around yourself, wishing people could just be kind.`}`,
        },
      ],
    },
    {
      id: 'enemy_lunch_exclusion',
      bg: 'assets/bg_lunchroom.png',
      locationLabel: '💢 LINNET LUNCHROOM — PUBLICLY SHOVED OUT OF THE TABLE!',
      fx: 'sparkle',
      entryHealth: 0,
      entryConf: -10,
      lines: (caller, enemyName, enemyId) => [
        { speaker: null, mood: 'embarrassed', text: `Carrying your lunch tray across the noisy cafeteria, you head toward an open bench—only for ${enemyName} to deliberately slam their heavy bag straight across the empty seat the exact second you reach it!` },
        { speaker: enemyId, mood: 'angry', text: `“Seat’s taken, ${caller}. Seriously, take a hint—nobody at this table wants to eat next to you. Go find somewhere else to sit.”` },
        { speaker: null, mood: 'sad', text: `The entire nearby table goes dead silent. Forks freeze in midair as twenty pairs of eyes flicker toward you standing awkwardly with your tray.` },
      ],
      choices: (caller, enemyName, enemyId, allyName) => [
        {
          label: `🔥 Toss back sharply: “Relax, ${enemyName}—I’d lose my appetite sitting anywhere near your attitude anyway.”`,
          mood: 'angry',
          confidence: 9,
          love: { [enemyId]: -5 },
          boyLove: { [enemyId]: -5 },
          endText: `A couple of students at the next table burst out laughing. ${enemyName}’s face goes bright red with fury as you stroll calmly to a much better seat!`,
        },
        {
          label: `❄️ Shrug calmly and sweep ${enemyName}’s bag cleanly onto the floor: “Oops. Looks open to me.”`,
          mood: 'relaxed',
          confidence: 10,
          love: { [enemyId]: -7 },
          boyLove: { [enemyId]: -7 },
          endText: `${enemyName}’s jaw drops in pure outrage as you sit down without blinking. Half the table secretly looks impressed by your nerve.`,
        },
        {
          label: `⚡ Accidentally-on-purpose tip a cold splash of water onto ${enemyName}’s sleeve as you walk past.`,
          mood: 'angry',
          confidence: 6,
          love: { [enemyId]: -8 },
          boyLove: { [enemyId]: -8 },
          endText: `${enemyName} yelps and jumps up shaking their dripping sleeve: “HEY!!” You just glance back coolly: “Oops. Take a hint.”`,
        },
        {
          label: `💔 Swallow the lump in your throat and walk quietly to an empty corner table alone.`,
          mood: 'sad',
          health: -2,
          confidence: -9,
          love: { [enemyId]: -4 },
          boyLove: { [enemyId]: -2 },
          endText: `You stare down at your untouched lunch feeling painfully small. ${allyName ? `Not thirty seconds later, ${allyName} sets their own tray right across from yours with a warm, defiant smile: “Mind if I sit here instead? That table’s way too toxic anyway.”` : `You push your food around quietly until the bell finally rescues you.`}`,
        },
      ],
    },
    {
      id: 'enemy_stolen_notes',
      bg: 'assets/bg_elemental_chamber.png',
      locationLabel: '💢 ELEMENTAL CHAMBER — SABOTAGED RIGHT BEFORE CLASS!',
      fx: 'wind',
      entryHealth: 0,
      entryConf: -9,
      lines: (caller, enemyName, enemyId) => [
        { speaker: null, mood: 'surprised', text: `Two minutes before Professor Rockus walks in, you reach into your bag for your study notes—they’re GONE. Then you hear a quiet snicker near the back window.` },
        { speaker: null, mood: 'angry', text: `${enemyName} is dangling your crumpled, torn-corner notebook right over the wastebin between two fingers, smirking straight at you.` },
        { speaker: enemyId, mood: 'angry', text: `“Oh, were you looking for this, ${caller}? My bad—it looked so sloppy I genuinely thought it was trash.”` },
      ],
      choices: (caller, enemyName, enemyId) => [
        {
          label: `🔥 March straight over and snatch it right out of ${enemyName}’s hand: “Touch my stuff again and I’m telling Professor Rockus.”`,
          mood: 'angry',
          confidence: 9,
          love: { [enemyId]: -6 },
          boyLove: { [enemyId]: -6 },
          endText: `You yank your notebook back cleanly just as the classroom door opens. ${enemyName} quickly hides their scowl and slides back to their desk before Professor Rockus catches them!`,
        },
        {
          label: `⚡ Use your Natural power to rip the notebook out of ${enemyName}’s grip across the room!`,
          mood: 'angry',
          confidence: 8,
          love: { [enemyId]: -8 },
          boyLove: { [enemyId]: -8 },
          endText: `Your power whips the notebook straight back into your palm—knocking ${enemyName}’s own pencil case off their desk in the process! ${enemyName} glares daggers at you all period.`,
        },
        {
          label: `❄️ Speak loudly enough for the whole class: “Professor Rockus! ${enemyName} stole my notes out of my bag.”`,
          mood: 'relaxed',
          confidence: 10,
          love: { [enemyId]: -7 },
          boyLove: { [enemyId]: -7 },
          endText: `Professor Rockus freezes in the doorway with a terrifyingly strict glare: “${enemyName}! Hand ${caller}’s notes back IMMEDIATELY and stay after class!” ${enemyName} looks absolutely mortified.`,
        },
        {
          label: `💔 Retrieve the crumpled pages quietly from the bin as ${enemyName} laughs softly.`,
          mood: 'sad',
          health: -2,
          confidence: -8,
          love: { [enemyId]: -5 },
          boyLove: { [enemyId]: -2 },
          endText: `You smooth out the torn corners at your desk with a tight chest, trying to focus on the lesson while ${enemyName}’s smirk lingers in the back of your mind.`,
        },
      ],
    },
    {
      id: 'enemy_cold_confrontation',
      bg: 'assets/bg_linnet_hallway.png',
      locationLabel: '💢 AFTER CLASS — CORNERED BY AN ENEMY!',
      fx: 'rain',
      entryHealth: 0,
      entryConf: -8,
      lines: (caller, enemyName, enemyId) => [
        { speaker: null, mood: 'nervous', text: `As the classroom empties out, you head for the doorway—only for ${enemyName} to step squarely in front of the exit, arms crossed and eyes ice-cold.` },
        { speaker: enemyId, mood: 'angry', text: `“Let’s get one thing straight, ${caller}. I don’t like you, I don’t trust you, and I’m sick of seeing your face everywhere I turn. Stay out of my path—or I’ll make your life at Linnet miserable.”` },
        { speaker: null, mood: 'angry', text: `The hallway outside feels miles away as ${enemyName} holds your gaze without blinking.` },
      ],
      choices: (caller, enemyName, enemyId, allyName) => [
        {
          label: `🔥 Hold your ground and step forward: “Try me, ${enemyName}. I’m not scared of you.”`,
          mood: 'angry',
          confidence: 10,
          love: { [enemyId]: -6 },
          boyLove: { [enemyId]: -6 },
          endText: `Your steady glare catches ${enemyName} completely off guard. After a tense beat, they scoff and shoulder past you into the hallway—knowing they couldn’t make you flinch.`,
        },
        {
          label: `❄️ Laugh coldly: “You’re trying way too hard to be scary, ${enemyName}. Move.”`,
          mood: 'relaxed',
          confidence: 10,
          love: { [enemyId]: -5 },
          boyLove: { [enemyId]: -5 },
          endText: `Your bored, unimpressed tone cuts deeper than shouting ever could. ${enemyName}’s jaw tightens as you step smoothly around them and walk out.`,
        },
        {
          label: `🤝 Try to de-escalate: “Look, ${enemyName}, I don’t want to be enemies—can we just call a truce?”`,
          mood: 'nervous',
          confidence: 4,
          love: { [enemyId]: 4 },
          boyLove: { [enemyId]: 5 },
          endText: `${enemyName} stares at you suspiciously for a long second, then lets out a sharp breath: “Tch… whatever. Just stay out of my business.” Still frosty—but the tension eases a tiny notch.`,
        },
        {
          label: `💔 Slip past them quickly without a word, heart pounding.`,
          mood: 'sad',
          health: -2,
          confidence: -8,
          love: { [enemyId]: -3 },
          boyLove: { [enemyId]: -2 },
          endText: `Your pulse races as you hurry down the corridor. ${allyName ? `${allyName} spots your pale face and immediately walks beside you: “Hey, what happened? Did ${enemyName} corner you? You don’t have to walk alone.”` : `You grip your bag strap tighter, hating how tense school feels with ${enemyName} out to get you.`}`,
        },
      ],
    },
  ];

  function launchEnemyMeanScene(enemyId, seenMap) {
    if (!window.NatureGame || !window.STORY_CH1 || !window.CHARACTERS[enemyId]) return false;
    const povId = window.NatureGame.getActivePovId ? window.NatureGame.getActivePovId() : 'lea';
    if (enemyId === povId) return false;
    const povChar = window.CHARACTERS[povId] || window.CHARACTERS.lea;
    const enemyChar = window.CHARACTERS[enemyId];
    const caller = povChar ? povChar.name.split(' ')[0] : 'Lea';
    const enemyName = enemyChar.name.split(' ')[0];

    // Pick an unseen mean scene (or reset this pool if all 6 were seen so enemies stay mean!)
    let unseen = ENEMY_MEAN_SCENES.filter((s) => !seenMap || !seenMap[`${s.id}_${enemyId}`]);
    if (!unseen.length) {
      if (seenMap) ENEMY_MEAN_SCENES.forEach((s) => { delete seenMap[`${s.id}_${enemyId}`]; });
      unseen = ENEMY_MEAN_SCENES;
    }
    const sc = unseen[Math.floor(Math.random() * unseen.length)];
    if (seenMap) seenMap[`${sc.id}_${enemyId}`] = true;
    saveReturnSafe();

    // Pick a supportive ally/partner name for comfort/rumor flavor if available
    const partnerId = window.NatureGame.getDatingTarget ? window.NatureGame.getDatingTarget(povId) : null;
    const allyCandidates = [partnerId, 'ylera', 'birkz', 'torrence', 'weliem', 'iezen', 'lea']
      .filter((id) => id && id !== povId && id !== enemyId && window.CHARACTERS[id] && (!window.NatureGame.hasMet || window.NatureGame.hasMet(id)));
    const allyId = allyCandidates[0] || null;
    const allyName = allyId && window.CHARACTERS[allyId] ? window.CHARACTERS[allyId].name.split(' ')[0] : null;

    const stage = [
      { id: povId, x: 34, y: 2, scale: 0.93, pose: 'stand', z: 8 },
      { id: enemyId, x: 67, y: 2, scale: 0.94, pose: 'stand', z: 7 },
    ];

    const choices = sc.choices(caller, enemyName, enemyId, allyName).map((ch, i) => {
      const endId = `enemy_mean_${sc.id}_end_${i}`;
      window.STORY_CH1[endId] = {
        chapter: 6,
        pov: povId,
        noKissChoice: true,
        bg: sc.bg,
        locationLabel: sc.locationLabel,
        fx: sc.fx,
        mood: ch.mood || 'angry',
        stage,
        lines: [{ speaker: null, mood: ch.mood || 'angry', text: ch.endText }],
        choices: [{ label: '▶ Return to Story', action: 'return_from_date' }],
      };
      return {
        label: ch.label,
        mood: ch.mood,
        health: ch.health || 0,
        confidence: ch.confidence || 0,
        love: ch.love,
        boyLove: ch.boyLove,
        next: endId,
      };
    });

    window.STORY_CH1[`enemy_mean_${sc.id}`] = {
      chapter: 6,
      pov: povId,
      noKissChoice: true,
      bg: sc.bg,
      locationLabel: sc.locationLabel,
      fx: sc.fx,
      mood: 'surprised',
      sfx: 'click',
      health: sc.entryHealth || 0,
      confidence: sc.entryConf || -8,
      stage,
      lines: sc.lines(caller, enemyName, enemyId, allyName),
      choices,
    };
    window.NatureGame.goToNode(`enemy_mean_${sc.id}`);
    return true;
  }

  // ==========================================================================
  // 6) SECRET DOUBLE-DATING: RIGHT/WRONG COVER-UPS & ROMANTIC RIVAL FIGHT!
  // ==========================================================================
  const SECRET_DD_SCENES = [
    {
      id: 'dd_bird_glow',
      bg: 'assets/bg_linnet_hallway.png',
      locationLabel: '🤫 SECRET DOUBLE-DATING — CLOSE CALL WITH YOUR CRYSTAL BIRD!',
      fx: 'sparkle',
      lines: (caller, aName, bName, aId) => [
        { speaker: null, mood: 'nervous', text: `You’re walking hand-in-hand down the hallway with ${aName} when your Crystal Bird suddenly lights up bright pink in your pocket—displaying a glowing message from ${bName}: “Can’t stop thinking about our secret kiss, ${caller}… meet me after class? ♥”` },
        { speaker: aId, mood: 'surprised', text: `${aName} stops mid-sentence, squinting down at your glowing pocket: “Wait—who’s messaging you with hearts, ${caller}? Was that ${bName}’s name?!”` },
        { speaker: null, mood: 'nervous', text: `Your heart slams against your ribs—dating two people at once is catching up to you fast! Think quick!` },
      ],
      rightLabel: (aName, bName) => `🎭 Play it super smooth: tuck the Bird away and laugh—“Ugh, Ylera stole ${bName}’s Bird again to prank me!”`,
      rightEnd: (aName) => `${aName} blinks, then lets out a relieved chuckle and squeezes your hand: “Classic Ylera… okay, you scared me for a second.” You kept the secret—for now—but a heavy knot of guilt sits in your stomach.`,
      wrongLabel: (aName, bName) => `😳 Panic and stammer: “N-no!! ${bName} and I aren’t—I mean, it’s nothing!!”`,
      confessLabel: (aName, bName) => `💔 Stop lying: “${aName}… I have to tell you the truth. I’ve been secretly seeing ${bName} too.”`,
    },
    {
      id: 'dd_hallway_both',
      bg: 'assets/bg_bloom_plaza.png',
      locationLabel: '🤫 SECRET DOUBLE-DATING — BOTH DATES IN THE SAME PLAZA!',
      fx: 'wind',
      lines: (caller, aName, bName, aId) => [
        { speaker: null, mood: 'surprised', text: `DISASTER! You’re sitting by the Bloom Plaza fountain with ${aName}’s arm wrapped around your shoulders—when you suddenly spot ${bName} walking straight toward you from the bakery carrying two warm dimpleberry pastries and looking right at you!` },
        { speaker: aId, mood: 'happy', text: `${aName} leans in smiling warmly, totally oblivious: “Hey, why did you just freeze up, ${caller}? Everything okay?”` },
        { speaker: null, mood: 'nervous', text: `${bName} is ten seconds away from seeing ${aName}’s arm around you!` },
      ],
      rightLabel: (aName) => `🎭 Jump up fast and pull ${aName} around the fountain hedge: “Ooh, race you to the tea shop before the line gets long!”`,
      rightEnd: (aName, bName) => `${aName} laughs and lets you tug them out of sight half a second before ${bName} reaches the bench! You survived by inches—but your pulse won’t stop racing.`,
      wrongLabel: () => `😳 Freeze completely and awkwardly try to wave at BOTH of them at once!`,
      confessLabel: (aName, bName) => `💔 Take a shaky breath and stay put: “Actually… I need to tell you and ${bName} the truth.”`,
    },
    {
      id: 'dd_ylera_spill',
      bg: 'assets/bg_linnet_hallway.png',
      locationLabel: '🤫 SECRET DOUBLE-DATING — YLERA ALMOST SPILLS IT!',
      fx: 'sparkle',
      lines: (caller, aName, bName, aId) => [
        { speaker: null, mood: 'surprised', text: `As you stand by your locker laughing with ${aName}, Ylera bounces right past waving happily: “OMG hey ${caller}!! Wait—weren’t you JUST holding hands with ${bName} by the courtyard archway ten minutes ago?!”` },
        { speaker: aId, mood: 'surprised', text: `The smile drains straight off ${aName}’s face as they turn slowly toward you: “Excuse me… holding hands with ${bName}?!”` },
      ],
      rightLabel: (aName, bName) => `🎭 Keep a totally straight face: “Relax! ${bName} tripped on a wet tile and I grabbed their hand so they wouldn’t wipe out!”`,
      rightEnd: (aName) => `Ylera blinks: “Ohhh, my bad!” ${aName} exhales slowly, still looking faintly uneasy: “Okay… just tell me if something’s going on, ${caller}.” You barely talked your way out of it!`,
      wrongLabel: () => `😳 Turn bright crimson and blurt: “YLERA, SHHH!! Don’t say that out loud!!”`,
      confessLabel: (aName, bName) => `💔 Drop your gaze guiltily: “She’s right… I’ve been dating both of you.”`,
    },
  ];

  function launchDoubleDateBlowup(partnerA, partnerB, bothLikeEnough) {
    if (!window.NatureGame || !window.STORY_CH1 || !window.CHARACTERS[partnerA] || !window.CHARACTERS[partnerB]) return false;
    const povId = window.NatureGame.getActivePovId ? window.NatureGame.getActivePovId() : 'lea';
    const povChar = window.CHARACTERS[povId] || window.CHARACTERS.lea;
    const caller = povChar ? povChar.name.split(' ')[0] : 'Lea';
    const aName = window.CHARACTERS[partnerA].name.split(' ')[0];
    const bName = window.CHARACTERS[partnerB].name.split(' ')[0];
    saveReturnSafe();

    const stage = [
      { id: partnerA, x: 22, y: 2, scale: 0.94, pose: 'stand', z: 7 },
      { id: povId, x: 50, y: 2, scale: 0.92, pose: 'stand', z: 8 },
      { id: partnerB, x: 78, y: 2, scale: 0.94, pose: 'stand', z: 7 },
    ];

    if (bothLikeEnough) {
      // 🔥 THEY LIKE YOU SO MUCH THEY ROMANTICALLY FIGHT OVER YOU — MEAN TO EACH OTHER, ROMANTIC TO YOU!
      window.STORY_CH1.rival_fight_start = {
        chapter: 6,
        pov: povId,
        noKissChoice: true,
        bg: 'assets/bg_bloom_plaza.png',
        locationLabel: `🔥 SECRET EXPOSED — ${aName.toUpperCase()} & ${bName.toUpperCase()} FIGHT OVER YOU!!`,
        fx: 'wind',
        sfx: 'rumble',
        shake: true,
        mood: 'surprised',
        stage,
        lines: [
          { speaker: null, mood: 'surprised', text: `The fountain water seems to go dead silent across Bloom Plaza. ${aName} stops mid-step, fingers stiffening around the pastry bag as their eyes snap from your hand to ${bName}’s—and ${bName}’s warm smile vanishes, shoulders drawing tight as sparks prickle in the air between them.` },
          { speaker: partnerA, mood: 'angry', text: `${aName} steps straight between you and ${bName}, boots scraping the flagstones, jaw set hard: “Back OFF, ${bName}. You KNEW ${caller} was with me—get your hands away from them.”` },
          { speaker: partnerB, mood: 'angry', text: `${bName} lets out a sharp, cold laugh and steps nose-to-nose with ${aName}, knuckles whitening at their sides: “Oh, shut up, ${aName}. Maybe if you actually paid attention, ${caller} wouldn’t have been sneaking off to kiss ME.”` },
          { speaker: partnerA, mood: 'in_love', text: `${aName} turns back to you and every hard line in their face softens at once. Their fingers—slightly trembling—catch your right hand and press your palm flat against the rapid, hammering beat over their ribs: “${caller}… please. Tell them it’s me. Remember how I looked at you?”` },
          { speaker: partnerB, mood: 'in_love', text: `${bName} shoots one blistering glare at ${aName}—“Let go of them!”—before gently catching your left wrist, thumb brushing softly over your pulse as their voice drops low and unsteady: “Look at me, ${caller}. Don’t pick ${aName} just because they’re loud. You know my heart is already yours.”` },
          { speaker: null, mood: 'nervous', text: `Strands of hair lift in the static between them as nearby students freeze beside the fountain, staring. Dating two people at once was the wrong choice—and now both of their hands are holding yours, waiting.` },
        ],
        choices: [
          {
            label: `♥ Pull ${aName} close and choose ${aName}! (Break ${bName}’s heart)`,
            major: true,
            mood: 'in_love',
            action: 'resolve_double_date',
            outcome: 'pick_a',
            partnerA,
            partnerB,
          },
          {
            label: `♥ Pull ${bName} close and choose ${bName}! (Break ${aName}’s heart)`,
            major: true,
            mood: 'in_love',
            action: 'resolve_double_date',
            outcome: 'pick_b',
            partnerA,
            partnerB,
          },
          {
            label: `😬 Try to keep BOTH of them: “Wait—why can’t I just date both of you?!”`,
            mood: 'embarrassed',
            action: 'resolve_double_date',
            outcome: 'lose_both',
            partnerA,
            partnerB,
          },
        ],
      };
    } else {
      // 💔 THEY DON'T LIKE YOU ENOUGH TO FIGHT OVER YOU -> BOTH DUMP YOU & BECOME ENEMIES!
      window.STORY_CH1.rival_fight_start = {
        chapter: 6,
        pov: povId,
        noKissChoice: true,
        bg: 'assets/bg_bloom_plaza.png',
        locationLabel: `💔 CAUGHT DOUBLE-DATING — BOTH OF THEM ARE FURIOUS!`,
        fx: 'rain',
        sfx: 'rumble',
        shake: true,
        mood: 'sad',
        stage,
        lines: [
          { speaker: null, mood: 'surprised', text: `THE SECRET IS OUT!! ${aName} and ${bName} put two and two together right in front of you—and neither one of them is willing to fight over someone who lied to them.` },
          { speaker: partnerA, mood: 'angry', text: `${aName} steps back with ice-cold disgust in their eyes: “You were secretly dating ${bName} behind my back this whole time?! Unbelievable, ${caller}. We are DONE.”` },
          { speaker: partnerB, mood: 'angry', text: `${bName} shakes their head bitterly, turning away from you: “Yeah—count me out too. I thought you were actually honest, ${caller}. Don’t bother talking to either of us again.”` },
          { speaker: null, mood: 'sad', text: `Both of them walk away in opposite directions—leaving you alone in the rain. Dating two people at once was the wrong choice, and it just cost you BOTH of them! (-15 Confidence)` },
        ],
        choices: [
          {
            label: `💔 Stand there alone in the rain…`,
            mood: 'sad',
            action: 'resolve_double_date',
            outcome: 'lose_both',
            partnerA,
            partnerB,
          },
        ],
      };
    }

    window.NatureGame.goToNode('rival_fight_start');
    return true;
  }

  function launchSecretDoubleDateCheck(partnerA, partnerB, riskLevel, bothLikeEnough, seenMap) {
    if (!window.NatureGame || !window.STORY_CH1 || !window.CHARACTERS[partnerA] || !window.CHARACTERS[partnerB]) return false;
    // Dating two people at once is the wrong choice — after 2 close calls, it ALWAYS blows up!
    if (riskLevel >= 2) {
      return launchDoubleDateBlowup(partnerA, partnerB, bothLikeEnough);
    }
    const povId = window.NatureGame.getActivePovId ? window.NatureGame.getActivePovId() : 'lea';
    const povChar = window.CHARACTERS[povId] || window.CHARACTERS.lea;
    const caller = povChar ? povChar.name.split(' ')[0] : 'Lea';
    // Randomly pick which partner is standing with you during the close call!
    const swap = Math.random() < 0.5;
    const withId = swap ? partnerB : partnerA;
    const otherId = swap ? partnerA : partnerB;
    const withName = window.CHARACTERS[withId].name.split(' ')[0];
    const otherName = window.CHARACTERS[otherId].name.split(' ')[0];

    let unseen = SECRET_DD_SCENES.filter((s) => !seenMap || !seenMap[s.id]);
    if (!unseen.length) {
      if (seenMap) SECRET_DD_SCENES.forEach((s) => { delete seenMap[s.id]; });
      unseen = SECRET_DD_SCENES;
    }
    const sc = unseen[Math.floor(Math.random() * unseen.length)];
    if (seenMap) seenMap[sc.id] = true;
    saveReturnSafe();

    const stage = [
      { id: povId, x: 35, y: 2, scale: 0.93, pose: 'stand', z: 8 },
      { id: withId, x: 67, y: 2, scale: 0.94, pose: 'stand', z: 7 },
    ];

    window.STORY_CH1[`secret_dd_${sc.id}_safe`] = {
      chapter: 6,
      pov: povId,
      noKissChoice: true,
      bg: sc.bg,
      locationLabel: '🤫 SECRET KEPT — FOR NOW…',
      fx: sc.fx,
      mood: 'nervous',
      stage,
      lines: [{ speaker: null, mood: 'nervous', text: sc.rightEnd(withName, otherName) }],
      choices: [{ label: '▶ Return to Story', action: 'return_from_date' }],
    };

    window.STORY_CH1[`secret_dd_${sc.id}`] = {
      chapter: 6,
      pov: povId,
      noKissChoice: true,
      bg: sc.bg,
      locationLabel: sc.locationLabel,
      fx: sc.fx,
      mood: 'nervous',
      sfx: 'chime',
      stage,
      lines: sc.lines(caller, withName, otherName, withId),
      choices: [
        {
          label: sc.rightLabel(withName, otherName),
          mood: 'nervous',
          confidence: -4,
          action: 'secret_dd_keep',
          next: `secret_dd_${sc.id}_safe`,
        },
        {
          label: sc.wrongLabel(withName, otherName),
          mood: 'embarrassed',
          action: 'secret_dd_expose',
          partnerA,
          partnerB,
          bothLikeEnough,
        },
        {
          label: sc.confessLabel(withName, otherName),
          mood: 'sad',
          action: 'secret_dd_expose',
          partnerA,
          partnerB,
          bothLikeEnough,
        },
      ],
    };

    window.NatureGame.goToNode(`secret_dd_${sc.id}`);
    return true;
  }

  // ==========================================================================
  // 7) SPONTANEOUS BOY MOMENTS OUT OF NOWHERE (KISS OR FLIRTING WITH ANOTHER GIRL!)
  // ==========================================================================
  const SPONT_KISS_FLAVOR = {
    torrence: (caller) => `A sudden swirl of cool, silver-scented Wind curls around your ankles as you round the corner—spinning you lightly straight into Torrence’s chest! One warm hand catches the small of your back while the other slides along your jaw, his silver-blue eyes flicking down to your lips for half a beat before he dips you gently and kisses you, his breath warm and uneven against your cheek.`,
    birkz: (caller) => `Without a sound of warning, your boots lift two inches off the sunlit flagstones—Birkz’s Gravity floats you weightlessly straight into his arms! A single glowing purple petal drifts past your nose as color floods up his ears; he cradles your cheek gently with a warm, slightly trembling palm and presses a soft, lingering kiss to your lips.`,
    weliem: (caller) => `From the quiet shadow of the stone archway, Weliem steps out silently and catches your wrist—his fingers surprisingly warm against your skin as he draws you flush against his dark jacket. His eyes drop from yours to your mouth, his usually steady breath hitching once before he tilts your chin up and kisses you slowly, as if the rest of the corridor stopped existing.`,
  };

  function launchSpontaneousBoyScene(boyId, mode, opts, seenMap) {
    if (!window.NatureGame || !window.STORY_CH1 || !window.CHARACTERS[boyId]) return false;
    const povId = window.NatureGame.getActivePovId ? window.NatureGame.getActivePovId() : 'lea';
    if (boyId === povId) return false;
    const povChar = window.CHARACTERS[povId] || window.CHARACTERS.lea;
    const boyChar = window.CHARACTERS[boyId];
    const caller = povChar ? povChar.name.split(' ')[0] : 'Lea';
    const boyName = boyChar.name.split(' ')[0];
    const isPartner = Boolean(opts && opts.isPartner);
    const otherPartnerName = (opts && opts.otherPartnerName) || null;
    saveReturnSafe();

    if (mode === 'kiss') {
      const stage = [
        { id: povId, x: 40, y: 2, scale: 0.93, pose: 'stand', z: 8 },
        { id: boyId, x: 60, y: 2, scale: 0.94, pose: 'stand', z: 7 },
      ];
      const intro = SPONT_KISS_FLAVOR[boyId]
        ? SPONT_KISS_FLAVOR[boyId](caller)
        : `Out of nowhere in the hallway, ${boyName} gently catches your hand, pulls you close with a warm blush, and steals a sudden, breathless kiss right out of the blue!`;

      const kissChoices = [
        {
          label: `♥ Melt right into it and kiss ${boyName} back!`,
          mood: 'in_love',
          confidence: 8,
          love: { [boyId]: 10 },
          boyLove: { [boyId]: 10 },
          markKissTarget: boyId,
          endText: `Your fingers slide up into the soft hair at the nape of ${boyName}’s neck as you lean right back into him. A quiet, stunned exhale leaves his chest against your lips—his hands tighten around your waist, holding you an inch closer before he finally pulls back with flushed cheekbones and a dazed, crooked smile: “Whoa… best impulsive thing I’ve ever done, ${caller}.”${otherPartnerName ? ` (Just hope ${otherPartnerName} didn’t turn that corner…)` : ''}`,
        },
        {
          label: `😳 Pull back blushing bright pink: “Whoa—a little warning next time, ${boyName}?!”`,
          mood: 'embarrassed',
          confidence: 4,
          love: { [boyId]: 5 },
          boyLove: { [boyId]: 6 },
          markKissTarget: boyId,
          endText: `${boyName} rubs the back of his neck with a sheepish, thrilled grin: “Haha, sorry—I just couldn’t help myself when you smiled like that!”`,
        },
        {
          label: `❄️ Step back coldly: “Hey! Don’t just kiss me out of nowhere—back off.”`,
          mood: 'angry',
          confidence: 5,
          love: { [boyId]: -8 },
          boyLove: { [boyId]: -10 },
          endText: `${boyName} freezes, color draining from his cheeks as he raises both hands immediately: “Whoa—I’m really sorry, ${caller}. I crossed a line… I won’t do that again.”`,
        },
      ];

      const choices = kissChoices.map((ch, i) => {
        const endId = `spont_boy_kiss_end_${i}`;
        window.STORY_CH1[endId] = {
          chapter: 6,
          pov: povId,
          noKissChoice: true,
          bg: 'assets/bg_linnet_hallway.png',
          locationLabel: `♥ OUT OF NOWHERE — ${boyName.toUpperCase()}’S SUDDEN KISS!`,
          fx: 'sparkle',
          mood: ch.mood,
          stage,
          lines: [{ speaker: null, mood: ch.mood, text: ch.endText }],
          choices: [{ label: '▶ Return to Story', action: 'return_from_date' }],
        };
        return {
          label: ch.label,
          mood: ch.mood,
          confidence: ch.confidence,
          love: ch.love,
          boyLove: ch.boyLove,
          markKissTarget: ch.markKissTarget,
          next: endId,
        };
      });

      window.STORY_CH1.spont_boy_kiss = {
        chapter: 6,
        pov: povId,
        noKissChoice: true,
        bg: 'assets/bg_linnet_hallway.png',
        locationLabel: `♥ OUT OF NOWHERE — ${boyName.toUpperCase()} STEALS A KISS!`,
        fx: 'sparkle',
        sfx: 'chime',
        mood: 'surprised',
        stage,
        lines: [
          { speaker: null, mood: 'surprised', text: intro },
          { speaker: boyId, mood: 'in_love', text: `${boyName} pulls back just an inch, eyes wide and shining: “Sorry—I know that came out of nowhere, ${caller}. I just really, REALLY like you.”` },
        ],
        choices,
      };
      window.NatureGame.goToNode('spont_boy_kiss');
      return true;
    }

    // mode === 'flirt_other' — Boy is flirting with another girl right in front of you!
    const girlPool = ['lea', 'iezen', 'ylera'].filter((g) => g !== povId && g !== boyId && window.CHARACTERS[g] && !(boyId === 'torrence' && g === 'ylera'));
    if (!girlPool.length) return false;
    const otherGirlId = girlPool[Math.floor(Math.random() * girlPool.length)];
    const otherGirlName = window.CHARACTERS[otherGirlId].name.split(' ')[0];
    const stage = [
      { id: povId, x: 22, y: 2, scale: 0.92, pose: 'stand', z: 8 },
      { id: boyId, x: 56, y: 2, scale: 0.94, pose: 'stand', z: 7 },
      { id: otherGirlId, x: 80, y: 2, scale: 0.92, pose: 'stand', z: 7 },
    ];

    const flirtChoices = [
      {
        label: isPartner
          ? `💢 March straight up furious: “Excuse me, ${boyName}?! You’re MY boyfriend—what do you think you’re doing?!”`
          : `💢 Call him out jealously: “Wow, ${boyName}—didn’t realize you were flirting with everyone today!”`,
        mood: 'angry',
        confidence: 4,
        love: { [boyId]: isPartner ? -10 : -4 },
        boyLove: { [boyId]: isPartner ? -4 : 6 },
        endText: isPartner
          ? `${boyName} goes totally pale and steps away from ${otherGirlName} immediately: “WHOA—${caller}, I’m so sorry!! It wasn’t like that, I swear—please don’t be mad at me!” (${otherGirlName} smirks and drifts away.)`
          : `${boyName} blinks in surprise—then breaks into a flattered, slightly guilty grin: “Wait… are you jealous, ${caller}? Don’t worry, you’re the one I actually like.”`,
      },
      {
        label: `🔥 Walk right up, loop your arm around ${boyName}’s neck, and kiss his cheek right in front of ${otherGirlName}!`,
        mood: 'in_love',
        confidence: 10,
        love: { [boyId]: 8, [otherGirlId]: -6 },
        boyLove: { [boyId]: 10, [otherGirlId]: -6 },
        markKissTarget: boyId,
        endText: `${otherGirlName}’s jaw drops to the floor while ${boyName} turns neon pink and immediately wraps his arm around your waist beaming: “Whoa—okay, message received loud and clear, ${caller}!”`,
      },
      {
        label: `❄️ Shoot ${boyName} one freezing, unimpressed look and walk right past without a word.`,
        mood: 'sad',
        confidence: 2,
        love: { [boyId]: -8 },
        boyLove: { [boyId]: -6 },
        endText: `${boyName}’s laugh dies instantly when he catches your icy stare—he breaks away from ${otherGirlName} and hurries after you looking genuinely worried.`,
      },
      {
        label: `😌 Shrug completely unbothered—you honestly don’t care if he flirts with ${otherGirlName}.`,
        mood: 'relaxed',
        confidence: 6,
        love: { [boyId]: 0 },
        boyLove: { [boyId]: -2 },
        endText: `You give a casual little wave and stroll right on by without a single ounce of jealousy. ${boyName} actually looks slightly disappointed you didn’t react!`,
      },
    ];

    const choices = flirtChoices.map((ch, i) => {
      const endId = `spont_boy_flirt_end_${i}`;
      window.STORY_CH1[endId] = {
        chapter: 6,
        pov: povId,
        noKissChoice: true,
        bg: 'assets/bg_bloom_plaza.png',
        locationLabel: `👀 CAUGHT FLIRTING — ${boyName.toUpperCase()} & ${otherGirlName.toUpperCase()}`,
        fx: 'sunlight',
        mood: ch.mood,
        stage,
        lines: [{ speaker: null, mood: ch.mood, text: ch.endText }],
        choices: [{ label: '▶ Return to Story', action: 'return_from_date' }],
      };
      return {
        label: ch.label,
        mood: ch.mood,
        confidence: ch.confidence,
        love: ch.love,
        boyLove: ch.boyLove,
        markKissTarget: ch.markKissTarget,
        next: endId,
      };
    });

    window.STORY_CH1.spont_boy_flirt = {
      chapter: 6,
      pov: povId,
      noKissChoice: true,
      bg: 'assets/bg_bloom_plaza.png',
      locationLabel: `👀 OUT OF NOWHERE — ${boyName.toUpperCase()} FLIRTING WITH ${otherGirlName.toUpperCase()}!`,
      fx: 'sunlight',
      sfx: 'click',
      mood: 'surprised',
      stage,
      lines: [
        { speaker: null, mood: 'surprised', text: `As you step into Bloom Plaza, you spot ${boyName}${isPartner ? ' (YOUR BOYFRIEND!)' : ''} leaning in way too close to ${otherGirlName}, flashing a playful grin and nudging her shoulder while she giggles and twirls her hair!` },
        { speaker: boyId, mood: 'happy', text: `“Haha, seriously ${otherGirlName}, you’re way too funny—we should totally hang out after class!”` },
        { speaker: null, mood: 'nervous', text: `How do you feel about seeing ${boyName} flirt right in front of you?` },
      ],
      choices,
    };
    window.NatureGame.goToNode('spont_boy_flirt');
    return true;
  }

  // ==========================================================================
  // 8) TWO BOYS FIGHT OVER YOU (EVEN WITHOUT DOUBLE-DATING!)
  // ==========================================================================
  function launchBoysFightOverYou(boyA, boyB, seenMap) {
    if (!window.NatureGame || !window.STORY_CH1 || !window.CHARACTERS[boyA] || !window.CHARACTERS[boyB]) return false;
    const povId = window.NatureGame.getActivePovId ? window.NatureGame.getActivePovId() : 'lea';
    const povChar = window.CHARACTERS[povId] || window.CHARACTERS.lea;
    const caller = povChar ? povChar.name.split(' ')[0] : 'Lea';
    const aName = window.CHARACTERS[boyA].name.split(' ')[0];
    const bName = window.CHARACTERS[boyB].name.split(' ')[0];
    saveReturnSafe();

    const stage = [
      { id: boyA, x: 22, y: 2, scale: 0.94, pose: 'stand', z: 7 },
      { id: povId, x: 50, y: 2, scale: 0.92, pose: 'stand', z: 8 },
      { id: boyB, x: 78, y: 2, scale: 0.94, pose: 'stand', z: 7 },
    ];

    const choices = [
      {
        label: `♥ Take ${aName}’s hand and lean into his side: “I’m walking with ${aName}.”`,
        major: true,
        mood: 'in_love',
        love: { [boyA]: 10, [boyB]: -6 },
        boyLove: { [boyA]: 12, [boyB]: -6 },
        endText: `${aName}’s fingers close warmly around yours, a slow, triumphant smirk lifting the corner of his mouth as he glances back at ${bName}—whose shoulders stiffen as he watches the two of you walk off together.`,
      },
      {
        label: `♥ Loop your arm through ${bName}’s: “Sorry ${aName}, ${bName} got here first.”`,
        major: true,
        mood: 'in_love',
        love: { [boyB]: 10, [boyA]: -6 },
        boyLove: { [boyB]: 12, [boyA]: -6 },
        endText: `${bName} beams, pulling you half a step closer with unmistakable pride while ${aName}’s jaw tightens and he mutters under his breath, glaring after you.`,
      },
      {
        label: `😏 Smirk playfully at BOTH of them: “Keep arguing, boys—let’s see who tries harder!”`,
        mood: 'happy',
        confidence: 8,
        love: { [boyA]: 5, [boyB]: 5 },
        boyLove: { [boyA]: 6, [boyB]: 6 },
        endText: `Both ${aName} and ${bName} freeze, ears flushing bright pink as they immediately start trying to out-charm each other—offering to carry your books, grab pastries, and walk you all the way to class!`,
      },
      {
        label: `❄️ Roll your eyes and walk straight past BOTH of them: “Call me when you two act your age.”`,
        mood: 'relaxed',
        confidence: 10,
        love: { [boyA]: -3, [boyB]: -3 },
        boyLove: { [boyA]: 2, [boyB]: 2 },
        endText: `Both boys stop dead mid-argument, blinking in stunned silence as your footsteps echo cleanly down the hallway—suddenly scrambling to catch up to you.`,
      },
    ].map((ch, i) => {
      const endId = `boys_fight_end_${i}`;
      window.STORY_CH1[endId] = {
        chapter: 6,
        pov: povId,
        noKissChoice: true,
        bg: 'assets/bg_linnet_hallway.png',
        locationLabel: `⚔️♥ ${aName.toUpperCase()} vs. ${bName.toUpperCase()}`,
        fx: 'wind',
        mood: ch.mood,
        stage,
        lines: [{ speaker: null, mood: ch.mood, text: ch.endText }],
        choices: [{ label: '▶ Return to Story', action: 'return_from_date' }],
      };
      return { label: ch.label, major: ch.major, mood: ch.mood, confidence: ch.confidence, love: ch.love, boyLove: ch.boyLove, next: endId };
    });

    window.STORY_CH1.boys_fight_start = {
      chapter: 6,
      pov: povId,
      noKissChoice: true,
      bg: 'assets/bg_linnet_hallway.png',
      locationLabel: `⚔️♥ ${aName.toUpperCase()} & ${bName.toUpperCase()} ARE FIGHTING OVER YOU!`,
      fx: 'wind',
      sfx: 'chime',
      mood: 'surprised',
      stage,
      lines: [
        { speaker: null, mood: 'surprised', text: `You step out of class and BOTH ${aName} and ${bName} reach for your bag strap at the exact same second—their hands bumping with a sharp crackle of Natural energy!` },
        { speaker: boyA, mood: 'angry', text: `${aName}’s jaw sets hard as he glares straight at ${bName}: “Excuse me—I was literally waiting right here for ${caller}. Find your own hallway, ${bName}.”` },
        { speaker: boyB, mood: 'angry', text: `${bName} doesn’t budge an inch, stepping right up shoulder-to-shoulder with ${aName}: “Oh, please—${caller} actually smiles when they’re with ME. Back off, ${aName}.”` },
        { speaker: null, mood: 'embarrassed', text: `Then both of them turn back to you at the exact same moment—eyes suddenly soft and eager, holding out their hands while half the hallway slows down to watch!` },
      ],
      choices,
    };
    window.NatureGame.goToNode('boys_fight_start');
    return true;
  }

  // ==========================================================================
  // 9) A BOY GETS WAY TOO ROMANTIC / OVER-THE-TOP!
  // ==========================================================================
  const TOO_ROMANTIC_FLAVOR = {
    torrence: (caller) => [
      { speaker: null, mood: 'embarrassed', text: `A dramatic swirl of silver Wind suddenly erupts down the middle of the packed hallway—lifting fifty pink flower petals into a glowing vortex around ONLY you as Torrence drops smoothly to one knee right in front of twenty staring students!` },
      { speaker: 'torrence', mood: 'in_love', text: `He catches your hand, pressing a lingering kiss to your knuckles while his voice rings out way too loud: “O ${caller}, light of my Opal sky—my Wind only blows for you! Tell the whole academy you’re mine!”` },
      { speaker: null, mood: 'embarrassed', text: `Ylera shrieks from three lockers away while two upperclassmen actually start clapping—Torrence is being WAY too romantic right now!` },
    ],
    birkz: (caller) => [
      { speaker: null, mood: 'embarrassed', text: `Every student in the courtyard gasps and points upward—Birkz has used his Gravity to float a giant, glowing twelve-foot HEART made of forty purple blossoms directly over your head as it follows every step you take!` },
      { speaker: 'birkz', mood: 'in_love', text: `Birkz holds both of your hands tight against his chest, refusing to let go even when the bell rings, his eyes shining wildly: “Don’t ever move an inch away from me, ${caller}! I want the whole school to see how hopelessly crazy I am about you!”` },
    ],
    weliem: (caller) => [
      { speaker: null, mood: 'surprised', text: `Right as classes let out into the crowded hallway, Weliem steps straight into your path, traps you gently against the lockers with both arms bracketing your shoulders, and leans in barely an inch from your mouth—shadows curling taut around your boots!` },
      { speaker: 'weliem', mood: 'in_love', text: `His voice drops to a dangerously low, intense murmur right against your lips while everyone passing by freezes and stares: “Stop looking at anyone else, ${caller}. Tell them you belong with me—right now.”` },
    ],
  };

  function launchBoyTooRomantic(boyId, seenMap) {
    if (!window.NatureGame || !window.STORY_CH1 || !window.CHARACTERS[boyId]) return false;
    const povId = window.NatureGame.getActivePovId ? window.NatureGame.getActivePovId() : 'lea';
    const povChar = window.CHARACTERS[povId] || window.CHARACTERS.lea;
    const caller = povChar ? povChar.name.split(' ')[0] : 'Lea';
    const boyName = window.CHARACTERS[boyId].name.split(' ')[0];
    saveReturnSafe();

    const stage = [
      { id: povId, x: 38, y: 2, scale: 0.93, pose: 'stand', z: 8 },
      { id: boyId, x: 62, y: 2, scale: 0.94, pose: 'stand', z: 7 },
    ];

    const lines = TOO_ROMANTIC_FLAVOR[boyId]
      ? TOO_ROMANTIC_FLAVOR[boyId](caller)
      : [
          { speaker: null, mood: 'embarrassed', text: `Right in the middle of the crowded hallway, ${boyName} sweeps you dramatically off your feet, refusing to let go of your hand while professing their undying devotion loud enough for the entire floor to hear!` },
          { speaker: boyId, mood: 'in_love', text: `“I don’t care who’s watching, ${caller}—you’re the only person in all of Nature for me!”` },
        ];

    const choices = [
      {
        label: `♥ Melt completely and kiss him right in front of everyone—you LOVE how obsessed he is!`,
        major: true,
        mood: 'in_love',
        isKiss: true,
        markKissTarget: boyId,
        confidence: 8,
        love: { [boyId]: 12 },
        boyLove: { [boyId]: 14 },
        endText: `Your fingers curl into ${boyName}’s jacket as you pull him straight into a breathless kiss—his chest rises in a stunned, thrilled exhale while half the hallway erupts into cheers!`,
      },
      {
        label: `😂 Laugh blushing furiously: “Okay Romeo, dial it back 50% before Professor Rockus gives us detention!”`,
        mood: 'happy',
        confidence: 6,
        love: { [boyId]: 6 },
        boyLove: { [boyId]: 7 },
        endText: `${boyName} blinks, suddenly realizing twenty people are staring, and rubs the back of his neck with bright pink ears: “Haha… okay, maybe I went slightly overboard. Worth it to make you laugh though!”`,
      },
      {
        label: `❄️ Push his chest back firmly: “Whoa—stop! That is WAY too much, give me some space!”`,
        mood: 'angry',
        confidence: 6,
        love: { [boyId]: -8 },
        boyLove: { [boyId]: -10 },
        endText: `${boyName} freezes instantly, color draining from his cheeks as he drops his hands and steps back: “Whoa—sorry, ${caller}. I got way too carried away… I’ll cool it.”`,
      },
    ].map((ch, i) => {
      const endId = `too_rom_end_${i}`;
      window.STORY_CH1[endId] = {
        chapter: 6,
        pov: povId,
        noKissChoice: true,
        bg: 'assets/bg_linnet_hallway.png',
        locationLabel: `🔥 OVER-THE-TOP ROMANCE — ${boyName.toUpperCase()}`,
        fx: 'sparkle',
        mood: ch.mood,
        stage,
        lines: [{ speaker: null, mood: ch.mood, text: ch.endText }],
        choices: [{ label: '▶ Return to Story', action: 'return_from_date' }],
      };
      return { label: ch.label, major: ch.major, mood: ch.mood, isKiss: ch.isKiss, markKissTarget: ch.markKissTarget, confidence: ch.confidence, love: ch.love, boyLove: ch.boyLove, next: endId };
    });

    window.STORY_CH1.too_rom_start = {
      chapter: 6,
      pov: povId,
      noKissChoice: true,
      bg: 'assets/bg_linnet_hallway.png',
      locationLabel: `🔥 WAY TOO ROMANTIC — ${boyName.toUpperCase()} GOES OVERBOARD!`,
      fx: 'sparkle',
      sfx: 'fanfare',
      mood: 'embarrassed',
      stage,
      lines,
      choices,
    };
    window.NatureGame.goToNode('too_rom_start');
    return true;
  }

  // ==========================================================================
  // 10) A BOY WALKS UP AND ASKS YOU OUT ON A DATE!
  // ==========================================================================
  function launchBoyAsksYouOnDate(boyId, seenMap) {
    if (!window.NatureGame || !window.STORY_CH1 || !window.CHARACTERS[boyId]) return false;
    const povId = window.NatureGame.getActivePovId ? window.NatureGame.getActivePovId() : 'lea';
    const povChar = window.CHARACTERS[povId] || window.CHARACTERS.lea;
    const caller = povChar ? povChar.name.split(' ')[0] : 'Lea';
    const boyName = window.CHARACTERS[boyId].name.split(' ')[0];
    saveReturnSafe();

    const spots = [
      { id: 'flour_fight', label: 'Bloom Kitchens for warm dimpleberry pastries' },
      { id: 'tea', label: 'the cozy Bloom Tea Shop by the fountain' },
      { id: 'woods', label: 'a quiet sunset picnic in the Purple Woods' },
      { id: 'twilight', label: 'the starlit Linnet Courtyard at twilight' },
    ];
    const spot = spots[Math.floor(Math.random() * spots.length)];

    const stage = [
      { id: povId, x: 35, y: 2, scale: 0.93, pose: 'stand', z: 8 },
      { id: boyId, x: 67, y: 2, scale: 0.94, pose: 'stand', z: 7 },
    ];

    window.STORY_CH1.boy_date_ask_maybe = {
      chapter: 6,
      pov: povId,
      noKissChoice: true,
      bg: 'assets/bg_bloom_plaza.png',
      locationLabel: `♥ DATE INVITE — ${boyName.toUpperCase()}`,
      fx: 'sunlight',
      mood: 'happy',
      stage,
      lines: [{ speaker: boyId, mood: 'happy', text: `${boyName} smiles warmly, clearly relieved: “Totally fair, ${caller}—just let me know whenever you’re free, okay?”` }],
      choices: [{ label: '▶ Return to Story', action: 'return_from_date' }],
    };
    window.STORY_CH1.boy_date_ask_no = {
      chapter: 6,
      pov: povId,
      noKissChoice: true,
      bg: 'assets/bg_bloom_plaza.png',
      locationLabel: `❄️ TURNED DOWN ${boyName.toUpperCase()}`,
      fx: 'rain',
      mood: 'sad',
      stage,
      lines: [{ speaker: boyId, mood: 'sad', text: `${boyName}’s hopeful smile drops slightly as he tucks his hands back into his pockets: “Oh… got it. Sorry for bothering you, ${caller}.”` }],
      choices: [{ label: '▶ Return to Story', action: 'return_from_date' }],
    };

    window.STORY_CH1.boy_date_ask_start = {
      chapter: 6,
      pov: povId,
      noKissChoice: true,
      bg: 'assets/bg_bloom_plaza.png',
      locationLabel: `♥ ${boyName.toUpperCase()} ASKS YOU ON A DATE!`,
      fx: 'sparkle',
      sfx: 'chime',
      mood: 'surprised',
      stage,
      lines: [
        { speaker: null, mood: 'surprised', text: `${boyName} jogs up beside you in Bloom Plaza, slowing down to match your stride—ears tinted faint pink as he nervously fidgets with his cuff.` },
        { speaker: boyId, mood: 'in_love', text: `“Hey, ${caller}… I was hoping I’d catch you alone. Would you want to go on a real date with me to ${spot.label} right now?”` },
      ],
      choices: [
        {
          label: `♥ “YES!! I’d love to go on a date with you right now, ${boyName}!”`,
          major: true,
          mood: 'in_love',
          love: { [boyId]: 8 },
          boyLove: { [boyId]: 10 },
          action: 'accept_boy_date_invite',
          targetId: boyId,
          spotId: spot.id,
        },
        {
          label: `😊 “Maybe another time, ${boyName}—let’s hang out soon though!”`,
          mood: 'happy',
          love: { [boyId]: 4 },
          boyLove: { [boyId]: 4 },
          next: 'boy_date_ask_maybe',
        },
        {
          label: `❄️ “No thanks, ${boyName}—I’m not interested.”`,
          mood: 'relaxed',
          love: { [boyId]: -4 },
          boyLove: { [boyId]: -8 },
          next: 'boy_date_ask_no',
        },
      ],
    };
    window.NatureGame.goToNode('boy_date_ask_start');
    return true;
  }

  // ==========================================================================
  // 11) BLOOM DRESS SHOPPING WITH CLOSEST GIRL FRIEND & LEZEL (+ BOY RUN-IN!)
  // ==========================================================================
  const DRESS_BOY_RUNIN = {
    torrence: {
      enter: `The brass boutique bell jingles overhead as the door swings open—and Torrence stops dead halfway across the threshold. A startled puff of cool Wind flutters the hem of your dress as his silver-blue eyes widen, hot color climbing straight up the tips of his ears.`,
      line: `“Whoa… Lea.” His usual smooth grin stutters completely as he scratches the back of his neck. “I—uh—literally just forgot why I even walked in here.”`,
    },
    birkz: {
      enter: `The boutique bell chimes and Birkz steps in holding a tied paper box—only to freeze so suddenly the box lifts two inches off his palm in accidental Gravity! His eyes go wide and shining as his face lights up like sunrise.`,
      line: `“Lea?! Whoa… hold on—you look like you stepped straight out of a fairytale! Seriously, that dress is unbelievable!”`,
    },
    weliem: {
      enter: `The door clicks open softly and Weliem steps inside to pick up a tailored jacket—stopping completely still the second his gaze lands on you on the pedestal. His guarded posture drops, a faint flush touching his ears as his eyes linger on the dress and then meet yours.`,
      line: `“…Yeah. Nobody else at Linnet is even going to be noticed next to you, Lea.”`,
    },
  };

  function launchDressShoppingScene(closestGirlId, boyId) {
    if (!window.NatureGame || !window.STORY_CH1) return false;
    const povId = window.NatureGame.getActivePovId ? window.NatureGame.getActivePovId() : 'lea';
    if (povId !== 'lea') return false;
    const girlId = (closestGirlId && window.CHARACTERS[closestGirlId]) ? closestGirlId : 'ylera';
    const girlName = window.CHARACTERS[girlId].name.split(' ')[0];
    const bId = (boyId && window.CHARACTERS[boyId]) ? boyId : 'torrence';
    const bName = window.CHARACTERS[bId].name.split(' ')[0];
    saveReturnSafe();

    const stageShop = [
      { id: 'lezel', x: 22, y: 2, scale: 0.92, pose: 'stand', z: 7 },
      { id: 'lea', x: 50, y: 2, scale: 0.93, pose: 'stand', z: 8 },
      { id: girlId, x: 78, y: 2, scale: 0.92, pose: 'stand', z: 7 },
    ];
    const stageRunIn = [
      { id: 'lezel', x: 18, y: 2, scale: 0.90, pose: 'stand', z: 6 },
      { id: 'lea', x: 46, y: 2, scale: 0.93, pose: 'stand', z: 8 },
      { id: bId, x: 70, y: 2, scale: 0.94, pose: 'stand', z: 7 },
      { id: girlId, x: 88, y: 2, scale: 0.89, pose: 'stand', z: 6 },
    ];

    const girlIntro = girlId === 'iezen'
      ? `Iezen sweeps down the silk rack with a sharp, approving eye, a tiny shimmering rainbow hovering near her hair: “Okay, Lea—if we’re doing this, you are NOT wearing something boring. Try one of these on right now so we can see how it catches the lantern light.”`
      : `Ylera bounces past the velvet curtains in a swirl of glittery pastel Mist, holding three shimmering gowns against her chest: “OMG LEA!! Look at these!! Try one on right now—you are going to make EVERY jaw in Linnet hit the floor!!”`;

    const boySpec = DRESS_BOY_RUNIN[bId] || {
      enter: `The boutique bell jingles overhead as ${bName} steps inside—and stops completely frozen the instant he sees you standing in front of the three-way mirror, cheeks flushing warm pink.`,
      line: `“Whoa… Lea. You look incredible in that dress.”`,
    };

    const runInChoices = [
      {
        label: `✨ Do a confident spin on the pedestal with a bright smile: “What do you think, ${bName}?”`,
        major: true,
        mood: 'happy',
        confidence: 8,
        love: { [bId]: 9, [girlId]: 5, lezel: 5 },
        boyLove: { [bId]: 10, [girlId]: 5, lezel: 5 },
        endText: `The skirt flares cleanly as you spin—${bName} grins warmly: “Honestly? You’re going to steal the entire dance, Lea!” ${girlName} pumps her fist behind his back while Lezel beams proudly.`,
      },
      {
        label: `💬 Put Mom on the spot right in front of him: “Mom—be honest, do you approve of ${bName}?”`,
        minRomance: 1,
        mood: 'happy',
        confidence: 7,
        love: { [bId]: 9, lezel: 10, [girlId]: 5 },
        boyLove: { [bId]: 10, lezel: 10 },
        familyTrust: 8,
        endText: `${bName}’s ears turn bright pink as he straightens his collar! Lezel laughs warmly and pats his shoulder: “Polite, kind, and clearly adores my daughter? Yes, ${bName}—you’re officially Mom-approved! Come over for dimpleberry pie soon!”`,
      },
      {
        label: `♥ Reach out and lace your fingers with ${bName}’s right in front of Mom: “Come stand by the mirror with me.”`,
        minRomance: 3,
        major: true,
        mood: 'in_love',
        confidence: 7,
        love: { [bId]: 11, lezel: 6 },
        boyLove: { [bId]: 12, lezel: 6 },
        familyTrust: 6,
        endText: `${bName} gently squeezes your hand, smiling so softly your heart flips. Lezel clasps her hands over her heart: “Oh, you two are just the sweetest—so respectful and cute together!”`,
      },
      {
        label: `♥ While Lezel checks a price tag, catch ${bName}’s sleeve and press a quick, sweet kiss to his cheek!`,
        minRomance: 5,
        major: true,
        isKiss: true,
        mood: 'in_love',
        confidence: 6,
        love: { [bId]: 13 },
        boyLove: { [bId]: 14 },
        markKissTarget: bId,
        endText: `Your lips brush ${bName}’s warm cheek—his breath hitches softly and he squeezes your hand for half a heartbeat before you both step back innocently just as Lezel turns around with a knowing smile!`,
      },
      {
        label: `🔥 Pull ${bName} behind the velvet dressing curtain for a thrilling secret kiss while Mom calls “Lea?!”`,
        minRomance: 8,
        major: true,
        isKiss: true,
        mood: 'in_love',
        confidence: 5,
        love: { [bId]: 16, lezel: -10 },
        boyLove: { [bId]: 16 },
        markKissTarget: bId,
        familyTrust: -24,
        enforcePunishment: { type: 'curfew', turns: 2 },
        endText: `Inside the velvet curtain, ${bName} kisses you back breathlessly—WHOOSH! Lezel whips the curtain open gasping: “LEA TERSEN!! Right in the middle of Bloom Boutique?! That is WAY too romantic in public—strict curfew tonight, young lady!” ${bName} turns neon crimson: “Sorry, Mrs. Tersen!!”`,
      },
      {
        label: `😂 Grab Lezel’s arm blushing: “MOM!! Please stop embarrassing me in front of ${bName}!!”`,
        mood: 'happy',
        confidence: 6,
        love: { lezel: 10, [girlId]: 8, [bId]: 6 },
        boyLove: { lezel: 10, [girlId]: 8, [bId]: 7 },
        familyTrust: 6,
        endText: `Lezel laughs warmly and kisses your temple while ${girlName} cracks up: “Relax, sweetheart—look at ${bName}’s face, I didn’t even have to say a word!”`,
      },
    ].map((ch, i) => {
      const endId = `dress_shop_end_${i}`;
      window.STORY_CH1[endId] = {
        chapter: 6,
        pov: 'lea',
        noKissChoice: true,
        bg: 'assets/bg_bloom_plaza.png',
        locationLabel: '👗 BLOOM DRESS BOUTIQUE — READY FOR THE DANCE!',
        fx: 'sparkle',
        mood: ch.mood,
        stage: stageRunIn,
        lines: [{ speaker: null, mood: ch.mood, text: ch.endText }],
        choices: [{ label: '▶ Return to Story', action: 'return_from_date' }],
      };
      return {
        label: ch.label,
        minRomance: ch.minRomance,
        isKiss: ch.isKiss,
        major: ch.major,
        mood: ch.mood,
        confidence: ch.confidence,
        love: ch.love,
        boyLove: ch.boyLove,
        markKissTarget: ch.markKissTarget,
        familyTrust: ch.familyTrust,
        enforcePunishment: ch.enforcePunishment,
        next: endId,
      };
    });

    window.STORY_CH1.dress_shop_boy_runin = {
      chapter: 6,
      pov: 'lea',
      noKissChoice: true,
      bg: 'assets/bg_bloom_plaza.png',
      locationLabel: `👗 BLOOM BOUTIQUE — YOU RUN INTO ${bName.toUpperCase()}!!`,
      fx: 'sparkle',
      sfx: 'chime',
      mood: 'surprised',
      stage: stageRunIn,
      lines: [
        { speaker: null, mood: 'happy', text: `You push aside the velvet dressing curtain and step up onto the wooden pedestal in front of the tall mirror. Lezel’s hand flies to her heart—“Oh, Lea… you look breathtaking, sweetheart!”—just as the shop door swings open right behind you!` },
        { speaker: null, mood: 'surprised', text: boySpec.enter },
        { speaker: bId, mood: 'in_love', text: boySpec.line },
        { speaker: 'lezel', mood: 'happy', text: `Lezel’s warm eyes immediately sparkle with pure, mischievous mom-delight as she glances from ${bName}’s pink ears to your glowing hair: “Oh!! So THIS is ${bName}—the boy you’ve been smiling at your Crystal Bird about!”` },
        { speaker: girlId, mood: 'happy', text: girlId === 'iezen'
          ? `Iezen hides a smug grin behind her sleeve: “See, Lea? Told you that outfit would stop him dead in his tracks.”`
          : `Ylera squeals softly, grabbing your arm: “OH MY GOSH—LOOK AT HIS FACE, LEA!! ICONIC!!”` },
      ],
      choices: runInChoices,
    };

    window.STORY_CH1.dress_shop_start = {
      chapter: 6,
      pov: 'lea',
      noKissChoice: true,
      bg: 'assets/bg_bloom_plaza.png',
      locationLabel: `👗 BLOOM DRESS BOUTIQUE — SHOPPING WITH LEZEL & ${girlName.toUpperCase()}!`,
      fx: 'sparkle',
      sfx: 'chime',
      mood: 'happy',
      stage: stageShop,
      lines: [
        { speaker: null, mood: 'happy', text: `Afternoon sunlight pours through the arched windows of Bloom’s prettiest dress boutique—racks of shimmering cel-shaded silks, velvet cloaks, and pearl-trimmed gowns lining every wall.` },
        { speaker: 'lezel', mood: 'happy', text: `Lezel gently smooths your opalescent hair with a proud, teary-eyed smile: “My little girl going to her first Linnet dance… take your time, sweetheart, we’re finding the dress that makes you feel like magic.”` },
        { speaker: girlId, mood: 'happy', text: girlIntro },
      ],
      choices: [
        {
          label: `🌻 Try on the Sunburst Garden Dress (scalloped petal capelet & layered cottagecore skirt!)`,
          major: true,
          mood: 'happy',
          action: 'dress_shop_equip',
          outfit: { top: 'full_sunburst_garden', cape: 'none', shoes: 'default', accessory: 'flower_crown', palette: 'gold' },
          love: { lezel: 6, [girlId]: 6 },
          next: 'dress_shop_boy_runin',
        },
        {
          label: `🌹 Try on the Rose Petal Dance Gown (blush-rose gown & pearl cloak!)`,
          major: true,
          mood: 'happy',
          action: 'dress_shop_equip',
          outfit: { top: 'full_petal_gown', cape: 'none', shoes: 'default', accessory: 'opal_pendant', palette: 'rose' },
          love: { lezel: 6, [girlId]: 6 },
          next: 'dress_shop_boy_runin',
        },
        {
          label: `🌙 Try on the Starlight Gliding Dress (sky-blue gown & starry midnight cloak!)`,
          mood: 'happy',
          action: 'dress_shop_equip',
          outfit: { top: 'full_starry_dress', cape: 'none', shoes: 'default', accessory: 'none', palette: 'sky' },
          love: { lezel: 5, [girlId]: 7 },
          next: 'dress_shop_boy_runin',
        },
        {
          label: `✨ Step out in my current favorite Wardrobe outfit!`,
          mood: 'happy',
          love: { lezel: 5, [girlId]: 5 },
          next: 'dress_shop_boy_runin',
        },
      ],
    };

    window.NatureGame.goToNode('dress_shop_start');
    return true;
  }

  // ============================================================================
  // DARK, CRAMPED LOCKER SNOGGING SCENE (Romance 8-10/10 — Show, Don't Tell!)
  // Narrow slats of hallway light, knees bumping, passing footsteps & caught risk!
  // ============================================================================
  function launchDarkLockerSnogScene(targetId) {
    if (!window.NatureGame || !window.STORY_CH1 || !window.CHARACTERS[targetId]) return false;
    const povId = window.NatureGame.getActivePovId ? window.NatureGame.getActivePovId() : 'lea';
    const povChar = window.CHARACTERS[povId] || window.CHARACTERS.lea;
    const tChar = window.CHARACTERS[targetId];
    const caller = povChar ? povChar.name.split(' ')[0] : 'Lea';
    const tName = tChar.name.split(' ')[0];
    const isGirl = ['lea', 'ylera', 'iezen'].includes(targetId) || Boolean(tChar.gender === 'girl');
    const sub = isGirl ? 'she' : 'he';
    const Sub = isGirl ? 'She' : 'He';
    const pos = isGirl ? 'her' : 'his';
    const obj = isGirl ? 'her' : 'him';

    const existingRet = window.NatureGame.getSavedDateReturnNode ? window.NatureGame.getSavedDateReturnNode() : null;
    const curId = window.NatureGame.getCurrentNodeId ? window.NatureGame.getCurrentNodeId() : 'start';
    if (!existingRet && curId && !curId.startsWith('locker_snog_') && !curId.startsWith('dance_') && !curId.startsWith('walkin_') && !curId.startsWith('crush_date_')) {
      if (window.NatureGame.saveDateReturnNode) window.NatureGame.saveDateReturnNode(curId);
    }

    const passerId = (povId !== 'ylera' && targetId !== 'ylera' && window.CHARACTERS.ylera)
      ? 'ylera'
      : (window.CHARACTERS.prof_rockus ? 'prof_rockus' : 'coach_semenaia');
    const passerName = (window.CHARACTERS[passerId] && window.CHARACTERS[passerId].name) || 'Professor Rockus';

    const stageCramped = [
      { id: povId, x: 43, y: 2, scale: 0.96, pose: 'stand', z: 8 },
      { id: targetId, x: 57, y: 2, scale: 0.96, pose: 'stand', z: 7 },
    ];
    const stageCaught = [
      { id: povId, x: 28, y: 2, scale: 0.93, pose: 'stand', z: 8 },
      { id: targetId, x: 50, y: 2, scale: 0.93, pose: 'stand', z: 7 },
      { id: passerId, x: 79, y: 2, scale: 0.95, pose: 'stand', z: 6 },
    ];

    Object.assign(window.STORY_CH1, {
      locker_snog_start: {
        chapter: 6,
        pov: povId,
        noKissChoice: true,
        bg: 'assets/bg_linnet_hallway.png',
        locationLabel: `🔒 DARK CRAMPED LOCKER — WITH ${tName.toUpperCase()}`,
        fx: 'mist',
        sfx: 'click',
        mood: 'in_love',
        stage: stageCramped,
        lines: [
          { speaker: null, mood: 'in_love', text: `The tall metal locker door clicks shut behind you, plunging the cramped space into warm, breathless dark. Only three razor-thin stripes of Linnet hallway light slice through the top vents—catching the curve of ${tName}’s cheek inches from your nose.` },
          { speaker: null, mood: 'in_love', text: `There’s barely room to breathe. Your boots bump against a squished textbook, your shoulders press flat against the cool steel wall, and ${tName}’s breath ghosts warm right over your lips.` },
          { speaker: targetId, mood: 'in_love', text: `${tName} lets out a tiny, dizzy whisper in the dark, ${pos} fingers finding your collar: “${caller}… if someone walks past right now, we are SO busted.”` },
        ],
        choices: [
          {
            label: `🔥 “Then don’t make a sound…” — Pull ${tName} flush against you and snog ${obj} right in the dark!`,
            major: true,
            mood: 'in_love',
            isKiss: true,
            markKissTarget: targetId,
            love: { [targetId]: 15 },
            boyLove: { [targetId]: 16 },
            setRel: { [targetId]: 'big_crush' },
            setBoyRel: { [targetId]: 'big_crush' },
            next: 'locker_snog_footsteps',
          },
          {
            label: `♥ Press a soft, teasing kiss to the corner of ${tName}’s mouth and wait for ${obj} to grab you first`,
            mood: 'in_love',
            isKiss: true,
            markKissTarget: targetId,
            love: { [targetId]: 12 },
            boyLove: { [targetId]: 14 },
            next: 'locker_snog_footsteps',
          },
          {
            label: `Giggle softly in the cramped dark and peek through the metal vent slats`,
            mood: 'happy',
            love: { [targetId]: 7 },
            boyLove: { [targetId]: 8 },
            next: 'locker_snog_footsteps',
          },
        ],
      },
      locker_snog_footsteps: {
        chapter: 6,
        pov: povId,
        noKissChoice: true,
        bg: 'assets/bg_linnet_hallway.png',
        locationLabel: '🔒 DARK LOCKER — FOOTSTEPS RIGHT OUTSIDE!!',
        fx: 'mist',
        sfx: 'rumble',
        mood: 'surprised',
        stage: stageCramped,
        lines: [
          { speaker: null, mood: 'in_love', text: `${tName}’s hands slide to your waist, tilting your chin up as ${pos} lips find yours in the dark—warm, frantic, and completely dizzying as your pulse pounds loud enough to rattle the steel door.` },
          { speaker: null, mood: 'surprised', text: `THUD. THUD. THUD. Crisp footsteps stop DEAD outside the locker vents! A shadow blocks the thin stripes of hallway light—it’s ${passerName}!!` },
          { speaker: passerId, mood: 'surprised', text: `“Huh… why is locker 42 rattling?” A hand grips the metal latch right outside!` },
        ],
        choices: [
          {
            label: `🎲 55% GAMBLE • Hold your breath, press tighter into ${tName}’s chest, and keep kissing completely silently!`,
            major: true,
            mood: 'in_love',
            isKiss: true,
            markKissTarget: targetId,
            love: { [targetId]: 14 },
            boyLove: { [targetId]: 15 },
            next: Math.random() < 0.55 ? 'locker_snog_escaped' : 'locker_snog_caught',
          },
          {
            label: `💥 Push the locker door open first and act totally normal (with wildly messy hair!)`,
            mood: 'embarrassed',
            love: { [targetId]: 8 },
            boyLove: { [targetId]: 8 },
            next: 'locker_snog_caught',
          },
        ],
      },
      locker_snog_escaped: {
        chapter: 6,
        pov: povId,
        noKissChoice: true,
        bg: 'assets/bg_linnet_hallway.png',
        locationLabel: '🔒 DARK LOCKER — COAST IS CLEAR!',
        fx: 'sparkle',
        sfx: 'fanfare',
        mood: 'in_love',
        stage: stageCramped,
        lines: [
          { speaker: null, mood: 'in_love', text: `You both freeze—cheeks pressed together, ${tName}’s hand steady against your waist while your heart hammers like a drum. After five agonizing seconds, ${passerName} shrugs and walks down the hall.` },
          { speaker: targetId, mood: 'in_love', text: `The second the footsteps fade, ${tName} lets out a breathless laugh right against your lips and kisses you one more slow, unforgettable time: “Okay… we are definitely doing that again, ${caller}.”` },
        ],
        choices: [
          { label: '▶ Slip back out into the hallway (Return to Story)', action: 'return_from_date' },
          { label: '♥ Open Relationships', action: 'open_love' },
        ],
      },
      locker_snog_caught: {
        chapter: 6,
        pov: povId,
        noKissChoice: true,
        bg: 'assets/bg_linnet_hallway.png',
        locationLabel: '😳 BUSTED!! LOCKER DOOR YANKED OPEN!',
        fx: 'sparkle',
        sfx: 'rumble',
        mood: 'embarrassed',
        stage: stageCaught,
        lines: [
          { speaker: null, mood: 'embarrassed', text: `CLANG!! The steel locker door swings wide open—flooding you and ${tName} in bright hallway light while you’re still tangled together, cheeks flaming bright crimson and hair totally tousled!` },
          { speaker: passerId, mood: 'surprised', text: passerId === 'ylera'
            ? `Ylera’s jaw drops straight to the floor as pastel Mist pops in wild hearts around her: “OH. MY. OPAL!! WERE YOU TWO SNOGGING IN A DARK LOCKER?! I AM SCREAMING!!”`
            : `${passerName} stares in stunned silence, pinching the bridge of their nose: “Out. Of. The. Locker. NOW. Honestly—first-years these days!”` },
          { speaker: targetId, mood: 'in_love', text: `${tName} grabs your hand as you both bolt down the hallway laughing breathlessly, ears bright red: “Worth it, ${caller}—100% worth it!”` },
        ],
        choices: [
          { label: '▶ Dash back to class laughing (Return to Story)', action: 'return_from_date' },
          { label: '♥ Open Relationships', action: 'open_love' },
        ],
      },
    });

    window.NatureGame.goToNode('locker_snog_start');
    return true;
  }

  window.ExtraMoments = {
    launchExApologyScene,
    launchMomDadScene,
    launchAwkwardMoment,
    launchPostBreakupParentsScene,
    launchEnemyMeanScene,
    launchSecretDoubleDateCheck,
    launchDoubleDateBlowup,
    launchSpontaneousBoyScene,
    launchBoysFightOverYou,
    launchBoyTooRomantic,
    launchBoyAsksYouOnDate,
    launchDressShoppingScene,
    launchDarkLockerSnogScene,
  };
})();
