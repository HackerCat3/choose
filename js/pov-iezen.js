// ============================================================================
// IEZEN KUSHINATURA — FULL MULTI-CHAPTER POV STORYLINE (CHAPTERS 1–6)
// "THUNDER BENEATH THE CROWN"
// Crystal-clear scene transitions (1 short scene-setter per new location/time)
// + natural dialogue that explains everything clearly!
// ============================================================================

Object.assign(window.STORY_CH1, {
  // =========================================================================
  // CHAPTER 1: THE FAMILY ULTIMATUM & NEWS OF LEA TERSEN
  // =========================================================================
  pov_iezen_start: {
    chapter: 1,
    pov: 'iezen',
    powerState: 'storm',
    bg: 'assets/scene_pov_iezen_rain_awning.png',
    locationLabel: 'CH 1 — IEZEN: TRAINING IN THE RAIN',
    fx: 'rain',
    sfx: 'rumble',
    mood: 'stressed',
    stage: [],
    lines: [
      {
        speaker: null,
        text: 'It’s Sunday evening in Bloom. You’re Iezen Kushinatura, a Rain-user practicing alone in the downpour because your strict father warned you: finish #1 in Linnet’s Synergy rankings, or be transferred away from Bloom forever.',
      },
      {
        speaker: 'iezen',
        text: '“Hold the rain-ring steady… don’t drop a single bead! I am NOT letting Dad pull me out of Linnet!”',
      },
      {
        speaker: 'ylera',
        text: '“IEZEN!! Stop freezing out here—you’re NOT going to believe the news!! A girl from the Normal Land named Lea Tersen just scored a THOUSAND at Testing, and she’s starting at Linnet Monday with me and Torrence!”',
      },
      {
        speaker: 'iezen',
        text: '“A… THOUSAND?! Nobody scores a thousand, Ylera!! Right when my entire future at Linnet depends on finishing #1?!”',
      },
      {
        speaker: 'ylera',
        text: '“Whoa, hey—why did you just go pale? Iezen, what’s really going on?”',
      },
    ],
    choices: [
      {
        label: 'Put on your fierce front: “A thousand doesn’t scare me, Ylera. Tell her to bring an umbrella Monday.”',
        major: true,
        confidence: 8,
        setFlags: { iez_ch1_fierce: true },
        next: 'pov_iezen_ch2_synergy_break',
      },
      {
        label: 'Tell Ylera the truth: “If she takes #1 in Synergy, Ylera… my father is transferring me away from Bloom.”',
        major: true,
        confidence: 7,
        love: { ylera: 10 },
        boyLove: { ylera: 10 },
        setFlags: { iez_ch1_honest_ylera: true },
        next: 'pov_iezen_ch2_synergy_break',
      },
    ],
  },

  // =========================================================================
  // CHAPTER 2: PUSHING TOO HARD IN SYNERGY GYM
  // =========================================================================
  pov_iezen_ch2_synergy_break: {
    chapter: 2,
    pov: 'iezen',
    powerState: 'rival',
    bg: 'assets/bg_synergy_gym.png',
    locationLabel: 'CH 2 — MONDAY IN SYNERGY GYM',
    fx: 'rain',
    sfx: 'rumble',
    mood: 'stressed',
    stage: [
      { id: 'iezen', x: 32, y: 2, scale: 0.94, pose: 'stand', z: 8 },
      { id: 'birkz', x: 60, y: 2, scale: 0.93, pose: 'stand', z: 7 },
      { id: 'weliem', x: 84, y: 2, scale: 0.94, pose: 'stand', z: 6 },
    ],
    lines: [
      {
        speaker: null,
        text: 'On Monday morning in Synergy Gym, you push your Rain power way past its safe limit trying to out-score Lea—until dizziness hits and your knees give out!',
      },
      {
        speaker: 'iezen',
        text: '“More power—make the hail cyclone wider! I’m NOT losing #1—WHOA!! My legs—!”',
      },
      {
        speaker: 'birkz',
        text: '“Iezen, STOP—you’re draining all your energy! Grab my hand, I’ve got you steadied with Gravity!”',
      },
      {
        speaker: 'weliem',
        text: '“Out of the sleet, Iezen! Catch my sleeve before you hit the mat!”',
      },
    ],
    choices: [
      {
        label: 'Grab Birkz’s hand as he steadies you—surprised by how calm and kind he is.',
        major: true,
        confidence: 7,
        love: { birkz: 10 },
        boyLove: { birkz: 10 },
        setFlags: { iez_ch2_birkz: true },
        next: 'pov_iezen_ch2_aftercare',
      },
      {
        label: 'Catch Weliem’s jacket sleeve as he pulls you clear—matching his sharp, steady stare.',
        major: true,
        confidence: 8,
        love: { weliem: 10 },
        boyLove: { weliem: 10 },
        setFlags: { iez_ch2_weliem: true },
        next: 'pov_iezen_ch2_aftercare',
      },
    ],
  },

  pov_iezen_ch2_aftercare: {
    chapter: 2,
    pov: 'iezen',
    powerState: 'drizzle',
    bg: 'assets/bg_linnet_hallway.png',
    locationLabel: 'CH 2 — HALLWAY OUTSIDE THE GYM',
    fx: 'rain',
    mood: 'nervous',
    stage: [
      { id: 'iezen', x: 34, y: 2, scale: 0.94, pose: 'stand', z: 8 },
      { id: 'birkz', x: 70, y: 2, scale: 0.93, pose: 'stand', z: 7 },
    ],
    lines: [
      {
        speaker: null,
        text: 'Once Coach Semenaia clears the gym, you catch your breath in the quiet hallway outside.',
      },
      {
        speaker: 'birkz',
        showIf: { flag: 'iez_ch2_birkz' },
        text: '“You weren’t showing off in there, Iezen—you looked terrified. Whatever pressure you’re under, you don’t have to carry it alone.”',
      },
      {
        speaker: 'weliem',
        showIf: { flag: 'iez_ch2_weliem' },
        text: '“You fight like someone with their back against a wall, Iezen. Drop the tough act—who’s pushing you that hard?”',
      },
      {
        speaker: 'iezen',
        text: '“First time all year anybody looked past the thunder… thanks, seriously.”',
      },
    ],
    next: 'pov_iezen_ch3_sympor_revelation',
  },

  // =========================================================================
  // CHAPTER 3: PAIRED WITH LEA IN SYMPOR’S LAB
  // =========================================================================
  pov_iezen_ch3_sympor_revelation: {
    chapter: 3,
    pov: 'iezen',
    powerState: 'clearing',
    bg: 'assets/scene_ch3_sympor_rain.png',
    locationLabel: 'CH 3 — PROFESSOR SYMPOR’S LAB: PAIRED WITH LEA',
    fx: 'rain',
    sfx: 'sparkle',
    mood: 'surprised',
    stage: [],
    lines: [
      {
        speaker: null,
        text: 'The next day in Professor Sympor’s Elemental Lab, Sympor pairs you with Lea Tersen to test how your powers react to a tank of toxic Normal Land smog.',
      },
      {
        speaker: 'lea',
        mood: 'nervous',
        text: '“Look, Iezen, I know we got off on the wrong foot—just tell me what you need my Tidal water to do against this smog tank!”',
      },
      {
        speaker: 'iezen',
        text: '“Lift the water on three—I’ll thread my silver Rain straight through it! One… two… THREE!”',
      },
      {
        speaker: null,
        text: 'A bright arc of silver storm-light flashes across the lab, completely dissolving the toxic Normal Land smog into clean air!',
      },
      {
        speaker: 'lea',
        mood: 'surprised',
        text: '“WHOA!! Did we just erase that entire smog cloud?! Iezen, your Rain power is INCREDIBLE!”',
      },
      {
        speaker: 'iezen',
        text: '“Neither of us could’ve cleared that smog alone… okay, Lea. Maybe I misjudged you.”',
      },
    ],
    choices: [
      {
        label: 'Offer Lea a genuine truce: “Truce, Lea. Nobody else at Linnet can do what we just did.”',
        major: true,
        confidence: 9,
        love: { lea: 11 },
        boyLove: { lea: 11 },
        setFlags: { iez_truce_lea: true },
        next: 'pov_iezen_ch4_awning_truth',
      },
      {
        label: 'Keep a friendly rivalry: “Good teamwork—just don’t get cocky, I’m still aiming for #1 fair and square!”',
        confidence: 7,
        love: { lea: 6 },
        setFlags: { iez_rival_lea: true },
        next: 'pov_iezen_ch4_awning_truth',
      },
    ],
  },

  // =========================================================================
  // CHAPTER 4: SHELTERING FROM THE RAIN IN BLOOM
  // =========================================================================
  pov_iezen_ch4_awning_truth: {
    chapter: 4,
    pov: 'iezen',
    powerState: 'clearing',
    bg: 'assets/scene_pov_iezen_rain_awning.png',
    locationLabel: 'CH 4 — EVENING RAIN IN BLOOM PLAZA',
    fx: 'rain',
    mood: 'happy',
    stage: [],
    lines: [
      {
        speaker: null,
        text: 'That evening, a sudden summer downpour traps you under a shop awning in Bloom Plaza while you stare at your father’s transfer ultimatum—until someone splashes through the rain to join you.',
      },
      {
        speaker: 'iezen',
        text: '“Wait… who’s crazy enough to walk through a pouring storm just to check on me?”',
      },
    ],
    choices: [
      {
        label: 'Torrence Ioe—holding a warm cloak and finally ready to talk honestly.',
        major: true,
        confidence: 8,
        love: { torrence: 11 },
        boyLove: { torrence: 11 },
        setFlags: { iez_awning_torrence: true },
        next: 'pov_iezen_ch5_break_crown',
      },
      {
        label: 'Birkz Boston—floating a canopy of leaves overhead with Gravity to keep you dry.',
        major: true,
        confidence: 8,
        love: { birkz: 12 },
        boyLove: { birkz: 12 },
        setFlags: { iez_awning_birkz: true },
        next: 'pov_iezen_ch5_break_crown',
      },
      {
        label: 'Weliem Hungha—stepping out of the shadows with two hot ciders and a warm grin.',
        major: true,
        confidence: 8,
        love: { weliem: 12 },
        boyLove: { weliem: 12 },
        setFlags: { iez_awning_weliem: true },
        next: 'pov_iezen_ch5_break_crown',
      },
    ],
  },

  // =========================================================================
  // CHAPTER 5: STANDING UP TO YOUR FAMILY’S COURIER
  // =========================================================================
  pov_iezen_ch5_break_crown: {
    chapter: 5,
    pov: 'iezen',
    powerState: 'storm',
    bg: 'assets/bg_bloom_plaza.png',
    locationLabel: 'CH 5 — LINNET GATES: STANDING YOUR GROUND',
    fx: 'rain',
    sfx: 'fanfare',
    mood: 'angry',
    stage: [
      { id: 'iezen', x: 34, y: 2, scale: 0.95, pose: 'stand', z: 8 },
      { id: 'ylera', x: 70, y: 4, scale: 0.91, pose: 'stand', z: 7 },
    ],
    lines: [
      {
        speaker: null,
        text: 'The next morning, your father sends a family courier to Linnet’s gates with early transfer papers—trying to pull you out of school immediately!',
      },
      {
        speaker: 'ylera',
        text: '“WAIT—is that a Kushinatura courier at the gates?! Iezen, your dad didn’t even wait for finals?!”',
      },
      {
        speaker: 'iezen',
        text: '“Thirteen years of obeying every rule they ever wrote… NOT TODAY! Tell my father I’m NOT leaving Linnet—my Rain belongs right here with my friends!”',
      },
      {
        speaker: 'ylera',
        text: '“OH!! You just sliced the wax seal in half with a rainbolt!! Total legend!!”',
      },
    ],
    choices: [
      {
        label: 'Walk back through the gates: “I’m staying on my own terms—and I’m helping Lea rescue her brother!”',
        confidence: 10,
        love: { lea: 10, ylera: 9 },
        next: 'pov_iezen_ch6_rainbow_finale',
      },
      {
        label: '♥ Catch your chosen partner’s hand outside the gates: “I didn’t stay just for Linnet… I stayed for you, too.”',
        minRomance: 5,
        major: true,
        mood: 'in_love',
        confidence: 10,
        love: { torrence: 8, birkz: 8, weliem: 8 },
        boyLove: { torrence: 8, birkz: 8, weliem: 8 },
        setFlags: { iez_ch5_stayed_for_love: true },
        next: 'pov_iezen_ch6_rainbow_finale',
      },
    ],
  },

  // =========================================================================
  // CHAPTER 6: TEAM JEZZY FINALE
  // =========================================================================
  pov_iezen_ch6_rainbow_finale: {
    chapter: 6,
    pov: 'iezen',
    powerState: 'clearing',
    bg: 'assets/scene_ch6_team_jezzy.png',
    locationLabel: 'CH 6 — FINALE: TEAM JEZZY',
    fx: 'sparkle',
    sfx: 'fanfare',
    mood: 'happy',
    stage: [],
    lines: [
      {
        speaker: null,
        text: 'At sunset in the purple woods, you join Lea, Torrence, Birkz, Weliem, and Ylera as they prepare to cross the border and rescue Lea’s little brother Jezzy.',
      },
      {
        speaker: 'iezen',
        text: '“Move over, everyone—you’re going to hit a wall of toxic Techie smog at that border, and only my Rain plus Lea’s Tidal can dissolve it. I’m coming with you!”',
      },
      {
        speaker: 'lea',
        mood: 'happy',
        text: '“Welcome to Team Jezzy, Iezen! Honestly? We couldn’t do this without you!”',
      },
      {
        speaker: null,
        text: '✦ IEZEN’S POV COMPLETE — “THUNDER BENEATH THE CROWN” ✦ Try another POV to see every side of the story!',
      },
    ],
    choices: [
      { label: '↩ Return to Start Screen to play another POV', action: 'go_home' },
      { label: '↻ Replay Iezen’s POV from Chapter 1', next: 'pov_iezen_start' },
    ],
  },
});
