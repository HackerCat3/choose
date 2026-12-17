// ============================================================================
// BIRKZ BOSTON — FULL MULTI-CHAPTER POV STORYLINE (CHAPTERS 1–6)
// "GRAVITY NEVER LIES"
// Crystal-clear scene transitions (1 short scene-setter per new location/time)
// + natural dialogue that explains everything clearly!
// ============================================================================

Object.assign(window.STORY_CH1, {
  // =========================================================================
  // CHAPTER 1: THE STRANGE DEVICE IN THE STREAM & STARTING AT LINNET
  // =========================================================================
  pov_birkz_start: {
    chapter: 1,
    pov: 'birkz',
    powerState: 'floating',
    bg: 'assets/bg_purple_woods.png',
    locationLabel: 'CH 1 — BIRKZ: MORNING IN THE PURPLE WOODS',
    fx: 'mist',
    sfx: 'rumble',
    mood: 'surprised',
    stage: [
      { id: 'birkz', x: 34, y: 8, scale: 0.94, pose: 'float', z: 8 },
      { id: 'weliem', x: 68, y: 2, scale: 0.94, pose: 'stand', z: 7 },
    ],
    lines: [
      {
        speaker: null,
        text: 'Before school, you’re practicing your Gravity power in the purple woods with your best friend Weliem—when a strange black metal device drops out of the border fog into the stream and makes your Gravity flip upside down!',
      },
      {
        speaker: 'birkz',
        text: '“WHOA—Weliem, HELP!! My Gravity just inverted and I’m stuck floating six feet in the air!!”',
      },
      {
        speaker: 'weliem',
        text: '“Grab my hand, Birkz—GOTCHA! Oof, you okay?! What on earth just fell into that creek and turned the water gray?!”',
      },
      {
        speaker: 'birkz',
        text: '“It’s some weird humming metal stone from the Normal Land border! The second it hit the water, my power went totally haywire!”',
      },
      {
        speaker: 'weliem',
        text: '“That looks like Techie junk from the Normal Land… what are you going to do with it before school starts?”',
      },
    ],
    choices: [
      {
        label: 'Hand it to Weliem to inspect: “Let’s figure out what this Techie device is together.”',
        major: true,
        confidence: 7,
        love: { weliem: 9 },
        boyLove: { weliem: 9 },
        setFlags: { birkz_shared_stone: true },
        next: 'pov_birkz_ch1_linnet_arrival',
      },
      {
        label: 'Tuck it into your jacket pocket: “I’ll hold onto it for now—we’re gonna be late for Linnet!”',
        major: true,
        confidence: 5,
        love: { weliem: 2 },
        setFlags: { birkz_hid_stone: true },
        next: 'pov_birkz_ch1_linnet_arrival',
      },
      {
        label: 'Use your Gravity to scan the humming device right now.',
        major: true,
        confidence: 8,
        setFlags: { birkz_tested_stone: true },
        next: 'pov_birkz_ch1_vision',
      },
    ],
  },

  pov_birkz_ch1_vision: {
    chapter: 1,
    pov: 'birkz',
    powerState: 'heavy',
    bg: 'assets/bg_woods_spot.png',
    locationLabel: 'CH 1 — THE TECHIE SIGNAL',
    fx: 'mist',
    sfx: 'rumble',
    mood: 'stressed',
    stage: [
      { id: 'birkz', x: 36, y: 2, scale: 0.95, pose: 'stand', z: 8 },
      { id: 'weliem', x: 70, y: 2, scale: 0.94, pose: 'stand', z: 7 },
    ],
    lines: [
      {
        speaker: null,
        text: 'When your Gravity squeezes the device, a tiny holographic map flickers out—showing a smoky warehouse just across the Normal Land border!',
      },
      {
        speaker: 'weliem',
        text: '“Whoa—did you just see that?! That stone is a Techie tracking beacon! Keep it hidden until we figure out who’s behind it.”',
      },
      {
        speaker: 'birkz',
        text: '“Deal—let’s Mist to Linnet before first period starts!”',
      },
    ],
    next: 'pov_birkz_ch1_linnet_arrival',
  },

  pov_birkz_ch1_linnet_arrival: {
    chapter: 1,
    pov: 'birkz',
    powerState: 'warm',
    bg: 'assets/bg_linnet_hallway.png',
    locationLabel: 'CH 1 — LINNET HALLWAY: MEETING LEA TERSEN',
    fx: 'sunlight',
    mood: 'surprised',
    stage: [
      { id: 'birkz', x: 24, y: 2, scale: 0.94, pose: 'stand', z: 8 },
      { id: 'weliem', x: 46, y: 2, scale: 0.92, pose: 'stand', z: 7 },
      { id: 'lea', x: 78, y: 2, scale: 0.90, pose: 'stand', z: 6 },
    ],
    lines: [
      {
        speaker: null,
        text: 'Ten minutes later, you and Weliem arrive in Linnet Academy’s hallway—where everyone is whispering about a new student who just arrived from the Normal Land.',
      },
      {
        speaker: 'weliem',
        text: '“There she is—Lea Tersen. Raised in the Normal Land, walked into Testing yesterday, and scored a flat thousand.”',
      },
      {
        speaker: 'birkz',
        text: '“Wait—the Techie device in my pocket just hummed louder the second she walked past! Why would it react to her Opal pendant?!”',
      },
      {
        speaker: 'lea',
        mood: 'happy',
        text: '“Oh, hi! Wait—did three pencils just float out of your backpack?! Is your power Gravity?!”',
      },
      {
        speaker: 'birkz',
        text: '“Haha, busted—I’m Birkz! Welcome to Linnet, Lea. Looks like we’re both headed to Synergy Gym next!”',
      },
    ],
    next: 'pov_birkz_ch2_synergy_anchor',
  },

  // =========================================================================
  // CHAPTER 2: SYNERGY GYM FLOOD & INFIRMARY
  // =========================================================================
  pov_birkz_ch2_synergy_anchor: {
    chapter: 2,
    pov: 'birkz',
    powerState: 'heavy',
    bg: 'assets/bg_synergy_gym.png',
    locationLabel: 'CH 2 — SYNERGY GYM: SAVING LEA FROM THE WAVE',
    fx: 'bubbles',
    sfx: 'rumble',
    mood: 'stressed',
    stage: [
      { id: 'birkz', x: 34, y: 2, scale: 0.95, pose: 'stand', z: 8 },
      { id: 'lea', x: 70, y: 2, scale: 0.93, pose: 'stand', z: 7 },
    ],
    lines: [
      {
        speaker: null,
        text: 'In Synergy Gym, you get paired with Lea to test her Bubble power—when her power suddenly surges into a towering Tidal wave!',
      },
      {
        speaker: 'lea',
        mood: 'nervous',
        text: '“Birkz, I can’t stop it!! My bubbles just turned into a giant wave—it’s going to slam into the bleachers!!”',
      },
      {
        speaker: 'birkz',
        text: '“Don’t panic, Lea—I’ve got Gravity! How should I handle this before anyone gets hurt?!”',
      },
    ],
    choices: [
      {
        label: 'Slam a heavy Gravity dome over the floor to pin the entire wave down!',
        major: true,
        confidence: 9,
        love: { lea: 10 },
        boyLove: { lea: 10 },
        setFlags: { birkz_anchored_wave: true },
        next: 'pov_birkz_ch2_infirmary',
      },
      {
        label: 'Lift Lea safely up and out of the wave’s path straight toward Torrence!',
        major: true,
        confidence: 8,
        love: { lea: 8, torrence: 5 },
        boyLove: { lea: 8, torrence: 5 },
        setFlags: { birkz_lifted_lea: true },
        next: 'pov_birkz_ch2_infirmary',
      },
    ],
  },

  pov_birkz_ch2_infirmary: {
    chapter: 2,
    pov: 'birkz',
    powerState: 'warm',
    bg: 'assets/bg_infirmary.png',
    locationLabel: 'CH 2 — LINNET INFIRMARY: WARM COCOA',
    fx: 'sparkle',
    mood: 'happy',
    stage: [
      { id: 'birkz', x: 28, y: 2, scale: 0.94, pose: 'stand', z: 8 },
      { id: 'lea', x: 56, y: 8, scale: 0.90, pose: 'sit', z: 7 },
      { id: 'torrence', x: 82, y: 2, scale: 0.94, pose: 'stand', z: 6 },
    ],
    lines: [
      {
        speaker: null,
        text: 'After the wave knocks Lea out from energy drain, you bring her warm cocoa in the infirmary—and Torrence stops by right after.',
      },
      {
        speaker: 'lea',
        mood: 'happy',
        text: '“You literally held back a flood for me, Birkz! Everyone acts like I’m some scary thousand-score legend, and you just made sure I was okay.”',
      },
      {
        speaker: 'birkz',
        text: '“Anytime, Lea—just glad you’re feeling better!”',
      },
      {
        speaker: 'torrence',
        text: '“Hey, Lea! Heard you unlocked Tidal water by flooding half the gym—pretty legendary entrance.”',
      },
      {
        speaker: 'birkz',
        text: '“Nice catch helping out there too, Torrence. Hey Lea, before you head back to class…”',
      },
    ],
    choices: [
      {
        label: 'Invite Lea to the woods: “Meet me in the purple woods after school—I want to show you a quiet spot where nobody stares.”',
        confidence: 8,
        love: { lea: 9 },
        boyLove: { lea: 9 },
        setFlags: { birkz_invited_woods: true },
        next: 'pov_birkz_ch3_ylera_spark',
      },
      {
        label: 'Talk to Torrence: “Let’s catch up later—I found something weird near the Normal Land border this morning.”',
        confidence: 7,
        love: { torrence: 6, lea: 4 },
        setFlags: { birkz_allied_torrence: true },
        next: 'pov_birkz_ch3_ylera_spark',
      },
    ],
  },

  // =========================================================================
  // CHAPTER 3: LUNCH WITH YLERA & PURPLE-PETAL NECKLACE IN THE WOODS
  // =========================================================================
  pov_birkz_ch3_ylera_spark: {
    chapter: 3,
    pov: 'birkz',
    powerState: 'floating',
    bg: 'assets/bg_lunchroom.png',
    locationLabel: 'CH 3 — NEXT DAY AT LUNCH: FLOATING SPOONS',
    fx: 'sparkle',
    mood: 'embarrassed',
    meet: ['ylera'],
    stage: [
      { id: 'birkz', x: 34, y: 2, scale: 0.95, pose: 'stand', z: 8 },
      { id: 'ylera', x: 70, y: 4, scale: 0.91, pose: 'excited', z: 7 },
    ],
    lines: [
      {
        speaker: null,
        text: 'At lunch the next day, you’re so distracted thinking about the humming Techie device in your pocket that your Gravity accidentally starts lifting spoons off your tray.',
      },
      {
        speaker: 'ylera',
        showIf: { minRomance: 1 },
        text: '“HAHAHA—Birkz, three spoons are literally orbiting your head! Spoons only float like that when you’re hiding a huge secret OR crushing hard. Which is it?!”',
      },
      {
        speaker: 'ylera',
        showIf: { maxRomance: 0 },
        text: '“HAHAHA—Birkz, three spoons are literally orbiting your head! Spoons only float like that when you’re hiding a huge secret. Spill it!”',
      },
      {
        speaker: 'birkz',
        text: '“Whoa—down, spoons! I’m just distracted, Ylera—you’ve got way too sharp eyes!”',
      },
      {
        speaker: 'ylera',
        showIf: { minRomance: 1 },
        text: '“You’re terrible at lying, Birkz Boston. Honestly? It’s kind of adorable.”',
      },
      {
        speaker: 'ylera',
        showIf: { maxRomance: 0 },
        text: '“You’re terrible at lying, Birkz Boston! Seriously, I’m on your side—what’s going on?”',
      },
    ],
    choices: [
      {
        label: 'Tease her back: “Careful, Ylera—keep staring like that and your muffin’s going into orbit next!”',
        confidence: 7,
        love: { ylera: 10 },
        boyLove: { ylera: 10 },
        setRel: { ylera: 'crush' },
        setFlags: { birkz_ylera_spark: true },
        next: 'pov_birkz_ch3_petal_necklace',
      },
      {
        label: 'Trust Ylera with the secret: “Okay, don’t tell anyone—I found a humming Techie device at the border, and it’s messing with my Gravity.”',
        major: true,
        confidence: 8,
        love: { ylera: 9 },
        boyLove: { ylera: 9 },
        setFlags: { birkz_told_ylera_stone: true },
        next: 'pov_birkz_ch3_petal_necklace',
      },
      {
        label: 'Smile sheepishly: “Guilty on the crush part—I’m making Lea a necklace in the purple woods after school.”',
        minRomance: 1,
        confidence: 6,
        love: { ylera: 6, lea: 5 },
        setFlags: { birkz_admitted_lea_crush: true },
        next: 'pov_birkz_ch3_petal_necklace',
      },
    ],
  },

  pov_birkz_ch3_petal_necklace: {
    chapter: 3,
    pov: 'birkz',
    powerState: 'warm',
    bg: 'assets/scene_ch3_petal_necklace.png',
    locationLabel: 'CH 3 — AFTER SCHOOL: THE PURPLE-PETAL NECKLACE',
    fx: 'sunlight',
    sfx: 'sparkle',
    mood: 'happy',
    stage: [],
    lines: [
      {
        speaker: null,
        text: 'After school, you meet Lea in your favorite purple-flower clearing and weave her a purple-petal necklace—until the Techie stone in your pocket suddenly heats up!',
      },
      {
        speaker: 'lea',
        mood: 'happy',
        text: '“Birkz… you made this purple-petal necklace for me?! Thank you so much!”',
      },
      {
        speaker: 'birkz',
        text: '“Figured you deserved a good memory from your first week—WHOA, ow!! The device in my pocket just got scorching hot!”',
      },
      {
        speaker: 'lea',
        mood: 'surprised',
        text: '“Wait—what’s glowing in your jacket?! It’s making my Opal pendant vibrate too!”',
      },
    ],
    choices: [
      {
        label: 'Show her the Techie beacon: “I found this in the stream near the Normal Land border—and it’s reacting straight to your Opal!”',
        major: true,
        confidence: 8,
        love: { lea: 10 },
        boyLove: { lea: 10 },
        setFlags: { birkz_showed_lea_stone: true },
        next: 'pov_birkz_ch4_archive_twist',
      },
      {
        label: '♥ Catch her hand first: “I’ll explain the device in a second—I just wanted you to know how much you mean to me, Lea.”',
        minRomance: 5,
        major: true,
        mood: 'in_love',
        confidence: 9,
        love: { lea: 13 },
        boyLove: { lea: 13 },
        setRel: { lea: 'big_crush' },
        setBoyRel: { lea: 'big_crush' },
        setFlags: { birkz_confessed_woods: true },
        next: 'pov_birkz_ch4_archive_twist',
      },
      {
        label: '♥ Pull her close as purple petals float around you both and share a zero-gravity kiss!',
        minRomance: 8,
        major: true,
        isKiss: true,
        markKissTarget: 'lea',
        mood: 'in_love',
        confidence: 10,
        love: { lea: 16 },
        boyLove: { lea: 16 },
        setRel: { lea: 'dating' },
        setBoyRel: { lea: 'dating' },
        setFlags: { birkz_kissed_woods: true },
        next: 'pov_birkz_ch4_archive_twist',
      },
    ],
  },

  // =========================================================================
  // CHAPTER 4: CHECKING THE SCHOOL ARCHIVES WITH WELIEM
  // =========================================================================
  pov_birkz_ch4_archive_twist: {
    chapter: 4,
    pov: 'birkz',
    powerState: 'heavy',
    bg: 'assets/bg_elemental_chamber.png',
    locationLabel: 'CH 4 — LINNET ARCHIVES: TRACING THE BEACON',
    fx: 'mist',
    sfx: 'rumble',
    mood: 'stressed',
    stage: [
      { id: 'birkz', x: 34, y: 2, scale: 0.95, pose: 'stand', z: 8 },
      { id: 'weliem', x: 70, y: 2, scale: 0.94, pose: 'stand', z: 7 },
    ],
    lines: [
      {
        speaker: null,
        text: 'That evening, you and Weliem sneak into Linnet’s Elemental Archives to look up the border logs and trace where the Techie device came from.',
      },
      {
        speaker: 'weliem',
        text: '“Birkz, look at this border patrol report from three weeks ago—it’s the exact night the Normal Land smog started!”',
      },
      {
        speaker: 'birkz',
        text: '“Wait… why is my uncle’s border-watch stamp on the clearance form?! Somebody in his division let those Techie smugglers cross right through!”',
      },
      {
        speaker: 'weliem',
        text: '“Hey, take a breath—that’s not your fault, Birkz! The coordinates on this page match your humming beacon. What do we do with this?”',
      },
    ],
    choices: [
      {
        label: 'Take the report page: “I’m not covering for anyone. We bring this straight to Lea and expose who let them across.”',
        major: true,
        confidence: 9,
        love: { weliem: 9, lea: 8 },
        boyLove: { weliem: 9 },
        setFlags: { birkz_stole_ledger: true },
        next: 'pov_birkz_ch5_bloom_crossroads',
      },
      {
        label: 'Copy down the coordinates quietly: “Let’s put the book back so nobody knows we found it—then we strike smart.”',
        major: true,
        confidence: 8,
        love: { weliem: 8 },
        setFlags: { birkz_copied_coords: true },
        next: 'pov_birkz_ch5_bloom_crossroads',
      },
    ],
  },

  // =========================================================================
  // CHAPTER 5: BLOOM PLAZA WITH YLERA
  // =========================================================================
  pov_birkz_ch5_bloom_crossroads: {
    chapter: 5,
    pov: 'birkz',
    powerState: 'floating',
    bg: 'assets/bg_bloom_plaza.png',
    locationLabel: 'CH 5 — BLOOM PLAZA: DECIDING YOUR NEXT MOVE',
    fx: 'sparkle',
    mood: 'nervous',
    stage: [
      { id: 'birkz', x: 30, y: 2, scale: 0.95, pose: 'stand', z: 8 },
      { id: 'ylera', x: 72, y: 4, scale: 0.91, pose: 'stand', z: 7 },
    ],
    lines: [
      {
        speaker: null,
        text: 'The next afternoon in Bloom Plaza, you’re holding the border coordinates when Ylera pops up beside you with two cups of warm berry cider.',
      },
      {
        speaker: 'ylera',
        text: '“Hey, Gravity Boy! You look like you’re carrying a boulder on your shoulders—drink this and tell me what’s up!”',
      },
      {
        speaker: 'birkz',
        text: '“Weliem and I traced the Techie beacon to the border… I’m just worried I’m going to mess this up if I step up as a leader.”',
      },
      {
        speaker: 'ylera',
        text: '“Are you kidding?! You saved half of Synergy Gym! Stop doubting yourself, Birkz—who are you teaming up with right now?”',
      },
    ],
    choices: [
      {
        label: 'Head straight to Lea with the border evidence: “I’m done holding back—I’m helping Lea find the truth.”',
        major: true,
        confidence: 9,
        love: { lea: 11 },
        boyLove: { lea: 11 },
        setFlags: { birkz_chose_lea: true },
        next: 'pov_birkz_ch6_birkzea_climax',
      },
      {
        label: 'Take Ylera’s hand with a grin: “Honestly, Ylera? You’ve had my back all week—stay right beside me.”',
        major: true,
        confidence: 9,
        love: { ylera: 13 },
        boyLove: { ylera: 13 },
        setRel: { ylera: 'big_crush' },
        setBoyRel: { ylera: 'big_crush' },
        setFlags: { birkz_chose_ylera: true },
        next: 'pov_birkz_ch6_birkzea_climax',
      },
      {
        label: 'Hold up the glowing beacon: “Look—it just locked onto a live signal across the border! Call Weliem and Lea right now!”',
        major: true,
        confidence: 8,
        love: { weliem: 9, ylera: 5 },
        setFlags: { birkz_chose_mission: true },
        next: 'pov_birkz_ch6_birkzea_climax',
      },
    ],
  },

  // =========================================================================
  // CHAPTER 6: TEAM JEZZY FINALE
  // =========================================================================
  pov_birkz_ch6_birkzea_climax: {
    chapter: 6,
    pov: 'birkz',
    powerState: 'warm',
    bg: 'assets/scene_ch6_birkz_hug.png',
    locationLabel: 'CH 6 — FINALE: TEAM JEZZY',
    fx: 'sparkle',
    sfx: 'fanfare',
    mood: 'happy',
    stage: [],
    lines: [
      {
        speaker: null,
        text: 'At sunset in the purple woods, Lea calls everyone together to explain that the Techies kidnapped her little brother Jezzy—and you step forward with your clue.',
      },
      {
        speaker: 'birkz',
        text: '“Lea, take this—it’s a Techie border beacon! With the coordinates Weliem and I found in the archives, it points straight to where they’re hiding Jezzy!”',
      },
      {
        speaker: 'lea',
        showIf: { flag: 'birkz_chose_lea' },
        mood: 'happy',
        text: '“Thank you, Birkz!! You’re the steadiest friend I could ever ask for—let’s go bring Jezzy home!”',
      },
      {
        speaker: 'ylera',
        showIf: { flag: 'birkz_chose_ylera' },
        text: '“Gravity and Mist together—the Techies don’t stand a chance, Boston!”',
      },
      {
        speaker: 'weliem',
        showIf: { flag: 'birkz_chose_mission' },
        text: '“Look at you leading the charge, Birkz! Let’s go bring Jezzy home!”',
      },
      {
        speaker: null,
        text: '✦ BIRKZ’S POV COMPLETE — “GRAVITY NEVER LIES” ✦ Try another POV to see their side of the story!',
      },
    ],
    choices: [
      { label: '↩ Return to Start Screen to play another POV', action: 'go_home' },
      { label: '↻ Replay Birkz’s POV from Chapter 1', next: 'pov_birkz_start' },
    ],
  },
});
