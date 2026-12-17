// ============================================================================
// WELIEM HUNGHA — FULL MULTI-CHAPTER POV STORYLINE (CHAPTERS 1–6)
// "THE SHADOW WHO SAW TOO MUCH"
// Crystal-clear scene transitions (1 short scene-setter per new location/time)
// + natural dialogue that explains everything clearly!
// ============================================================================

Object.assign(window.STORY_CH1, {
  // =========================================================================
  // CHAPTER 1: THE MIDNIGHT BORDER HEIST
  // =========================================================================
  pov_weliem_start: {
    chapter: 1,
    pov: 'weliem',
    powerState: 'blitz',
    bg: 'assets/bg_woods_spot.png',
    locationLabel: 'CH 1 — WELIEM: MIDNIGHT AT THE BORDER',
    fx: 'mist',
    sfx: 'rumble',
    mood: 'stressed',
    stage: [
      { id: 'weliem', x: 34, y: 2, scale: 0.96, pose: 'stand', z: 8 },
      { id: 'birkz', x: 70, y: 2, scale: 0.95, pose: 'stand', z: 7 },
    ],
    lines: [
      {
        speaker: null,
        text: 'Late at night, you sneak to the Normal Land border to investigate where the gray smog is coming from—and end up sprinting back into Nature after stealing a brass keycard from masked Techie smugglers!',
      },
      {
        speaker: 'weliem',
        text: '“Out of my way—SHADOW BLITZ!! WHOA—oof!!”',
      },
      {
        speaker: 'birkz',
        text: '“WELIEM?! You just crashed straight through the trees into me! Why are you covered in soot and smelling like Normal Land smoke?!”',
      },
      {
        speaker: 'weliem',
        text: '“Keep your voice down! I caught two Techie smugglers pumping pollution across the border—and inside their crate, someone scratched a tiny chalk cat and the name **JEZZY**!”',
      },
      {
        speaker: 'birkz',
        text: '“Wait—they’re holding a kid named Jezzy?! Don’t shut me out, Weliem—what did you take from them?”',
      },
    ],
    choices: [
      {
        label: 'Show Birkz the brass keycard: “I stole their border gate key. They’re going to be hunting for it.”',
        major: true,
        confidence: 8,
        love: { birkz: 10 },
        boyLove: { birkz: 10 },
        setFlags: { wel_shared_keycard: true },
        next: 'pov_weliem_ch2_hallway_collision',
      },
      {
        label: 'Keep the keycard hidden: “The less you know, the safer you are, Birkz. Just help me watch the new Tersen student tomorrow.”',
        major: true,
        confidence: 6,
        love: { birkz: 3 },
        setFlags: { wel_hid_keycard: true },
        next: 'pov_weliem_ch2_hallway_collision',
      },
    ],
  },

  // =========================================================================
  // CHAPTER 2: MEETING LEA AT LINNET
  // =========================================================================
  pov_weliem_ch2_hallway_collision: {
    chapter: 2,
    pov: 'weliem',
    powerState: 'focused',
    bg: 'assets/bg_linnet_hallway.png',
    locationLabel: 'CH 2 — NEXT MORNING AT LINNET ACADEMY',
    fx: 'sunlight',
    mood: 'surprised',
    stage: [
      { id: 'weliem', x: 32, y: 2, scale: 0.95, pose: 'stand', z: 8 },
      { id: 'lea', x: 70, y: 2, scale: 0.93, pose: 'stand', z: 7 },
    ],
    lines: [
      {
        speaker: null,
        text: 'The next morning at Linnet Academy, you’re hurrying down the side hallway when you accidentally bump into the new student from the Normal Land.',
      },
      {
        speaker: 'lea',
        mood: 'surprised',
        text: '“Whoa—thanks for catching my books! You’re super fast—wait, are those SHADOWS curling around your sleeves?!”',
      },
      {
        speaker: 'weliem',
        text: '“Wait… you’re not scared of my Darkness? Most Naturals jump back when it leaks out.”',
      },
      {
        speaker: 'lea',
        mood: 'happy',
        text: '“No way, that’s awesome! I’m Lea Tersen—I just moved here from the Normal Land yesterday.”',
      },
      {
        speaker: 'weliem',
        text: '“Tersen… wait a second. People whispered that a Tersen kid went missing right when the smog started—could Jezzy be her brother?”',
      },
    ],
    choices: [
      {
        label: 'Hand back her notebook: “Watch your back here, Lea. Scoring a thousand puts a big target on you.”',
        confidence: 7,
        love: { lea: 7 },
        boyLove: { lea: 7 },
        setFlags: { wel_ch2_cool_warn: true },
        next: 'pov_weliem_ch3_courtyard_race',
      },
      {
        label: 'Give her a quiet hint: “Don’t trust everyone smiling at you at Linnet. If you ever hear the name Jezzy, come find me.”',
        major: true,
        confidence: 8,
        love: { lea: 9 },
        boyLove: { lea: 9 },
        setFlags: { wel_ch2_dropped_jezzy: true },
        next: 'pov_weliem_ch3_courtyard_race',
      },
      {
        label: '♥ Smirk warmly: “Most people jump back from my Darkness. Guess you’re full of surprises, Lea.”',
        minRomance: 4,
        mood: 'in_love',
        confidence: 8,
        love: { lea: 10 },
        boyLove: { lea: 10 },
        setRel: { lea: 'crush' },
        setBoyRel: { lea: 'crush' },
        setFlags: { wel_ch2_spark: true },
        next: 'pov_weliem_ch3_courtyard_race',
      },
    ],
  },

  // =========================================================================
  // CHAPTER 3: THE COURTYARD RACE & YLERA SPOTS THE KEYCARD
  // =========================================================================
  pov_weliem_ch3_courtyard_race: {
    chapter: 3,
    pov: 'weliem',
    powerState: 'blitz',
    bg: 'assets/scene_pov_weliem_race.png',
    locationLabel: 'CH 3 — COURTYARD BREAK: THE FOOTRACE',
    fx: 'sunlight',
    sfx: 'sparkle',
    mood: 'happy',
    stage: [],
    lines: [
      {
        speaker: null,
        text: 'During lunch break in Linnet’s courtyard, Lea challenges you to a friendly sprint across the flagstones.',
      },
      {
        speaker: 'lea',
        mood: 'happy',
        text: '“Bet you ten dimpleberry muffins you can’t beat me to the far stone arch, Shadow Boy!”',
      },
      {
        speaker: 'weliem',
        text: '“Hah! You’re challenging a Shadow-blitz to a footrace?! Let’s see if you can keep up, Tersen!”',
      },
      {
        speaker: 'lea',
        mood: 'happy',
        text: '“WHOA—a dead tie!! Haha, admit it, you actually had fun!”',
      },
    ],
    next: 'pov_weliem_ch3_ylera_caught',
  },

  pov_weliem_ch3_ylera_caught: {
    chapter: 3,
    pov: 'weliem',
    powerState: 'guarded',
    bg: 'assets/bg_bloom_plaza.png',
    locationLabel: 'CH 3 — CAUGHT BY YLERA',
    fx: 'sparkle',
    mood: 'embarrassed',
    stage: [
      { id: 'weliem', x: 34, y: 2, scale: 0.95, pose: 'stand', z: 8 },
      { id: 'ylera', x: 70, y: 4, scale: 0.91, pose: 'excited', z: 7 },
    ],
    lines: [
      {
        speaker: null,
        text: 'Right after Lea runs off to her next class, Ylera Ioe teleports out of a puff of Mist beside you—and spots the brass keycard peeking out of your coat.',
      },
      {
        speaker: 'ylera',
        text: '“STOP EVERYTHING!! Did Weliem Hungha just SMILE in broad daylight?! Wait—and what is that shiny brass keycard sticking out of your jacket pocket?!”',
      },
      {
        speaker: 'weliem',
        text: '“Hands off my jacket, Ylera! How do you sneak up on a Shadow-user like that?!”',
      },
      {
        speaker: 'ylera',
        text: '“Mist perks, Captain Shadow! Come on—what door does a scratched-up brass keycard open?”',
      },
    ],
    choices: [
      {
        label: 'Tease her to change the subject: “Keep snooping in my pockets, Ylera, and I’ll think you’re obsessed with me.”',
        confidence: 7,
        love: { ylera: 10 },
        boyLove: { ylera: 10 },
        setRel: { ylera: 'crush' },
        setFlags: { wel_ylera_banter: true },
        next: 'pov_weliem_ch4_linnet_intruder',
      },
      {
        label: 'Tell her the truth quietly: “It’s a Techie smuggler’s border key, Ylera. Keep it secret—someone at Linnet might be looking for it.”',
        major: true,
        confidence: 8,
        love: { ylera: 9 },
        boyLove: { ylera: 9 },
        setFlags: { wel_trusted_ylera: true },
        next: 'pov_weliem_ch4_linnet_intruder',
      },
    ],
  },

  // =========================================================================
  // CHAPTER 4: LOCKER BREAK-IN AFTER SCHOOL
  // =========================================================================
  pov_weliem_ch4_linnet_intruder: {
    chapter: 4,
    pov: 'weliem',
    powerState: 'fierce',
    bg: 'assets/bg_linnet_hallway.png',
    locationLabel: 'CH 4 — AFTER SCHOOL: THE LOCKER BREAK-IN',
    fx: 'mist',
    sfx: 'rumble',
    mood: 'angry',
    stage: [
      { id: 'weliem', x: 34, y: 2, scale: 0.96, pose: 'stand', z: 8 },
      { id: 'birkz', x: 70, y: 2, scale: 0.94, pose: 'stand', z: 7 },
    ],
    lines: [
      {
        speaker: null,
        text: 'After school, you and Birkz rush back to the empty East Hall when you hear someone prying open your locker—just in time to see a hooded intruder Mist out the window!',
      },
      {
        speaker: 'weliem',
        text: '“HEY, STOP!! —Too late, they vanished out the window in gray smoke!”',
      },
      {
        speaker: 'birkz',
        text: '“Look at your locker, Weliem—they ripped the whole lock off! They were searching for that stolen brass keycard!”',
      },
      {
        speaker: 'weliem',
        text: '“Which means somebody working with the Techies can walk right inside Linnet Academy. Good thing I never leave the keycard in my locker.”',
      },
    ],
    next: 'pov_weliem_ch5_pitch_black',
  },

  // =========================================================================
  // CHAPTER 5: SYNERGY LAB BLACKOUT AMBUSH
  // =========================================================================
  pov_weliem_ch5_pitch_black: {
    chapter: 5,
    pov: 'weliem',
    powerState: 'fierce',
    bg: 'assets/scene_ch5_spider_darkness.png',
    locationLabel: 'CH 5 — SYNERGY LAB: BLACKOUT AMBUSH',
    fx: 'mist',
    sfx: 'rumble',
    mood: 'surprised',
    stage: [],
    lines: [
      {
        speaker: null,
        text: 'The next day in Synergy Lab, you’re paired with Lea when all the crystal lights suddenly shatter and gray Techie smoke floods through the vents!',
      },
      {
        speaker: 'lea',
        mood: 'nervous',
        text: '“Weliem?! All the lights just went out and gray smoke is filling the room—I can’t see!!”',
      },
      {
        speaker: 'weliem',
        text: '“Stay behind me—SHADOW DOME!! Someone fired a smoke dart from the vents! My shadow-spiders just chased them back into the hallway!”',
      },
      {
        speaker: 'lea',
        mood: 'surprised',
        text: '“Whoa… inside your shadow dome it’s just your Darkness and my Opal glowing. Thank you for shielding me, Weliem—why are you always watching out for everyone?”',
      },
    ],
    choices: [
      {
        label: 'Show her the brass keycard: “Because I saw the name Jezzy scratched on a Techie crate at the border, Lea. I’ve been hunting them for days.”',
        major: true,
        confidence: 9,
        love: { lea: 11 },
        boyLove: { lea: 11 },
        setFlags: { wel_ch5_revealed_key: true },
        next: 'pov_weliem_ch6_shadow_oath',
      },
      {
        label: '♥ Drop your guard completely: “Because ever since you walked into Linnet, you’re the one light I refuse to let go out.”',
        minRomance: 5,
        major: true,
        mood: 'in_love',
        confidence: 9,
        love: { lea: 14 },
        boyLove: { lea: 14 },
        setRel: { lea: 'dating' },
        setBoyRel: { lea: 'dating' },
        setFlags: { wel_ch5_confessed_lea: true },
        next: 'pov_weliem_ch6_shadow_oath',
      },
      {
        label: '♥ Catch her hand in the glowing Opal dark and pull her into an electric kiss!',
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
        setFlags: { wel_ch5_kissed_lea: true },
        next: 'pov_weliem_ch6_shadow_oath',
      },
      {
        label: 'Stay focused on the plan: “I’m focused on stopping the insider—Ylera’s been helping me track them too. Let’s get out of this smoke.”',
        confidence: 8,
        love: { ylera: 10, lea: 5 },
        boyLove: { ylera: 10 },
        setFlags: { wel_ch5_ylera_route: true },
        next: 'pov_weliem_ch6_shadow_oath',
      },
    ],
  },

  // =========================================================================
  // CHAPTER 6: TEAM JEZZY FINALE
  // =========================================================================
  pov_weliem_ch6_shadow_oath: {
    chapter: 6,
    pov: 'weliem',
    powerState: 'fierce',
    bg: 'assets/scene_ch6_weliem_oath.png',
    locationLabel: 'CH 6 — FINALE: TEAM JEZZY',
    fx: 'mist',
    sfx: 'fanfare',
    mood: 'happy',
    stage: [],
    lines: [
      {
        speaker: null,
        text: 'At sunset in the purple woods, you meet Lea, Birkz, Torrence, Ylera, and Iezen to put all your clues together—and hold up the stolen brass keycard.',
      },
      {
        speaker: 'weliem',
        text: '“This brass keycard opens the Techies’ border gate! No more hiding in the shadows—we go in together and bring Jezzy home.”',
      },
      {
        speaker: 'lea',
        showIf: { flag: 'wel_ch5_kissed_lea' },
        mood: 'in_love',
        text: '“Shadows and Opals together, Weliem—the Techies don’t stand a chance!”',
      },
      {
        speaker: 'ylera',
        showIf: { flag: 'wel_ch5_ylera_route' },
        text: '“Told you we make the sharpest team in Linnet, Captain Shadow!”',
      },
      {
        speaker: null,
        text: '✦ WELIEM’S POV COMPLETE — “THE SHADOW WHO SAW TOO MUCH” ✦ Play another POV to see every side of the story!',
      },
    ],
    choices: [
      { label: '↩ Return to Start Screen to play another POV', action: 'go_home' },
      { label: '↻ Replay Weliem’s POV from Chapter 1', next: 'pov_weliem_start' },
    ],
  },
});
