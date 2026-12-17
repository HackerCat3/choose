// Chapter 4: "Five Bottles & Heart-to-Heart"
// Expanded evening chapter at the Tersen Mansion with dynamic Love Chart branching!
// (No invented achievements—strictly canonical.)

Object.assign(window.LOCATIONS, {
  bedroom_evening: {
    name: "Lea's Bedroom — Monday Evening",
    startNode: 'ch4_start',
    desc: 'Heart-to-heart with Lezel, the truth about five energy bottles, and talking about Torrence & Birkz.',
  },
});

Object.assign(window.STORY_CH1, {
  // =========================================================
  // CH4 SCENE 1: SNEAKING HOME AFTER THE WOODS
  // =========================================================
  ch4_start: {
    chapter: 4,
    bg: 'assets/bg_lea_bedroom.png',
    locationKey: 'bedroom_evening',
    locationLabel: 'CHAPTER 4 — MONDAY EVENING',
    fx: 'sunlight',
    mood: 'relaxed',
    stage: [
      { id: 'lea', x: 34, y: 2, scale: 0.92, pose: 'stand', z: 8 },
      { id: 'lezel', x: 68, y: 12, scale: 0.90, pose: 'sit', z: 6 },
    ],
    speaker: 'lezel',
    text: 'Twilight tints the glass towers of the Tersen mansion a soft violet as you slip inside, still fingering Birkz’s purple petal necklace. Floofy trots happily at your heels as you tiptoe straight for your bedroom—hoping to collapse onto your canopied bed. Wrong choice. Lezel is sitting right there under the golden sun-ray chandelier, waiting with a warm smile. “Hi, Lea! Time to tell me about your day!”',
    next: 'ch4_recap_choice',
  },

  ch4_recap_choice: {
    chapter: 4,
    bg: 'assets/scene_ch4_heart_to_heart.png',
    locationLabel: "LEA'S BEDROOM — TELLING LEZEL EVERYTHING",
    fx: 'sunlight',
    mood: 'happy',
    stage: [],
    speaker: 'lezel',
    text: 'You kick off your shiny blue-gray shoes and sink onto the edge of the bed while Floofy curls up between you. Lezel pours two cups of warm honey-tanutie tea and listens eagerly. “Start from the beginning—how was your first day at Linnet?”',
    choices: [
      {
        label: 'Tell her about accidentally blasting Professor Carlevity backwards with an energy bubble!',
        mood: 'happy',
        trait: 'playful',
        confidence: 5,
        next: 'ch4_recap_bubble',
      },
      {
        label: 'Tell her about Professor Rockus revealing there is NO third Energy Tidal—and Zain’s harsh solo drills',
        mood: 'stressed',
        trait: 'curious',
        next: 'ch4_recap_studies',
      },
    ],
  },

  ch4_recap_bubble: {
    chapter: 4,
    bg: 'assets/scene_ch4_heart_to_heart.png',
    locationLabel: "LEA'S BEDROOM — TELLING LEZEL EVERYTHING",
    fx: 'sunlight',
    mood: 'happy',
    stage: [],
    speaker: 'lezel',
    text: 'Lezel presses a hand over her mouth, laughing so hard her curling hazel hair bounces. “You knocked Carlevity off his feet on day one?! Oh, Colper is going to brag about that for a century!” From there, you spill everything—Professor Rockus’s Tidal twist, Professor Sympor’s rain bubbles, and harsh Professor Zain.',
    next: 'ch4_pollution_wince',
  },

  ch4_recap_studies: {
    chapter: 4,
    bg: 'assets/scene_ch4_heart_to_heart.png',
    locationLabel: "LEA'S BEDROOM — TELLING LEZEL EVERYTHING",
    fx: 'sunlight',
    mood: 'relaxed',
    stage: [],
    speaker: 'lezel',
    text: 'Lezel’s sky-blue eyes widen with quiet pride as you describe learning light, darkness, fire, and water—plus accidentally launching Professor Carlevity backwards with an energy bubble and learning unpoppable bubbles with Sympor. “An Elemental, a Water Tidal, AND Bubbling… you had quite the Monday, Lea.”',
    next: 'ch4_pollution_wince',
  },

  // =========================================================
  // CH4 SCENE 2: NORMAL LAND POLLUTION — A SENSITIVE TOPIC
  // =========================================================
  ch4_pollution_wince: {
    chapter: 4,
    bg: 'assets/scene_ch4_heart_to_heart.png',
    locationLabel: "LEA'S BEDROOM — A SENSITIVE TOPIC",
    fx: 'none',
    mood: 'surprised',
    stage: [],
    speaker: 'lezel',
    text: 'Then you mention Normal Land Studies—comparing the murky, polluted Normal Land water samples to Nature’s crystal-clear streams—and your curiosity about why the Normal Land is so poisoned. Instantly, Lezel’s warm smile vanishes. She winces, her fingers tightening around her teacup. “Please move on,” she says quietly. “That’s a very sensitive topic.”',
    choices: [
      {
        label: 'Press gently—“Wait—does the pollution have something to do with why normals only live a hundred years?”',
        mood: 'nervous',
        trait: 'curious',
        next: 'ch4_pollution_press',
      },
      {
        label: 'Nod and respect her boundary—“Okay… I’ll drop it for now.”',
        mood: 'relaxed',
        trait: 'warm',
        confidence: 4,
        next: 'ch4_pollution_respect',
      },
      {
        label: 'Reach gently for Lezel’s hand—“You don’t have to hide how much it hurts, Mom. I’m right here.”',
        mood: 'sad',
        statReq: { stat: 'compassion', min: 6 },
        confidence: 8,
        rememberBy: 'Lezel',
        love: { lezel: 10 },
        boyLove: { lezel: 10 },
        setFlags: { lezelDeepTrust: true },
        unlockEnding: 'end_ch4_healed_grief',
        next: 'ch4_pollution_deep_trust',
      },
    ],
  },

  ch4_pollution_deep_trust: {
    chapter: 4,
    bg: 'assets/scene_ch4_heart_to_heart.png',
    locationLabel: "LEA'S BEDROOM — UNSPOKEN GRIEF HEALED",
    fx: 'sunlight',
    sfx: 'chime',
    mood: 'relaxed',
    stage: [],
    speaker: 'lezel',
    text: 'Lezel’s eyes brim with startled tears—and she pulls you into a fierce, trembling hug. “Thirteen years apart and you still read my heart in half a second, my sweet Opal. One day soon I’ll tell you everything about the Normal Land… I promise.” Your bond with Lezel deepens unmistakably.',
    next: 'ch4_synergy_ask',
  },

  ch4_pollution_press: {
    chapter: 4,
    bg: 'assets/scene_ch4_heart_to_heart.png',
    locationLabel: "LEA'S BEDROOM — A SENSITIVE TOPIC",
    fx: 'none',
    mood: 'stressed',
    stage: [],
    speaker: 'lezel',
    text: 'A shadow flickers across Lezel’s eyes—just for a heartbeat, as if you touched a nerve nobody in Nature likes to name out loud. “There are things happening in the Normal Land that even the Lotuses are worried about, Lea. Please… let’s not talk about that tonight.” You tuck the clue away in your mind.',
    next: 'ch4_synergy_ask',
  },

  ch4_pollution_respect: {
    chapter: 4,
    bg: 'assets/scene_ch4_heart_to_heart.png',
    locationLabel: "LEA'S BEDROOM",
    fx: 'sunlight',
    mood: 'relaxed',
    stage: [],
    speaker: 'lezel',
    text: 'Lezel lets out a slow, grateful breath and reaches over to smooth a stray strand of your opalescent hair. “Thank you, sweetie. I promise I’m not trying to keep secrets from you—it’s just a heavy subject for your very first night after school.”',
    next: 'ch4_synergy_ask',
  },

  // =========================================================
  // CH4 SCENE 3: "FIVE?!" — THE FIRST TIME CALLING HER MOM
  // =========================================================
  ch4_synergy_ask: {
    chapter: 4,
    bg: 'assets/scene_ch4_heart_to_heart.png',
    locationLabel: "LEA'S BEDROOM — THE SYNERGY SCARE",
    fx: 'none',
    mood: 'nervous',
    stage: [],
    speaker: 'lezel',
    text: '“What do you think?” you ask once you’ve finished describing your classes. “I think you have very strong powers,” decides Lezel, studying your face closely. “Are you okay after the Synergy thing?” You nod casually. “After I drank about five energy bottles, I was fine.”',
    next: 'ch4_five_bottles',
  },

  ch4_five_bottles: {
    chapter: 4,
    bg: 'assets/bg_lea_bedroom.png',
    locationLabel: "LEA'S BEDROOM — FIVE BOTTLES?!",
    fx: 'none',
    sfx: 'rumble',
    mood: 'surprised',
    confidence: -6,
    item: { img: 'assets/item_energy_bottle.png', label: 'FIVE ENERGY BOTTLES?!' },
    stage: [
      { id: 'lea', x: 36, y: 12, scale: 0.88, pose: 'sit', z: 8 },
      { id: 'lezel', x: 66, y: 8, scale: 0.92, pose: 'stand', z: 9 },
    ],
    speaker: 'lezel',
    text: 'Every drop of color drains from Lezel’s face. “FIVE?!” Your hair spikes neon yellow and white in instant panic. “What, is that bad?!” When she doesn’t answer right away, the word slips straight out of your heart before you even think about it: “Please, Mom, nobody told me!”',
    next: 'ch4_could_die',
  },

  ch4_could_die: {
    chapter: 4,
    bg: 'assets/bg_lea_bedroom.png',
    locationLabel: "LEA'S BEDROOM — A MOTHER'S FEAR",
    fx: 'none',
    mood: 'sad',
    stage: [
      { id: 'lea', x: 36, y: 12, scale: 0.88, pose: 'sit', z: 8 },
      { id: 'lezel', x: 66, y: 8, scale: 0.92, pose: 'stand', z: 9 },
    ],
    speaker: 'lezel',
    text: 'Lezel’s voice trembles. “It means that you soon would die.” Your stomach drops. “But… I didn’t.” Lezel exhales shakily and sits back down beside you. “Well, if Doctor Leazi thought you were fine enough to continue your day, I guess I shouldn’t question her. But you are NOT allowed to practice tonight, and you will stay in bed.”',
    next: 'ch4_lose_child',
  },

  ch4_lose_child: {
    chapter: 4,
    bg: 'assets/bg_lea_bedroom.png',
    locationLabel: "LEA'S BEDROOM",
    fx: 'sunlight',
    mood: 'sad',
    stage: [
      { id: 'lea', x: 38, y: 12, scale: 0.88, pose: 'sit', z: 8 },
      { id: 'lezel', x: 64, y: 12, scale: 0.90, pose: 'sit', z: 8 },
    ],
    speaker: 'lezel',
    text: '“But—I have homework from Professor Sympor and Professor Zain—” “No, Lea.” Lezel’s eyes glisten with tears she’s trying to hold back. “I don’t want to lose a child I just met.” Those words hang softly in the warm air between you until you swallow hard and nod.',
    choices: [
      {
        label: 'Lean against her shoulder—“Okay, Mom. I promise I’ll rest tonight.”',
        mood: 'relaxed',
        trait: 'warm',
        confidence: 8,
        health: 10,
        love: { lezel: 8 },
        next: 'ch4_colper_interlude',
      },
      {
        label: 'Promise softly—“I didn’t mean to scare you… I’ll be careful from now on.”',
        mood: 'sad',
        trait: 'warm',
        confidence: 5,
        health: 10,
        next: 'ch4_colper_interlude',
      },
    ],
  },

  // =========================================================
  // CH4 SCENE 4: COLPER'S BRIEF CHECK-IN & LIGHTENING THE MOOD
  // =========================================================
  ch4_colper_interlude: {
    chapter: 4,
    bg: 'assets/bg_lea_bedroom.png',
    locationLabel: "LEA'S BEDROOM — FAMILY WARMTH",
    fx: 'sunlight',
    mood: 'happy',
    health: 10,
    love: { colper: 6 },
    stage: [
      { id: 'lea', x: 32, y: 12, scale: 0.88, pose: 'sit', z: 8 },
      { id: 'lezel', x: 56, y: 12, scale: 0.90, pose: 'sit', z: 7 },
      { id: 'colper', x: 80, y: 4, scale: 0.92, pose: 'stand', z: 6 },
    ],
    speaker: 'colper',
    text: 'A gentle knock sounds at the door, and Colper peeks in carrying a plate of warm dimpleberry toast and fresh orange tanuties. Seeing your quiet blue-green hair, he flicks two fingers—sending a single glowing sunlight butterfly to boop the tip of your nose! You giggle as Floofy leaps after it. “Eat up, kiddo,” Colper says warmly, ruffling your hair. “Tomorrow’s a whole new day at Linnet. I’ll leave you two to talk.”',
    next: 'ch4_boys_question',
  },

  // =========================================================
  // CH4 SCENE 5: "HOW DID IT GO WITH TORRENCE AND BIRKZ?"
  // (DYNAMICALLY BRANCHES BASED ON YOUR ACTUAL LOVE CHART!)
  // =========================================================
  ch4_boys_question: {
    chapter: 4,
    bg: 'assets/scene_ch4_heart_to_heart.png',
    locationLabel: "LEA'S BEDROOM — HEART-TO-HEART",
    fx: 'sunlight',
    mood: 'nervous',
    stage: [],
    speaker: 'lezel',
    text: 'After you finish telling her every last detail of your day, you let out a long sigh and tug your dark-blue blanket up around your knees. “What’s wrong?” asks Lezel gently. Then a playful gleam enters her sky-blue eyes as she clears her throat. “And you haven’t told me how it went with… Torrence and Birkz.”',
    nextByLoveChart: {
      dating_torrence: 'ch4_love_dating_torrence',
      dating_birkz: 'ch4_love_dating_birkz',
      crush_both: 'ch4_love_both',
      crush_torrence: 'ch4_love_torrence',
      crush_birkz: 'ch4_love_birkz',
      no_crush: 'ch4_love_none',
    },
    next: 'ch4_love_none',
  },

  // --- BRANCH A: ALREADY DATING TORRENCE ---
  ch4_love_dating_torrence: {
    chapter: 4,
    bg: 'assets/scene_ch4_heart_to_heart.png',
    locationLabel: "LEA'S BEDROOM — BOYFRIEND CONFESSION!",
    fx: 'sunlight',
    sfx: 'fanfare',
    mood: 'in_love',
    confidence: 10,
    stage: [],
    speaker: 'lezel',
    text: 'Your hair bursts bright pinkish-red before you can even open your mouth! “Actually… Torrence and I are dating,” you admit, grinning shyly. Lezel gasps and claps her hands together, beaming from ear to ear: “OH! Niesea is going to be SO thrilled—and I’m definitely arranging a cozy afternoon for the two of you when Ylera’s busy!” You squeal and hug her tight: “Thank you, Mom!”',
    next: 'ch4_goodnight',
  },

  // --- BRANCH B: ALREADY DATING BIRKZ ---
  ch4_love_dating_birkz: {
    chapter: 4,
    bg: 'assets/scene_ch4_heart_to_heart.png',
    locationLabel: "LEA'S BEDROOM — BOYFRIEND CONFESSION!",
    fx: 'sunlight',
    sfx: 'fanfare',
    mood: 'in_love',
    confidence: 10,
    stage: [],
    speaker: 'lezel',
    text: 'Your fingers brush the purple petal necklace as your hair bursts bright pinkish-red! “Actually… Birkz and I are dating,” you smile. Lezel gasps with pure delight: “That’s why he was smiling ear-to-ear when he asked to visit the woods! There are the cutest picnic spots out past the stream for you two!” You squeal and hug her: “Thank you, Mom!”',
    next: 'ch4_goodnight',
  },

  // --- BRANCH C: CRUSHES ON BOTH TORRENCE & BIRKZ ---
  ch4_love_both: {
    chapter: 4,
    bg: 'assets/scene_ch4_heart_to_heart.png',
    locationLabel: "LEA'S BEDROOM — TORN BETWEEN TWO CRUSHES",
    fx: 'sunlight',
    mood: 'embarrassed',
    stage: [],
    speaker: 'lezel',
    text: 'You shrug, your hair swirling between embarrassed orange and pinkish-red. Lezel raises an eyebrow. “Okay… I really like both of them,” you confess. Lezel smiles warmly: “Which one do you like more?” “I don’t know!” you groan, wishing one of them would like you back… “I think it’s…”',
    choices: [
      {
        label: '“…Torrence.”',
        mood: 'in_love',
        love: { torrence: 4 },
        setRel: { torrence: 'crush' },
        confidence: 6,
        next: 'ch4_love_both_react',
      },
      {
        label: '“…Birkz.”',
        mood: 'in_love',
        love: { birkz: 4 },
        setRel: { birkz: 'crush' },
        confidence: 6,
        next: 'ch4_love_both_react',
      },
    ],
  },
  ch4_love_both_react: {
    chapter: 4,
    bg: 'assets/scene_ch4_heart_to_heart.png',
    locationLabel: "LEA'S BEDROOM — HEART-TO-HEART",
    fx: 'sunlight',
    mood: 'happy',
    stage: [],
    speaker: 'lezel',
    text: 'Lezel smiles softly and squeezes your hand. “Follow your Nature heart, Lea—you don’t have to figure everything out in one night. Best of luck!”',
    next: 'ch4_goodnight',
  },

  // --- BRANCH D: CRUSH ON TORRENCE ---
  ch4_love_torrence: {
    chapter: 4,
    bg: 'assets/scene_ch4_heart_to_heart.png',
    locationLabel: "LEA'S BEDROOM — TORRENCE CRUSH",
    fx: 'sunlight',
    mood: 'in_love',
    confidence: 8,
    stage: [],
    speaker: 'lezel',
    text: '“Torrence is amazing,” you sigh dreamily, hair turning soft pinkish-red. “I think I like him.” Lezel grins mischievously. “Real-ly?” You nod! “In that case, I’ll talk to Niesea about arranging a time for you and Ylera and Torrence to meet up—except I’ll ‘accidentally’ schedule it when Ylera’s busy.” You squeal and throw your arms around Lezel: “Thank you, Mom!” “Of course,” Mom smiles.',
    next: 'ch4_goodnight',
  },

  // --- BRANCH E: CRUSH ON BIRKZ ---
  ch4_love_birkz: {
    chapter: 4,
    bg: 'assets/scene_ch4_heart_to_heart.png',
    locationLabel: "LEA'S BEDROOM — BIRKZ CRUSH",
    fx: 'sunlight',
    mood: 'in_love',
    confidence: 8,
    stage: [],
    speaker: 'lezel',
    text: '“Birkz is really cool,” you giggle, hair glowing pinkish-red as you touch the purple petal necklace. “I like him.” Lezel grins warmly. “Real-ly?” You nod! “Well, he often visits the woods behind our mansion. There are really cute date spots out there by the stream, so you two can hang out.” You squeal and hug Lezel: “Thank you, Mom!” “Of course,” Mom smiles.',
    next: 'ch4_goodnight',
  },

  // --- BRANCH F: NO CRUSHES YET ---
  ch4_love_none: {
    chapter: 4,
    bg: 'assets/scene_ch4_heart_to_heart.png',
    locationLabel: "LEA'S BEDROOM — JUST FRIENDS",
    fx: 'sunlight',
    mood: 'happy',
    confidence: 6,
    stage: [],
    speaker: 'lezel',
    text: '“Birkz and Torrence are really nice,” you say with an easy smile, hair sunny yellow. “I don’t like either of them, if that’s what you’re wondering.” “I was,” admits Lezel with a chuckle. “I’m glad you have boy friends as well as girl friends.” You smile and hug your mom tightly. “Me too.”',
    next: 'ch4_goodnight',
  },

  // =========================================================
  // CH4 FINALE: TUCKED INTO BED — REST & MYSTERY AHEAD
  // =========================================================
  ch4_goodnight: {
    chapter: 4,
    bg: 'assets/scene_ch4_goodnight.png',
    locationLabel: 'END OF CHAPTER 4 — GOODNIGHT, OPAL',
    fx: 'sunlight',
    sfx: 'fanfare',
    mood: 'relaxed',
    health: 20,
    confidence: 6,
    stage: [],
    speaker: null,
    text: 'Lezel tucks the dark-blue canopy covers around your shoulders, dims the sun-ray chandelier to a soft golden nightlight, and kisses your forehead: “Goodnight, my Opal.” As Floofy purrs beside you, your hair settles into relaxed green—yet one question still lingers in the quiet dark: why did Mom wince at Normal Land pollution? (CHAPTER 4 COMPLETE!)',
    choices: [
      { label: '▶ Continue to Chapter 5: Spiders, Darkness & Bloom Tea!', sfx: 'fanfare', mood: 'happy', next: 'ch5_start' },
      { label: '♥ Open Relationships', action: 'open_love' },
      { label: '★ Open Crystal Bird', action: 'open_bird' },
      { label: '↻ Replay Chapter 4', action: 'start_ch4' },
    ],
  },
});
