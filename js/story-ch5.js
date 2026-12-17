// Chapter 5: "Spiders, Darkness & Bloom Tea"
// Weliem Hungha, the mystery of Lea's brother, and the Bloom Tea Shop hangout with Ylera & Torrence!
// (Strictly zero invented achievements.)

Object.assign(window.CHARACTERS, {
  weliem: {
    name: 'Weliem Hungha',
    bio: 'An older Linnet boy with light misty blue hair and black eyes. Wields the powers of Spiders and Darkness, and cares deeply about the Normal territories.',
    img: 'assets/weliem.png',
    pitch: 330,
    trackRelationship: true,
    isLoveInterest: true,
    gender: 'boy',
  },
});

Object.assign(window.LOCATIONS, {
  bloom_tea: {
    name: 'Bloom Tea Shop & Fountain',
    startNode: 'ch5_bloom_tea',
    desc: 'Chocolatey brew with Ylera, hanging out by the fountain, and Torrence’s surprise confession.',
  },
});

Object.assign(window.STORY_CH1, {
  // =========================================================
  // CH5 SCENE 1: REST OF THE WEEK & MEETING WELIEM IN SYNERGY
  // =========================================================
  ch5_start: {
    chapter: 5,
    bg: 'assets/bg_synergy_gym.png',
    locationKey: 'synergy_gym',
    locationLabel: 'CHAPTER 5 — SYNERGY LAB WITH WELIEM',
    fx: 'none',
    mood: 'surprised',
    meet: ['weliem'],
    stage: [
      { id: 'lea', x: 34, y: 2, scale: 0.92, pose: 'stand', z: 8 },
      { id: 'weliem', x: 68, y: 2, scale: 0.96, pose: 'stand', z: 8 },
    ],
    speaker: null,
    text: 'You make it through the rest of the week with pretty good control of your powers—your bubble walls hold steady, your Tidal energy stays balanced, and your professors think you’re a strong student. Then in Synergy, Coach Semenaia pairs you with an older boy named Weliem. Light misty blue hair, black eyes—every inch of him screams awesome. His powers are Spiders and Darkness.',
    next: 'ch5_weliem_darkness',
  },

  ch5_weliem_darkness: {
    chapter: 5,
    bg: 'assets/scene_ch5_spider_darkness.png',
    locationLabel: 'SYNERGY LAB — PITCH BLACK!',
    fx: 'none',
    sfx: 'rumble',
    shake: true,
    mood: 'happy',
    stage: [],
    speaker: 'weliem',
    text: 'You shape a shimmering spider bubble—and Weliem fills it with swirling Darkness! The instant you pop it, darkness floods the entire gym, plunging Coach Semenaia and every student into pitch black! Amidst the startled shouts and laughter, the lights finally return. After class, Weliem jogs up to you urgently: “Lea! I… have a theory for why the Normal Land has so much pollution.”',
    next: 'ch5_weliem_invite',
  },

  ch5_weliem_invite: {
    chapter: 5,
    bg: 'assets/bg_linnet_hallway.png',
    locationLabel: 'LINNET HALLWAY — WELIEM’S THEORY',
    fx: 'none',
    mood: 'nervous',
    stage: [
      { id: 'lea', x: 34, y: 2, scale: 0.92, pose: 'stand', z: 8 },
      { id: 'weliem', x: 68, y: 2, scale: 0.96, pose: 'stand', z: 8 },
    ],
    speaker: 'weliem',
    text: '“Okay… why are you asking me?” “Because…” Weliem starts, then shakes his head, glancing down the hall. “Meet me and Birkz in the woods. Today.”',
    choices: [
      {
        label: 'Flirt—“Is this our first date?”',
        mood: 'happy',
        trait: 'playful',
        love: { weliem: 3 },
        boyLove: { weliem: 2 },
        next: 'ch5_weliem_react_flirt',
      },
      {
        label: 'Say yes—“I’ll be there.”',
        mood: 'relaxed',
        trait: 'bold',
        love: { weliem: 2 },
        boyLove: { weliem: 3 },
        next: 'ch5_weliem_react_yes',
      },
      {
        label: 'Refuse suspiciously—“Meeting a guy I just met in the woods? No way.”',
        mood: 'angry',
        confidence: -4,
        rememberBy: 'Weliem',
        love: { weliem: -8 },
        boyLove: { weliem: -10 },
        setRel: { weliem: 'wary' },
        setBoyRel: { weliem: 'wary' },
        setFlags: { weliemRefused: true },
        next: 'ch5_weliem_refuse',
      },
      {
        label: 'Hold his gaze steadily—“Tell me straight, Weliem—is your theory about my family?”',
        mood: 'nervous',
        skillCheck: {
          stat: 'honesty',
          dc: 14,
          itemBonus: 'crystal_bird',
          passNext: 'ch5_weliem_react_yes',
          failNext: 'ch5_weliem_refuse',
          passReward: {
            confidence: 8,
            love: { weliem: 6 },
            boyLove: { weliem: 8 },
            setFlags: { weliemEarlyClue: true },
          },
          failPenalty: { confidence: -4, love: { weliem: -5 }, boyLove: { weliem: -6 } },
        },
      },
    ],
  },

  ch5_weliem_refuse: {
    chapter: 5,
    bg: 'assets/bg_linnet_hallway.png',
    locationLabel: 'LINNET HALLWAY — WELIEM TURNS COLD (ALTERNATE PATH!)',
    fx: 'rain',
    mood: 'nervous',
    stage: [
      { id: 'lea', x: 34, y: 2, scale: 0.92, pose: 'stand', z: 8 },
      { id: 'weliem', x: 68, y: 2, scale: 0.96, pose: 'stand', z: 8 },
    ],
    speaker: 'weliem',
    text: 'Weliem’s expression shutters ice-cold. “Fine. Forget I tried to help you, Lea.” He turns on his heel and disappears into the shadows of the corridor—leaving you completely out of the woods meeting.',
    next: 'ch5_birkz_catches_up',
  },

  ch5_birkz_catches_up: {
    chapter: 5,
    bg: 'assets/bg_bloom_plaza.png',
    locationLabel: 'AFTER SCHOOL — BIRKZ TRACKS YOU DOWN ALONE!',
    fx: 'sunlight',
    mood: 'surprised',
    love: { birkz: 6 },
    boyLove: { birkz: 6 },
    stage: [
      { id: 'lea', x: 36, y: 2, scale: 0.92, pose: 'stand', z: 8 },
      { id: 'birkz', x: 68, y: 2, scale: 0.95, pose: 'stand', z: 7 },
    ],
    speaker: 'birkz',
    text: 'After school, Birkz jogs breathlessly up to you outside the gates—without Weliem. “Lea! Weliem’s super frosty that you blew him off, so I came myself—listen, I found whispers that you have a younger brother, and Weliem thinks his disappearance is tied to the Normal Land pollution!”',
    next: 'ch5_resolve',
  },

  ch5_weliem_react_flirt: {
    chapter: 5,
    bg: 'assets/bg_linnet_hallway.png',
    locationLabel: 'LINNET HALLWAY',
    fx: 'none',
    mood: 'happy',
    stage: [
      { id: 'lea', x: 34, y: 2, scale: 0.92, pose: 'stand', z: 8 },
      { id: 'weliem', x: 68, y: 2, scale: 0.96, pose: 'stand', z: 8 },
    ],
    speaker: 'weliem',
    text: 'Weliem sighs, fighting back the faintest smirk. “Just be there.” “Good,” he nods as you promise to come.',
    next: 'ch5_woods_meeting',
  },

  ch5_weliem_react_yes: {
    chapter: 5,
    bg: 'assets/bg_linnet_hallway.png',
    locationLabel: 'LINNET HALLWAY',
    fx: 'none',
    mood: 'relaxed',
    stage: [
      { id: 'lea', x: 34, y: 2, scale: 0.92, pose: 'stand', z: 8 },
      { id: 'weliem', x: 68, y: 2, scale: 0.96, pose: 'stand', z: 8 },
    ],
    speaker: 'weliem',
    text: '“Good,” Weliem says, looking visibly relieved. “Don’t tell anyone else until we talk.”',
    next: 'ch5_woods_meeting',
  },

  // =========================================================
  // CH5 SCENE 2: WOODS MEETING — THE BROTHER TWIST!
  // =========================================================
  ch5_woods_meeting: {
    chapter: 5,
    bg: 'assets/scene_ch5_woods_brother.png',
    locationLabel: 'AFTER SCHOOL — THE WOODS',
    fx: 'sunlight',
    mood: 'embarrassed',
    stage: [],
    speaker: 'birkz',
    text: 'After school, you dutifully visit the woods. “Weliem?” He steps out from the shadows beside Birkz—and Birkz’s whole face lights up the instant he sees your neck. “You still have the necklace!” You smile and nod.',
    next: 'ch5_brother_reveal',
  },

  ch5_brother_reveal: {
    chapter: 5,
    bg: 'assets/scene_ch5_woods_brother.png',
    locationLabel: 'THE WOODS — A YOUNGER BROTHER?!',
    fx: 'none',
    sfx: 'rumble',
    mood: 'surprised',
    stage: [],
    speaker: 'weliem',
    text: 'Weliem lowers his voice and tells you something that makes your heart stop: you have a younger brother that people have been whispering about—and he believes your brother and the sudden surge in Normal Land pollution are interconnected! “You’re saying my brother caused the pollution?!” you snap defensively.',
    next: 'ch5_brother_promise',
  },

  ch5_brother_promise: {
    chapter: 5,
    bg: 'assets/scene_ch5_woods_brother.png',
    locationLabel: 'THE WOODS — A PROMISE',
    fx: 'sunlight',
    mood: 'angry',
    confidence: 6,
    love: { weliem: 6, birkz: 4 },
    boyLove: { weliem: 6, birkz: 5 },
    setRel: { weliem: 'friend' },
    setBoyRel: { weliem: 'friend' },
    stage: [],
    speaker: 'weliem',
    text: '“No!” Weliem shakes his head quickly. “Two major events at the exact same time—I think he’s involved. Not good or bad, just involved.” “We’ll look into it,” you promise. Weliem sighs in relief and hugs you: “The normal territories are important to me. Thank you—and thank you too, Birkz, for finding the news about Lea’s brother.” “Guys? Can we NOT talk about my brother like he’s a robot?” Both boys flush sheepishly: “Sorry.”',
    next: 'ch5_resolve',
  },

  ch5_resolve: {
    chapter: 5,
    bg: 'assets/bg_purple_woods.png',
    locationLabel: 'THE WOODS — RESOLVE',
    fx: 'sunlight',
    mood: 'relaxed',
    stage: { center: 'lea' },
    speaker: null,
    text: 'As the evening breeze rustles through the purple-flowered trees, one determination settles quietly in your chest: you will find out why the Normal Land has a surge in pollution. And you will find your brother.',
    next: 'ch5_dress_up',
  },

  // =========================================================
  // CH5 SCENE 3: DRESSING UP FOR BLOOM WITH LEZEL
  // =========================================================
  ch5_dress_up: {
    chapter: 5,
    bg: 'assets/bg_lea_bedroom.png',
    locationLabel: "LEA'S BEDROOM — GETTING READY FOR BLOOM",
    fx: 'sunlight',
    mood: 'nervous',
    stage: [
      { id: 'lea', x: 36, y: 2, scale: 0.92, pose: 'stand', z: 8 },
      { id: 'lezel', x: 66, y: 2, scale: 0.94, pose: 'stand', z: 7 },
    ],
    speaker: 'lezel',
    text: 'Today you’re meeting Torrence and Ylera in Bloom. Lezel helps you into your favorite gliding blue-gray dress and admires you with a proud smile. “You look amazing.” “Wish me luck, Mom,” you say, nervous and excited. Lezel embraces you warmly.',
    nextByLoveChart: {
      dating_torrence: 'ch5_lezel_wink',
      crush_both: 'ch5_lezel_plain',
      crush_torrence: 'ch5_lezel_plain',
      dating_birkz: 'ch5_lezel_plain',
      crush_birkz: 'ch5_lezel_plain',
      no_crush: 'ch5_lezel_plain',
    },
    next: 'ch5_lezel_plain',
  },

  ch5_lezel_wink: {
    chapter: 5,
    bg: 'assets/bg_lea_bedroom.png',
    locationLabel: "LEA'S BEDROOM",
    fx: 'sunlight',
    mood: 'embarrassed',
    stage: [
      { id: 'lea', x: 36, y: 2, scale: 0.92, pose: 'stand', z: 8 },
      { id: 'lezel', x: 66, y: 2, scale: 0.94, pose: 'stand', z: 7 },
    ],
    speaker: 'lezel',
    text: 'Lezel keeps winking mischievously at you as she fastens your opal pin—making your hair flash orange and pink! “You’ll do great, sweetie. Have fun with Torrence!”',
    next: 'ch5_bloom_tea',
  },

  ch5_lezel_plain: {
    chapter: 5,
    bg: 'assets/bg_lea_bedroom.png',
    locationLabel: "LEA'S BEDROOM",
    fx: 'sunlight',
    mood: 'happy',
    stage: [
      { id: 'lea', x: 36, y: 2, scale: 0.92, pose: 'stand', z: 8 },
      { id: 'lezel', x: 66, y: 2, scale: 0.94, pose: 'stand', z: 7 },
    ],
    speaker: 'lezel',
    text: 'Lezel gives you a reassuring squeeze. “You’ll do just fine, Lea. Enjoy your afternoon in Bloom!”',
    next: 'ch5_bloom_tea',
  },

  // =========================================================
  // CH5 SCENE 4: BLOOM TEA SHOP WITH YLERA
  // =========================================================
  ch5_bloom_tea: {
    chapter: 5,
    bg: 'assets/scene_ch5_bloom_tea.png',
    locationKey: 'bloom_tea',
    locationLabel: 'BLOOM — COZY TEA SHOP',
    fx: 'sunlight',
    sfx: 'mist',
    health: 12,
    mood: 'happy',
    love: { ylera: 6 },
    setRel: { ylera: 'close_friend' },
    setBoyRel: { ylera: 'close_friend' },
    stage: [],
    speaker: 'ylera',
    text: 'You Mist to Bloom and spot Ylera waving! Inside the cozy tea shop, you both sip a delicious chocolatey brew. “So, um, where’s Torrence?” “He’ll come later—he was busy,” Ylera says casually, then leans forward with sparkling violet eyes: “C’mon, tell me! You’re a bad liar. What’s going on with Birkz and Torrence?”',
    choices: [
      {
        label: 'Blush and admit you’ve really fallen for Torrence',
        mood: 'embarrassed',
        love: { torrence: 6, ylera: 4 },
        boyLove: { torrence: 4, ylera: 4 },
        next: 'ch5_ylera_likes_torrence',
      },
      {
        label: 'Admit you’re torn between both Birkz AND Torrence',
        mood: 'embarrassed',
        love: { torrence: 4, birkz: 4, ylera: 4 },
        boyLove: { ylera: 4 },
        next: 'ch5_ylera_likes_both',
      },
      {
        label: 'Grin and tell her Birkz has totally won you over',
        mood: 'happy',
        love: { birkz: 6, ylera: 4 },
        boyLove: { birkz: 4, ylera: 4 },
        next: 'ch5_ylera_likes_birkz',
      },
      {
        label: 'Snap defensively: “Drop it, Ylera—it’s none of your business!”',
        mood: 'angry',
        confidence: -5,
        rememberBy: 'Ylera',
        love: { ylera: -6 },
        boyLove: { ylera: -6 },
        next: 'ch5_ylera_snapped',
      },
      {
        label: 'Clink teacups: “Best friends first—and I swear I’ll always have your back, Ylera.”',
        mood: 'happy',
        statReq: { stat: 'loyalty', min: 6 },
        confidence: 8,
        rememberBy: 'Ylera',
        love: { ylera: 10 },
        boyLove: { ylera: 10 },
        next: 'ch5_ylera_no_crush',
      },
    ],
  },

  ch5_ylera_snapped: {
    chapter: 5,
    bg: 'assets/scene_ch5_bloom_tea.png',
    locationLabel: 'BLOOM TEA SHOP — AWKWARD SILENCE',
    fx: 'rain',
    mood: 'embarrassed',
    stage: [],
    speaker: 'ylera',
    text: 'Ylera blinks, her teasing smile fading hurt. “Whoa—okay, sorry I asked, Lea.” An awkward quiet settles over the table until she stands up stiffly: “I’ll go check on Torrence.”',
    next: 'ch5_fountain_hangout',
  },

  ch5_ylera_likes_torrence: {
    chapter: 5,
    bg: 'assets/scene_ch5_bloom_tea.png',
    locationLabel: 'BLOOM TEA SHOP — SECRET OUT!',
    fx: 'sunlight',
    mood: 'embarrassed',
    stage: [],
    speaker: 'ylera',
    text: 'Your hair turns pinkish-red as you admit you’ve really fallen for Torrence. “OOH!!” Ylera squeals, grinning wickedly. “I’m SO telling my brother!” You sigh: “I can’t stop you. Just don’t tell him I told you.” Ylera stands up: “I should check on Torrence—he should be here by now!”',
    next: 'ch5_fountain_hangout',
  },

  ch5_ylera_likes_both: {
    chapter: 5,
    bg: 'assets/scene_ch5_bloom_tea.png',
    locationLabel: 'BLOOM TEA SHOP — DOUBLE CRUSH!',
    fx: 'sunlight',
    mood: 'embarrassed',
    stage: [],
    speaker: 'ylera',
    text: 'You blush and confess you’re completely torn—both Birkz AND Torrence make your heart race! “OOH!!” Ylera gasps, grinning ear-to-ear. “I’m SO telling my brother!” “I can’t stop you—just don’t tell him I told you!” Ylera hops up: “I should go find Torrence!”',
    next: 'ch5_fountain_hangout',
  },

  ch5_ylera_likes_birkz: {
    chapter: 5,
    bg: 'assets/scene_ch5_bloom_tea.png',
    locationLabel: 'BLOOM TEA SHOP',
    fx: 'sunlight',
    mood: 'happy',
    stage: [],
    speaker: 'ylera',
    text: 'You grin and admit Birkz has totally won you over with his jokes and purple petal necklace. “OOH!!” Ylera beams. “Birkz is the sweetest! Hold on—I should go check on Torrence, he should be here by now!”',
    next: 'ch5_fountain_hangout',
  },

  ch5_ylera_no_crush: {
    chapter: 5,
    bg: 'assets/scene_ch5_bloom_tea.png',
    locationLabel: 'BLOOM TEA SHOP',
    fx: 'sunlight',
    mood: 'relaxed',
    stage: [],
    speaker: 'ylera',
    text: '“Nothing’s going on—they’re both just really great friends!” you laugh. Ylera pouts playfully: “Aw, no drama? Fine! Let me go check on Torrence—he should be here by now.”',
    next: 'ch5_fountain_hangout',
  },

  // =========================================================
  // CH5 SCENE 5: BLOOM FOUNTAIN, MOVIE & TORRENCE'S CONFESSION!
  // =========================================================
  ch5_fountain_hangout: {
    chapter: 5,
    bg: 'assets/bg_bloom_plaza.png',
    locationLabel: 'BLOOM PLAZA — FOUNTAIN & MOVIE',
    fx: 'sunlight',
    mood: 'happy',
    stage: [
      { id: 'ylera', x: 24, y: 4, scale: 0.90, pose: 'stand', z: 6 },
      { id: 'lea', x: 52, y: 2, scale: 0.92, pose: 'stand', z: 8 },
      { id: 'torrence', x: 80, y: 2, scale: 0.94, pose: 'stand', z: 7 },
    ],
    speaker: 'torrence',
    text: 'Ylera Mists off, and you wait by the sparkling Bloom fountain listening to the crystal water until she returns with Torrence. “Hi!” you wave—and Torrence immediately reaches up to fix his silver-and-blue hair the second he sees you! The three of you spend a wonderful, relaxing afternoon watching a movie together and grabbing lunch in Bloom, laughing and trading stories until the sky begins to glow golden and it’s finally time to head home.',
    nextByLoveChart: {
      dating_torrence: 'ch5_end_torrence_only',
      crush_torrence: 'ch5_end_torrence_only',
      crush_both: 'ch5_end_torrence_both',
      dating_birkz: 'ch5_end_friendly',
      crush_birkz: 'ch5_end_friendly',
      no_crush: 'ch5_end_friendly',
    },
    next: 'ch5_end_friendly',
  },

  ch5_end_torrence_only: {
    chapter: 5,
    bg: 'assets/scene_ch5_fountain_confession.png',
    locationLabel: 'END OF CHAPTER 5 — “AND I… AGREE.”',
    fx: 'sunlight',
    sfx: 'fanfare',
    mood: 'in_love',
    confidence: 12,
    love: { torrence: 8 },
    boyLove: { torrence: 10 },
    setBoyRel: { torrence: 'crush' },
    stage: [],
    speaker: 'torrence',
    text: '“See you!” Ylera calls—and mischievously Mists home WITHOUT Torrence! “Ylera!” Torrence shouts, touching her lingering mist. Then he turns back to you, blushing faintly: “Um, Ylera told me about… everything.” Your breath catches. He holds up his Bird, locks eyes with you, and whispers: “And I… agree.” —and Mists away! (CHAPTER 5 COMPLETE!)',
    choices: [
      { label: '▶ Continue to Chapter 6: Secrets of the Techies', next: 'ch6_start' },
      { label: '♥ Open Relationships', action: 'open_love' },
      { label: '★ Open Crystal Bird', action: 'open_bird' },
      { label: '↻ Replay Chapter 5', action: 'start_ch5' },
    ],
  },

  ch5_end_torrence_both: {
    chapter: 5,
    bg: 'assets/scene_ch5_fountain_confession.png',
    locationLabel: 'END OF CHAPTER 5 — “I HOPE YOU CHOOSE ME.”',
    fx: 'sunlight',
    sfx: 'fanfare',
    mood: 'in_love',
    confidence: 10,
    love: { torrence: 6 },
    boyLove: { torrence: 10 },
    setBoyRel: { torrence: 'crush' },
    stage: [],
    speaker: 'torrence',
    text: '“See you!” Ylera calls—and mischievously Mists home WITHOUT Torrence! “Ylera!” Torrence shouts, touching her lingering mist. Slowly, he looks right at you: “Um, Ylera told me about… everything.” Your breath catches as he holds up his Bird. “For the record…” he says softly before Misting away, “I hope you choose me.” (CHAPTER 5 COMPLETE!)',
    choices: [
      { label: '▶ Continue to Chapter 6: Secrets of the Techies', next: 'ch6_start' },
      { label: '♥ Open Relationships', action: 'open_love' },
      { label: '★ Open Crystal Bird', action: 'open_bird' },
      { label: '↻ Replay Chapter 5', action: 'start_ch5' },
    ],
  },

  ch5_end_friendly: {
    chapter: 5,
    bg: 'assets/bg_bloom_plaza.png',
    locationLabel: 'END OF CHAPTER 5',
    fx: 'sunlight',
    sfx: 'fanfare',
    mood: 'happy',
    stage: [
      { id: 'ylera', x: 24, y: 4, scale: 0.90, pose: 'stand', z: 6 },
      { id: 'lea', x: 52, y: 2, scale: 0.92, pose: 'stand', z: 8 },
      { id: 'torrence', x: 80, y: 2, scale: 0.94, pose: 'stand', z: 7 },
    ],
    speaker: 'ylera',
    text: '“See you tomorrow at Linnet!” Ylera and Torrence wave as silver mist lifts you all toward home. Tomorrow, the real search for your brother—and the truth behind the Normal Land pollution—begins! (CHAPTER 5 COMPLETE!)',
    choices: [
      { label: '▶ Continue to Chapter 6: Secrets of the Techies', next: 'ch6_start' },
      { label: '♥ Open Relationships', action: 'open_love' },
      { label: '★ Open Crystal Bird', action: 'open_bird' },
      { label: '↻ Replay Chapter 5', action: 'start_ch5' },
    ],
  },
});
