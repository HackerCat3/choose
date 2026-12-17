// ============================================================================
// TORRENCE IOE — FULL MULTI-CHAPTER POV STORYLINE (CHAPTERS 1–6)
// "THE BOY WHO HEARD THE WIND"
// Crystal-clear scene transitions (1 short scene-setter per new location/time)
// + natural dialogue that explains everything clearly!
// ============================================================================

Object.assign(window.STORY_CH1, {
  // =========================================================================
  // CHAPTER 1: THE VOICE IN THE WIND & NEWS ABOUT LEA TERSEN
  // =========================================================================
  pov_torrence_start: {
    chapter: 1,
    pov: 'torrence',
    powerState: 'gust',
    bg: 'assets/bg_mist_snow_house.png',
    locationLabel: 'CH 1 — TORRENCE: LATE NIGHT ON THE BALCONY',
    fx: 'snow',
    sfx: 'rumble',
    mood: 'stressed',
    stage: [
      { id: 'torrence', x: 34, y: 2, scale: 0.95, pose: 'stand', z: 8 },
      { id: 'ylera', x: 70, y: 4, scale: 0.91, pose: 'stand', z: 7 },
    ],
    lines: [
      {
        speaker: null,
        text: 'It’s midnight on the snowy balcony of the Ioe family house. You’re Torrence Ioe, a Wind-user at Linnet Academy—and lately your Wind has been picking up something strange from the Normal Land border.',
      },
      {
        speaker: 'torrence',
        text: '“Come on, Wind—calm down! Why do I keep hearing a voice carried across the border every night?!”',
      },
      {
        speaker: null,
        text: 'A freezing gust sweeps across the porch, carrying a faint, frightened kid’s voice: “…hello?! Somebody—help—the smoke won’t stop!”',
      },
      {
        speaker: 'ylera',
        text: '“Torrence!! Why were the kitchen shutters rattling like a hurricane at midnight?! What are you doing out here in the snow?”',
      },
      {
        speaker: 'torrence',
        text: '“Ylera, keep your voice down! If Mom hears, she’ll worry—and if the Lotuses find out my Wind is reaching past the Normal Land border, they’ll pull me out of Linnet!”',
      },
      {
        speaker: 'ylera',
        text: '“Whoa, stop—your hands are shaking! Tell me the truth, Tor. What’s going on?”',
      },
    ],
    choices: [
      {
        label: 'Trust Ylera with the truth: “I heard a kid calling for help through the border wind. Someone’s trapped in the Normal Land.”',
        major: true,
        confidence: 6,
        love: { ylera: 8 },
        boyLove: { ylera: 8 },
        setFlags: { tor_told_ylera_secret: true },
        next: 'pov_torrence_ch1_bombshell',
      },
      {
        label: 'Keep it secret for now: “My Wind’s just getting stronger and harder to control. Don’t tell Mom, okay?”',
        confidence: 5,
        love: { ylera: 2 },
        setFlags: { tor_hid_secret: true },
        next: 'pov_torrence_ch1_bombshell',
      },
      {
        label: 'Play it off with a joke: “I was just practicing gusts—go back to bed before Mom catches you!”',
        confidence: 4,
        love: { ylera: 4 },
        setFlags: { tor_deflected_ylera: true },
        next: 'pov_torrence_ch1_bombshell',
      },
    ],
  },

  pov_torrence_ch1_bombshell: {
    chapter: 1,
    pov: 'torrence',
    powerState: 'steady',
    bg: 'assets/bg_mist_snow_house.png',
    locationLabel: 'CH 1 — DOWNSTAIRS WITH MOM',
    fx: 'snow',
    sfx: 'chime',
    mood: 'surprised',
    stage: [
      { id: 'torrence', x: 24, y: 2, scale: 0.95, pose: 'stand', z: 8 },
      { id: 'ylera', x: 54, y: 4, scale: 0.90, pose: 'excited', z: 7 },
      { id: 'niesea', x: 82, y: 2, scale: 0.94, pose: 'stand', z: 6 },
    ],
    lines: [
      {
        speaker: null,
        text: 'Before you can say more, your mom Niesea calls you and Ylera downstairs to the warm kitchen.',
      },
      {
        speaker: 'ylera',
        showIf: { flag: 'tor_told_ylera_secret' },
        text: '*(Whispering)* “We are NOT dropping that border voice, Tor. Tomorrow after school, we’re investigating it together.”',
      },
      {
        speaker: 'niesea',
        text: '“Kids, you won’t believe what just came through on my Crystal Bird! Colper and Lezel Tersen’s daughter finally crossed over from the Normal Land today—and she scored a THOUSAND on the power test!”',
      },
      {
        speaker: 'torrence',
        text: '“Wait—a THOUSAND?! Nobody breaks 850, Mom! My 809 was considered huge! And she lived in the Normal Land until today?!”',
      },
      {
        speaker: 'niesea',
        text: '“Yes! Her name is Lea Tersen, and her Hevenzen pendant turned into a pure Opal. She’s Misting here tomorrow morning so you and Ylera can take her to her first day at Linnet Academy.”',
      },
      {
        speaker: 'ylera',
        showIf: { minRomance: 1 },
        text: '“Ooh, speaking of Linnet—your Crystal Bird is hooting! It’s Iezen again: ‘TORRENCE!! Wait for me by Locker 308 tomorrow!!’”',
      },
      {
        speaker: 'ylera',
        showIf: { maxRomance: 0 },
        text: '“Ooh, your Crystal Bird is hooting! It’s Iezen: ‘TORRENCE!! Wait by Locker 308 tomorrow so we can warm up before Synergy Gym!’”',
      },
      {
        speaker: 'torrence',
        text: '“If Lea Tersen just came from the Normal Land, maybe she saw what’s causing that smoke across the border. Tomorrow’s going to be intense.”',
      },
    ],
    choices: [
      {
        label: 'Reply politely to Iezen: “I’m showing a new student around tomorrow morning—let’s catch up at lunch, okay?”',
        confidence: 6,
        love: { iezen: 6 },
        boyLove: { iezen: 6 },
        setFlags: { tor_honest_iezen: true },
        next: 'pov_torrence_ch2_courtyard',
      },
      {
        label: 'Put the Bird away and focus: “Let’s get some sleep—we’ve got a big morning tomorrow.”',
        confidence: 5,
        setFlags: { tor_focused_mystery: true },
        next: 'pov_torrence_ch2_courtyard',
      },
    ],
  },

  // =========================================================================
  // CHAPTER 2: MEETING LEA, LOCKER DRAMA & SYNERGY GYM FLOOD
  // =========================================================================
  pov_torrence_ch2_courtyard: {
    chapter: 2,
    pov: 'torrence',
    powerState: 'flustered',
    bg: 'assets/bg_mist_snow_house.png',
    locationLabel: 'CH 2 — NEXT MORNING: MEETING LEA TERSEN',
    fx: 'snow',
    mood: 'surprised',
    stage: [
      { id: 'torrence', x: 30, y: 2, scale: 0.95, pose: 'stand', z: 8 },
      { id: 'lea', x: 70, y: 2, scale: 0.93, pose: 'stand', z: 7 },
    ],
    lines: [
      {
        speaker: null,
        text: 'The next morning, Lea Tersen arrives at your mist-and-snow house so you and Ylera can take her to Linnet Academy.',
      },
      {
        speaker: 'lea',
        mood: 'embarrassed',
        text: '“Whoa—we just walked straight through a wall of snow! Hi, I’m Lea. Sorry my hair just turned bright orange—it changes color with my mood.”',
      },
      {
        speaker: 'torrence',
        text: '“Haha, don’t be sorry—I’m Torrence! Honestly, mood-changing hair is way cooler than pretending to be chill all the time.”',
      },
      {
        speaker: 'torrence',
        text: '“Hey, that’s weird… my Wind has been restless all week, and the second you walked in, it went totally calm.”',
      },
      {
        speaker: 'lea',
        mood: 'happy',
        text: '“Guess I’m good luck, then! Ready to teleport to Linnet? I’m kind of terrified for my first day.”',
      },
    ],
    choices: [
      {
        label: 'Offer her your hand: “Stay close when we Mist to Linnet—I won’t let you get lost.”',
        confidence: 6,
        love: { lea: 8 },
        boyLove: { lea: 8 },
        setFlags: { tor_ch2_held_hand: true },
        next: 'pov_torrence_ch2_lockers',
      },
      {
        label: 'Ask quietly: “Before we go—did you see any strange gray smoke in the Normal Land before you left?”',
        confidence: 6,
        love: { lea: 5 },
        boyLove: { lea: 4 },
        setFlags: { tor_asked_lea_smoke: true },
        next: 'pov_torrence_ch2_lockers',
      },
      {
        label: '♥ Tease her gently: “If your hair glows pink every time you smile, Linnet is going to be in serious trouble.”',
        minRomance: 4,
        mood: 'in_love',
        confidence: 7,
        love: { lea: 10 },
        boyLove: { lea: 10 },
        setRel: { lea: 'crush' },
        setBoyRel: { lea: 'crush' },
        setFlags: { tor_flirted_courtyard: true },
        next: 'pov_torrence_ch2_lockers',
      },
    ],
  },

  pov_torrence_ch2_lockers: {
    chapter: 2,
    pov: 'torrence',
    powerState: 'gust',
    bg: 'assets/bg_linnet_hallway.png',
    locationLabel: 'CH 2 — LINNET HALLWAY: IEZEN STEPS IN',
    fx: 'rain',
    mood: 'nervous',
    stage: [
      { id: 'torrence', x: 24, y: 2, scale: 0.94, pose: 'stand', z: 8 },
      { id: 'lea', x: 52, y: 2, scale: 0.92, pose: 'stand', z: 7 },
      { id: 'iezen', x: 80, y: 2, scale: 0.94, pose: 'stand', z: 6 },
    ],
    lines: [
      {
        speaker: null,
        text: 'Ten minutes later, you Mist into Linnet Academy’s main hallway and show Lea to Locker 308—right where Iezen Kushinatura is waiting.',
      },
      {
        speaker: 'iezen',
        text: '“Well, well. So THIS is the famous Normal-Land thousand-scorer. Funny—Torrence forgot to mention he was playing tour guide.”',
      },
      {
        speaker: 'lea',
        mood: 'nervous',
        text: '“Uh… hi? I’m Lea—wait, why are tiny raindrops falling indoors over our lockers?!”',
      },
      {
        speaker: 'iezen',
        text: '“That’s my Rain power, newbie. And just so you know, Torrence is polite to everyone—don’t get the wrong idea.”',
      },
      {
        speaker: 'torrence',
        showIf: { minRomance: 1 },
        text: '“Iezen, come on—half the hallway is watching! Don’t start a fight on Lea’s first morning!”',
      },
      {
        speaker: 'torrence',
        showIf: { maxRomance: 0 },
        text: '“Iezen, seriously—she just arrived in Nature yesterday! Drop the rivalry and let us get to class!”',
      },
    ],
    choices: [
      {
        label: 'Stand up for Lea: “Knock it off, Iezen. Lea didn’t do anything to you—let’s go to class, Lea.”',
        major: true,
        confidence: 8,
        love: { lea: 8, iezen: -4 },
        boyLove: { lea: 9, iezen: -3 },
        setFlags: { tor_defended_lea_hall: true },
        next: 'pov_torrence_ch2_synergy_crisis',
      },
      {
        label: 'Speak quietly to Iezen: “Hey—don’t do this in front of everyone. Talk to me after class, okay?”',
        major: true,
        confidence: 7,
        love: { iezen: 9, lea: 3 },
        boyLove: { iezen: 9, lea: 3 },
        setFlags: { tor_reached_iezen_hall: true },
        next: 'pov_torrence_ch2_synergy_crisis',
      },
      {
        label: 'Break the tension with a grin: “Save the elemental showdown for Synergy Gym—the bell’s about to ring!”',
        confidence: 5,
        love: { lea: 4, iezen: 4 },
        setFlags: { tor_defused_hall: true },
        next: 'pov_torrence_ch2_synergy_crisis',
      },
    ],
  },

  pov_torrence_ch2_synergy_crisis: {
    chapter: 2,
    pov: 'torrence',
    powerState: 'gust',
    bg: 'assets/bg_synergy_gym.png',
    locationLabel: 'CH 2 — SYNERGY GYM: LEA’S TIDAL SURGE',
    fx: 'bubbles',
    sfx: 'rumble',
    mood: 'surprised',
    stage: [
      { id: 'torrence', x: 24, y: 2, scale: 0.94, pose: 'stand', z: 8 },
      { id: 'lea', x: 52, y: 2, scale: 0.92, pose: 'stand', z: 7 },
      { id: 'birkz', x: 80, y: 2, scale: 0.94, pose: 'stand', z: 6 },
    ],
    lines: [
      {
        speaker: null,
        text: 'Two periods later in Synergy Gym, Lea is paired with Birkz Boston to test her Bubble power—when her power suddenly erupts into a giant, out-of-control wave of water!',
      },
      {
        speaker: 'lea',
        mood: 'nervous',
        text: '“Birkz, I don’t know what’s happening!! My bubbles just turned into a giant wave—I can’t shut it off!!”',
      },
      {
        speaker: 'birkz',
        text: '“I’m holding the wave down with my Gravity—Torrence, CATCH LEA before she collapses from energy drain!!”',
      },
      {
        speaker: 'torrence',
        text: '“I’ve got her!! Whoa—when my Wind touched her water, they didn’t clash… they amplified each other! Let’s get her to the infirmary!”',
      },
    ],
    next: 'pov_torrence_ch2_infirmary',
  },

  pov_torrence_ch2_infirmary: {
    chapter: 2,
    pov: 'torrence',
    powerState: 'steady',
    bg: 'assets/bg_infirmary.png',
    locationLabel: 'CH 2 — LINNET INFIRMARY: CHECKING ON LEA',
    fx: 'sparkle',
    mood: 'nervous',
    stage: [
      { id: 'torrence', x: 24, y: 2, scale: 0.94, pose: 'stand', z: 8 },
      { id: 'lea', x: 52, y: 8, scale: 0.90, pose: 'sit', z: 7 },
      { id: 'birkz', x: 80, y: 2, scale: 0.94, pose: 'stand', z: 6 },
    ],
    lines: [
      {
        speaker: null,
        text: 'After Doctor Leazi heals Lea in the infirmary, you stop by to check on her—and find Birkz already sitting beside her cot.',
      },
      {
        speaker: 'lea',
        mood: 'happy',
        text: '“Torrence! Doctor Leazi just told me I unlocked a SECOND power—Tidal water! That’s why I accidentally flooded half the gym!”',
      },
      {
        speaker: 'birkz',
        text: '“Good catch out there, Torrence. Don’t worry—she’s doing fine now, I brought her some warm cocoa.”',
      },
      {
        speaker: 'torrence',
        text: '“Glad you’re okay, Lea! Wait—Tidal means you’re in the same power group as my Wind. We’re going to be training partners in Tidal Studies!”',
      },
    ],
    choices: [
      {
        label: 'Smile warmly at Lea: “Want me to help you practice controlling Tidal after lunch so you don’t flood another gym?”',
        confidence: 7,
        love: { lea: 8, birkz: 3 },
        boyLove: { lea: 8, birkz: 3 },
        setFlags: { tor_ch2_praised_lea: true },
        next: 'pov_torrence_ch3_tidal_study',
      },
      {
        label: 'Nod to Birkz: “Nice teamwork holding that wave back, Birkz. Let’s both keep an eye out for her.”',
        confidence: 7,
        love: { birkz: 6, lea: 4 },
        boyLove: { birkz: 6, lea: 4 },
        setFlags: { tor_ch2_respected_birkz: true },
        next: 'pov_torrence_ch3_tidal_study',
      },
      {
        label: '♥ Softly brush a damp strand of hair off Lea’s forehead: “You really scared me out there, Lea. Don’t pass out on me again.”',
        minRomance: 5,
        mood: 'in_love',
        confidence: 7,
        love: { lea: 11, birkz: -2 },
        boyLove: { lea: 11 },
        setRel: { lea: 'big_crush' },
        setFlags: { tor_ch2_tender_lea: true },
        next: 'pov_torrence_ch3_tidal_study',
      },
    ],
  },

  // =========================================================================
  // CHAPTER 3: TIDAL PRACTICE & THE VOICE RETURNS
  // =========================================================================
  pov_torrence_ch3_tidal_study: {
    chapter: 3,
    pov: 'torrence',
    powerState: 'calm',
    bg: 'assets/scene_pov_torrence_tidal.png',
    locationLabel: 'CH 3 — NEXT DAY: WIND & WATER PRACTICE',
    fx: 'bubbles',
    sfx: 'sparkle',
    mood: 'happy',
    stage: [],
    lines: [
      {
        speaker: null,
        text: 'The next afternoon, you and Lea practice combining your Wind and her Tidal water in a quiet courtyard chamber.',
      },
      {
        speaker: 'lea',
        mood: 'happy',
        text: '“Whoa, look at that!! When your Wind spins around my water, it stays completely steady—like a floating crystal ring!”',
      },
      {
        speaker: 'torrence',
        text: '“You’re a natural at this! Wait—HOLD ON! Why did the water just turn smoky gray?!”',
      },
      {
        speaker: null,
        text: 'A crackle of static echoes right out of the gray mist—the exact same frightened boy’s voice from midnight: “…Lea?!”',
      },
      {
        speaker: 'lea',
        mood: 'surprised',
        text: '“Did you just hear that?! A little boy’s voice just called my NAME out of thin air—and my Opal pendant went ice-cold!”',
      },
      {
        speaker: 'torrence',
        text: '“Lea… I’ve been hearing that exact same voice carried on the wind from the Normal Land border for three nights. I didn’t know who it was—until he just called YOUR name!”',
      },
    ],
    choices: [
      {
        label: 'Promise to help right away: “Whoever that kid is, he’s trapped near the Normal Land border. I’ll help you find him, Lea.”',
        major: true,
        confidence: 8,
        love: { lea: 10 },
        boyLove: { lea: 10 },
        setFlags: { tor_told_lea_whispers: true },
        next: 'pov_torrence_ch3_woods_jealousy',
      },
      {
        label: 'Offer to scout first: “Don’t panic yet—let me follow the wind-trail into the woods after school and see where it leads.”',
        major: true,
        confidence: 6,
        love: { lea: 5 },
        setFlags: { tor_hid_whispers_lea: true },
        next: 'pov_torrence_ch3_woods_jealousy',
      },
    ],
  },

  pov_torrence_ch3_woods_jealousy: {
    chapter: 3,
    pov: 'torrence',
    powerState: 'gust',
    bg: 'assets/bg_purple_woods.png',
    locationLabel: 'CH 3 — AFTER SCHOOL IN THE PURPLE WOODS',
    fx: 'sunlight',
    mood: 'surprised',
    stage: [
      { id: 'torrence', x: 20, y: 2, scale: 0.94, pose: 'stand', z: 8 },
      { id: 'birkz', x: 56, y: 2, scale: 0.93, pose: 'stand', z: 7 },
      { id: 'lea', x: 78, y: 2, scale: 0.92, pose: 'stand', z: 6 },
    ],
    lines: [
      {
        speaker: null,
        text: 'After school, you follow the smoky border wind into the purple woods—and accidentally walk right into a clearing where Birkz is giving Lea a handmade purple-petal necklace.',
      },
      {
        speaker: 'lea',
        mood: 'happy',
        text: '“Birkz, this purple-petal necklace is the nicest gift anyone’s ever made me!”',
      },
      {
        speaker: 'birkz',
        text: '“Just wanted you to have a quiet spot away from all the school stress—WHOA, where did that wind gust come from?!”',
      },
      {
        speaker: 'torrence',
        showIf: { minRomance: 1 },
        text: '“Uh—my bad! My Wind got away from me for a second—didn’t mean to crash your hangout!”',
      },
      {
        speaker: 'torrence',
        showIf: { maxRomance: 0 },
        text: '“Sorry! My Wind led me straight to this clearing while I was tracking that border breeze—didn’t know you two were here!”',
      },
    ],
    choices: [
      {
        label: 'Explain calmly: “I’m not spying—my Wind tracked a smoky border current straight into these woods.”',
        confidence: 7,
        love: { lea: 5, birkz: 5 },
        boyLove: { lea: 5, birkz: 5 },
        setFlags: { tor_woods_cool: true },
        next: 'pov_torrence_ch4_rain_truth',
      },
      {
        label: 'Give them space: “I’ll leave you two alone and keep following the wind-trail up the ridge.”',
        confidence: 6,
        love: { birkz: 4 },
        setFlags: { tor_woods_solo: true },
        next: 'pov_torrence_ch4_rain_truth',
      },
      {
        label: '♥ Catch Lea’s eye with a grin: “Looks like I’m interrupting—save a walk for me tomorrow, Lea?”',
        minRomance: 6,
        mood: 'in_love',
        confidence: 8,
        love: { lea: 9, birkz: -3 },
        boyLove: { lea: 9 },
        setFlags: { tor_woods_bold: true },
        next: 'pov_torrence_ch4_rain_truth',
      },
    ],
  },

  // =========================================================================
  // CHAPTER 4: THE BORDER RIDGE & TALKING HONESTLY WITH IEZEN
  // =========================================================================
  pov_torrence_ch4_rain_truth: {
    chapter: 4,
    pov: 'torrence',
    powerState: 'flustered',
    bg: 'assets/bg_woods_spot.png',
    locationLabel: 'CH 4 — RAIN ON THE BORDER RIDGE',
    fx: 'rain',
    sfx: 'rumble',
    mood: 'stressed',
    stage: [
      { id: 'torrence', x: 34, y: 2, scale: 0.95, pose: 'stand', z: 8 },
      { id: 'iezen', x: 70, y: 2, scale: 0.93, pose: 'stand', z: 7 },
    ],
    lines: [
      {
        speaker: null,
        text: 'Later that evening, you hike up to the Normal Land border in the pouring rain and find a scorched metal canister blowing gray smoke into Nature—when footsteps splash up behind you.',
      },
      {
        speaker: 'iezen',
        text: '“So THIS is where you keep sneaking off to after school?”',
      },
      {
        speaker: 'torrence',
        text: '“Iezen?! What are you doing out at the border in the middle of a storm?!”',
      },
      {
        speaker: 'iezen',
        showIf: { minRomance: 1 },
        text: '“I followed your Wind. Look, Torrence… I’m tired of acting tough and pretending I don’t care. You’ve been avoiding me for months, and now you’re always with Lea. Just tell me honestly—where do we stand?”',
      },
      {
        speaker: 'iezen',
        showIf: { maxRomance: 0 },
        text: '“I followed your Wind! You’ve been sneaking out to the border every night—what is that smoking metal canister, Torrence?”',
      },
    ],
    choices: [
      {
        label: 'Be honest and kind: “You matter to me as a friend, Iezen—and right now I’m focused on helping Lea with this border danger.”',
        major: true,
        confidence: 8,
        love: { lea: 8, iezen: 4 },
        boyLove: { lea: 8, iezen: 3 },
        setFlags: { tor_route_lea: true },
        next: 'pov_torrence_ch5_bloom_trap',
      },
      {
        label: 'Open up to Iezen: “I wasn’t avoiding you—I’ve been freaked out by these Techie smoke canisters. And you’re the only one who actually came looking for me.”',
        major: true,
        confidence: 8,
        love: { iezen: 12 },
        boyLove: { iezen: 12 },
        setRel: { iezen: 'crush' },
        setBoyRel: { iezen: 'crush' },
        setFlags: { tor_route_iezen: true },
        next: 'pov_torrence_ch5_bloom_trap',
      },
      {
        label: 'Point to the canister: “There’s something way bigger than school drama happening here, Iezen. Help me track who planted this.”',
        confidence: 7,
        love: { iezen: 5 },
        setFlags: { tor_route_mission: true },
        next: 'pov_torrence_ch5_bloom_trap',
      },
    ],
  },

  // =========================================================================
  // CHAPTER 5: BLOOM PLAZA FOUNTAIN & THE SPY ON THE ROOF
  // =========================================================================
  pov_torrence_ch5_bloom_trap: {
    chapter: 5,
    pov: 'torrence',
    powerState: 'gust',
    bg: 'assets/scene_ch5_fountain_confession.png',
    locationLabel: 'CH 5 — BLOOM PLAZA: TROUBLE AT THE FOUNTAIN',
    fx: 'sparkle',
    mood: 'surprised',
    stage: [],
    lines: [
      {
        speaker: null,
        text: 'The next afternoon, you meet Lea by the crystal fountain in Bloom Plaza to tell her what you found at the border—when your Wind suddenly warns you of someone watching from the balcony above.',
      },
      {
        speaker: 'lea',
        mood: 'nervous',
        text: '“Torrence?! Why did you just pull me behind the fountain—what’s wrong?!”',
      },
      {
        speaker: 'torrence',
        text: '“Look up—a hooded spy on the tea-shop balcony was aiming a metal lens straight at your Opal pendant! Watch this—GUST!”',
      },
      {
        speaker: null,
        text: 'Your Wind knocks the metal lens out of the spy’s hand, and they Mist away in a puff of gray smoke!',
      },
      {
        speaker: 'lea',
        mood: 'surprised',
        text: '“Somebody was literally spying on us in Bloom Plaza… thank you for protecting me, Torrence!”',
      },
    ],
    choices: [
      {
        label: 'Hold her hand steady: “Whatever the Techies want with you, Lea, they have to get past my Wind first.”',
        confidence: 8,
        love: { lea: 10 },
        boyLove: { lea: 10 },
        setFlags: { tor_ch5_protector: true },
        next: 'pov_torrence_ch5_fountain_heart',
      },
      {
        label: '♥ Tell her how you really feel: “I’m done hiding it, Lea—you’re all I think about, and I’m not letting anything happen to you.”',
        minRomance: 5,
        major: true,
        mood: 'in_love',
        confidence: 9,
        love: { lea: 14 },
        boyLove: { lea: 14 },
        setRel: { lea: 'dating' },
        setBoyRel: { lea: 'dating' },
        setFlags: { tor_ch5_confessed_lea: true },
        next: 'pov_torrence_ch5_fountain_heart',
      },
      {
        label: '♥ Catch her chin by the fountain and kiss her breathlessly!',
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
        setFlags: { tor_ch5_kissed_lea: true },
        next: 'pov_torrence_ch5_fountain_heart',
      },
    ],
  },

  pov_torrence_ch5_fountain_heart: {
    chapter: 5,
    pov: 'torrence',
    powerState: 'calm',
    bg: 'assets/bg_bloom_plaza.png',
    locationLabel: 'CH 5 — EMERGENCY CALL FROM FRIENDS',
    fx: 'sparkle',
    mood: 'happy',
    stage: [
      { id: 'torrence', x: 34, y: 2, scale: 0.95, pose: 'stand', z: 8 },
      { id: 'lea', x: 68, y: 2, scale: 0.93, pose: 'stand', z: 7 },
    ],
    lines: [
      {
        speaker: 'lea',
        showIf: { flag: 'tor_ch5_kissed_lea' },
        mood: 'in_love',
        text: '“Okay… definitely the best protector in Nature.”',
      },
      {
        speaker: 'lea',
        showIf: { flag: 'tor_ch5_confessed_lea' },
        mood: 'in_love',
        text: '“Good—because my hair has been giving away my feelings since day one, Torrence!”',
      },
      {
        speaker: 'lea',
        showIf: { flag: 'tor_ch5_protector' },
        mood: 'happy',
        text: '“I’m so glad you’re on my side, Torrence. Wait—our Crystal Birds are both chiming!”',
      },
      {
        speaker: 'torrence',
        text: '“It’s Birkz, Weliem, and Ylera! They found out who the Techies took—they want us to meet in the purple woods right now!”',
      },
    ],
    next: 'pov_torrence_ch6_team_jezzy',
  },

  // =========================================================================
  // CHAPTER 6: TEAM JEZZY FINALE
  // =========================================================================
  pov_torrence_ch6_team_jezzy: {
    chapter: 6,
    pov: 'torrence',
    powerState: 'gust',
    bg: 'assets/scene_ch6_team_jezzy.png',
    locationLabel: 'CH 6 — TEAM JEZZY: THE RESCUE PLAN',
    fx: 'mist',
    sfx: 'fanfare',
    mood: 'surprised',
    stage: [],
    lines: [
      {
        speaker: null,
        text: 'At sunset in the purple woods, the whole group gathers—Lea, Ylera, Birkz, Weliem, and Iezen—and everything finally clicks together.',
      },
      {
        speaker: 'lea',
        mood: 'sad',
        text: '“Everyone… I just found out I have a little brother named Jezzy. The Techies kidnapped him across the Normal Land border, and that’s why I need your help.”',
      },
      {
        speaker: 'torrence',
        text: '“Wait—JEZZY?! That’s the voice I’ve been hearing through the border wind all week! He’s alive, Lea—and my Wind can trace him straight back to where they’re holding him!”',
      },
      {
        speaker: 'weliem',
        text: '“Then we finally have a real lead. We move together at first light.”',
      },
    ],
    choices: [
      {
        label: 'Take Lea’s hand: “Your brother is coming home, Lea—I promise on my Wind.”',
        major: true,
        confidence: 10,
        love: { lea: 12 },
        boyLove: { lea: 12 },
        next: 'pov_torrence_ch6_finale_lea',
      },
      {
        label: 'Turn to Iezen: “Wind and Rain together—are you coming with us, Iezen? I want you beside me.”',
        major: true,
        confidence: 10,
        love: { iezen: 14 },
        boyLove: { iezen: 14 },
        next: 'pov_torrence_ch6_finale_iezen',
      },
      {
        label: 'Bump fists with Birkz and Weliem: “No more secrets or rivalries—we bring Jezzy home as one team.”',
        major: true,
        confidence: 10,
        love: { birkz: 10, weliem: 10, ylera: 8 },
        next: 'pov_torrence_ch6_finale_team',
      },
    ],
  },

  pov_torrence_ch6_finale_lea: {
    chapter: 6,
    pov: 'torrence',
    powerState: 'calm',
    bg: 'assets/scene_ch6_torrence_promise.png',
    locationLabel: 'CH 6 — FINALE: WIND BESIDE THE OPAL',
    fx: 'sparkle',
    sfx: 'fanfare',
    mood: 'happy',
    stage: [],
    lines: [
      {
        speaker: 'lea',
        mood: 'happy',
        text: '“I’m so glad I met you that first morning in the snow, Torrence. Let’s go bring Jezzy home!”',
      },
      {
        speaker: 'torrence',
        text: '“My Wind isn’t something I’m hiding anymore—it’s our compass straight to your brother.”',
      },
      {
        speaker: null,
        text: '✦ TORRENCE’S POV COMPLETE — “THE BOY WHO HEARD THE WIND” ✦ Try another POV to see their side of the story!',
      },
    ],
    choices: [
      { label: '↩ Return to Start Screen to play another POV', action: 'go_home' },
      { label: '↻ Replay Torrence’s POV from Chapter 1', next: 'pov_torrence_start' },
    ],
  },

  pov_torrence_ch6_finale_iezen: {
    chapter: 6,
    pov: 'torrence',
    powerState: 'steady',
    bg: 'assets/scene_pov_torrence_iezen.png',
    locationLabel: 'CH 6 — FINALE: STORM & GALE',
    fx: 'rain',
    sfx: 'fanfare',
    mood: 'happy',
    stage: [],
    lines: [
      {
        speaker: 'iezen',
        text: '“You finally asked, Ioe. Wind and Rain together—try keeping up!”',
      },
      {
        speaker: 'torrence',
        text: '“No more running or pretending. Let’s go clear that border smoke together!”',
      },
      {
        speaker: null,
        text: '✦ TORRENCE’S POV COMPLETE — “STORM & GALE ROUTE” ✦ Try another POV to uncover every secret!',
      },
    ],
    choices: [
      { label: '↩ Return to Start Screen to play another POV', action: 'go_home' },
      { label: '↻ Replay Torrence’s POV from Chapter 1', next: 'pov_torrence_start' },
    ],
  },

  pov_torrence_ch6_finale_team: {
    chapter: 6,
    pov: 'torrence',
    powerState: 'gust',
    bg: 'assets/scene_ch6_team_jezzy.png',
    locationLabel: 'CH 6 — FINALE: UNBROKEN SQUAD',
    fx: 'sparkle',
    sfx: 'fanfare',
    mood: 'happy',
    stage: [],
    lines: [
      {
        speaker: 'birkz',
        text: '“Guess we’re officially on the same side, Ioe.”',
      },
      {
        speaker: 'torrence',
        text: '“Wind, Gravity, Shadows, Mist, Rain, and the Opal—the Techies have no idea what’s coming.”',
      },
      {
        speaker: null,
        text: '✦ TORRENCE’S POV COMPLETE — “UNBROKEN SQUAD ROUTE” ✦ Try another POV to uncover every secret!',
      },
    ],
    choices: [
      { label: '↩ Return to Start Screen to play another POV', action: 'go_home' },
      { label: '↻ Replay Torrence’s POV from Chapter 1', next: 'pov_torrence_start' },
    ],
  },
});
