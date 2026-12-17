// ============================================================================
// Nature: The Opal's Awakening — Chapter 7: Tidal Secrets & New Crushes
// Author's canon Chapter 7 thickened with rich interactive beats,
// dating-aware Torrence cheek-cup, Prof. Rockus's Tidal Study, Rochin reveal,
// Iezen's 3-question 7-point persuasion minigame, Ylera's jaw-drop,
// and Lea's late-night heart reflection!
// ============================================================================

window.STORY_CH1 = window.STORY_CH1 || {};

Object.assign(window.STORY_CH1, {
  // =========================================================
  // CH7 SCENE 1: MORNING AT LINNET — NO NEWS FROM THE IOES
  // =========================================================
  ch7_start: {
    chapter: 7,
    bg: 'assets/bg_linnet_hallway.png',
    locationLabel: 'CHAPTER 7 — LINNET HALLWAY (THE NEXT MORNING)',
    locationKey: 'ch7_morning_hall',
    fx: 'sunlight',
    mood: 'nervous',
    sfx: 'chime',
    setFlags: { ch7IezenPts: 0 },
    stage: [
      { id: 'ylera', x: 24, y: 4, scale: 0.90, pose: 'stand', z: 6 },
      { id: 'lea', x: 50, y: 2, scale: 0.93, pose: 'stand', z: 8 },
      { id: 'torrence', x: 78, y: 2, scale: 0.95, pose: 'stand', z: 7 },
    ],
    speaker: 'lea',
    lines: [
      {
        speaker: 'lea',
        mood: 'nervous',
        text: '“Torrence! Ylera! Did your parents find anything about the Techies—or about Jezzy?!”',
      },
      {
        speaker: 'ylera',
        mood: 'sad',
        text: '“No.” Ylera’s usually bouncy shoulders slump as she shakes her head.',
      },
      {
        speaker: 'torrence',
        mood: 'sad',
        text: '“No,” Torrence says quietly, exhaling a slow breath.',
      },
      {
        speaker: 'lea',
        mood: 'disappointed',
        text: 'Frustrated, you sigh, staring down at the polished floor. Nothing. Not even a single lead. That’s somehow worse than bad news.',
      },
      {
        speaker: 'torrence',
        mood: 'in_love',
        showIf: { dating: 'torrence' },
        text: 'Torrence steps right up and gently cups your cheek with a warm hand, his silver-blue eyes softening completely.',
      },
      {
        speaker: 'torrence',
        mood: 'sad',
        showIf: { notDating: ['torrence'] },
        text: 'Torrence steps closer, resting a steady, comforting hand lightly on your shoulder.',
      },
      {
        speaker: 'torrence',
        mood: 'sad',
        text: '“I’m sorry,” he says softly. “I know this is really hard for you.”',
      },
      {
        speaker: 'lea',
        mood: 'relaxed',
        text: '“Thank you for trying,” you muster a small, brave smile and glance up at the hallway clock. “We have Tidal Study next.”',
      },
    ],
    choices: [
      {
        label: 'Lean briefly into Torrence’s hand: “Having you here helps more than you know.”',
        mood: 'in_love',
        love: { torrence: 6 },
        boyLove: { torrence: 7 },
        next: 'ch7_tidal_study',
      },
      {
        label: 'Squeeze Ylera’s hand too: “We’re not giving up—we’ll find a lead today.”',
        mood: 'happy',
        confidence: 4,
        love: { ylera: 6, torrence: 3 },
        boyLove: { ylera: 7, torrence: 3 },
        next: 'ch7_tidal_study',
      },
      {
        label: 'Take a deep breath and head straight for Professor Rockus’s classroom',
        mood: 'relaxed',
        confidence: 3,
        next: 'ch7_tidal_study',
      },
    ],
  },

  // =========================================================
  // CH7 SCENE 2: TIDAL STUDY — WATER SHIELDS & WIND VAPOR
  // =========================================================
  ch7_tidal_study: {
    chapter: 7,
    bg: 'assets/bg_elemental_chamber.png',
    locationLabel: 'TIDAL STUDY — PROFESSOR ROCKUS',
    locationKey: 'ch7_tidal_study',
    fx: 'wind',
    mood: 'happy',
    sfx: 'water',
    stage: [
      { id: 'lea', x: 26, y: 2, scale: 0.92, pose: 'stand', z: 8 },
      { id: 'prof_rockus', x: 52, y: 2, scale: 0.94, pose: 'stand', z: 7 },
      { id: 'torrence', x: 78, y: 2, scale: 0.94, pose: 'stand', z: 7 },
    ],
    speaker: 'prof_rockus',
    timed: { seconds: 12, prompt: 'COMBINED TIDAL DRILL — REACT FAST!', defaultChoiceIdx: 1 },
    lines: [
      {
        speaker: 'prof_rockus',
        mood: 'relaxed',
        text: '“Again, Miss Tersen, Mr. Ioe! Water shields up, wind vapor tight—if you hesitate for a second, your defenses fall apart!”',
      },
      {
        speaker: 'prof_rockus',
        text: '“Hold the water shield steady, Miss Tersen! Mr. Ioe, sharpen that wind vapor—a real threat won’t wait for you to catch your breath!”',
      },
      {
        speaker: 'lea',
        mood: 'surprised',
        text: '“Wait… did you just hear him say ‘a real threat’?! Why did he look straight at my hair when he said that?!”',
      },
      {
        speaker: 'torrence',
        mood: 'happy',
        text: 'Torrence shoots you a quick sideways glance through the swirling vapor. “Whoa—nice shield, Lea! Ready to try combining our currents?”',
      },
    ],
    choices: [
      {
        label: 'Weave your glowing water shield smoothly into Torrence’s wind vapor!',
        mood: 'happy',
        confidence: 6,
        love: { torrence: 6 },
        boyLove: { torrence: 6 },
        next: 'ch7_rockus_question',
      },
      {
        label: 'Push your water shield way too hard without balancing with Torrence!',
        mood: 'angry',
        health: -8,
        confidence: -10,
        love: { torrence: -4 },
        boyLove: { torrence: -4 },
        next: 'ch7_rockus_cold',
      },
      {
        label: 'Stay sharp and watch Professor Rockus closely—he’s hiding something!',
        mood: 'nervous',
        confidence: 4,
        next: 'ch7_rockus_question',
      },
      {
        label: 'Fuse Water Shield & Wind Vapor into an OPAL CYCLONE to rattle Rockus’s composure!',
        major: true,
        mood: 'happy',
        skillCheck: {
          stat: 'courage',
          dc: 15,
          itemBonus: 'opal_pendant',
          passNext: 'ch7_rockus_slip_clue',
          failNext: 'ch7_rockus_cold',
          passReward: {
            confidence: 12,
            love: { torrence: 8 },
            boyLove: { torrence: 9 },
            setFlags: { rockusSlipClue: true },
            addFlags: { ch7IezenPts: 2 },
          },
          failPenalty: { health: -6, confidence: -6 },
        },
      },
    ],
  },

  ch7_rockus_slip_clue: {
    chapter: 7,
    bg: 'assets/bg_elemental_chamber.png',
    locationLabel: 'TIDAL STUDY — OPAL CYCLONE BREAKTHROUGH!',
    fx: 'sparkle',
    sfx: 'fanfare',
    opalFlash: true,
    mood: 'surprised',
    stage: [
      { id: 'lea', x: 26, y: 2, scale: 0.92, pose: 'excited', z: 8 },
      { id: 'prof_rockus', x: 52, y: 2, scale: 0.94, pose: 'stand', z: 7 },
      { id: 'torrence', x: 78, y: 2, scale: 0.94, pose: 'excited', z: 7 },
    ],
    speaker: 'prof_rockus',
    lines: [
      {
        speaker: null,
        mood: 'happy',
        text: 'WHOOSH!! Your Opal Sphere flares blindingly bright as your water current spirals around Torrence’s wind vapor—forming a shimmering vortex that lifts every scroll off Professor Rockus’s desk!',
      },
      {
        speaker: 'prof_rockus',
        mood: 'surprised',
        text: 'Rockus’s jaw drops for half a second before he catches himself: “Incredible… The Techies won’t expect a synchronized Elemental Tidal—” He clamps his mouth shut instantly, his eyes widening. “Class dismissed! Leave at once!”',
      },
      {
        speaker: 'torrence',
        mood: 'happy',
        text: 'Torrence grabs your wrist as you bolt into the hall, grinning ear to ear: “LEA!! Did you hear that slip?! He practically CONFIRMED the Techies are coming! (+2 Persuasion Bonus with Iezen!)”',
      },
    ],
    next: 'ch7_torrence_idea',
  },

  ch7_rockus_cold: {
    chapter: 7,
    bg: 'assets/bg_elemental_chamber.png',
    locationLabel: 'TIDAL STUDY — SHIELD COLLAPSE! (WRONG CHOICE!)',
    fx: 'rain',
    sfx: 'rumble',
    shake: true,
    mood: 'embarrassed',
    stage: [
      { id: 'lea', x: 28, y: 2, scale: 0.92, pose: 'stand', z: 8 },
      { id: 'prof_rockus', x: 52, y: 2, scale: 0.94, pose: 'stand', z: 7 },
      { id: 'torrence', x: 76, y: 2, scale: 0.94, pose: 'stand', z: 7 },
    ],
    speaker: 'prof_rockus',
    lines: [
      {
        speaker: null,
        mood: 'embarrassed',
        text: 'WRONG CHOICE! Your overloaded shield pops with a loud SPLASH, soaking the chamber floor and leaving you winded! (-8 Health, -10 Confidence)',
      },
      {
        speaker: 'prof_rockus',
        mood: 'angry',
        text: 'Professor Rockus frowns sharply and cuts practice short. When Torrence still tries asking about the Techies afterward, Rockus doesn’t even pause: “Focus on controlling your own powers before asking questions you aren’t ready for. Dismissed.”',
      },
    ],
    next: 'ch7_torrence_idea',
  },

  // =========================================================
  // CH7 SCENE 3: ROCKUS REFUSES — "WE ENTICE HIM TO SAY IT!"
  // =========================================================
  ch7_rockus_question: {
    chapter: 7,
    bg: 'assets/bg_elemental_chamber.png',
    locationLabel: 'TIDAL STUDY — AFTER CLASS',
    fx: 'sparkle',
    mood: 'surprised',
    stage: [
      { id: 'lea', x: 28, y: 2, scale: 0.92, pose: 'stand', z: 8 },
      { id: 'prof_rockus', x: 52, y: 2, scale: 0.94, pose: 'stand', z: 7 },
      { id: 'torrence', x: 76, y: 2, scale: 0.94, pose: 'stand', z: 7 },
    ],
    speaker: 'torrence',
    lines: [
      {
        speaker: 'torrence',
        mood: 'nervous',
        text: '“Professor Rockus—wait a second. Do you know anything about the Techies… or what happened to Lea’s little brother?”',
      },
      {
        speaker: 'prof_rockus',
        mood: 'nervous',
        text: 'Professor Rockus goes completely still. Slowly, he shakes his head. “I will not say. Just be ready.”',
      },
      {
        speaker: null,
        mood: 'surprised',
        text: 'He turns briskly toward the back chamber without another word, leaving the two of you standing in the quiet hallway outside.',
      },
    ],
    next: 'ch7_torrence_idea',
  },

  ch7_torrence_idea: {
    chapter: 7,
    bg: 'assets/bg_linnet_hallway.png',
    locationLabel: 'LINNET HALLWAY — A BREAKTHROUGH!',
    fx: 'sunlight',
    mood: 'happy',
    stage: [
      { id: 'lea', x: 35, y: 2, scale: 0.93, pose: 'stand', z: 8 },
      { id: 'torrence', x: 67, y: 2, scale: 0.95, pose: 'stand', z: 7 },
    ],
    speaker: 'torrence',
    lines: [
      {
        speaker: 'torrence',
        mood: 'disappointed',
        text: '“Well, that was a flop.” Torrence shakes his head, slouching against the wall.',
      },
      {
        speaker: 'lea',
        mood: 'happy',
        text: 'You raise an eyebrow, a sharp spark lighting up your green eyes. “You sure?”',
      },
      {
        speaker: 'torrence',
        mood: 'surprised',
        text: 'Torrence shakes his head again, blinking at you. “What are you talking about?”',
      },
      {
        speaker: 'lea',
        mood: 'happy',
        text: '“Think about it! He didn’t say he didn’t know—he said he wouldn’t say! Now that we know he knows something, we entice him to say it.”',
      },
      {
        speaker: 'torrence',
        mood: 'happy',
        text: 'Torrence snaps his fingers with a huge grin. “Lea, you’re smarter than even Iezen!”',
      },
      {
        speaker: 'lea',
        mood: 'nervous',
        text: '“I thought you didn’t like her,” you say suspiciously, narrowing your eyes.',
      },
      {
        speaker: 'torrence',
        mood: 'relaxed',
        text: '“She’s okay,” shrugs Torrence. “I don’t like how she tries to force me to like her. But anyway, she’s smart.”',
      },
      {
        speaker: 'torrence',
        mood: 'happy',
        text: 'Torrence snaps his fingers again, already spinning on his heel. “I’m going to add her to the investigation!”',
      },
      {
        speaker: 'lea',
        mood: 'surprised',
        text: 'He bolts straight down the hallway! “Torrence!!” you shout after him. You let out a long sigh, rubbing your temples. You really don’t want Iezen in the group…',
      },
    ],
    next: 'ch7_iezen_rochin',
  },

  // =========================================================
  // CH7 SCENE 4: IEZEN'S SURPRISE — "ROCHIN. MY NEW CRUSH."
  // =========================================================
  ch7_iezen_rochin: {
    chapter: 7,
    bg: 'assets/bg_linnet_hallway.png',
    locationLabel: 'LINNET HALLWAY — IEZEN’S BIG NEWS',
    fx: 'sparkle',
    mood: 'surprised',
    sfx: 'chime',
    stage: [
      { id: 'lea', x: 35, y: 2, scale: 0.93, pose: 'stand', z: 8 },
      { id: 'iezen', x: 67, y: 2, scale: 0.94, pose: 'stand', z: 7 },
    ],
    speaker: 'iezen',
    lines: [
      {
        speaker: 'iezen',
        mood: 'relaxed',
        text: '“Just so you know,” says a familiar voice right behind you. You whirl around—Iezen! “I’ve stopped liking Torrence.”',
      },
      {
        speaker: 'lea',
        mood: 'surprised',
        text: '“Why—do you like Birkz?” your voice comes out in a sharp snap. “Or Weliem?!”',
      },
      {
        speaker: 'iezen',
        mood: 'happy',
        text: '“Relax, I’ll leave your friends alone.” Iezen sits right down on the bench next to you and flashes a huge, glowing grin. “Rochin.”',
      },
      {
        speaker: 'lea',
        mood: 'surprised',
        text: '“Who?” you ask, blinking.',
      },
      {
        speaker: 'iezen',
        mood: 'in_love',
        text: '“Ro-kin,” says Iezen dreamily. “My new crush.”',
      },
      {
        speaker: 'lea',
        mood: 'happy',
        text: '“Whoa—let me see that picture! Okay, I have to admit… he actually looks pretty cute, Iezen!”',
      },
      {
        speaker: 'lea',
        mood: 'happy',
        text: '“Iezen,” you say, shaking your head with a half-smile, “you’re way too boy-crazy.”',
      },
      {
        speaker: 'iezen',
        mood: 'happy',
        text: '“Maybe you’re right,” says Iezen, tucking the picture away. “I’ll try and get to know Rochin as a friend. And you… can introduce me to Birkz.”',
      },
      {
        speaker: 'lea',
        mood: 'surprised',
        text: '“Iezen!!” you shout!',
      },
      {
        speaker: 'iezen',
        mood: 'happy',
        text: '“I’m joking!!” Iezen bursts out laughing, waving both hands in surrender.',
      },
    ],
    choices: [
      {
        label: 'Laugh too: “Okay, you actually got me—tell me about Rochin! (And maybe help us with Rockus?)”',
        mood: 'happy',
        love: { iezen: 7 },
        boyLove: { iezen: 8 },
        next: 'ch7_persuade_intro',
      },
      {
        label: 'Smile sheepishly: “Wait… are we actually getting along right now?”',
        mood: 'happy',
        love: { iezen: 6 },
        boyLove: { iezen: 7 },
        next: 'ch7_persuade_intro',
      },
      {
        label: '💢 Shut her out coldly: “Good for you—just stay completely out of our investigation, Iezen.”',
        mood: 'angry',
        confidence: 2,
        rememberBy: 'Iezen',
        love: { iezen: -12 },
        boyLove: { iezen: -14 },
        setRel: { iezen: 'enemy' },
        setBoyRel: { iezen: 'enemy' },
        setFlags: { iezenJoinedInvestigation: false, ch7RivalRoute: true },
        next: 'ch7_iezen_rival_route',
      },
      {
        label: 'Grin smoothly: “Rochin’s lucky—and Operation Rockus really needs the sharpest brain in Linnet. Deal?”',
        mood: 'happy',
        statReq: { stat: 'charm', min: 6 },
        confidence: 8,
        rememberBy: 'Iezen',
        love: { iezen: 10 },
        boyLove: { iezen: 10 },
        addFlags: { ch7IezenPts: 3 },
        next: 'ch7_persuade_intro',
      },
    ],
  },

  // =========================================================
  // CH7 ALTERNATE PATH: SHUT IEZEN OUT (NO ALLIANCE!)
  // =========================================================
  ch7_iezen_rival_route: {
    chapter: 7,
    bg: 'assets/bg_linnet_hallway.png',
    locationLabel: 'LINNET HALLWAY — IEZEN TURNS COLD',
    fx: 'rain',
    sfx: 'rumble',
    mood: 'angry',
    stage: [
      { id: 'lea', x: 35, y: 2, scale: 0.93, pose: 'stand', z: 8 },
      { id: 'iezen', x: 67, y: 2, scale: 0.94, pose: 'stand', z: 7 },
    ],
    speaker: 'iezen',
    lines: [
      {
        speaker: 'iezen',
        mood: 'angry',
        text: 'Iezen’s bright grin vanishes in half a second, a dark raincloud crackling over her head. “Fine by me, Lea! I was actually trying to be nice—good luck cracking Professor Rockus without me!”',
      },
    ],
    next: 'ch7_fail_aftermath',
  },

  // =========================================================
  // CH7 SCENE 5: WALK TO POWER STUDIES — IEZEN PERSUASION (7+ PTS TO PASS!)
  // =========================================================
  ch7_persuade_intro: {
    chapter: 7,
    bg: 'assets/bg_bloom_plaza.png',
    locationLabel: 'WALK TO POWER STUDIES — CONVINCE IEZEN (NEED 7 PTS!)',
    fx: 'sunlight',
    mood: 'happy',
    stage: [
      { id: 'lea', x: 35, y: 2, scale: 0.93, pose: 'stand', z: 8 },
      { id: 'iezen', x: 67, y: 2, scale: 0.94, pose: 'stand', z: 7 },
    ],
    speaker: 'lea',
    lines: [
      {
        speaker: 'iezen',
        mood: 'happy',
        text: '“Hold on—Professor Rockus got defensive when you asked about the Techies?! I already have three ideas to make him slip up! First we check his lab schedule, then—”',
      },
      {
        speaker: 'iezen',
        mood: 'nervous',
        text: '“Wait… stop. Are you sure your friends even want me in your group? After how mean I was to you on day one?”',
      },
    ],
    next: 'ch7_persuade_q1',
  },

  ch7_persuade_q1: {
    chapter: 7,
    bg: 'assets/bg_bloom_plaza.png',
    locationLabel: 'CONVINCE IEZEN — QUESTION 1 OF 3 (NEED 7 PTS)',
    fx: 'sunlight',
    mood: 'sad',
    noKissChoice: true,
    shuffleChoices: true,
    stage: [
      { id: 'lea', x: 35, y: 2, scale: 0.93, pose: 'stand', z: 8 },
      { id: 'iezen', x: 67, y: 2, scale: 0.94, pose: 'stand', z: 7 },
    ],
    speaker: 'iezen',
    lines: [
      {
        speaker: 'iezen',
        mood: 'sad',
        text: '“Everyone hates me because I’m too romance-oriented.”',
      },
    ],
    choices: [
      {
        label: '“They don’t hate you!”',
        mood: 'happy',
        addFlags: { ch7IezenPts: 3 },
        love: { iezen: 6 },
        boyLove: { iezen: 7 },
        next: 'ch7_persuade_q2',
      },
      {
        label: '“Well, only a little.”',
        mood: 'nervous',
        addFlags: { ch7IezenPts: 1 },
        love: { iezen: 1 },
        next: 'ch7_persuade_q2',
      },
      {
        label: '“I hate you too.”',
        mood: 'angry',
        addFlags: { ch7IezenPts: 0 },
        love: { iezen: -8 },
        boyLove: { iezen: -10 },
        next: 'ch7_persuade_q2',
      },
    ],
  },

  ch7_persuade_q2: {
    chapter: 7,
    bg: 'assets/bg_bloom_plaza.png',
    locationLabel: 'CONVINCE IEZEN — QUESTION 2 OF 3 (NEED 7 PTS)',
    fx: 'sunlight',
    mood: 'sad',
    noKissChoice: true,
    shuffleChoices: true,
    stage: [
      { id: 'lea', x: 35, y: 2, scale: 0.93, pose: 'stand', z: 8 },
      { id: 'iezen', x: 67, y: 2, scale: 0.94, pose: 'stand', z: 7 },
    ],
    speaker: 'iezen',
    lines: [
      {
        speaker: 'iezen',
        mood: 'sad',
        text: 'Iezen hugs her books tighter to her chest, frowning softly. “I’m not smart enough.”',
      },
    ],
    choices: [
      {
        label: '“Even Torrence, when he was sick of getting admired, told me you were smart!”',
        mood: 'happy',
        addFlags: { ch7IezenPts: 3 },
        love: { iezen: 7 },
        boyLove: { iezen: 8 },
        next: 'ch7_persuade_q3',
      },
      {
        label: '“Sure you are!”',
        mood: 'happy',
        addFlags: { ch7IezenPts: 2 },
        love: { iezen: 4 },
        boyLove: { iezen: 4 },
        next: 'ch7_persuade_q3',
      },
      {
        label: '“You’re as smart as me.”',
        mood: 'relaxed',
        addFlags: { ch7IezenPts: 1 },
        love: { iezen: 2 },
        next: 'ch7_persuade_q3',
      },
    ],
  },

  ch7_persuade_q3: {
    chapter: 7,
    bg: 'assets/bg_bloom_plaza.png',
    locationLabel: 'CONVINCE IEZEN — QUESTION 3 OF 3 (NEED 7 PTS)',
    fx: 'sunlight',
    mood: 'nervous',
    noKissChoice: true,
    shuffleChoices: true,
    stage: [
      { id: 'lea', x: 35, y: 2, scale: 0.93, pose: 'stand', z: 8 },
      { id: 'iezen', x: 67, y: 2, scale: 0.94, pose: 'stand', z: 7 },
    ],
    speaker: 'iezen',
    lines: [
      {
        speaker: 'iezen',
        mood: 'nervous',
        text: 'Iezen glances up at you, biting her lip hesitantly. “I don’t know…”',
      },
    ],
    choices: [
      {
        label: '“I want you to join.”',
        mood: 'happy',
        addFlags: { ch7IezenPts: 3 },
        love: { iezen: 8 },
        boyLove: { iezen: 9 },
        nextByFlagPoints: { flag: 'ch7IezenPts', min: 7, pass: 'ch7_iezen_pass', fail: 'ch7_iezen_fail' },
      },
      {
        label: '“Up to you.”',
        mood: 'relaxed',
        addFlags: { ch7IezenPts: 2 },
        love: { iezen: 3 },
        nextByFlagPoints: { flag: 'ch7IezenPts', min: 7, pass: 'ch7_iezen_pass', fail: 'ch7_iezen_fail' },
      },
      {
        label: '“You get to see a bunch of cute boys.”',
        mood: 'happy',
        addFlags: { ch7IezenPts: 1 },
        love: { iezen: 2 },
        nextByFlagPoints: { flag: 'ch7IezenPts', min: 7, pass: 'ch7_iezen_pass', fail: 'ch7_iezen_fail' },
      },
    ],
  },

  ch7_iezen_pass: {
    chapter: 7,
    bg: 'assets/bg_bloom_plaza.png',
    locationLabel: 'SUCCESS! IEZEN JOINS THE INVESTIGATION!',
    fx: 'sparkle',
    mood: 'happy',
    sfx: 'fanfare',
    setFlags: { iezenJoinedInvestigation: true },
    love: { iezen: 10 },
    boyLove: { iezen: 12 },
    setRel: { iezen: 'close_friend' },
    setBoyRel: { iezen: 'close_friend' },
    stage: [
      { id: 'lea', x: 35, y: 2, scale: 0.93, pose: 'stand', z: 8 },
      { id: 'iezen', x: 67, y: 2, scale: 0.94, pose: 'stand', z: 7 },
    ],
    speaker: 'iezen',
    lines: [
      {
        speaker: null,
        mood: 'happy',
        text: 'You scored 7+ points! The tiny raincloud hovering near Iezen vanishes instantly—replaced by a tiny shimmering rainbow and the biggest, brightest smile you’ve ever seen on her face!',
      },
      {
        speaker: 'iezen',
        mood: 'happy',
        text: '“Wait—really?! You actually want me on the team?!” Iezen pumps her fist, grinning ear-to-ear. “Count me IN, Lea! Professor Rockus won’t even know what hit him!”',
      },
    ],
    next: 'ch7_ylera_jawdrop',
  },

  ch7_iezen_fail: {
    chapter: 7,
    bg: 'assets/bg_bloom_plaza.png',
    locationLabel: 'NOT ENOUGH POINTS (< 7 PTS) — IEZEN HOLDS BACK',
    fx: 'rain',
    mood: 'sad',
    setFlags: { iezenJoinedInvestigation: false },
    stage: [
      { id: 'lea', x: 35, y: 2, scale: 0.93, pose: 'stand', z: 8 },
      { id: 'iezen', x: 67, y: 2, scale: 0.94, pose: 'stand', z: 7 },
    ],
    speaker: 'iezen',
    lines: [
      {
        speaker: 'iezen',
        mood: 'sad',
        text: 'Iezen’s smile fades and a tiny gray drizzle puffs above her shoulder. “Yeah… maybe I shouldn’t join after all. Good luck with Rockus, Lea.”',
      },
      {
        speaker: null,
        mood: 'disappointed',
        text: 'You scored under 7 points—Iezen walks off and decides not to join the investigation.',
      },
    ],
    choices: [
      {
        label: 'Sigh and continue into Power Studies without her',
        mood: 'sad',
        love: { iezen: -4 },
        boyLove: { iezen: -5 },
        setBoyRel: { iezen: 'wary' },
        next: 'ch7_fail_aftermath',
      },
    ],
  },

  // =========================================================
  // CH7 ALTERNATE PATH: NO IEZEN -> YLERA FINDS YOU ALONE
  // =========================================================
  ch7_fail_aftermath: {
    chapter: 7,
    bg: 'assets/bg_linnet_hallway.png',
    locationLabel: 'LINNET HALLWAY — WITHOUT IEZEN',
    fx: 'rain',
    mood: 'nervous',
    stage: [
      { id: 'ylera', x: 34, y: 4, scale: 0.90, pose: 'stand', z: 7 },
      { id: 'lea', x: 66, y: 2, scale: 0.93, pose: 'stand', z: 8 },
    ],
    speaker: 'ylera',
    lines: [
      {
        speaker: 'ylera',
        mood: 'sad',
        text: 'After Power Studies, Ylera walks around the corner and sees you alone—no Iezen in sight. “Aw, you two didn’t make up? Torrence is going to be bummed… guess we’re figuring out Professor Rockus on our own.”',
      },
      {
        speaker: null,
        mood: 'nervous',
        text: 'That night, your Crystal Bird stays quiet—no call from Iezen. You’re on your own for Operation Rockus tomorrow.',
      },
    ],
    next: 'ch7_heart_reflection',
  },

  // =========================================================
  // CH7 SCENE 6: YLERA'S JAW DROPS!
  // =========================================================
  ch7_ylera_jawdrop: {
    chapter: 7,
    bg: 'assets/bg_linnet_hallway.png',
    locationLabel: 'LINNET HALLWAY — YLERA’S REACTION!',
    fx: 'sparkle',
    mood: 'happy',
    sfx: 'mist',
    stage: [
      { id: 'ylera', x: 22, y: 4, scale: 0.90, pose: 'stand', z: 7 },
      { id: 'lea', x: 50, y: 2, scale: 0.93, pose: 'stand', z: 8 },
      { id: 'iezen', x: 78, y: 2, scale: 0.93, pose: 'stand', z: 7 },
    ],
    speaker: 'ylera',
    lines: [
      {
        speaker: 'ylera',
        mood: 'surprised',
        text: '“WAIT A SECOND!! Are Lea and Iezen actually LAUGHING together?! Did I accidentally Mist into an alternate universe?!”',
      },
      {
        speaker: 'ylera',
        mood: 'surprised',
        text: '“WAIT A SECOND!! AM I HALLUCINATING?! Lea?! Iezen?! You two actually MADE UP?!”',
      },
      {
        speaker: 'iezen',
        mood: 'happy',
        text: '“Totally!” Iezen grins, flipping her hair. “Oh—and Ylera? Tell your brother he’s officially off the hook. I’m crushing on Rochin now!”',
      },
      {
        speaker: 'ylera',
        mood: 'happy',
        text: 'Ylera bursts into a delighted cloud of pastel Mist, hugging you both at once! “BEST DAY EVER!! Torrence is going to pass out from relief—and wait, ROCHIN?! Spill EVERYTHING!!”',
      },
      {
        speaker: 'ylera',
        showIf: { minRomance: 1 },
        mood: 'happy',
        text: '“YES!! You two made up AND Iezen’s finally over Torrence—even if she’s already super obsessed with Rochin!”',
      },
      {
        speaker: 'ylera',
        showIf: { maxRomance: 0 },
        mood: 'happy',
        text: '“YES!! You two actually made up—Team Jezzy just got way stronger!”',
      },
    ],
    next: 'ch7_night_rochin_call',
  },

  // =========================================================
  // CH7 SCENE 7: THAT VERY NIGHT — IEZEN IS DATING ROCHIN!
  // =========================================================
  ch7_night_rochin_call: {
    chapter: 7,
    bg: 'assets/bg_lea_bedroom.png',
    locationLabel: 'TERSEN MANSION — LEA’S BEDROOM (THAT NIGHT)',
    fx: 'sparkle',
    mood: 'surprised',
    sfx: 'chime',
    item: { img: 'assets/item_bird.png', label: 'INCOMING CRYSTAL BIRD CALL — IEZEN!' },
    setFlags: { iezenDatingRochin: true },
    stage: [
      { id: 'lea', x: 35, y: 2, scale: 0.94, pose: 'stand', z: 8 },
      { id: 'iezen', x: 67, y: 2, scale: 0.94, pose: 'stand', z: 7 },
    ],
    speaker: 'iezen',
    lines: [
      {
        speaker: null,
        mood: 'surprised',
        text: 'That very night, as you’re sitting on your bed under the glow of the opal moon, your Crystal Bird chimes loudly—it’s Iezen calling YOU!',
      },
      {
        speaker: 'iezen',
        mood: 'in_love',
        text: '“LEA!! YOU WILL NOT BELIEVE WHAT JUST HAPPENED!! I’m officially DATING Rochin!!”',
      },
      {
        speaker: 'lea',
        mood: 'surprised',
        text: 'You blink at the glowing Bird in total disbelief—Iezen told YOU! “Wait—ALREADY?! Iezen, you literally just said you’d get to know him as a friend this afternoon!!”',
      },
      {
        speaker: 'iezen',
        mood: 'happy',
        text: '“Hahaha, what can I say?! When you know, you know! Goodnight, Lea—see you tomorrow for Operation Rockus!”',
      },
      {
        speaker: 'lea',
        mood: 'happy',
        text: 'Oh, Iezen! You set the Crystal Bird down on your pillow, shaking your head with a warm laugh.',
      },
    ],
    next: 'ch7_heart_reflection',
  },

  // =========================================================
  // CH7 SCENE 8: LEA'S LATE-NIGHT HEART REFLECTION
  // =========================================================
  ch7_heart_reflection: {
    chapter: 7,
    bg: 'assets/bg_lea_bedroom.png',
    locationLabel: 'LEA’S BEDROOM — WHO HAS YOUR HEART?',
    fx: 'sparkle',
    mood: 'in_love',
    stage: [{ id: 'lea', x: 50, y: 2, scale: 0.95, pose: 'stand', z: 8 }],
    speaker: 'lea',
    lines: [
      {
        speaker: 'lea',
        showIf: { minRomance: 1 },
        mood: 'in_love',
        text: 'Still… to be fair, you can’t judge Iezen too much. Staring up at the moonlit ceiling, your own mind keeps drifting right back to Birkz… or Weliem… or Torrence.',
      },
      {
        speaker: 'lea',
        showIf: { minRomance: 1 },
        mood: 'in_love',
        text: 'Definitely Birkz or Torrence. Probably Torrence. Your opalescent hair shimmers soft rose-pink against your pillow as you think about tomorrow…',
      },
      {
        speaker: 'lea',
        showIf: { maxRomance: 0 },
        mood: 'happy',
        text: 'Staring up at the moonlit ceiling, your mind races with everything ahead—Operation Rockus, your Tidal power, and bringing Jezzy home with the best squad in Nature.',
      },
    ],
    choices: [
      {
        label: '♥ “Probably Torrence… especially after how gentle he was this morning.”',
        major: true,
        mood: 'in_love',
        love: { torrence: 8 },
        boyLove: { torrence: 6 },
        next: 'ch7_finale',
      },
      {
        label: '♥ “No—definitely Birkz. He makes everything feel warm and safe.”',
        major: true,
        mood: 'in_love',
        love: { birkz: 8 },
        boyLove: { birkz: 6 },
        next: 'ch7_finale',
      },
      {
        label: '♥ “Actually… I can’t stop thinking about Weliem.”',
        major: true,
        mood: 'in_love',
        love: { weliem: 8 },
        boyLove: { weliem: 6 },
        next: 'ch7_finale',
      },
      {
        label: '“First things first—tomorrow we get Professor Rockus to talk and save Jezzy!”',
        mood: 'happy',
        confidence: 8,
        next: 'ch7_finale',
      },
    ],
  },

  ch7_finale: {
    chapter: 7,
    bg: 'assets/bg_lea_bedroom.png',
    locationLabel: 'END OF CHAPTER 7 — OPERATION ROCKUS BEGINS!',
    fx: 'sparkle',
    sfx: 'fanfare',
    mood: 'happy',
    stage: [{ id: 'lea', x: 50, y: 2, scale: 0.95, pose: 'stand', z: 8 }],
    speaker: 'lea',
    lines: [
      {
        speaker: null,
        mood: 'happy',
        text: 'With your plan to entice Professor Rockus set for tomorrow, you drift off to sleep ready for whatever comes next! (CHAPTER 7 COMPLETE!)',
      },
    ],
    choices: [
      { label: '♥ Open Relationships', action: 'open_love' },
      { label: '★ Open Crystal Bird', action: 'open_bird' },
      { label: '↻ Replay Chapter 7', action: 'start_ch7' },
      { label: '↻ Replay from Chapter 1', action: 'restart' },
    ],
  },
});
