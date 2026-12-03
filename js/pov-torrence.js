// Torrence Ioe — Full Multi-Chapter POV Storyline (Chapters 1–6)
// "The Wind Beside the Opal" — 26 interconnected nodes with turn-by-turn dialogue & branching romance!

Object.assign(window.STORY_CH1, {
  // =========================================================================
  // CHAPTER 1: THE NIGHT BEFORE LINNET
  // =========================================================================
  pov_torrence_start: {
    chapter: 1,
    pov: 'torrence',
    powerState: 'calm',
    bg: 'assets/bg_mist_snow_house.png',
    locationLabel: 'CHAPTER 1 — IOES’ MIST-AND-SNOW HOUSE (EVE OF LINNET)',
    fx: 'snow',
    mood: 'relaxed',
    stage: [
      { id: 'torrence', x: 26, y: 2, scale: 0.95, pose: 'stand', z: 8 },
      { id: 'ylera', x: 54, y: 4, scale: 0.90, pose: 'stand', z: 7 },
      { id: 'niesea', x: 80, y: 2, scale: 0.94, pose: 'stand', z: 6 },
    ],
    lines: [
      {
        speaker: 'niesea',
        text: 'Soft snow drifts past the mist-glass windows while Mom sets down a tray of warm dimpleberry muffins. “Colper and Lezel’s daughter finally crossed over today—and you won’t believe what happened at Testing.”',
      },
      {
        speaker: 'ylera',
        text: 'Ylera practically levitates out of her chair, her silver-and-purple hair bouncing. “She scored a THOUSAND, Torrence! A literal THOUSAND! Her Hevenzen turned into an Opal!”',
      },
      {
        speaker: 'torrence',
        text: 'You blink, a stray curl of wind ruffling your silver-and-blue bangs. “Wait—a thousand? I thought my 809 was high.”',
      },
      {
        speaker: 'niesea',
        text: '“Eleven achievements and 809 is still remarkable, sweetheart,” Mom laughs warmly. “Her name is Lea Tersen. She’s Misting here tomorrow morning so you and Ylera can take her to Linnet.”',
      },
      {
        speaker: 'ylera',
        text: '“She’s already my best friend, I’m calling it now! And Tor—try not to act all cool and aloof when you meet her, okay?”',
      },
      {
        speaker: 'torrence',
        text: '“I don’t act aloof!” you protest, though a quiet curiosity settles in your chest. A girl who broke the Testing scale on day one… what on earth is she going to be like?',
      },
    ],
    next: 'pov_torrence_ch1_bird',
  },

  pov_torrence_ch1_bird: {
    chapter: 1,
    pov: 'torrence',
    powerState: 'steady',
    bg: 'assets/bg_mist_snow_house.png',
    locationLabel: 'CHAPTER 1 — IEZEN’S NONSTOP CRYSTAL BIRD',
    fx: 'snow',
    sfx: 'chime',
    mood: 'nervous',
    stage: [
      { id: 'torrence', x: 34, y: 2, scale: 0.95, pose: 'stand', z: 8 },
      { id: 'ylera', x: 70, y: 4, scale: 0.90, pose: 'stand', z: 7 },
    ],
    lines: [
      {
        speaker: 'torrence',
        text: 'Before you can even finish your muffin, the Crystal Bird in your pocket hoots—once, twice, three times in a row. All glowing rain-blue.',
      },
      {
        speaker: 'ylera',
        text: 'Ylera peeks over your shoulder and bursts out laughing. “Ooh, Iezen Kushinatura again! ‘Hi Torrence!! Ready for Linnet tomorrow?? Sit with me at lunch!!’ That’s five messages since dinner!”',
      },
      {
        speaker: 'torrence',
        text: 'You rub the back of your neck, sighing as a restless gust rattles the windowpane. “She’s nice, Ylera, really. It’s just… intense.”',
      },
      {
        speaker: 'ylera',
        text: '“You’re allowed to want someone who doesn’t treat you like a trophy, Tor,” Ylera says softly, nudging your shoulder. “So what are you gonna do?”',
      },
    ],
    choices: [
      {
        label: 'Reply politely to Iezen—“See you at Linnet tomorrow, Iezen.”',
        confidence: 4,
        love: { iezen: 5 },
        boyLove: { iezen: 5 },
        setFlags: { tor_kind_iezen: true },
        next: 'pov_torrence_ch1_balcony',
      },
      {
        label: 'Tuck the Bird away and sigh—“I just want someone real, Ylera.”',
        confidence: 5,
        love: { ylera: 5 },
        boyLove: { ylera: 5 },
        setFlags: { tor_wants_real: true },
        next: 'pov_torrence_ch1_balcony',
      },
      {
        label: 'Laugh it off—“Maybe the 1000-score newcomer will distract everyone from me!”',
        confidence: 4,
        love: { ylera: 4, torrence: 3 },
        setFlags: { tor_curious_lea: true },
        next: 'pov_torrence_ch1_balcony',
      },
    ],
  },

  pov_torrence_ch1_balcony: {
    chapter: 1,
    pov: 'torrence',
    powerState: 'calm',
    bg: 'assets/bg_mist_snow_house.png',
    locationLabel: 'CHAPTER 1 — QUIET WIND UNDER THE SNOW',
    fx: 'snow',
    mood: 'relaxed',
    stage: [
      { id: 'torrence', x: 50, y: 2, scale: 0.96, pose: 'stand', z: 8 },
    ],
    lines: [
      {
        speaker: 'torrence',
        text: 'Later that night, you step out onto the frost-rimmed balcony. Silver mist curls through the pine trees below, answering the quiet pulse of your Wind.',
      },
      {
        speaker: 'torrence',
        showIf: { flag: 'tor_kind_iezen' },
        text: 'You glance down at your Bird one last time. Iezen’s rain-blue light blinks once—a tiny happy sparkle. You don’t ever want to be cruel to someone who cares, even if your heart feels… unfinished.',
      },
      {
        speaker: 'torrence',
        showIf: { flag: 'tor_wants_real' },
        text: 'Everyone at Linnet sees the 809 score, the Wind Tidal, the easy grin. You tilt your face up to the falling snow, wishing for someone who sees past all of it—someone who makes the wind inside your chest go completely still.',
      },
      {
        speaker: 'torrence',
        showIf: { flag: 'tor_curious_lea' },
        text: 'You spin a tiny silver whirlwind between your palms, smiling to yourself. Lea Tersen. Tomorrow morning, you’re finally going to meet the girl who broke Nature’s scale.',
      },
      {
        speaker: 'torrence',
        text: 'You let the breeze scatter the snowflakes off the railing and head inside. Little do you know, tomorrow is about to turn your entire world upside down.',
      },
    ],
    next: 'pov_torrence_ch2_courtyard',
  },

  // =========================================================================
  // CHAPTER 2: MEETING LEA & FIRST DAY AT LINNET
  // =========================================================================
  pov_torrence_ch2_courtyard: {
    chapter: 2,
    pov: 'torrence',
    powerState: 'flustered',
    bg: 'assets/bg_mist_snow_house.png',
    locationLabel: 'CHAPTER 2 — MEETING LEA IN THE SNOW COURTYARD',
    fx: 'snow',
    mood: 'embarrassed',
    meet: ['lea'],
    stage: [
      { id: 'torrence', x: 32, y: 2, scale: 0.95, pose: 'stand', z: 8 },
      { id: 'lea', x: 70, y: 2, scale: 0.93, pose: 'stand', z: 7 },
    ],
    lines: [
      {
        speaker: 'torrence',
        text: 'The next morning, Ylera darts back inside for extra dimpleberry muffins—and the moment you step into the snow-swirled courtyard, you freeze. A girl with misty blue-gray eyes is standing by the archway, calling softly for Ylera.',
      },
      {
        speaker: 'torrence',
        text: 'You smooth down your silver-and-blue hair and walk over with an easy grin. “Hi. You must be Lea. I’m Torrence.”',
      },
      {
        speaker: 'lea',
        mood: 'embarrassed',
        text: '“Wow,” she blurts out—and right before your eyes, her entire head of hair flashes bright, unmistakable orange!',
      },
      {
        speaker: 'torrence',
        text: 'Your grin widens in genuine amazement. “Whoa! You can change the color of your hair?”',
      },
      {
        speaker: 'lea',
        mood: 'embarrassed',
        text: '“It does that based on my mood,” she explains quickly, tucking a glowing strand behind her ear.',
      },
      {
        speaker: 'torrence',
        text: 'You look straight into her misty blue-gray eyes, the words slipping out softer than you meant: “Still… wow.”',
      },
      {
        speaker: 'lea',
        mood: 'in_love',
        text: 'Instantly, her cheeks—and her entire head of hair—burst into brilliant pinkish-red! Your Wind surges wildly around your boots. Wait… pinkish-red?! She’s blushing because of YOU.',
      },
    ],
    choices: [
      {
        label: 'Look down politely so she doesn’t feel embarrassed',
        confidence: 5,
        love: { torrence: 6 },
        boyLove: { torrence: 6 },
        setRel: { torrence: 'friend' },
        setBoyRel: { torrence: 'crush' },
        setFlags: { tor_gentle_meet: true },
        next: 'pov_torrence_ch2_lockers',
      },
      {
        label: 'Flash a warm, teasing grin: “Pretty cool color, honestly.”',
        confidence: 6,
        love: { torrence: 7 },
        boyLove: { torrence: 5 },
        setRel: { torrence: 'friend' },
        setBoyRel: { torrence: 'crush' },
        setFlags: { tor_teased_meet: true },
        next: 'pov_torrence_ch2_lockers',
      },
    ],
  },

  pov_torrence_ch2_lockers: {
    chapter: 2,
    pov: 'torrence',
    powerState: 'steady',
    bg: 'assets/bg_linnet_hallway.png',
    locationLabel: 'CHAPTER 2 — LINNET HALLWAY (LOCKERS 307 & 308)',
    fx: 'sunlight',
    sfx: 'mist',
    mood: 'happy',
    meet: ['iezen'],
    stage: [
      { id: 'torrence', x: 26, y: 2, scale: 0.94, pose: 'stand', z: 8 },
      { id: 'lea', x: 54, y: 2, scale: 0.92, pose: 'stand', z: 7 },
      { id: 'iezen', x: 82, y: 2, scale: 0.92, pose: 'stand', z: 6 },
    ],
    lines: [
      {
        speaker: 'torrence',
        text: 'After Misting to Linnet’s soaring sky-spiked halls, you walk Lea to her locker—and can’t help grinning when you see the silver brass numbers. “No way. You’re 308? I’m literally 307—right next to you.”',
      },
      {
        speaker: 'lea',
        mood: 'happy',
        text: 'Lea’s hair shimmers happy sky-blue as she opens her locker. “At least I won’t get lost between classes now!”',
      },
      {
        speaker: 'iezen',
        text: '“TORRENCE!!” A sudden damp breeze cuts down the corridor. Iezen hurries over, waving frantically at you—until her eyes lock onto Lea standing an inch from your shoulder, and her smile turns into a laser glare.',
      },
      {
        speaker: 'torrence',
        text: 'You feel the air cool with tiny drops of rain mist. Iezen’s eyes narrow at Lea’s locker, then flick back to you expectantly.',
      },
      {
        speaker: 'lea',
        mood: 'nervous',
        text: 'Lea’s hair flickers nervous neon-yellow. “Um… friend of yours?” she whispers.',
      },
    ],
    choices: [
      {
        label: 'Step casually beside Lea and steer her gently away from Iezen’s glare',
        confidence: 5,
        love: { torrence: 6, iezen: -2 },
        boyLove: { torrence: 6 },
        setFlags: { tor_shielded_lea: true },
        next: 'pov_torrence_ch2_synergy_news',
      },
      {
        label: 'Give Iezen a polite nod—“Hey Iezen, just showing Lea around!”',
        confidence: 4,
        love: { iezen: 5, torrence: 2 },
        boyLove: { iezen: 4 },
        setFlags: { tor_polite_iezen: true },
        next: 'pov_torrence_ch2_synergy_news',
      },
    ],
  },

  pov_torrence_ch2_synergy_news: {
    chapter: 2,
    pov: 'torrence',
    powerState: 'gust',
    bg: 'assets/bg_synergy_gym.png',
    locationLabel: 'CHAPTER 2 — ALARM IN SYNERGY LAB!',
    fx: 'none',
    sfx: 'rumble',
    mood: 'stressed',
    meet: ['birkz', 'coach_semenaia'],
    stage: [
      { id: 'torrence', x: 30, y: 2, scale: 0.95, pose: 'stand', z: 8 },
      { id: 'coach_semenaia', x: 70, y: 2, scale: 0.96, pose: 'stand', z: 7 },
    ],
    lines: [
      {
        speaker: 'torrence',
        text: 'Two periods later, word sweeps down the hallway like wildfire: something huge happened in Synergy Lab. Your stomach drops the second you hear Lea’s name.',
      },
      {
        speaker: 'torrence',
        text: 'You sprint to the gym doors, Wind whipping papers off the wall. “Coach Semenaia! Where’s Lea? Is she okay?!”',
      },
      {
        speaker: 'coach_semenaia',
        text: 'Coach Semenaia’s expression is grave but steady. “She created a colossal Gravity-Bubble with Birkz—incredible power, but she over-drained herself completely. Birkz already rushed her to the Infirmary.”',
      },
      {
        speaker: 'torrence',
        text: '“Five energy bottles?!” you overhear a student whisper, and cold fear knots in your chest. Five bottles means she was dangerously close to empty.',
      },
      {
        speaker: 'torrence',
        text: 'You don’t even wait for the bell. Summoning a fierce tailwind at your heels, you race straight toward the Linnet Infirmary.',
      },
    ],
    next: 'pov_torrence_ch2_infirmary',
  },

  pov_torrence_ch2_infirmary: {
    chapter: 2,
    pov: 'torrence',
    powerState: 'gust',
    bg: 'assets/bg_infirmary.png',
    locationLabel: 'CHAPTER 2 — LINNET INFIRMARY (RIVAL HANDS)',
    fx: 'none',
    mood: 'nervous',
    meet: ['doctor_leazi'],
    stage: [
      { id: 'torrence', x: 20, y: 2, scale: 0.93, pose: 'stand', z: 8 },
      { id: 'lea', x: 48, y: 2, scale: 0.90, pose: 'sit', z: 7 },
      { id: 'birkz', x: 72, y: 2, scale: 0.93, pose: 'stand', z: 8 },
      { id: 'doctor_leazi', x: 88, y: 2, scale: 0.90, pose: 'stand', z: 6 },
    ],
    lines: [
      {
        speaker: 'doctor_leazi',
        text: 'When you burst into the Infirmary, five empty energy bottles line the counter. Doctor Leazi exhales in relief. “She’s waking up now. Give her space—and no more massive bubbles today!”',
      },
      {
        speaker: 'birkz',
        text: 'Birkz is already perched on the right side of Lea’s bed, clutching her hand with wide, worried eyes. “Lea! You’re awake—you scared me half to death!”',
      },
      {
        speaker: 'torrence',
        text: 'Without thinking, you cross to the left side of her bed and catch her other hand. Your fingers are freezing; hers are finally warming back up. “Hey… don’t ever do that to us again, okay?”',
      },
      {
        speaker: 'lea',
        mood: 'embarrassed',
        text: 'Lea blinks up at both of you—one hand in Birkz’s, the other in yours—and her hair immediately flares bright rose-pink.',
      },
      {
        speaker: 'birkz',
        text: 'Across the pillow, Birkz’s eyes flick to your hand wrapped around Lea’s—then up to your face. For half a heartbeat, your best friend looks like your biggest rival.',
      },
    ],
    choices: [
      {
        label: 'Keep holding Lea’s hand gently—“I’m right here until you feel 100%.”',
        confidence: 6,
        love: { torrence: 7 },
        boyLove: { torrence: 8 },
        setFlags: { tor_held_infirmary: true },
        next: 'pov_torrence_ch2_hallway_talk',
      },
      {
        label: 'Flash a crooked grin at Birkz—“Guess it takes two of us to keep her grounded.”',
        confidence: 5,
        love: { torrence: 5, birkz: 5 },
        boyLove: { torrence: 5, birkz: 5 },
        setFlags: { tor_joked_birkz: true },
        next: 'pov_torrence_ch2_hallway_talk',
      },
    ],
  },

  pov_torrence_ch2_hallway_talk: {
    chapter: 2,
    pov: 'torrence',
    powerState: 'steady',
    bg: 'assets/bg_linnet_hallway.png',
    locationLabel: 'CHAPTER 2 — OUTSIDE THE INFIRMARY',
    fx: 'sunlight',
    mood: 'relaxed',
    stage: [
      { id: 'torrence', x: 34, y: 2, scale: 0.95, pose: 'stand', z: 8 },
      { id: 'birkz', x: 70, y: 2, scale: 0.94, pose: 'stand', z: 7 },
    ],
    lines: [
      {
        speaker: 'birkz',
        text: 'Once Doctor Leazi shoos you both into the hall so Lea can rest, Birkz scuffs his boot against the tile. A couple of stray pebbles float lazily around his ankles—his Gravity always acts up when he’s flustered.',
      },
      {
        speaker: 'birkz',
        text: '“So… Lea Tersen, huh?” Birkz tries to sound casual and fails completely. “She’s pretty amazing.”',
      },
      {
        speaker: 'torrence',
        text: '“Yeah,” you admit quietly, watching the afternoon sunlight catch the swirling dust. “She really is.”',
      },
      {
        speaker: 'birkz',
        showIf: { flag: 'tor_held_infirmary' },
        text: 'Birkz eyes you sideways with a half-nervous, half-challenging smirk. “You didn’t let go of her hand for like five minutes, man.”',
      },
      {
        speaker: 'birkz',
        showIf: { flag: 'tor_joked_birkz' },
        text: 'Birkz bumps your shoulder, grinning despite the tension. “Best friends don’t fight dirty, deal?”',
      },
      {
        speaker: 'torrence',
        text: '“Deal,” you say, forcing a smile. Neither of you says the quiet part out loud—but you both know Lea just changed everything.',
      },
    ],
    next: 'pov_torrence_ch3_lunch',
  },

  // =========================================================================
  // CHAPTER 3: LUNCH, FLIRTING & TIDAL STUDY
  // =========================================================================
  pov_torrence_ch3_lunch: {
    chapter: 3,
    pov: 'torrence',
    powerState: 'steady',
    bg: 'assets/bg_lunchroom.png',
    locationLabel: 'CHAPTER 3 — LINNET LUNCHROOM',
    fx: 'sunlight',
    mood: 'happy',
    stage: [
      { id: 'ylera', x: 18, y: 4, scale: 0.88, pose: 'stand', z: 6 },
      { id: 'torrence', x: 40, y: 2, scale: 0.94, pose: 'stand', z: 8 },
      { id: 'lea', x: 62, y: 2, scale: 0.92, pose: 'stand', z: 8 },
      { id: 'birkz', x: 84, y: 2, scale: 0.92, pose: 'stand', z: 7 },
    ],
    lines: [
      {
        speaker: 'ylera',
        text: 'By lunchtime, Lea is back on her feet—and you made sure to save the seat right next to yours. Ylera beams as she slides a plate of dimpleberry muffins between you.',
      },
      {
        speaker: 'birkz',
        text: 'Birkz floats a berry through the air with Gravity and bounces it off his own nose, making Lea laugh so hard her hair turns sunny golden-blue.',
      },
      {
        speaker: 'torrence',
        text: 'You catch yourself staring at her smile and quickly send a gentle breeze to catch a napkin before it blows off her tray. “Careful—you’re still recovering, remember?”',
      },
      {
        speaker: 'lea',
        mood: 'in_love',
        text: 'When your fingers brush over the napkin, Lea’s cheeks warm and a soft rose-pink streak ripples through her hair. “Thanks, Torrence.”',
      },
      {
        speaker: 'ylera',
        text: 'Ylera kicks your shin under the table, mouthing *SO CUTE* with zero subtlety.',
      },
    ],
    choices: [
      {
        label: 'Lean in closer and whisper a private joke just for Lea',
        confidence: 6,
        love: { torrence: 7 },
        boyLove: { torrence: 7 },
        setFlags: { tor_lunch_flirt: true },
        next: 'pov_torrence_ch3_walk_tidal',
      },
      {
        label: 'Laugh and steal Ylera’s last muffin before she can embarrass you',
        confidence: 4,
        love: { torrence: 4, ylera: 5 },
        boyLove: { torrence: 4 },
        setFlags: { tor_lunch_tease: true },
        next: 'pov_torrence_ch3_walk_tidal',
      },
    ],
  },

  pov_torrence_ch3_walk_tidal: {
    chapter: 3,
    pov: 'torrence',
    powerState: 'flustered',
    bg: 'assets/scene_ch3_torrence_flirt.png',
    locationLabel: 'CHAPTER 3 — WALKING TO TIDAL STUDY',
    fx: 'sunlight',
    mood: 'in_love',
    stage: [],
    lines: [
      {
        speaker: 'torrence',
        text: 'When the lunch bell chimes, Iezen starts heading straight for you across the corridor—so you seize the moment and take Lea’s hand.',
      },
      {
        speaker: 'torrence',
        text: '“Come on, Lea—it’s Individual Power Studies! Tidal class with Professor Rockus—just the two of us.”',
      },
      {
        speaker: 'lea',
        mood: 'in_love',
        text: 'Her eyes widen as your fingers lace together, her hair blooming vivid pink-and-yellow. “Just the two of us?”',
      },
      {
        speaker: 'torrence',
        text: 'Your heart does a full flip in your chest. Her hand is warm and small in yours, and for the first time all week, your Wind feels completely weightless—like you could walk down this hallway forever.',
      },
    ],
    choices: [
      {
        label: 'Hold her hand all the way to Professor Rockus’s door, letting warm wind curl around you both',
        major: true,
        confidence: 7,
        love: { torrence: 9 },
        boyLove: { torrence: 9 },
        setRel: { torrence: 'crush' },
        setBoyRel: { torrence: 'big_crush' },
        setFlags: { tor_held_hand_long: true },
        next: 'pov_torrence_ch3_tidal_study',
      },
      {
        label: 'Brush your thumb gently over her knuckles and grin—“Gotta outrun the bell!”',
        confidence: 5,
        love: { torrence: 6 },
        boyLove: { torrence: 6 },
        setFlags: { tor_soft_touch: true },
        next: 'pov_torrence_ch3_tidal_study',
      },
    ],
  },

  pov_torrence_ch3_tidal_study: {
    chapter: 3,
    pov: 'torrence',
    powerState: 'gust',
    bg: 'assets/bg_elemental_chamber.png',
    locationLabel: 'CHAPTER 3 — TIDAL POWER STUDY (WIND & WATER)',
    fx: 'sunlight',
    mood: 'happy',
    meet: ['prof_rockus'],
    stage: [
      { id: 'torrence', x: 26, y: 2, scale: 0.94, pose: 'stand', z: 8 },
      { id: 'lea', x: 54, y: 2, scale: 0.92, pose: 'stand', z: 8 },
      { id: 'prof_rockus', x: 82, y: 2, scale: 0.95, pose: 'stand', z: 7 },
    ],
    lines: [
      {
        speaker: 'prof_rockus',
        text: 'Inside the sunlit Tidal chamber, Professor Rockus claps his hands. “Wind and Water—rare resonance! Torrence, guide Lea’s current. Let’s see how well you harmonize.”',
      },
      {
        speaker: 'torrence',
        text: '“Ready?” you ask softly, stepping close beside her. You lift your palms, summoning a smooth ribbon of silver-blue Wind.',
      },
      {
        speaker: 'lea',
        mood: 'happy',
        text: 'Lea raises her hands to meet yours—and translucent streams of Water rise effortlessly from the basin, twisting around your Wind in a glittering double helix!',
      },
      {
        speaker: 'prof_rockus',
        text: '“Magnificent!” Professor Rockus beams. “Hardly a ripple out of place—it’s as if your powers were made to move together!”',
      },
      {
        speaker: 'torrence',
        showIf: { flag: 'tor_held_hand_long' },
        text: 'When the spiral settles into sparkling mist, your shoulders are still pressed together—and neither of you steps back. Lea glances up at you, breathless, her hair glowing soft rose.',
      },
      {
        speaker: 'torrence',
        showIf: { flag: 'tor_soft_touch' },
        text: 'You both laugh as cool mist rains over your sleeves. “Not bad for your first Tidal class, 1000,” you tease—and her answering smile hits you right in the heart.',
      },
    ],
    next: 'pov_torrence_ch3_woods_jealousy',
  },

  pov_torrence_ch3_woods_jealousy: {
    chapter: 3,
    pov: 'torrence',
    powerState: 'gust',
    bg: 'assets/bg_purple_woods.png',
    locationLabel: 'CHAPTER 3 — AFTER SCHOOL BY THE PURPLE WOODS',
    fx: 'mist',
    mood: 'sad',
    stage: [
      { id: 'torrence', x: 22, y: 2, scale: 0.94, pose: 'stand', z: 8 },
      { id: 'lea', x: 64, y: 2, scale: 0.88, pose: 'stand', z: 6 },
      { id: 'birkz', x: 82, y: 2, scale: 0.90, pose: 'stand', z: 6 },
    ],
    lines: [
      {
        speaker: 'torrence',
        text: 'After school, you jog out to the edge of the Linnet grounds hoping to catch Lea before she Mists home—and stop dead in your tracks.',
      },
      {
        speaker: 'birkz',
        text: 'Ahead by the purple-flowered woods, Birkz is walking right beside Lea, making her laugh as he holds out a delicate purple-petal necklace.',
      },
      {
        speaker: 'lea',
        mood: 'happy',
        text: 'Lea clasps it around her neck, beaming up at him with a warm, bright smile.',
      },
      {
        speaker: 'torrence',
        text: 'A sharp, cold gust snaps out of nowhere, scattering purple petals across your boots. Your chest tightens with a sting you didn’t know you were capable of feeling.',
      },
      {
        speaker: 'torrence',
        text: 'Birkz is your best friend. You shouldn’t feel this jealous. You turn away before either of them sees you—and Mist straight home.',
      },
    ],
    next: 'pov_torrence_ch4_evening',
  },

  // =========================================================================
  // CHAPTER 4: EVENING AT MIST-AND-SNOW HOUSE — HEART DIRECTION
  // =========================================================================
  pov_torrence_ch4_evening: {
    chapter: 4,
    pov: 'torrence',
    powerState: 'flustered',
    bg: 'assets/bg_mist_snow_house.png',
    locationLabel: 'CHAPTER 4 — EVENING TALK WITH YLERA',
    fx: 'snow',
    mood: 'nervous',
    stage: [
      { id: 'torrence', x: 34, y: 2, scale: 0.95, pose: 'stand', z: 8 },
      { id: 'ylera', x: 70, y: 4, scale: 0.90, pose: 'stand', z: 7 },
    ],
    lines: [
      {
        speaker: 'ylera',
        text: 'That evening, Ylera drops onto the sofa across from you with two mugs of cocoa and narrows her violet eyes. “Okay, spill. Your Wind has been knocking over lamps since you got home.”',
      },
      {
        speaker: 'torrence',
        text: '“It has not,” you mutter—right as a stray breeze blows a stack of napkins off the coffee table.',
      },
      {
        speaker: 'ylera',
        text: 'Ylera raises an eyebrow. “It’s Lea, isn’t it? Wait—or is it because Birkz walked her to the woods? OR is it Iezen texting you again?”',
      },
      {
        speaker: 'torrence',
        text: 'You stare into your cocoa, your heart racing. For the first time, you can’t just laugh it off or dodge the question. Who is your heart actually pulling toward?',
      },
    ],
    choices: [
      {
        label: '♥ Admit it—“I’m falling hard for Lea. Nobody else even comes close.”',
        major: true,
        confidence: 7,
        love: { torrence: 10 },
        boyLove: { torrence: 10 },
        setBoyRel: { torrence: 'big_crush' },
        setFlags: { tor_heart_lea: true },
        next: 'pov_torrence_ch4_lea_heart',
      },
      {
        label: '🌧 Be unexpectedly honest—“Actually… maybe I owe Iezen a real, honest chance.”',
        major: true,
        confidence: 6,
        love: { iezen: 10 },
        boyLove: { iezen: 10 },
        setFlags: { tor_heart_iezen: true },
        next: 'pov_torrence_ch4_iezen_chance',
      },
      {
        label: '✦ Stay guarded—“Birkz is my best friend. I don’t want to rush anything.”',
        confidence: 5,
        love: { birkz: 5, ylera: 4 },
        setFlags: { tor_heart_guarded: true },
        next: 'pov_torrence_ch4_guarded',
      },
    ],
  },

  pov_torrence_ch4_lea_heart: {
    chapter: 4,
    pov: 'torrence',
    powerState: 'flustered',
    bg: 'assets/bg_mist_snow_house.png',
    locationLabel: 'CHAPTER 4 — HEAD OVER HEELS FOR LEA',
    fx: 'snow',
    mood: 'in_love',
    stage: [
      { id: 'torrence', x: 34, y: 2, scale: 0.95, pose: 'stand', z: 8 },
      { id: 'ylera', x: 70, y: 4, scale: 0.90, pose: 'stand', z: 7 },
    ],
    lines: [
      {
        speaker: 'torrence',
        text: 'You let out a shaky laugh and bury your face in your hands. “It’s Lea, Ylera. Ever since her hair turned pinkish-red in our courtyard… I can’t stop thinking about her.”',
      },
      {
        speaker: 'ylera',
        text: 'Ylera gasps so loud Mom calls down from upstairs to ask if everything’s okay. “I KNEW IT! OH MY GOSH, MY BROTHER HAS A MASSIVE CRUSH!”',
      },
      {
        speaker: 'torrence',
        text: '“Shh! Keep your voice down!” you whisper, ears burning. “What if she likes Birkz more? He gave her that purple-petal necklace…”',
      },
      {
        speaker: 'ylera',
        text: 'Ylera leans in with a wicked, matchmaking gleam in her eyes. “Good thing Lea and I are getting tea in Bloom soon—and YOU are meeting us by the fountain afterward. Leave the rest to me!”',
      },
      {
        speaker: 'torrence',
        text: '“Ylera, please don’t do anything crazy—” you start, but she’s already Mist-skipping up the stairs laughing.',
      },
    ],
    next: 'pov_torrence_ch5_bloom_arrival',
  },

  pov_torrence_ch4_iezen_chance: {
    chapter: 4,
    pov: 'torrence',
    powerState: 'calm',
    bg: 'assets/bg_bloom_tea.png',
    locationLabel: 'CHAPTER 4 — A QUIET RAIN WITH IEZEN',
    fx: 'mist',
    mood: 'relaxed',
    stage: [
      { id: 'torrence', x: 34, y: 2, scale: 0.95, pose: 'stand', z: 8 },
      { id: 'iezen', x: 70, y: 2, scale: 0.93, pose: 'stand', z: 7 },
    ],
    lines: [
      {
        speaker: 'torrence',
        text: 'You decide you’re done dodging Iezen in hallways. You message her on your Bird and meet her outside the Bloom Tea Shop under a soft, warm drizzle.',
      },
      {
        speaker: 'iezen',
        text: 'For once, Iezen isn’t loud or dramatic—she twists her sleeves nervously, the rain slowing to a gentle mist around her shoulders. “You… actually asked to talk to me?”',
      },
      {
        speaker: 'torrence',
        text: '“Yeah,” you say softly. “I’ve been running away instead of really listening to you, Iezen. That wasn’t fair. And… I’d like to actually get to know the real you.”',
      },
      {
        speaker: 'iezen',
        text: 'Her dark eyes widen, then soften into the most genuine smile you’ve ever seen on her. “You mean it? No teasing?”',
      },
      {
        speaker: 'torrence',
        text: '“No teasing,” you promise, holding out your hand as the rain clears into golden evening light. When she laughs softly and walks beside you, you realize—maybe the storm was just waiting for you to slow down.',
      },
    ],
    next: 'pov_torrence_ch5_bloom_arrival',
  },

  pov_torrence_ch4_guarded: {
    chapter: 4,
    pov: 'torrence',
    powerState: 'calm',
    bg: 'assets/bg_mist_snow_house.png',
    locationLabel: 'CHAPTER 4 — STEADY WIND',
    fx: 'snow',
    mood: 'relaxed',
    stage: [
      { id: 'torrence', x: 34, y: 2, scale: 0.95, pose: 'stand', z: 8 },
      { id: 'ylera', x: 70, y: 4, scale: 0.90, pose: 'stand', z: 7 },
    ],
    lines: [
      {
        speaker: 'torrence',
        text: '“Lea literally just found out she’s a Natural,” you say evenly, steadying your breath. “And Birkz is my best friend. I’m not going to turn her first week into romance drama.”',
      },
      {
        speaker: 'ylera',
        text: 'Ylera tilts her head, watching a tiny silver breeze swirl lazily around your mug. “You’re so noble it’s annoying, Tor.”',
      },
      {
        speaker: 'torrence',
        text: '“I’m serious! I just want to be a good friend she can count on.”',
      },
      {
        speaker: 'ylera',
        text: '“Uh-huh,” Ylera smirks, sipping her cocoa. “We’ll see how long that lasts when you see her at the Bloom fountain this weekend!”',
      },
    ],
    next: 'pov_torrence_ch5_bloom_arrival',
  },

  // =========================================================================
  // CHAPTER 5: BLOOM MOVIE & FOUNTAIN CONFESSION
  // =========================================================================
  pov_torrence_ch5_bloom_arrival: {
    chapter: 5,
    pov: 'torrence',
    powerState: 'flustered',
    bg: 'assets/bg_bloom_plaza.png',
    locationLabel: 'CHAPTER 5 — BLOOM PLAZA & THE MOVIE',
    fx: 'sunlight',
    sfx: 'mist',
    mood: 'happy',
    stage: [
      { id: 'ylera', x: 22, y: 4, scale: 0.90, pose: 'stand', z: 6 },
      { id: 'lea', x: 52, y: 2, scale: 0.92, pose: 'stand', z: 8 },
      { id: 'torrence', x: 80, y: 2, scale: 0.94, pose: 'stand', z: 7 },
    ],
    lines: [
      {
        speaker: 'ylera',
        text: 'On the afternoon of the Bloom outing, Ylera Mists back from the tea shop practically vibrating with secrets and drags you toward the sparkling plaza fountain.',
      },
      {
        speaker: 'lea',
        mood: 'happy',
        text: 'Lea is waiting by the crystal water in a gliding blue-gray dress that catches the sunlight. “Hi!” she waves brightly.',
      },
      {
        speaker: 'torrence',
        text: 'Before your brain even catches up, your hand flies straight up to fix your silver-and-blue hair. Ylera stifles a giggle beside you.',
      },
      {
        speaker: 'torrence',
        text: 'The three of you spend a golden afternoon watching a movie in Bloom and grabbing lunch together—trading popcorn, laughing at the dramatic parts, your shoulder brushing Lea’s in the dim theater until the sky outside glows warm amber.',
      },
      {
        speaker: 'torrence',
        showIf: { flag: 'tor_heart_lea' },
        text: 'Every time she laughs beside you, your heart beats faster. You have no idea what Ylera is about to pull—but you don’t want this afternoon to end.',
      },
    ],
    next: 'pov_torrence_ch5_ylera_abandons',
  },

  pov_torrence_ch5_ylera_abandons: {
    chapter: 5,
    pov: 'torrence',
    powerState: 'flustered',
    bg: 'assets/bg_bloom_plaza.png',
    locationLabel: 'CHAPTER 5 — YLERA’S FOUNTAIN AMBUSH!',
    fx: 'sunlight',
    sfx: 'mist',
    mood: 'embarrassed',
    stage: [
      { id: 'torrence', x: 34, y: 2, scale: 0.95, pose: 'stand', z: 8 },
      { id: 'lea', x: 70, y: 2, scale: 0.93, pose: 'stand', z: 7 },
    ],
    lines: [
      {
        speaker: 'ylera',
        text: 'As evening light turns the fountain gold, Ylera leans up on her tiptoes and whispers lightning-fast into your ear: *“She told me at the tea shop—she likes YOU, Tor! Don’t mess this up!”*',
      },
      {
        speaker: 'ylera',
        text: '“See you!” Ylera sings—and vanishes in a burst of silver Mist WITHOUT you!',
      },
      {
        speaker: 'torrence',
        text: '“YLERA!!” you shout, lunging forward and swatting helplessly at her fading mist. Your pulse slams against your ribs.',
      },
      {
        speaker: 'lea',
        mood: 'nervous',
        text: 'Slowly, you turn back around. Lea is frozen by the fountain, eyes wide, her hair glowing nervous neon-yellow as she realizes Ylera told you everything.',
      },
      {
        speaker: 'torrence',
        text: 'The crystal fountain murmurs softly between you. Your Wind stills to a breathless hush. This is it—what do you say to her?',
      },
    ],
    choices: [
      {
        label: '♥ Confess softly: “Um, Ylera told me about… everything. And I… agree.”',
        major: true,
        confidence: 9,
        love: { torrence: 10 },
        boyLove: { torrence: 12 },
        setRel: { torrence: 'crush' },
        setBoyRel: { torrence: 'big_crush' },
        setFlags: { tor_confess_agree: true },
        next: 'pov_torrence_ch5_confess_payoff',
      },
      {
        label: '♥ Be bold about Birkz too: “For the record… I hope you choose me.”',
        major: true,
        confidence: 9,
        love: { torrence: 9 },
        boyLove: { torrence: 11 },
        setRel: { torrence: 'crush' },
        setBoyRel: { torrence: 'big_crush' },
        setFlags: { tor_confess_choose: true },
        next: 'pov_torrence_ch5_confess_payoff',
      },
      {
        label: '🌧 Be gently honest—“You mean so much to me, Lea, and I want to be real with you.”',
        major: true,
        confidence: 7,
        love: { torrence: 4, iezen: 6 },
        boyLove: { iezen: 7 },
        setFlags: { tor_confess_honest: true },
        next: 'pov_torrence_ch5_confess_honest',
      },
    ],
  },

  pov_torrence_ch5_confess_payoff: {
    chapter: 5,
    pov: 'torrence',
    powerState: 'flustered',
    bg: 'assets/scene_ch5_fountain_confession.png',
    locationLabel: 'CHAPTER 5 — FOUNTAIN CONFESSION',
    fx: 'sunlight',
    sfx: 'fanfare',
    mood: 'in_love',
    stage: [],
    lines: [
      {
        speaker: 'torrence',
        showIf: { flag: 'tor_confess_agree' },
        text: 'You step closer, your voice trembling just a little as you meet her eyes. “Um… Ylera told me about everything. And I… agree.”',
      },
      {
        speaker: 'torrence',
        showIf: { flag: 'tor_confess_choose' },
        text: 'You step closer, locking eyes with her in the golden dusk. “Ylera told me about everything. And for the record, Lea… I hope you choose me.”',
      },
      {
        speaker: 'lea',
        mood: 'in_love',
        text: 'Lea’s breath catches. In an instant, the nervous yellow vanishes—her entire head of hair blooms pure, radiant rose-pink!',
      },
      {
        speaker: 'lea',
        mood: 'in_love',
        text: '“Torrence…” she whispers, stepping half an inch closer as the fountain mist catches the sunset light like tiny stars.',
      },
      {
        speaker: 'torrence',
        text: 'Your heart is hammering so hard you’re sure she can hear it. You hold up your Crystal Bird to Mist home—or do you stay one heartbeat longer?',
      },
    ],
    choices: [
      {
        label: '♥ Catch both her hands—“Go on a real date with me, Lea. Just the two of us.”',
        major: true,
        confidence: 10,
        love: { torrence: 10 },
        boyLove: { torrence: 10 },
        setFlags: { tor_asked_out: true },
        next: 'pov_torrence_ch5_romantic_moment',
      },
      {
        label: '♥ Brush a lock of rose-pink hair back and kiss her cheek softly',
        major: true,
        confidence: 10,
        love: { torrence: 12 },
        boyLove: { torrence: 12 },
        setFlags: { tor_cheek_kiss: true },
        next: 'pov_torrence_ch5_romantic_moment',
      },
      {
        label: '✦ Smile softly and Mist away right there—leaving her breathless (Canon Moment)',
        confidence: 8,
        love: { torrence: 8 },
        boyLove: { torrence: 8 },
        setFlags: { tor_canon_mist: true },
        next: 'pov_torrence_ch6_recruit',
      },
    ],
  },

  pov_torrence_ch5_romantic_moment: {
    chapter: 5,
    pov: 'torrence',
    powerState: 'calm',
    bg: 'assets/bg_bloom_plaza.png',
    locationLabel: 'CHAPTER 5 — A PROMISE IN GOLDEN LIGHT',
    fx: 'sunlight',
    mood: 'in_love',
    stage: [
      { id: 'torrence', x: 38, y: 2, scale: 0.95, pose: 'stand', z: 8 },
      { id: 'lea', x: 64, y: 2, scale: 0.93, pose: 'stand', z: 8 },
    ],
    lines: [
      {
        speaker: 'torrence',
        showIf: { flag: 'tor_asked_out' },
        text: 'You lower your Bird and take both of Lea’s hands, interlacing your fingers with hers. “No Ylera spying, no hallway crowds—just you and me. Will you go on a real date with me, Lea?”',
      },
      {
        speaker: 'lea',
        showIf: { flag: 'tor_asked_out' },
        mood: 'in_love',
        text: 'Her eyes shine like sunlit water as she squeezes your hands back. “Yes, Torrence. I’d really, really love that.”',
      },
      {
        speaker: 'torrence',
        showIf: { flag: 'tor_cheek_kiss' },
        text: 'Your Wind slows to a whisper as you reach up, tucking a glowing rose-pink strand behind her ear—then lean in and press the gentlest kiss to her warm cheek.',
      },
      {
        speaker: 'lea',
        showIf: { flag: 'tor_cheek_kiss' },
        mood: 'in_love',
        text: 'Lea gasps softly, her fingers lifting to her cheek as a radiant smile breaks across her face. “Torrence Ioe… you’re impossible.”',
      },
      {
        speaker: 'torrence',
        text: '“Only for you,” you grin softly, your heart feeling lighter than air as silver mist finally lifts you both toward home.',
      },
    ],
    next: 'pov_torrence_ch6_recruit',
  },

  pov_torrence_ch5_confess_honest: {
    chapter: 5,
    pov: 'torrence',
    powerState: 'calm',
    bg: 'assets/bg_bloom_plaza.png',
    locationLabel: 'CHAPTER 5 — HONEST HEARTS BY THE FOUNTAIN',
    fx: 'sunlight',
    mood: 'relaxed',
    stage: [
      { id: 'torrence', x: 34, y: 2, scale: 0.95, pose: 'stand', z: 8 },
      { id: 'lea', x: 70, y: 2, scale: 0.93, pose: 'stand', z: 7 },
    ],
    lines: [
      {
        speaker: 'torrence',
        text: '“Ylera told me what you said,” you admit gently, rubbing the back of your neck. “And Lea—you’re honestly one of the best things that’s happened to me. I just don’t want to rush either of us when my heart is still figuring things out.”',
      },
      {
        speaker: 'lea',
        mood: 'relaxed',
        text: 'Lea’s hair softens from neon-yellow to warm, peaceful sky-blue. “Thank you for being honest with me, Torrence. Really. Everything in Nature happened so fast anyway.”',
      },
      {
        speaker: 'torrence',
        showIf: { flag: 'tor_heart_iezen' },
        text: 'Just then, your Crystal Bird chimes softly in your pocket—a warm rain-blue message from Iezen: *“Still smiling about yesterday. Hope you’re having a good evening.”*',
      },
      {
        speaker: 'lea',
        mood: 'happy',
        text: 'Lea catches the soft smile on your face and nudges your arm playfully. “Whoever’s making you grin like that, I’m rooting for you. Friends?”',
      },
      {
        speaker: 'torrence',
        text: '“Always,” you promise warmly as the dusk mist curls around the fountain.',
      },
    ],
    next: 'pov_torrence_ch6_recruit',
  },

  // =========================================================================
  // CHAPTER 6: TECHIES, JEZZY & THE BIG HEART MOMENT
  // =========================================================================
  pov_torrence_ch6_recruit: {
    chapter: 6,
    pov: 'torrence',
    powerState: 'gust',
    bg: 'assets/bg_bloom_plaza.png',
    locationLabel: 'CHAPTER 6 — ALL IN FOR JEZZY',
    fx: 'sunlight',
    mood: 'stressed',
    stage: [
      { id: 'ylera', x: 20, y: 4, scale: 0.90, pose: 'stand', z: 6 },
      { id: 'lea', x: 50, y: 2, scale: 0.92, pose: 'stand', z: 8 },
      { id: 'torrence', x: 80, y: 2, scale: 0.95, pose: 'stand', z: 7 },
    ],
    lines: [
      {
        speaker: 'lea',
        mood: 'sad',
        text: 'The very next day, Lea Mists to Bloom looking shaken and determined. She tells you and Ylera everything—about her missing younger brother Jezzy, the Normal Land pollution, and the Techies.',
      },
      {
        speaker: 'torrence',
        text: 'Your Wind crackles instantly around your shoulders. “Techies took your brother? Say no more, Lea—we’re in. Mom and Dad might know something too.”',
      },
      {
        speaker: 'ylera',
        text: '“Count me in!” Ylera says fiercely, hugging Lea tight. “I’ll ask around—wait, Iezen’s family knows a ton about Normal border weather! I’ll Mist over and hang out with her to see what she’s heard!”',
      },
      {
        speaker: 'lea',
        mood: 'happy',
        text: '“Thank you guys… I don’t know what I’d do without you,” Lea breathes, her eyes shining with relief.',
      },
      {
        speaker: 'torrence',
        text: '“You’re never facing the storm alone, Lea,” you say quietly, stepping firmly to her side.',
      },
    ],
    next: 'pov_torrence_ch6_big_question',
  },

  pov_torrence_ch6_big_question: {
    chapter: 6,
    pov: 'torrence',
    powerState: 'flustered',
    bg: 'assets/bg_bloom_plaza.png',
    locationLabel: 'CHAPTER 6 — BY THE FOUNTAIN: THE BIG QUESTION',
    fx: 'sunlight',
    sfx: 'mist',
    mood: 'embarrassed',
    stage: [
      { id: 'torrence', x: 34, y: 2, scale: 0.95, pose: 'stand', z: 8 },
      { id: 'lea', x: 70, y: 2, scale: 0.93, pose: 'stand', z: 7 },
    ],
    lines: [
      {
        speaker: 'ylera',
        text: 'With a mischievous wink, Ylera Mists off to meet Iezen—leaving you and Lea alone by the sparkling Bloom fountain once again.',
      },
      {
        speaker: 'torrence',
        text: 'You watch her silver mist fade and let out an exasperated groan. “Honestly… if she were my crush, I wouldn’t mind!”',
      },
      {
        speaker: 'lea',
        mood: 'surprised',
        text: 'Lea freezes mid-step, blinking at you as her hair flickers bright rose-and-gold. “Wait—what did you just say?”',
      },
      {
        speaker: 'torrence',
        text: 'Heat rushes to your cheeks, and you can’t help raising an eyebrow back at her—half-teasing, half-vulnerable. Here you are, standing in the golden light with the girl who changed your whole world.',
      },
    ],
    choices: [
      {
        label: '♥ Ask Lea softly: “Tell me it’s me, Lea. Whose heart are you holding onto?”',
        major: true,
        confidence: 10,
        love: { torrence: 10 },
        boyLove: { torrence: 10 },
        setFlags: { tor_ch6_lea_end: true },
        next: 'pov_torrence_ch6_end_lea',
      },
      {
        label: '🌧 Smile warmly: “Actually… I think Iezen surprised even me. My heart’s been shifting.”',
        major: true,
        confidence: 8,
        love: { iezen: 10 },
        boyLove: { iezen: 10 },
        setFlags: { tor_ch6_iezen_end: true },
        next: 'pov_torrence_ch6_end_iezen',
      },
      {
        label: '✦ Grin steadily: “No pressure right now—let’s save Jezzy first, together.”',
        major: true,
        confidence: 9,
        love: { torrence: 6, ylera: 5 },
        boyLove: { torrence: 6 },
        setFlags: { tor_ch6_team_end: true },
        next: 'pov_torrence_ch6_end_team',
      },
    ],
  },

  // =========================================================================
  // CHAPTER 6 BRANCHING ENDINGS + CRYSTAL BIRD TECHIE ALERT CLIFFHANGER
  // =========================================================================
  pov_torrence_ch6_end_lea: {
    chapter: 6,
    pov: 'torrence',
    powerState: 'gust',
    bg: 'assets/bg_bloom_plaza.png',
    locationLabel: 'TORRENCE POV ENDING — THE WIND & THE OPAL',
    fx: 'sunlight',
    sfx: 'fanfare',
    mood: 'in_love',
    item: { img: 'assets/item_bird.png', label: 'INCOMING ALERT — TECHIE ANSWERS!' },
    stage: [
      { id: 'torrence', x: 38, y: 2, scale: 0.95, pose: 'stand', z: 8 },
      { id: 'lea', x: 64, y: 2, scale: 0.93, pose: 'stand', z: 8 },
    ],
    lines: [
      {
        speaker: 'lea',
        mood: 'in_love',
        text: 'Lea’s hair blooms radiant rose-pink as she steps right into your space, catching both of your hands. “It’s you, Torrence. You’re the one I can’t stop thinking about.”',
      },
      {
        speaker: 'torrence',
        text: 'A joyous, warm breeze spirals sparkling fountain mist around you both as you pull her into a tight, breathless hug. “Ylera is NEVER going to let me live this down—and I don’t even care!”',
      },
      {
        speaker: 'torrence',
        showIf: { flag: 'tor_cheek_kiss' },
        text: 'She laughs against your shoulder, her fingers squeezing yours. “Still owe you that date—right after we find Jezzy.”',
      },
      {
        speaker: 'lea',
        mood: 'surprised',
        text: 'Before you can reply, BOTH of your Crystal Birds chime at once—bright, urgent alerts from Birkz, Weliem, and Ylera!',
      },
      {
        speaker: 'torrence',
        text: '“Their parents have answers about the Techies!” You lace your fingers firmly through Lea’s, Wind surging with fierce resolve. “Come on, Lea—let’s go save your brother!” (TORRENCE POV COMPLETE!)',
      },
    ],
    choices: [
      { label: '▶ Continue Lea’s Story (Chapter 6)', action: 'start_ch6' },
      { label: '♥ Open Relationships', action: 'open_love' },
      { label: '📞 Call Lea or Friends on Bird', action: 'open_call' },
      { label: '✦ Switch Character / Wardrobe', action: 'open_wardrobe' },
      { label: '↻ Replay Torrence’s POV', next: 'pov_torrence_start' },
    ],
  },

  pov_torrence_ch6_end_iezen: {
    chapter: 6,
    pov: 'torrence',
    powerState: 'calm',
    bg: 'assets/bg_bloom_plaza.png',
    locationLabel: 'TORRENCE POV ENDING — WIND & RAIN, SIDE BY SIDE',
    fx: 'sunlight',
    sfx: 'fanfare',
    mood: 'happy',
    item: { img: 'assets/item_bird.png', label: 'INCOMING ALERT — TECHIE ANSWERS!' },
    stage: [
      { id: 'torrence', x: 26, y: 2, scale: 0.95, pose: 'stand', z: 8 },
      { id: 'iezen', x: 52, y: 2, scale: 0.93, pose: 'stand', z: 8 },
      { id: 'lea', x: 78, y: 2, scale: 0.92, pose: 'stand', z: 7 },
    ],
    lines: [
      {
        speaker: 'lea',
        mood: 'happy',
        text: 'Lea’s eyes light up with a warm, genuine smile. “Honestly? I’m really happy for you, Torrence. She cares about you so much.”',
      },
      {
        speaker: 'iezen',
        text: 'Moments later, Ylera’s silver mist shimmers back into the plaza—and Iezen steps out carrying notes from her parents, stopping short when she sees you looking straight at her.',
      },
      {
        speaker: 'torrence',
        text: 'You walk over and take Iezen’s hand gently. “Hey. Ready to help us track down the Techies?” Her whole face glows like sunlight breaking through rain clouds. “Always.”',
      },
      {
        speaker: 'lea',
        mood: 'surprised',
        text: 'Then every Crystal Bird in the plaza chimes at once—urgent messages from Birkz, Weliem, and Ylera! The parents have answers about the Techies and Jezzy!',
      },
      {
        speaker: 'torrence',
        text: 'Wind and Rain rise smoothly together beside the Opal. “Let’s go bring Jezzy home!” (TORRENCE POV COMPLETE!)',
      },
    ],
    choices: [
      { label: '▶ Continue Lea’s Story (Chapter 6)', action: 'start_ch6' },
      { label: '♥ Open Relationships', action: 'open_love' },
      { label: '📞 Call Lea or Friends on Bird', action: 'open_call' },
      { label: '✦ Switch Character / Wardrobe', action: 'open_wardrobe' },
      { label: '↻ Replay Torrence’s POV', next: 'pov_torrence_start' },
    ],
  },

  pov_torrence_ch6_end_team: {
    chapter: 6,
    pov: 'torrence',
    powerState: 'gust',
    bg: 'assets/bg_bloom_plaza.png',
    locationLabel: 'TORRENCE POV ENDING — INTO THE STORM TOGETHER',
    fx: 'sunlight',
    sfx: 'fanfare',
    mood: 'happy',
    item: { img: 'assets/item_bird.png', label: 'INCOMING ALERT — TECHIE ANSWERS!' },
    stage: [
      { id: 'torrence', x: 34, y: 2, scale: 0.95, pose: 'stand', z: 8 },
      { id: 'lea', x: 70, y: 2, scale: 0.93, pose: 'stand', z: 7 },
    ],
    lines: [
      {
        speaker: 'lea',
        mood: 'happy',
        text: 'Relief and admiration wash over Lea’s face, her hair glowing steady pearl-and-blue. “Thank you, Torrence. Jezzy first—and we’ll figure out everything else when he’s safe.”',
      },
      {
        speaker: 'torrence',
        text: 'You snap a crisp, playful salute, though your eyes stay warm and unwavering. “Say no more, Captain. Wherever you fly, my Wind’s got your back.”',
      },
      {
        speaker: 'lea',
        mood: 'surprised',
        text: 'Before either of you can say another word, both of your Crystal Birds chime at once—bright glowing alerts from Birkz, Weliem, and Ylera!',
      },
      {
        speaker: 'torrence',
        text: '“Their parents have answers about the Techies… Come on, Lea. Whatever’s waiting out there, we’re flying straight into the storm together!” (TORRENCE POV COMPLETE!)',
      },
    ],
    choices: [
      { label: '▶ Continue Lea’s Story (Chapter 6)', action: 'start_ch6' },
      { label: '♥ Open Relationships', action: 'open_love' },
      { label: '📞 Call Lea or Friends on Bird', action: 'open_call' },
      { label: '✦ Switch Character / Wardrobe', action: 'open_wardrobe' },
      { label: '↻ Replay Torrence’s POV', next: 'pov_torrence_start' },
    ],
  },
});
