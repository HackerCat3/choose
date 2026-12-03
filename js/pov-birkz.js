// =========================================================================
// BIRKZ BOSTON — MULTI-CHAPTER POV STORYLINE: "GRAVITY & PURPLE PETALS"
// Chapters 1–6 | 25 interconnected nodes woven alongside Lea's story
// =========================================================================

Object.assign(window.STORY_CH1, {
  // =========================================================================
  // CHAPTER 1: WOODS CLEARING BEFORE SCHOOL
  // =========================================================================
  pov_birkz_start: {
    chapter: 1,
    pov: 'birkz',
    powerState: 'grounded',
    bg: 'assets/bg_purple_woods.png',
    locationLabel: 'BIRKZ’S POV — CH 1: THE PURPLE-FLOWER CLEARING',
    fx: 'sunlight',
    mood: 'relaxed',
    stage: [
      { id: 'birkz', x: 36, y: 2, scale: 0.95, pose: 'stand', z: 8 },
      { id: 'weliem', x: 74, y: 2, scale: 0.94, pose: 'stand', z: 7 },
    ],
    lines: [
      {
        speaker: 'birkz',
        text: 'Dawn sunlight filters through the purple-flowered tree beside the stream. You exhale slowly, palm lifted, and six smooth river pebbles rise off the moss in a quiet, spinning orbit.',
      },
      {
        speaker: 'birkz',
        text: 'Gravity always answers your pulse—steady when you’re calm, wild and weightless the second your heart skips. Right now, the clearing is yours alone.',
      },
      {
        speaker: 'weliem',
        text: 'A flicker of shadow darts between the trunks, and Weliem lands soundlessly on a boulder. “Show-off. You’re gonna make us late for Linnet again.”',
      },
      {
        speaker: 'birkz',
        text: 'You grin, gently lowering the pebbles back to the grass with a soft tap. “Morning to you too, Weliem. I was just warming up.”',
      },
      {
        speaker: 'weliem',
        text: '“Warming up in Colper and Lezel’s woods? Again?” Weliem tilts his head, eyes sharpening. “Come on, walk with me toward the ridge. I heard something weird last night.”',
      },
    ],
    next: 'pov_birkz_ch1_rumors',
  },

  pov_birkz_ch1_rumors: {
    chapter: 1,
    pov: 'birkz',
    powerState: 'heavy',
    bg: 'assets/bg_woods_spot.png',
    locationLabel: 'BIRKZ’S POV — CH 1: WHISPERS OF THE NORMAL LAND',
    fx: 'mist',
    mood: 'nervous',
    stage: [
      { id: 'birkz', x: 32, y: 2, scale: 0.95, pose: 'stand', z: 8 },
      { id: 'weliem', x: 70, y: 2, scale: 0.94, pose: 'stand', z: 7 },
    ],
    lines: [
      {
        speaker: 'weliem',
        text: '“My parents were whispering past midnight,” Weliem says, keeping his voice low as mist curls around your boots. “The Normal Land’s getting hit with strange pollution—smoke that doesn’t act natural.”',
      },
      {
        speaker: 'birkz',
        text: 'Your shoulders tighten, and a nearby fallen branch presses heavier into the dirt. “Pollution? From what? Nobody in Nature would ever mess with the Normal Land like that.”',
      },
      {
        speaker: 'weliem',
        text: '“Exactly. Which means somebody else is.” Weliem pauses, then lets out a dry half-laugh. “Oh—and speaking of things nobody saw coming… did you hear about the new girl starting at Linnet today?”',
      },
      {
        speaker: 'birkz',
        text: '“Everyone heard,” you admit, rubbing the back of your neck. “Lea Tersen. Raised in the Normal Land, walked into the Testing Dome, and scored a flat one thousand.”',
      },
      {
        speaker: 'weliem',
        text: '“A thousand,” Weliem repeats, shaking his head. “Perfectly round pendant. Everyone’s already treating her like a myth before she’s even set foot in a hallway.”',
      },
    ],
    choices: [
      {
        label: '“Honestly? I hope she’s just a regular person under all the hype. Must be lonely.”',
        confidence: 5,
        love: { birkz: 4, weliem: 2 },
        boyLove: { birkz: 5, weliem: 3 },
        setFlags: { birkz_ch1_empathetic: true },
        next: 'pov_birkz_ch1_linnet_bell',
      },
      {
        label: '“A thousand or not, if something’s creeping out of the Normal Land, we stay sharp.”',
        confidence: 6,
        love: { weliem: 5, birkz: 2 },
        boyLove: { weliem: 6, birkz: 3 },
        setFlags: { birkz_ch1_protective: true },
        next: 'pov_birkz_ch1_linnet_bell',
      },
    ],
  },

  pov_birkz_ch1_linnet_bell: {
    chapter: 1,
    pov: 'birkz',
    powerState: 'floating',
    bg: 'assets/bg_linnet_hallway.png',
    locationLabel: 'BIRKZ’S POV — CH 1: FIRST GLIMPSE AT LINNET',
    fx: 'sunlight',
    mood: 'surprised',
    stage: [
      { id: 'birkz', x: 24, y: 2, scale: 0.94, pose: 'stand', z: 8 },
      { id: 'weliem', x: 46, y: 2, scale: 0.92, pose: 'stand', z: 7 },
      { id: 'lea', x: 78, y: 2, scale: 0.90, pose: 'stand', z: 6 },
    ],
    lines: [
      {
        speaker: 'birkz',
        text: 'Five minutes later, you Mist into Linnet’s bright, towering hallway—and stop dead in your tracks halfway to your locker.',
      },
      {
        speaker: 'birkz',
        text: 'Down by lockers 307 and 308 stands a girl with Torrence and Ylera. As she laughs nervously at something Ylera says, her opalescent hair shimmers from soft pearl into bright, unmistakable amber.',
      },
      {
        speaker: 'birkz',
        text: 'Your breath catches. For one ridiculous second, you forget to keep your Gravity anchored—and your entire stack of books drifts cleanly out of your arms and hovers three feet in the air!',
      },
      {
        speaker: 'weliem',
        text: 'Weliem snatches a floating notebook out of midair and smirks right in your face. “Whoa there, Boston. You haven’t even said hi yet and you’re already losing gravity.”',
      },
      {
        speaker: 'birkz',
        text: '“Shut up,” you mutter, snatching your books back as heat climbs your ears. Still… you can’t stop glancing back down the hall. Something tells you today is going to change everything.',
      },
    ],
    next: 'pov_birkz_ch2_synergy_pair',
  },

  // =========================================================================
  // CHAPTER 2: SYNERGY LAB & INFIRMARY VIGIL
  // =========================================================================
  pov_birkz_ch2_synergy_pair: {
    chapter: 2,
    pov: 'birkz',
    powerState: 'warm',
    bg: 'assets/bg_synergy_gym.png',
    locationLabel: 'BIRKZ’S POV — CH 2: SYNERGY LAB PARTNERS',
    fx: 'bubbles',
    mood: 'happy',
    stage: [
      { id: 'coach_semenaia', x: 18, y: 2, scale: 0.94, pose: 'stand', z: 6 },
      { id: 'birkz', x: 46, y: 2, scale: 0.95, pose: 'stand', z: 8 },
      { id: 'lea', x: 76, y: 2, scale: 0.92, pose: 'stand', z: 7 },
    ],
    lines: [
      {
        speaker: 'coach_semenaia',
        text: '“Boston! Tersen! Mat four!” Coach Semenaia’s whistle echoes across the high-ceilinged Synergy Lab. “Show me what Gravity and Bubbling can do together!”',
      },
      {
        speaker: 'birkz',
        text: 'Your heart gives a bright, unexpected thump. Up close, Lea’s eyes are wide and earnest, her hair flickering with nervous gold sparks.',
      },
      {
        speaker: 'birkz',
        text: 'You step onto the mat with an easy smile. “Hey. I’m Birkz. Don’t worry—Coach sounds scary, but she mostly just likes big explosions.”',
      },
      {
        speaker: 'lea',
        mood: 'embarrassed',
        text: 'A real smile breaks across her face, softening the tension in her shoulders. “I’m Lea. And I already accidentally blasted Professor Carlevity across a room today, so… maybe we skip the explosions?”',
      },
      {
        speaker: 'birkz',
        text: 'You laugh—warmth blooming straight through your chest. “Deal. You make the bubble, I’ll handle the weight. We’ve got this, partner.”',
      },
    ],
    choices: [
      {
        label: 'Hold out both hands calmly: “Look at me, Lea—my Gravity’s got you.”',
        confidence: 6,
        love: { birkz: 6 },
        boyLove: { birkz: 7 },
        setFlags: { birkz_synergy_steady: true },
        next: 'pov_birkz_ch2_bubble_surge',
      },
      {
        label: 'Grin playfully: “Try to lift me off the mat—I bet you’re stronger than you think!”',
        confidence: 5,
        love: { birkz: 5 },
        boyLove: { birkz: 5 },
        setFlags: { birkz_synergy_playful: true },
        next: 'pov_birkz_ch2_bubble_surge',
      },
    ],
  },

  pov_birkz_ch2_bubble_surge: {
    chapter: 2,
    pov: 'birkz',
    powerState: 'heavy',
    bg: 'assets/scene_ch2_synergy_gym.png',
    locationLabel: 'BIRKZ’S POV — CH 2: THE BUBBLE SURGE',
    fx: 'bubbles',
    sfx: 'rumble',
    shake: true,
    mood: 'stressed',
    stage: [],
    lines: [
      {
        speaker: 'birkz',
        text: 'At first it’s pure magic—a luminous, iridescent bubble wraps around you and lifts you effortlessly off the gym floor, shimmering like liquid opal.',
      },
      {
        speaker: 'birkz',
        text: 'Then the air pressure drops. The bubble swells too fast, humming with blinding energy, and you look down to see Lea’s face going dangerously pale!',
      },
      {
        speaker: 'lea',
        mood: 'stressed',
        text: 'Her knees tremble against the mat, her hair flashing frantic white-gold as the giant bubble drinks way too much of her own strength.',
      },
      {
        speaker: 'birkz',
        text: 'Panic slams into your ribs. You press your palms against the shimmering wall, shouting through the roar of energy: “Lea! STOP! Let it go—you’re draining yourself!”',
      },
      {
        speaker: 'birkz',
        text: 'She can’t hear you through the storm of light. Her eyelids flutter shut, and she starts to fall!',
      },
    ],
    choices: [
      {
        label: 'Drop your own shield and cushion Lea’s fall with gentle Gravity first',
        major: true,
        confidence: 7,
        love: { birkz: 8 },
        boyLove: { birkz: 8 },
        setFlags: { birkz_caught_lea: true },
        next: 'pov_birkz_ch2_infirmary_rush',
      },
      {
        label: 'Anchor the surging bubble with heavy Gravity to absorb the backlash yourself',
        major: true,
        confidence: 6,
        health: -5,
        love: { birkz: 9 },
        boyLove: { birkz: 9 },
        setFlags: { birkz_absorbed_shock: true },
        next: 'pov_birkz_ch2_infirmary_rush',
      },
    ],
  },

  pov_birkz_ch2_infirmary_rush: {
    chapter: 2,
    pov: 'birkz',
    powerState: 'heavy',
    bg: 'assets/bg_infirmary.png',
    locationLabel: 'BIRKZ’S POV — CH 2: FIVE BOTTLES OF ENERGY',
    fx: 'mist',
    mood: 'sad',
    item: { img: 'assets/item_energy_bottle.png', label: '5 BOTTLES OF ENERGY' },
    stage: [
      { id: 'birkz', x: 24, y: 10, scale: 0.90, pose: 'sit', z: 7 },
      { id: 'lea', x: 52, y: 14, scale: 0.88, pose: 'bed', z: 8 },
      { id: 'doctor_leazi', x: 80, y: 4, scale: 0.95, pose: 'stand', z: 6 },
    ],
    lines: [
      {
        speaker: 'doctor_leazi',
        text: '“Five whole bottles of energy,” Doctor Leazi murmurs, setting the last empty glass vial onto the tray. “She pulled far too much at once—luckily she only blacked out.”',
      },
      {
        speaker: 'birkz',
        text: 'You don’t move an inch from the stool beside her cot. Your fingers stay wrapped carefully around her cold hand, willing warmth back into it.',
      },
      {
        speaker: 'birkz',
        text: 'Every pebble in your jacket pocket is hovering half an inch above the fabric—your Gravity always betrays you when you’re terrified.',
      },
      {
        speaker: 'lea',
        mood: 'sad',
        text: 'Finally, her lashes flutter. “Birkz…?” she whispers, blinking up at the bright ceiling.',
      },
      {
        speaker: 'birkz',
        text: 'Relief crashes over you so hard you almost laugh. “Hey. Hey, you’re okay. I tried to tell you to stop—don’t ever scare me like that again, alright?”',
      },
    ],
    next: 'pov_birkz_ch2_infirmary_rival',
  },

  pov_birkz_ch2_infirmary_rival: {
    chapter: 2,
    pov: 'birkz',
    powerState: 'grounded',
    bg: 'assets/scene_ch2_infirmary.png',
    locationLabel: 'BIRKZ’S POV — CH 2: TWO HANDS, ONE HEARTBEAT',
    fx: 'sunlight',
    mood: 'surprised',
    stage: [],
    lines: [
      {
        speaker: 'torrence',
        text: 'The infirmary doors burst open. “Only?!” Torrence rushes to the other side of Lea’s cot, catching her free hand while Ylera peeks anxiously over his shoulder.',
      },
      {
        speaker: 'ylera',
        text: '“Lea! Leazi had to give you FIVE bottles of energy before you woke up! I thought I was gonna faint just watching!”',
      },
      {
        speaker: 'birkz',
        text: 'Across the cot, your eyes meet Torrence’s. He’s holding her right hand; you’re still holding her left. Neither of you lets go.',
      },
      {
        speaker: 'torrence',
        text: '“Thanks for getting her here, Birkz,” Torrence says—sincere, though there’s a flicker of quiet, unmistakable tension in his wind-bright eyes.',
      },
      {
        speaker: 'birkz',
        text: 'Oh. So he’s already falling for her too. Your thumb brushes gently across Lea’s knuckles as you decide how to play this.',
      },
    ],
    choices: [
      {
        label: 'Squeeze Lea’s hand softly and smile only at her: “I’m right here, partner.”',
        confidence: 6,
        love: { birkz: 7 },
        boyLove: { birkz: 8 },
        setRel: { birkz: 'friend' },
        setBoyRel: { birkz: 'close_friend' },
        setFlags: { birkz_infirmary_devoted: true },
        next: 'pov_birkz_ch2_hallway_after',
      },
      {
        label: 'Nod respectfully to Torrence and crack a grin to make Lea laugh',
        confidence: 5,
        love: { birkz: 5, torrence: 3 },
        boyLove: { birkz: 6, torrence: 4 },
        setFlags: { birkz_infirmary_graceful: true },
        next: 'pov_birkz_ch2_hallway_after',
      },
    ],
  },

  pov_birkz_ch2_hallway_after: {
    chapter: 2,
    pov: 'birkz',
    powerState: 'warm',
    bg: 'assets/bg_linnet_hallway.png',
    locationLabel: 'BIRKZ’S POV — CH 2: AFTER THE INFIRMARY',
    fx: 'sunlight',
    mood: 'happy',
    stage: [
      { id: 'birkz', x: 50, y: 2, scale: 0.95, pose: 'stand', z: 8 },
    ],
    lines: [
      {
        speaker: 'birkz',
        text: 'Once Doctor Leazi clears Lea for lunch, you step out into the sunlit corridor and lean back against the cool stone wall.',
      },
      {
        speaker: 'birkz',
        text: 'Your palm still remembers the warmth of her fingers. Everyone at Linnet looks at Lea and sees a 1000-score legend—a test score, a rumor, a miracle.',
      },
      {
        speaker: 'birkz',
        text: 'You saw a girl who pushed herself past empty just to prove she belonged, and still apologized for scaring you.',
      },
      {
        speaker: 'birkz',
        text: 'A tiny pebble slips from your cuff and spins happily above your fingertip. “Alright, Lea Tersen,” you murmur to yourself. “Let’s make sure you actually get a good day out of this place.”',
      },
    ],
    next: 'pov_birkz_ch3_lunch',
  },

  // =========================================================================
  // CHAPTER 3: LUNCH & THE PURPLE-PETAL NECKLACE
  // =========================================================================
  pov_birkz_ch3_lunch: {
    chapter: 3,
    pov: 'birkz',
    powerState: 'warm',
    bg: 'assets/bg_lunchroom.png',
    locationLabel: 'BIRKZ’S POV — CH 3: LINNET LUNCHROOM',
    fx: 'sunlight',
    mood: 'happy',
    item: { img: 'assets/item_treat.png', label: 'BREAD, TANUTIES & WELMELUT SOUP' },
    stage: [
      { id: 'birkz', x: 22, y: 12, scale: 0.88, pose: 'sit', z: 6 },
      { id: 'lea', x: 46, y: 12, scale: 0.90, pose: 'sit', z: 8 },
      { id: 'torrence', x: 68, y: 12, scale: 0.88, pose: 'sit', z: 6 },
      { id: 'iezen', x: 86, y: 12, scale: 0.88, pose: 'sit', z: 5 },
    ],
    lines: [
      {
        speaker: 'birkz',
        text: 'In the buzzing lunchroom, you hop up the instant Lea arrives without a tray. “I’ll show you the food room!” You and Ylera load her up with warm bread, sweet orange tanuties, and lumpy welmelut soup.',
      },
      {
        speaker: 'birkz',
        text: 'When you walk back to the table, you nearly choke laughing—Iezen has leaned right into Torrence’s personal space, batting her eyelashes while Torrence turns bright tomato-red!',
      },
      {
        speaker: 'iezen',
        text: '“Oh, Torrence, you’re so funny,” Iezen coos, shooting a razor-sharp glare across the table at Lea.',
      },
      {
        speaker: 'birkz',
        text: 'You lean sideways toward Lea, keeping your voice just low enough for only her to hear. “Five gold coins says Torrence’s wind power launches him straight through the ceiling in three… two…”',
      },
      {
        speaker: 'lea',
        mood: 'happy',
        text: 'Lea covers her mouth, dissolving into helpless giggles—and right before your eyes, her hair blooms bright, radiant sunny yellow!',
      },
      {
        speaker: 'birkz',
        text: 'Worth it. Seeing her laugh like that feels like sunlight hitting your chest straight on.',
      },
    ],
    next: 'pov_birkz_ch3_ylera_spark',
  },

  pov_birkz_ch3_ylera_spark: {
    chapter: 3,
    pov: 'birkz',
    powerState: 'floating',
    bg: 'assets/bg_linnet_hallway.png',
    locationLabel: 'BIRKZ’S POV — CH 3: HALLWAY BANTER WITH YLERA',
    fx: 'sunlight',
    mood: 'happy',
    stage: [
      { id: 'birkz', x: 34, y: 2, scale: 0.95, pose: 'stand', z: 8 },
      { id: 'ylera', x: 70, y: 2, scale: 0.92, pose: 'stand', z: 7 },
    ],
    lines: [
      {
        speaker: 'ylera',
        text: 'After lunch, Torrence sweeps Lea off toward Tidal Power Study, leaving you walking down the sunlit corridor beside Ylera. She points straight at your pocket. “Uh, Birkz? Your rock is escaping.”',
      },
      {
        speaker: 'birkz',
        text: 'You slap a hand over the tiny floating pebble before it can bounce off a chandelier. “It’s not escaping, it’s… stretching its legs.”',
      },
      {
        speaker: 'ylera',
        text: 'Ylera giggles, sparkling lavender mist curling playfully around her curls. “Right. Totally not because you made Lea’s hair turn sunshine-yellow five minutes ago.”',
      },
      {
        speaker: 'birkz',
        text: '“Hey, you’re the one who shoved welmelut soup onto her tray like a mad scientist,” you tease back, bumping her shoulder gently.',
      },
      {
        speaker: 'ylera',
        text: 'Ylera pauses, her bright eyes softening with genuine warmth as she looks up at you. “You’re really good to her, Birkz. Honestly… you’re pretty easy to be around, you know?”',
      },
    ],
    choices: [
      {
        label: 'Smile sheepishly: “I just want Lea to feel like she’s got a safe place here, Ylera.”',
        confidence: 5,
        love: { birkz: 6, ylera: 4 },
        boyLove: { birkz: 7, ylera: 4 },
        setFlags: { birkz_all_in_lea: true },
        next: 'pov_birkz_ch3_woods_wait',
      },
      {
        label: 'Flash a warm, sparkling grin back: “You’re pretty easy to be around yourself, Ylera.”',
        confidence: 6,
        love: { ylera: 8, birkz: 2 },
        boyLove: { ylera: 9, birkz: 2 },
        setFlags: { birkz_ylera_spark: true },
        next: 'pov_birkz_ch3_woods_wait',
      },
    ],
  },

  pov_birkz_ch3_woods_wait: {
    chapter: 3,
    pov: 'birkz',
    powerState: 'floating',
    bg: 'assets/bg_purple_woods.png',
    locationLabel: 'BIRKZ’S POV — CH 3: WEAVING THE PURPLE PETAL',
    fx: 'sunlight',
    mood: 'nervous',
    item: { img: 'assets/item_petal_necklace.png', label: 'GOLD STRING & PURPLE PETAL' },
    stage: [
      { id: 'birkz', x: 50, y: 12, scale: 0.92, pose: 'sit', z: 8 },
    ],
    lines: [
      {
        speaker: 'birkz',
        text: 'After the final bell, you Mist back to your favorite spot—the quiet clearing past Colper and Lezel’s mansion, where the tiny stream murmurs beneath the purple-flowered tree.',
      },
      {
        speaker: 'birkz',
        text: 'Resting a delicate strand of gold string across your palm, you summon your gentlest Gravity. One unbroken purple petal drifts down from the highest branch and hovers between your fingers.',
      },
      {
        speaker: 'birkz',
        text: 'Carefully—so carefully your breath catches—you guide the gold thread through the petal’s stem and knot it with a tiny weightless twist. No cracks. No bruises. Perfect.',
      },
      {
        speaker: 'birkz',
        showIf: { flag: 'birkz_ylera_spark' },
        text: 'You smile faintly thinking of Ylera’s teasing in the hall—she’s genuinely sweet—yet somehow your hands still ended up crafting this for Lea.',
      },
      {
        speaker: 'birkz',
        text: 'Footsteps rustle along the mossy path. You glance up—and your heart leaps straight into your throat.',
      },
    ],
    next: 'pov_birkz_ch3_lea_arrives',
  },

  pov_birkz_ch3_lea_arrives: {
    chapter: 3,
    pov: 'birkz',
    powerState: 'warm',
    bg: 'assets/bg_purple_woods.png',
    locationLabel: 'BIRKZ’S POV — CH 3: NOT ALONE IN THE WOODS',
    fx: 'sunlight',
    mood: 'happy',
    stage: [
      { id: 'lea', x: 36, y: 14, scale: 0.88, pose: 'sit', z: 7 },
      { id: 'birkz', x: 64, y: 14, scale: 0.88, pose: 'sit', z: 8 },
    ],
    lines: [
      {
        speaker: 'birkz',
        text: 'Lea stands in the golden light, practicing tiny flickers of water and light, her shoulders still worn out from Professor Zain’s Elemental class. You step out with a soft grin. “I’m not alone, am I?”',
      },
      {
        speaker: 'lea',
        mood: 'surprised',
        text: 'She whirls around, eyes going wide—then relaxes completely the second she sees it’s you. “Birkz! What are you doing here?”',
      },
      {
        speaker: 'birkz',
        text: 'You sit beside her on the soft mossy bank, absentmindedly twirling a cluster of purple blossoms. “Your parents let me hang out here. Best quiet spot in all of Nature.”',
      },
      {
        speaker: 'lea',
        mood: 'relaxed',
        text: '“It really is,” Lea sighs, letting her shoulders drop as the stream sparkles beside you. “Everyone at Linnet expects me to know everything already… out here, I can just breathe.”',
      },
      {
        speaker: 'birkz',
        text: 'Your heart aches with tenderness. Reaching into your palm, you lift the gold string so the purple petal catches the afternoon sun.',
      },
    ],
    next: 'pov_birkz_ch3_petal_necklace',
  },

  pov_birkz_ch3_petal_necklace: {
    chapter: 3,
    pov: 'birkz',
    powerState: 'floating',
    bg: 'assets/scene_ch3_petal_necklace.png',
    locationLabel: 'BIRKZ’S POV — CH 3: THE PURPLE-PETAL NECKLACE',
    fx: 'sunlight',
    mood: 'in_love',
    item: { img: 'assets/item_petal_necklace.png', label: 'PURPLE-PETAL NECKLACE' },
    stage: [],
    lines: [
      {
        speaker: 'birkz',
        text: '“For you,” you say softly, holding the gold-string necklace out between you.',
      },
      {
        speaker: 'lea',
        mood: 'surprised',
        text: 'Lea gasps, her fingers hovering near the delicate purple petal as if it might vanish. “Birkz… did you make this?”',
      },
      {
        speaker: 'birkz',
        text: '“With a little Gravity help,” you admit, ears warming. “So whenever Linnet gets loud or scary, you’ve got a piece of the quiet woods with you.”',
      },
      {
        speaker: 'lea',
        mood: 'in_love',
        text: 'Slowly, her opalescent hair shifts into the softest, most breathtaking shade of rose-pink. She tilts her head slightly, trusting you completely.',
      },
      {
        speaker: 'birkz',
        text: 'Your heart hammers against your ribs. For a second, the whole clearing—the stream, the breeze, the golden afternoon—shrinks down to just the two of you.',
      },
    ],
    choices: [
      {
        label: 'Fasten the necklace gently around her neck and confess how special she is',
        major: true,
        mood: 'in_love',
        confidence: 8,
        love: { birkz: 10 },
        boyLove: { birkz: 10 },
        setRel: { birkz: 'crush' },
        setBoyRel: { birkz: 'crush' },
        setFlags: { birkz_confessed_woods: true },
        next: 'pov_birkz_ch3_confess_soft',
      },
      {
        label: 'Get so nervously smitten that a ring of glowing pebbles floats around you both',
        major: true,
        mood: 'in_love',
        confidence: 6,
        love: { birkz: 9 },
        boyLove: { birkz: 9 },
        setRel: { birkz: 'crush' },
        setBoyRel: { birkz: 'crush' },
        setFlags: { birkz_floating_pebbles: true },
        next: 'pov_birkz_ch3_pebbles_float',
      },
    ],
  },

  pov_birkz_ch3_confess_soft: {
    chapter: 3,
    pov: 'birkz',
    powerState: 'warm',
    bg: 'assets/scene_ch3_petal_necklace.png',
    locationLabel: 'BIRKZ’S POV — CH 3: A PROMISE BY THE STREAM',
    fx: 'sunlight',
    sfx: 'chime',
    mood: 'in_love',
    stage: [],
    lines: [
      {
        speaker: 'birkz',
        text: 'You lean in slowly, slipping the gold string behind her neck. Your fingers brush the warm skin below her hair, lingering for one breathless second after the knot settles.',
      },
      {
        speaker: 'birkz',
        text: 'Then you take both of her hands between yours. “I’m here if you need anything, Lea. You’re… honestly the most special person I’ve ever met.”',
      },
      {
        speaker: 'lea',
        mood: 'in_love',
        text: 'Lea’s fingers curl tightly around yours, her hair glowing radiant pink-and-gold. “Birkz… thank you. I don’t know what I would’ve done today without you.”',
      },
      {
        speaker: 'birkz',
        text: 'She fingers the purple petal resting over her heart, and you know right then and there: you are hopelessly, completely gone for Lea Tersen.',
      },
    ],
    next: 'pov_birkz_ch4_weliem_tease',
  },

  pov_birkz_ch3_pebbles_float: {
    chapter: 3,
    pov: 'birkz',
    powerState: 'floating',
    bg: 'assets/scene_ch3_petal_necklace.png',
    locationLabel: 'BIRKZ’S POV — CH 3: ZERO GRAVITY JITTERS',
    fx: 'sunlight',
    sfx: 'chime',
    mood: 'embarrassed',
    stage: [],
    lines: [
      {
        speaker: 'birkz',
        text: 'As you gently fasten the gold string around her neck, her nearness makes your pulse spike—and suddenly a whole ring of smooth stream pebbles and purple petals lifts off the moss and swirls around you both!',
      },
      {
        speaker: 'lea',
        mood: 'happy',
        text: 'Lea laughs in pure wonder, reaching out to tap a floating purple petal. “Whoa! Birkz, are you doing that on purpose?”',
      },
      {
        speaker: 'birkz',
        text: '“Nope!” you blurt, blushing furiously as you take her hand to steady yourself. “My Gravity just… totally loses its mind whenever you smile like that.”',
      },
      {
        speaker: 'lea',
        mood: 'in_love',
        text: 'Her hair bursts bright pinkish-red, and she squeezes your hand back. “Well… I hope it never completely behaves, then.”',
      },
    ],
    next: 'pov_birkz_ch4_weliem_tease',
  },

  // =========================================================================
  // CHAPTER 4: EVENING REFLECTIONS & GRAVITY JITTERS
  // =========================================================================
  pov_birkz_ch4_weliem_tease: {
    chapter: 4,
    pov: 'birkz',
    powerState: 'floating',
    bg: 'assets/bg_woods_spot.png',
    locationLabel: 'BIRKZ’S POV — CH 4: WELIEM KNOWS EVERYTHING',
    fx: 'sunlight',
    mood: 'embarrassed',
    stage: [
      { id: 'birkz', x: 34, y: 2, scale: 0.95, pose: 'stand', z: 8 },
      { id: 'weliem', x: 70, y: 2, scale: 0.94, pose: 'stand', z: 7 },
    ],
    lines: [
      {
        speaker: 'weliem',
        text: 'The next evening, Weliem watches a pinecone levitate lazily behind your head and bursts out laughing. “You made her a purple-petal necklace?! Oh, you’ve got it BAD, Boston.”',
      },
      {
        speaker: 'birkz',
        text: '“It was just a nice gesture!” you protest, swatting the floating pinecone back into the grass. “She had a rough first week at Linnet!”',
      },
      {
        speaker: 'weliem',
        text: '“Uh-huh. And I’m sure your Gravity turns the forest floor into a snow globe every time you say ‘Lea’ purely by coincidence.”',
      },
      {
        speaker: 'birkz',
        showIf: { flag: 'birkz_confessed_woods' },
        text: 'You rub the back of your neck, unable to hide your grin. “Okay, fine! She looked at me with that rose-pink hair and I forgot how planets orbit.”',
      },
      {
        speaker: 'weliem',
        text: 'Weliem’s teasing grin softens into something quieter. “Just… be careful, okay? I heard Lezel panicked about the five energy bottles and put Lea on strict bed rest.”',
      },
    ],
    next: 'pov_birkz_ch4_bed_rest_worry',
  },

  pov_birkz_ch4_bed_rest_worry: {
    chapter: 4,
    pov: 'birkz',
    powerState: 'heavy',
    bg: 'assets/bg_purple_woods.png',
    locationLabel: 'BIRKZ’S POV — CH 4: WORRYING UNDER THE PURPLE TREE',
    fx: 'mist',
    mood: 'sad',
    item: { img: 'assets/item_bird.png', label: 'CRYSTAL BIRD MESSAGE' },
    stage: [
      { id: 'birkz', x: 50, y: 12, scale: 0.92, pose: 'sit', z: 8 },
    ],
    lines: [
      {
        speaker: 'birkz',
        text: 'Twilight settles over the purple-flower clearing. Alone by the stream, you pull out your Crystal Bird and stare at Lea’s smiling icon.',
      },
      {
        speaker: 'birkz',
        text: 'Bed rest. Lezel must be terrified of losing her—and honestly, thinking back to the Synergy Lab mat, your chest still tightens with guilt.',
      },
      {
        speaker: 'birkz',
        text: 'A single purple petal drifts down from the branch overhead and lands right beside your boot. You catch it gently with Gravity, spinning it slowly above your palm.',
      },
      {
        speaker: 'birkz',
        text: 'You tap the crystal gently so it chimes a soft, low note, recording a short message to brighten her quiet bedroom.',
      },
    ],
    choices: [
      {
        label: 'Send a heartfelt message: “The clearing’s way too quiet without you. Rest up, okay?”',
        confidence: 5,
        love: { birkz: 6 },
        boyLove: { birkz: 7 },
        setFlags: { birkz_ch4_sweet_msg: true },
        next: 'pov_birkz_ch5_jezzy_clue',
      },
      {
        label: 'Send a playful message: “Save a dimpleberry muffin—I’m breaking you out of boredom soon!”',
        confidence: 6,
        love: { birkz: 5 },
        boyLove: { birkz: 5 },
        setFlags: { birkz_ch4_playful_msg: true },
        next: 'pov_birkz_ch5_jezzy_clue',
      },
    ],
  },

  // =========================================================================
  // CHAPTER 5: THE WOODS PACT & JEALOUSY BEAT
  // =========================================================================
  pov_birkz_ch5_jezzy_clue: {
    chapter: 5,
    pov: 'birkz',
    powerState: 'heavy',
    bg: 'assets/bg_woods_spot.png',
    locationLabel: 'BIRKZ’S POV — CH 5: THE SECRET ABOUT JEZZY',
    fx: 'mist',
    mood: 'stressed',
    stage: [
      { id: 'birkz', x: 32, y: 2, scale: 0.95, pose: 'stand', z: 8 },
      { id: 'weliem', x: 70, y: 2, scale: 0.94, pose: 'stand', z: 7 },
    ],
    lines: [
      {
        speaker: 'weliem',
        text: '“Birkz—stop everything,” Weliem says, emerging from the shadows with his jaw tight. “I told Lea what I overheard. She has a younger brother—Jezzy. He disappeared years ago.”',
      },
      {
        speaker: 'birkz',
        text: 'Every pebble within ten feet slams straight down into the dirt under your sudden surge of Gravity. “Wait—Lea has a brother? And Colper and Lezel never told her?”',
      },
      {
        speaker: 'weliem',
        text: '“Never. And whatever’s polluting the Normal Land is tied to whoever took him.” Weliem meets your eyes steadily. “She’s going to confront Colper soon. When she needs us, we drop everything.”',
      },
      {
        speaker: 'birkz',
        text: '“Not even a question,” you say immediately, fists clenching. “She’s not facing that alone—not while I’m breathing.”',
      },
      {
        speaker: 'weliem',
        text: '“Good. Oh—and before you go heroic on me… she’s heading to Bloom with Ylera and Torrence this afternoon to take her mind off things.”',
      },
    ],
    next: 'pov_birkz_ch5_bloom_ache',
  },

  pov_birkz_ch5_bloom_ache: {
    chapter: 5,
    pov: 'birkz',
    powerState: 'heavy',
    bg: 'assets/bg_bloom_plaza.png',
    locationLabel: 'BIRKZ’S POV — CH 5: ACROSS BLOOM PLAZA',
    fx: 'sunlight',
    mood: 'sad',
    stage: [
      { id: 'birkz', x: 18, y: 2, scale: 0.94, pose: 'stand', z: 8 },
      { id: 'lea', x: 54, y: 2, scale: 0.90, pose: 'stand', z: 7 },
      { id: 'torrence', x: 72, y: 2, scale: 0.92, pose: 'stand', z: 6 },
      { id: 'ylera', x: 88, y: 2, scale: 0.88, pose: 'stand', z: 5 },
    ],
    lines: [
      {
        speaker: 'birkz',
        text: 'Later that afternoon, while running an errand for your mom in Bloom Plaza, you freeze beside the archway.',
      },
      {
        speaker: 'birkz',
        text: 'Across the sunlit square by the fountain, Lea walks between Ylera and Torrence. Torrence leans down to say something, and a breeze lifts her hair as it flickers unmistakable warm pink.',
      },
      {
        speaker: 'torrence',
        text: 'Even from across the plaza, you can tell Torrence isn’t hiding how he feels anymore—he’s looking at Lea like she’s the only star in the sky.',
      },
      {
        speaker: 'birkz',
        text: 'A sharp, quiet ache settles right under your ribs. Your boots feel twice as heavy against the cobblestones.',
      },
      {
        speaker: 'birkz',
        text: 'Torrence is charming, confident, a Tidal who shares her classes and her power studies. What if… when everything settles down… she chooses him?',
      },
    ],
    next: 'pov_birkz_ch5_bold_decision',
  },

  pov_birkz_ch5_bold_decision: {
    chapter: 5,
    pov: 'birkz',
    powerState: 'grounded',
    bg: 'assets/bg_bloom_tea.png',
    locationLabel: 'BIRKZ’S POV — CH 5: THE PROMISE TO YOURSELF',
    fx: 'sunlight',
    mood: 'relaxed',
    stage: [
      { id: 'birkz', x: 50, y: 12, scale: 0.92, pose: 'sit', z: 8 },
    ],
    lines: [
      {
        speaker: 'birkz',
        text: 'You slip into a quiet corner bench near Bloom Tea House, cupping a warm mug between your palms until your Gravity steadies.',
      },
      {
        speaker: 'birkz',
        text: 'Jealousy isn’t who you want to be. Lea didn’t ask for a tug-of-war—she’s carrying a missing brother, a 1000-score secret, and a whole new world on her shoulders.',
      },
      {
        speaker: 'birkz',
        text: 'Still… you remember the way she touched the purple-petal necklace at her throat. You remember her laugh in the lunchroom and the trust in her eyes by the stream.',
      },
      {
        speaker: 'birkz',
        text: 'If you stay quiet out of fear, you’ll never forgive yourself. You take a slow, steady breath and make up your mind.',
      },
    ],
    choices: [
      {
        label: 'Be bold: “Next time we’re alone, I’m telling Lea exactly how much she means to me.”',
        major: true,
        confidence: 8,
        love: { birkz: 8 },
        boyLove: { birkz: 8 },
        setFlags: { birkz_bold_vow: true },
        next: 'pov_birkz_ch6_bird_call',
      },
      {
        label: 'Stay selfless: “No matter who she chooses, I’ll always be the one who catches her.”',
        major: true,
        confidence: 7,
        love: { birkz: 7 },
        boyLove: { birkz: 8 },
        setFlags: { birkz_selfless_vow: true },
        next: 'pov_birkz_ch6_bird_call',
      },
    ],
  },

  // =========================================================================
  // CHAPTER 6: CRYSTAL BIRD EMERGENCY, "BIRKZEA" & TECHIES
  // =========================================================================
  pov_birkz_ch6_bird_call: {
    chapter: 6,
    pov: 'birkz',
    powerState: 'heavy',
    bg: 'assets/bg_woods_spot.png',
    locationLabel: 'BIRKZ’S POV — CH 6: CRYSTAL BIRD EMERGENCY',
    fx: 'mist',
    sfx: 'chime',
    mood: 'surprised',
    item: { img: 'assets/item_bird.png', label: 'CRYSTAL BIRD — GROUP CALL' },
    stage: [
      { id: 'birkz', x: 34, y: 2, scale: 0.95, pose: 'stand', z: 8 },
      { id: 'weliem', x: 70, y: 2, scale: 0.94, pose: 'stand', z: 7 },
    ],
    lines: [
      {
        speaker: 'birkz',
        text: 'The next morning, your Crystal Bird chimes urgently in your palm. You tap it open—and your heart drops.',
      },
      {
        speaker: 'lea',
        mood: 'sad',
        text: 'Lea’s tear-streaked face shimmers on the crystal, her voice trembling from the purple-flower clearing: “I found a lot of info.”',
      },
      {
        speaker: 'birkz',
        text: 'You don’t even hesitate. “Hold on, Lea! Don’t move—we’re Misting over right now!”',
      },
      {
        speaker: 'weliem',
        text: 'Weliem steps right beside you, shadows already coiling tight. “Stay put. Ten seconds.”',
      },
      {
        speaker: 'birkz',
        text: 'You picture the purple-flowered tree, pull silver mist around your shoulders, and vanish.',
      },
    ],
    next: 'pov_birkz_ch6_birkzea_hug',
  },

  pov_birkz_ch6_birkzea_hug: {
    chapter: 6,
    pov: 'birkz',
    powerState: 'warm',
    bg: 'assets/bg_purple_woods.png',
    locationLabel: 'BIRKZ’S POV — CH 6: “THE BIRKZEA MOMENT”',
    fx: 'sunlight',
    sfx: 'mist',
    mood: 'sad',
    stage: [
      { id: 'birkz', x: 34, y: 2, scale: 0.95, pose: 'stand', z: 8 },
      { id: 'lea', x: 52, y: 2, scale: 0.93, pose: 'stand', z: 7 },
      { id: 'weliem', x: 82, y: 2, scale: 0.94, pose: 'stand', z: 6 },
    ],
    lines: [
      {
        speaker: 'birkz',
        text: 'The mist clears and you see Lea curled up with her head buried in her knees. “Lea!” You drop beside her immediately and wrap your arms around her hard. “Lea, what did you learn?”',
      },
      {
        speaker: 'lea',
        mood: 'sad',
        text: 'Between shaky breaths, she tells you everything—Jezzy was taken, the Techies are trying to denaturalize both worlds, and they killed Lezel’s best friend in the Normal Land.',
      },
      {
        speaker: 'weliem',
        text: 'Weliem clenches his fists, dark shadows crackling around his boots. “We need info about the Techies.”',
      },
      {
        speaker: 'birkz',
        text: '“Okay,” you say—then soften completely, turning all your focus back to the girl trembling in your arms. “But is Lea okay?”',
      },
      {
        speaker: 'lea',
        mood: 'sad',
        text: 'She sniffs, fresh tears slipping down her cheeks. “I don’t know.” She buries her face into your tunic, and you hold her close, gently lifting her chin to wipe away her tears with your thumb.',
      },
      {
        speaker: 'weliem',
        text: '“Hey,” says Weliem, clearing his throat with a wry smirk, “Not to interrupt the Birkzea moment… we’ve got a mystery to crack.”',
      },
    ],
    next: 'pov_birkz_ch6_confession_choice',
  },

  pov_birkz_ch6_confession_choice: {
    chapter: 6,
    pov: 'birkz',
    powerState: 'floating',
    bg: 'assets/bg_purple_woods.png',
    locationLabel: 'BIRKZ’S POV — CH 6: BEFORE WE SPLIT UP',
    fx: 'sunlight',
    mood: 'in_love',
    stage: [
      { id: 'birkz', x: 36, y: 2, scale: 0.95, pose: 'stand', z: 8 },
      { id: 'lea', x: 66, y: 2, scale: 0.93, pose: 'stand', z: 7 },
    ],
    lines: [
      {
        speaker: 'birkz',
        text: 'Together you form the plan—you’ll ask your parents about the Techies, Weliem will ask his, and Lea will recruit Torrence and Ylera. With a knowing wink, Weliem Mists ahead to give you two a quiet minute.',
      },
      {
        speaker: 'lea',
        mood: 'embarrassed',
        text: 'Lea touches the purple-petal necklace still resting against her collarbone. “Birkz… thank you for always showing up. Sometimes I feel like I’m only special because of a number on a pendant.”',
      },
      {
        speaker: 'birkz',
        text: '“Hey,” you say softly, stepping closer until only a breath separates you. “Don’t ever believe that. Not for one second.”',
      },
      {
        speaker: 'birkz',
        showIf: { flag: 'birkz_bold_vow' },
        text: 'Your promise from Bloom echoes warm and clear in your chest. No more holding back. You take both of her hands in yours.',
      },
      {
        speaker: 'birkz',
        text: 'Around your boots, tiny purple petals drift upward on your fluttering Gravity. You look straight into her eyes, your voice steady and full of everything you’ve been carrying since day one.',
      },
    ],
    choices: [
      {
        label: '“You are every bit as special to me as I am to you. And I’m proud.”',
        major: true,
        mood: 'in_love',
        confidence: 10,
        love: { birkz: 12 },
        boyLove: { birkz: 12 },
        setRel: { birkz: 'crush' },
        setBoyRel: { birkz: 'crush' },
        setFlags: { birkz_iconic_confession: true },
        next: 'pov_birkz_ch6_romance_payoff',
      },
      {
        label: 'Tuck a glowing strand of hair behind her ear: “My gravity always pulls back to you, Lea.”',
        major: true,
        mood: 'in_love',
        confidence: 9,
        love: { birkz: 10 },
        boyLove: { birkz: 10 },
        setRel: { birkz: 'crush' },
        setBoyRel: { birkz: 'crush' },
        setFlags: { birkz_gravity_confession: true },
        next: 'pov_birkz_ch6_romance_payoff',
      },
    ],
  },

  pov_birkz_ch6_romance_payoff: {
    chapter: 6,
    pov: 'birkz',
    powerState: 'floating',
    bg: 'assets/scene_ch3_petal_necklace.png',
    locationLabel: 'BIRKZ’S POV — CH 6: HEARTBEAT IN ZERO GRAVITY',
    fx: 'sunlight',
    sfx: 'fanfare',
    mood: 'in_love',
    stage: [],
    lines: [
      {
        speaker: 'lea',
        mood: 'in_love',
        text: 'Lea’s breath catches—and her entire head of opalescent hair blooms into the warmest, brightest rose-pink you have ever seen.',
      },
      {
        speaker: 'birkz',
        showIf: { flag: 'birkz_iconic_confession' },
        text: '“Every bit as special,” you whisper again, resting your forehead lightly against hers for one dizzy, weightless heartbeat.',
      },
      {
        speaker: 'birkz',
        text: 'Dozens of purple petals lift off the clearing floor and whirl around you both like a living halo, catching the morning sunlight.',
      },
      {
        speaker: 'lea',
        mood: 'in_love',
        text: 'She squeezes your hands, a fierce, bright smile breaking through the last of her tears. “I’m never taking this necklace off, Birkz. Come back safe after talking to your parents, okay?”',
      },
      {
        speaker: 'birkz',
        text: '“Promise,” you grin, your heart lighter than air. “Nothing in Nature or the Normal Land is keeping me from you.”',
      },
    ],
    next: 'pov_birkz_ch6_parents_cliffhanger',
  },

  pov_birkz_ch6_parents_cliffhanger: {
    chapter: 6,
    pov: 'birkz',
    powerState: 'heavy',
    bg: 'assets/bg_purple_woods.png',
    locationLabel: 'BIRKZ’S POV — CH 6: PARENTS & THE TECHIE ALERT',
    fx: 'mist',
    sfx: 'chime',
    mood: 'surprised',
    item: { img: 'assets/item_bird.png', label: 'URGENT CRYSTAL BIRD ALERT!' },
    stage: [
      { id: 'birkz', x: 50, y: 2, scale: 0.95, pose: 'stand', z: 8 },
    ],
    lines: [
      {
        speaker: 'birkz',
        text: 'Back home, you ask your parents straight out what they know about the Techies. The instant the word leaves your mouth, the whole room goes dead silent.',
      },
      {
        speaker: 'birkz',
        text: 'Your mom sets her teacup down with trembling hands; your dad locks the front doors and starts speaking in a hushed voice about old border raids, stolen Natural children, and hidden Techie outposts…',
      },
      {
        speaker: 'birkz',
        text: 'Then—CHIME! CHIME! Your Crystal Bird lights up blinding silver in your pocket. Weliem’s icon AND Lea’s icon are flashing at the exact same time!',
      },
      {
        speaker: 'birkz',
        text: 'You sprint back into the misting woods, Gravity humming fierce and steady in your palms. The Techies are real, the truth is finally breaking open—and you’re flying straight into the storm beside Lea! (BIRKZ POV COMPLETE!)',
      },
    ],
    choices: [
      { label: '▶ Continue Lea’s Story (Chapter 6)', action: 'start_ch6' },
      { label: '♥ Open Relationships', action: 'open_love' },
      { label: '📞 Call Lea or Friends on Bird', action: 'open_call' },
      { label: '✦ Switch Character / Wardrobe', action: 'open_wardrobe' },
      { label: '↻ Replay Birkz’s POV', next: 'pov_birkz_start' },
    ],
  },
});
