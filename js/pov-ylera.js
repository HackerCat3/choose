// Ylera Ioe — Full Multi-Chapter POV Storyline: "Mist, Muffins & Secret Sparks"
// Interconnected with Lea's Chapters 1–6, featuring Ylera's own romance routes (Birkz or Weliem) & Matchmaker arc!

Object.assign(window.STORY_CH1, {
  // =========================================================================
  // CHAPTER 1 — MIST-AND-SNOW HOUSE: MUFFINS, BEST FRIENDS & BROTHER TEASING
  // =========================================================================
  pov_ylera_start: {
    chapter: 1,
    pov: 'ylera',
    powerState: 'cozy',
    bg: 'assets/bg_mist_snow_house.png',
    locationLabel: 'YLERA’S POV — CH. 1: MIST-AND-SNOW KITCHEN',
    fx: 'snow',
    mood: 'happy',
    stage: [
      { id: 'ylera', x: 30, y: 4, scale: 0.92, pose: 'excited', z: 8 },
      { id: 'niesea', x: 56, y: 4, scale: 0.95, pose: 'stand', z: 7 },
      { id: 'torrence', x: 82, y: 2, scale: 0.94, pose: 'stand', z: 6 },
    ],
    lines: [
      { speaker: 'ylera', text: 'Warm dimpleberry steam curls through your mist-and-snow kitchen as you swirl a playful ribbon of violet Mist to cool the frosting on Mom’s bomb pies.' },
      { speaker: 'niesea', text: '“Easy with the Mist, sweetie—save some sparkle for our guest! Colper and Lezel’s daughter scored a thousand at the Testing. She’s going to be overwhelmed.”' },
      { speaker: 'ylera', text: '“A THOUSAND, Mom! Do you realize how cool she’s going to be?! I already picked out three matching mist-ribbons if she wants to borrow one!”' },
      { speaker: 'torrence', text: 'Torrence strolls in, sneaking a warm dimpleberry muffin right off your tray. “You’ve talked about ‘a thousand’ so much the snow outside is vibrating, Ylera.”' },
      { speaker: 'ylera', text: '“Hey! Put that back! And don’t act all too-cool-for-school—I saw you checking your hair in the frosted window two minutes ago!”' },
      { speaker: 'torrence', text: '“I was checking the wind!” Torrence protests, ears turning pink as a tiny gust rattles the spice jars.' },
    ],
    choices: [
      {
        label: 'Tease him mercilessly: “Sure, Tor. Totally the wind. Wait till you meet her!”',
        confidence: 6,
        love: { ylera: 4 },
        setFlags: { ylera_teased_tor_ch1: true },
        next: 'pov_ylera_ch1_lea_arrives',
      },
      {
        label: 'Slip him a warm muffin anyway: “Be nice to her, okay? She’s brand new to Nature.”',
        confidence: 5,
        love: { ylera: 5, torrence: 3 },
        setFlags: { ylera_sweet_tor_ch1: true },
        next: 'pov_ylera_ch1_lea_arrives',
      },
    ],
  },

  pov_ylera_ch1_lea_arrives: {
    chapter: 1,
    pov: 'ylera',
    powerState: 'bubbly',
    bg: 'assets/scene_ch1_mist_house.png',
    locationLabel: 'YLERA’S POV — CH. 1: INSTANT BEST-FRIEND SPARK',
    fx: 'snow',
    mood: 'happy',
    stage: [
      { id: 'ylera', x: 30, y: 4, scale: 0.92, pose: 'excited', z: 8 },
      { id: 'lea', x: 60, y: 2, scale: 0.93, pose: 'stand', z: 7 },
      { id: 'niesea', x: 84, y: 4, scale: 0.94, pose: 'stand', z: 6 },
    ],
    lines: [
      { speaker: 'ylera', text: 'A shimmer ripples through the liquid-mist front wall—and suddenly Lea Tersen steps into your living room, blinking wide-eyed at the floating snow crystals!' },
      { speaker: 'lea', mood: 'nervous', text: '“Whoa… we just walked straight through a wall,” Lea breathes, her opalescent hair glowing bright nervous neon-yellow.' },
      { speaker: 'ylera', text: 'You practically bounce across the rug, holding out a steaming basket of dimpleberry muffins. “Hi! I’m Ylera! Wait—your HAIR changes color?! That is the coolest thing I’ve ever seen!”' },
      { speaker: 'lea', mood: 'happy', text: 'The tension melts off Lea’s shoulders in half a second, her hair blooming into sunny, warm yellow as she laughs. “Yeah—it totally gives away my mood. And these smell amazing!”' },
      { speaker: 'niesea', text: 'Mom chuckles softly as she sets down the bomb pies. “I had a feeling you two would be inseparable in under a minute.”' },
      { speaker: 'ylera', text: 'Your heart swells with pure, sparkling joy. You’ve known Lea for sixty seconds and you’d already walk through a blizzard for her.' },
    ],
    choices: [
      {
        label: 'Grab Lea’s hand: “Come on—I’m showing you the mist-balcony and sneaking us extra bomb pie!”',
        confidence: 6,
        love: { ylera: 6 },
        next: 'pov_ylera_ch1_torrence_watch',
      },
      {
        label: 'Lean in warmly: “Tell me EVERYTHING about Normal Land—I want to know all about you!”',
        confidence: 5,
        love: { ylera: 6 },
        next: 'pov_ylera_ch1_torrence_watch',
      },
    ],
  },

  pov_ylera_ch1_torrence_watch: {
    chapter: 1,
    pov: 'ylera',
    powerState: 'scheming',
    bg: 'assets/bg_mist_snow_house.png',
    locationLabel: 'YLERA’S POV — CH. 1: THE COURTYARD WATCH',
    fx: 'snow',
    mood: 'in_love',
    stage: [
      { id: 'ylera', x: 22, y: 4, scale: 0.90, pose: 'stand', z: 8 },
      { id: 'torrence', x: 54, y: 2, scale: 0.94, pose: 'stand', z: 7 },
      { id: 'lea', x: 80, y: 2, scale: 0.93, pose: 'stand', z: 6 },
    ],
    lines: [
      { speaker: 'ylera', text: 'The next morning, you peek through the misty doorway with a fresh tray of muffins—and freeze mid-step. Torrence is already outside talking to Lea.' },
      { speaker: 'torrence', text: '“Hi. You must be Lea. I’m Torrence,” your brother says—with the softest, most uncharacteristically nervous grin you’ve ever seen on his face.' },
      { speaker: 'lea', mood: 'embarrassed', text: '“Wow,” Lea blurts—and her entire head of hair flashes blinding orange!' },
      { speaker: 'torrence', text: '“Still… wow,” Torrence breathes, his wind swirling faster around his boots as Lea’s hair bursts into unmistakable bright pinkish-red!' },
      { speaker: 'ylera', text: 'Your violet eyes go HUGE. Pinkish-red?! And Torrence looks like someone just knocked the wind right out of the Wind-user!' },
      { speaker: 'ylera', text: 'Oh. Oh, THIS is going to be the greatest matchmaking triumph of the century.' },
    ],
    next: 'pov_ylera_ch1_misting_to_linnet',
  },

  pov_ylera_ch1_misting_to_linnet: {
    chapter: 1,
    pov: 'ylera',
    powerState: 'bubbly',
    bg: 'assets/bg_mist_snow_house.png',
    locationLabel: 'YLERA’S POV — CH. 1: MISTING TO LINNET',
    fx: 'snow',
    mood: 'happy',
    stage: [
      { id: 'ylera', x: 30, y: 4, scale: 0.92, pose: 'excited', z: 8 },
      { id: 'lea', x: 58, y: 2, scale: 0.93, pose: 'stand', z: 7 },
      { id: 'torrence', x: 84, y: 2, scale: 0.94, pose: 'stand', z: 6 },
    ],
    lines: [
      { speaker: 'ylera', text: 'You sweep out into the snow in a dramatic puff of violet Mist, holding the muffin basket high. “Well, well, well! Look who forgot how to blink!”' },
      { speaker: 'torrence', text: '“Ylera! Don’t start—we’re going to be late for Linnet!” Torrence sputters, hastily smoothing his silver-and-blue hair.' },
      { speaker: 'lea', mood: 'embarrassed', text: 'Lea giggles behind her hand, her hair flickering between embarrassed orange and happy yellow. “Your brother is actually really nice, Ylera.”' },
      { speaker: 'ylera', text: '“Oh, he’s a giant softie once you get past the brooding wind-hair,” you wink. “Grab hands, everybody—first day of Linnet, here we come!”' },
    ],
    choices: [
      {
        label: 'Whisper to Lea as the Mist rises: “He NEVER looks at anyone like that, by the way.”',
        confidence: 6,
        love: { ylera: 5, torrence: 3 },
        next: 'pov_ylera_ch2_linnet_hallway',
      },
      {
        label: 'Poke Torrence’s arm: “Keep your boots on the ground, Romeo—lead the way!”',
        confidence: 5,
        love: { ylera: 4 },
        next: 'pov_ylera_ch2_linnet_hallway',
      },
    ],
  },

  // =========================================================================
  // CHAPTER 2 — FIRST DAY AT LINNET: HALLWAY GUIDING & YLERA'S OWN SPARK
  // =========================================================================
  pov_ylera_ch2_linnet_hallway: {
    chapter: 2,
    pov: 'ylera',
    powerState: 'bubbly',
    bg: 'assets/bg_linnet_hallway.png',
    locationLabel: 'YLERA’S POV — CH. 2: FIRST DAY AT LINNET',
    fx: 'sunlight',
    mood: 'happy',
    stage: [
      { id: 'ylera', x: 26, y: 4, scale: 0.92, pose: 'stand', z: 8 },
      { id: 'lea', x: 54, y: 2, scale: 0.92, pose: 'stand', z: 7 },
      { id: 'torrence', x: 82, y: 2, scale: 0.94, pose: 'stand', z: 6 },
    ],
    lines: [
      { speaker: 'ylera', text: 'Linnet’s sunlit corridors buzz with gossip the second you walk in—and every time Lea’s hair shimmers orange or pink, Torrence practically walks into a locker.' },
      { speaker: 'lea', mood: 'nervous', text: '“Is everyone always staring this much?” Lea whispers, clutching her schedule.' },
      { speaker: 'ylera', text: '“Only when the new girl is a literal legend,” you grin, bumping her shoulder gently. “Stick with Torrence to find locker 308—I promised I’d drop these extra dimpleberry muffins at the student lounge!”' },
      { speaker: 'torrence', text: '“Try not to trip over your own Mist on the way, sis,” Torrence teases—before turning back to Lea with a sudden deer-in-headlights smile.' },
      { speaker: 'ylera', text: 'You hurry down the side corridor with the warm muffin tin balanced in both arms… right as your boot catches on a loose floor tile! “Whoa—MUFFINS!”' },
    ],
    choices: [
      {
        label: 'Brace for impact as a warm lavender Gravity glow catches the falling tray—and YOU! (Birkz)',
        major: true,
        confidence: 5,
        love: { birkz: 6 },
        setFlags: { ylera_met_birkz_hall: true },
        next: 'pov_ylera_ch2_birkz_bump',
      },
      {
        label: 'Gasp as a streak of dark Shadow stops on a dime right in front of you! (Weliem)',
        major: true,
        confidence: 5,
        love: { weliem: 6 },
        setFlags: { ylera_met_weliem_hall: true },
        next: 'pov_ylera_ch2_weliem_bump',
      },
    ],
  },

  pov_ylera_ch2_birkz_bump: {
    chapter: 2,
    pov: 'ylera',
    powerState: 'cozy',
    bg: 'assets/bg_linnet_hallway.png',
    locationLabel: 'YLERA’S POV — CH. 2: GRAVITY & DIMPLEBERRIES',
    fx: 'sunlight',
    mood: 'in_love',
    stage: [
      { id: 'ylera', x: 32, y: 4, scale: 0.92, pose: 'stand', z: 8 },
      { id: 'birkz', x: 70, y: 2, scale: 0.94, pose: 'stand', z: 7 },
    ],
    lines: [
      { speaker: 'ylera', text: 'Six golden dimpleberry muffins freeze mid-air like tiny floating moons—and a warm hand catches your elbow, steadying you before you hit the floor!' },
      { speaker: 'birkz', text: '“Whoa, easy there, Ioe! Dropping Niesea’s muffins in the hallway is basically a felony at Linnet,” Birkz laughs, his warm eyes crinkling as he gently floats every muffin right back onto the tray.' },
      { speaker: 'ylera', text: 'Your breath catches. You’ve seen Birkz around school plenty of times, sure—so why is his crooked grin suddenly making your violet Mist flutter like butterflies?!' },
      { speaker: 'birkz', text: '“You okay?” he asks softly, realizing he’s still holding your wrist. Instead of letting go right away, his thumb brushes the edge of your sleeve. “Wait… your Mist just turned pink.”' },
      { speaker: 'ylera', text: '“I-it did NOT! That’s—that’s just dimpleberry steam!” you stammer, feeling your cheeks go hotter than the oven at home.' },
      { speaker: 'birkz', text: 'Birkz grins, leaning a little closer. “Right. Totally steam. Still… best save of my morning.”' },
    ],
    choices: [
      {
        label: 'Blush and press two warm muffins into his hands: “Official taste-tester fee.”',
        confidence: 6,
        love: { birkz: 8 },
        setFlags: { ylera_birkz_spark: true },
        next: 'pov_ylera_ch2_class_swap',
      },
      {
        label: 'Laugh and nudge his shoulder: “Admit it—you just wanted free snacks!”',
        confidence: 5,
        love: { birkz: 5 },
        setFlags: { ylera_birkz_spark: true },
        next: 'pov_ylera_ch2_class_swap',
      },
    ],
  },

  pov_ylera_ch2_weliem_bump: {
    chapter: 2,
    pov: 'ylera',
    powerState: 'bubbly',
    bg: 'assets/bg_linnet_hallway.png',
    locationLabel: 'YLERA’S POV — CH. 2: THE FASTEST BOY STOPS',
    fx: 'sunlight',
    mood: 'in_love',
    stage: [
      { id: 'ylera', x: 32, y: 4, scale: 0.92, pose: 'stand', z: 8 },
      { id: 'weliem', x: 70, y: 2, scale: 0.95, pose: 'stand', z: 7 },
    ],
    lines: [
      { speaker: 'ylera', text: 'A whip of cool shadow flashes past—and before a single muffin can hit the tiles, Weliem skids to a dead stop, catching the tin with one hand and steadying your shoulder with the other!' },
      { speaker: 'ylera', text: 'You blink up at him, heart hammering. Weliem NEVER stops for anyone in the halls. Everyone says he’s pure ice and speed.' },
      { speaker: 'weliem', text: '“Careful,” Weliem murmurs, his dark eyes locking onto yours for a beat longer than necessary. Then the corner of his mouth curves into an actual, genuine half-grin. “You’re making the whole east wing smell like dimpleberries, Ylera.”' },
      { speaker: 'ylera', text: 'Wait… he knows your name? And he’s SMILING at you?! Your violet Mist curls shyly around your fingertips like shy silver ribbons.' },
      { speaker: 'weliem', text: 'When he hands the tray back, his fingers brush yours—surprisingly warm beneath the shadow chill. “Watch your step, Mist-girl. Not everyone has my reflexes.”' },
    ],
    choices: [
      {
        label: 'Hold his gaze and tuck a warm muffin into his palm: “Eat it before you vanish, Speedster.”',
        confidence: 7,
        love: { weliem: 8 },
        setFlags: { ylera_weliem_spark: true },
        next: 'pov_ylera_ch2_class_swap',
      },
      {
        label: 'Tease him softly: “Whoa—did Weliem actually just smile? Should I alert the Council?”',
        confidence: 6,
        love: { weliem: 6 },
        setFlags: { ylera_weliem_spark: true },
        next: 'pov_ylera_ch2_class_swap',
      },
    ],
  },

  pov_ylera_ch2_class_swap: {
    chapter: 2,
    pov: 'ylera',
    powerState: 'scheming',
    bg: 'assets/bg_linnet_hallway.png',
    locationLabel: 'YLERA’S POV — CH. 2: LOCKER 308',
    fx: 'sunlight',
    mood: 'happy',
    stage: [
      { id: 'ylera', x: 26, y: 4, scale: 0.92, pose: 'stand', z: 8 },
      { id: 'lea', x: 54, y: 2, scale: 0.92, pose: 'stand', z: 7 },
      { id: 'iezen', x: 82, y: 2, scale: 0.93, pose: 'stand', z: 6 },
    ],
    lines: [
      { speaker: 'ylera', text: 'You hurry back to locker 308—still fanning your warm cheeks—just in time to see Torrence whisking Lea off toward Professor Rockus’s room while Iezen’s rain-energy crackles like static down the hall.' },
      { speaker: 'iezen', text: '“Did you SEE how fast your brother grabbed her hand, Ylera?” Iezen hisses as she storms past. “Unbelievable!”' },
      { speaker: 'ylera', text: '“Easy, Iezen—don’t flood the third floor before lunch!” you call after her with a laugh.' },
      { speaker: 'ylera', text: 'You press a hand over your racing heart as the bell rings. Okay, first of all, Lea and Torrence are SO meant to be… and second of all, what in the world just happened to YOUR heart in that hallway?!' },
    ],
    next: 'pov_ylera_ch3_lunchroom',
  },

  // =========================================================================
  // CHAPTER 3 — LUNCHROOM CHAOS & SECRET CRUSH
  // =========================================================================
  pov_ylera_ch3_lunchroom: {
    chapter: 3,
    pov: 'ylera',
    powerState: 'bubbly',
    bg: 'assets/bg_lunchroom.png',
    locationLabel: 'YLERA’S POV — CH. 3: LUNCHROOM CHAOS',
    fx: 'sunlight',
    mood: 'happy',
    stage: [
      { id: 'ylera', x: 22, y: 4, scale: 0.90, pose: 'excited', z: 8 },
      { id: 'lea', x: 46, y: 2, scale: 0.91, pose: 'stand', z: 7 },
      { id: 'birkz', x: 68, y: 2, scale: 0.92, pose: 'stand', z: 6 },
      { id: 'weliem', x: 88, y: 2, scale: 0.92, pose: 'stand', z: 5 },
    ],
    lines: [
      { speaker: 'ylera', text: 'The Linnet lunchroom is glorious chaos! You’re in full hype-girl mode for Lea, cracking jokes so her hair stays sunny yellow while Torrence tries (and fails) to look casual.' },
      { speaker: 'birkz', text: 'Across the table, Birkz floats a tiny berry in mid-air to make Lea laugh—then catches YOUR eye and winks, making the berry spin into a neat little figure-eight just for you.' },
      { speaker: 'weliem', text: 'A few seats down, Weliem leans back with his arms crossed, ignoring the noisy crowd—until his gaze drifts over to you, lingering with that quiet, unreadable softness that makes your pulse skip.' },
      { speaker: 'lea', mood: 'happy', text: '“You’re literally the best friend ever, Ylera,” Lea beams, bumping her knee against yours under the table. “Wait—why is your Mist turning glittery rose-gold?”' },
      { speaker: 'ylera', text: '“WHAT?! It’s just—the lunchroom lighting!” you squeak, hastily waving away the shimmering sparkles before Torrence can notice.' },
    ],
    next: 'pov_ylera_ch3_crush_choice',
  },

  pov_ylera_ch3_crush_choice: {
    chapter: 3,
    pov: 'ylera',
    powerState: 'cozy',
    bg: 'assets/bg_lunchroom.png',
    locationLabel: 'YLERA’S POV — CH. 3: SECRET FEELINGS',
    fx: 'sunlight',
    mood: 'in_love',
    stage: [
      { id: 'ylera', x: 30, y: 4, scale: 0.92, pose: 'stand', z: 8 },
      { id: 'birkz', x: 62, y: 2, scale: 0.93, pose: 'stand', z: 7 },
      { id: 'weliem', x: 84, y: 2, scale: 0.93, pose: 'stand', z: 6 },
    ],
    lines: [
      { speaker: 'ylera', text: 'While Lea chats with Torrence by the drink fountain, you slip over to the sunlit window and let out a tiny, dizzy breath.' },
      { speaker: 'ylera', text: 'You’re supposed to be the mastermind matchmaker! You’re supposed to be the cool, bubbly best friend pulling the strings—NOT the girl getting butterflies in her stomach!' },
      { speaker: 'ylera', text: 'Still… when you look back across the lunchroom, your heart knows exactly what it wants.' },
    ],
    choices: [
      {
        label: '💗 Admit it—your heart is falling hard for Birkz (warm laughs, Gravity tricks & sweet banter!)',
        major: true,
        confidence: 7,
        love: { birkz: 10 },
        setFlags: { ylera_crush_birkz: true },
        next: 'pov_ylera_ch3_birkz_flirt',
      },
      {
        label: '🖤 Admit it—your heart is drawn to Weliem (melting the fastest boy’s icy shell!)',
        major: true,
        confidence: 7,
        love: { weliem: 10 },
        setFlags: { ylera_crush_weliem: true },
        next: 'pov_ylera_ch3_weliem_flirt',
      },
      {
        label: '✨ Stay focused on friendship & matchmaking—Operation Lea & Torrence comes first!',
        major: true,
        confidence: 8,
        love: { ylera: 8 },
        setFlags: { ylera_crush_none: true },
        next: 'pov_ylera_ch3_matchmaker_vow',
      },
    ],
  },

  pov_ylera_ch3_birkz_flirt: {
    chapter: 3,
    pov: 'ylera',
    powerState: 'bubbly',
    bg: 'assets/bg_lunchroom.png',
    locationLabel: 'YLERA’S POV — CH. 3: ORBITING BIRKZ',
    fx: 'sunlight',
    mood: 'in_love',
    stage: [
      { id: 'ylera', x: 34, y: 4, scale: 0.92, pose: 'stand', z: 8 },
      { id: 'birkz', x: 68, y: 2, scale: 0.94, pose: 'stand', z: 7 },
    ],
    lines: [
      { speaker: 'birkz', text: '“Hiding by the window, Mist-queen?” Birkz asks, strolling up with two cups of chilled berry fizz. He lifts one finger, and a tiny sugar crystal orbits your wrist like a glittering miniature planet.' },
      { speaker: 'ylera', text: 'You can’t stop the beaming smile spreading across your face. “Okay, that is seriously unfair. Are you always this smooth, or did you practice?”' },
      { speaker: 'birkz', text: '“Strictly reserved for girls who bake legendary muffins and rescue their friends from awkward lunch tables,” Birkz teases—then his voice drops softer, warmer. “Seriously, though… you light up every room you walk into, Ylera.”' },
      { speaker: 'ylera', text: 'Your heart does an actual somersault! Your violet Mist curls shyly around his floating sugar crystal, making it glow rose-violet.' },
      { speaker: 'birkz', text: '“Whoa—now THAT is teamwork,” Birkz grins, his cheeks faintly pink. “Save me a walk after school sometime?”' },
    ],
    next: 'pov_ylera_ch4_bomb_pies',
  },

  pov_ylera_ch3_weliem_flirt: {
    chapter: 3,
    pov: 'ylera',
    powerState: 'cozy',
    bg: 'assets/bg_linnet_hallway.png',
    locationLabel: 'YLERA’S POV — CH. 3: QUIET SHADOWS',
    fx: 'sunlight',
    mood: 'in_love',
    stage: [
      { id: 'ylera', x: 34, y: 4, scale: 0.92, pose: 'stand', z: 8 },
      { id: 'weliem', x: 68, y: 2, scale: 0.95, pose: 'stand', z: 7 },
    ],
    lines: [
      { speaker: 'ylera', text: 'Just outside the noisy lunchroom doors, a soft shadow slips beside you—and Weliem holds out a neatly folded napkin with a faint smudge of dimpleberry jam.' },
      { speaker: 'weliem', text: '“Best thing I’ve eaten all week,” he says quietly, not looking away when your eyes widen. “I don’t usually do crowds. Or small talk.”' },
      { speaker: 'ylera', text: 'You lean against the wall beside him, letting your violet Mist drift softly between you like cool evening fog. “Good thing I’m terrible at small talk. I prefer big talk—and baking.”' },
      { speaker: 'weliem', text: 'A real, quiet laugh escapes him—the kind nobody else at Linnet ever gets to hear. “Your Mist makes the noise fade out, Ylera. It’s… nice. Being near you.”' },
      { speaker: 'ylera', text: 'Your chest feels dizzyingly warm. The fastest, most guarded boy at Linnet just slowed down the entire world to stand next to you.' },
    ],
    next: 'pov_ylera_ch4_bomb_pies',
  },

  pov_ylera_ch3_matchmaker_vow: {
    chapter: 3,
    pov: 'ylera',
    powerState: 'scheming',
    bg: 'assets/bg_lunchroom.png',
    locationLabel: 'YLERA’S POV — CH. 3: OPERATION MATCHMAKER',
    fx: 'sunlight',
    mood: 'happy',
    stage: [
      { id: 'ylera', x: 34, y: 4, scale: 0.92, pose: 'excited', z: 8 },
      { id: 'lea', x: 68, y: 2, scale: 0.93, pose: 'stand', z: 7 },
    ],
    lines: [
      { speaker: 'ylera', text: 'You shake your head with a bright, confident grin and twirl a shimmering ribbon of Mist around your fingers. Crushes can wait—right now, you have a sacred mission!' },
      { speaker: 'lea', mood: 'happy', text: 'Lea trots back over with two trays of fruit tarts. “Okay, spill! What’s that scheming look in your eyes?”' },
      { speaker: 'ylera', text: '“Nothing!” you sing innocently, looping your arm through hers. “Just swearing a solemn vow to be the best friend—and greatest matchmaker—Nature has ever seen!”' },
      { speaker: 'lea', mood: 'embarrassed', text: '“Ylera!! Don’t you dare!” Lea laughs, her hair flashing bright orange as she hugs you anyway.' },
    ],
    next: 'pov_ylera_ch4_bomb_pies',
  },

  // =========================================================================
  // CHAPTER 4 — EVENING BAKING, SIBLING TALK & TWILIGHT BLOOM
  // =========================================================================
  pov_ylera_ch4_bomb_pies: {
    chapter: 4,
    pov: 'ylera',
    powerState: 'scheming',
    bg: 'assets/bg_mist_snow_house.png',
    locationLabel: 'YLERA’S POV — CH. 4: BOMB PIES & SIBLING INTERROGATION',
    fx: 'snow',
    mood: 'happy',
    stage: [
      { id: 'ylera', x: 26, y: 4, scale: 0.92, pose: 'stand', z: 8 },
      { id: 'torrence', x: 56, y: 2, scale: 0.94, pose: 'stand', z: 7 },
      { id: 'niesea', x: 82, y: 4, scale: 0.94, pose: 'stand', z: 6 },
    ],
    lines: [
      { speaker: 'ylera', text: 'That evening, warm golden light fills your kitchen as you and Mom crimp the crusts on a fresh batch of bomb pies—while Torrence paces back and forth like a trapped gale.' },
      { speaker: 'ylera', text: '“Soooo, Torrence,” you drawl, dusting flour off your nose. “How was Individual Power Studies with Lea? Just the two of you, huh?”' },
      { speaker: 'torrence', text: 'Torrence’s boots practically lift off the tile in a sudden swirl of wind. “It was—it was FINE! She’s a really fast learner, okay?! Her energy is incredible!”' },
      { speaker: 'ylera', text: '“Uh-huh. And when her hair turns bright pinkish-red every time you smile at her—is that ‘just studying’ too?”' },
      { speaker: 'torrence', text: '“YLERA!” Torrence groans, burying his flaming-red face in his hands. “Okay, FINE! I really like her! Happy now?!”' },
      { speaker: 'niesea', text: 'Mom smiles softly, though a faint shadow crosses her eyes as she glances out at the snowy night. “Be happy while you can, you two… and stay close to your friends. Strange rumors have been reaching the Council lately.”' },
    ],
    choices: [
      {
        label: 'Do a victory spin: “I KNEW IT! Don’t worry, Tor—your sister’s got a foolproof plan!”',
        confidence: 7,
        love: { torrence: 5 },
        next: 'pov_ylera_ch4_bloom_mist',
      },
      {
        label: 'Give Torrence a genuine hug: “Just be honest with her, Tor. She’s crazy about you too.”',
        confidence: 6,
        love: { torrence: 8 },
        next: 'pov_ylera_ch4_bloom_mist',
      },
    ],
  },

  pov_ylera_ch4_bloom_mist: {
    chapter: 4,
    pov: 'ylera',
    powerState: 'cozy',
    bg: 'assets/bg_bloom_plaza.png',
    locationLabel: 'YLERA’S POV — CH. 4: TWILIGHT MIST PRACTICE IN BLOOM',
    fx: 'sunlight',
    mood: 'relaxed',
    stage: [
      { id: 'ylera', x: 50, y: 4, scale: 0.94, pose: 'stand', z: 8 },
    ],
    lines: [
      { speaker: 'ylera', text: 'After dinner, Mom’s quiet warning about the Council sticks in your mind—along with a flutter of butterflies you can’t shake. You slip out to Bloom Plaza at twilight to clear your head.' },
      { speaker: 'ylera', text: 'Under the glowing lanterns, you lift both hands and weave your Mist into shimmering silver-violet butterflies that dance above the cobblestones.' },
      { speaker: 'ylera', text: '“Okay, steady…” you whisper, making the mist-wings sparkle brighter. If trouble really is coming for Nature—or for Lea—you want your powers sharper than ever.' },
      { speaker: 'ylera', text: 'Footsteps echo softly across the plaza stones behind you. You spin around in a swirl of glowing violet Mist—and your breath catches!' },
    ],
    choices: [
      {
        label: 'Smile breathlessly as Birkz steps into the lantern light',
        showIf: { flag: 'ylera_crush_birkz', value: true },
        next: 'pov_ylera_ch4_crush_birkz',
      },
      {
        label: 'Look up in surprise as Weliem emerges from the quiet shadows',
        showIf: { flag: 'ylera_crush_weliem', value: true },
        next: 'pov_ylera_ch4_crush_weliem',
      },
      {
        label: 'Grin proudly as your Mist butterflies light up the entire plaza',
        showIf: { flag: 'ylera_crush_none', value: true },
        next: 'pov_ylera_ch4_solo_bloom',
      },
    ],
  },

  pov_ylera_ch4_crush_birkz: {
    chapter: 4,
    pov: 'ylera',
    powerState: 'cozy',
    bg: 'assets/bg_bloom_plaza.png',
    locationLabel: 'YLERA’S POV — CH. 4: STARLIGHT & FLOATING MIST',
    fx: 'sunlight',
    mood: 'in_love',
    stage: [
      { id: 'ylera', x: 34, y: 4, scale: 0.92, pose: 'stand', z: 8 },
      { id: 'birkz', x: 66, y: 2, scale: 0.94, pose: 'stand', z: 7 },
    ],
    lines: [
      { speaker: 'birkz', text: '“Whoa… don’t stop,” Birkz breathes, stepping softly into the ring of your violet mist-butterflies. “That’s seriously gorgeous, Ylera.”' },
      { speaker: 'ylera', text: '“Birkz! What are you doing out in Bloom this late?” you ask, your heart suddenly beating twice as fast.' },
      { speaker: 'birkz', text: '“Honestly? Hoping I’d bump into you,” he admits with a crooked, shy smile. He lifts his palm, and his Gravity catches your mist-butterflies, lifting them into a glowing constellation right above your heads!' },
      { speaker: 'ylera', text: 'You gasp softly as the violet light rains over both of you. Birkz steps a little closer, gently tucking a stray curl behind your ear, his fingers warm against your cheek.' },
      { speaker: 'birkz', text: '“I know everyone sees you as the bubbly one who takes care of everybody else,” Birkz murmurs. “Just… let me take care of you too, okay?”' },
    ],
    choices: [
      {
        label: 'Lace your fingers with his beneath the glowing mist constellation',
        major: true,
        confidence: 7,
        love: { birkz: 10 },
        setFlags: { ylera_birkz_hand: true },
        next: 'pov_ylera_ch5_tea_shop',
      },
      {
        label: 'Laugh softly, blushing bright pink: “You’re dangerously sweet, Birkz.”',
        confidence: 6,
        love: { birkz: 7 },
        next: 'pov_ylera_ch5_tea_shop',
      },
    ],
  },

  pov_ylera_ch4_crush_weliem: {
    chapter: 4,
    pov: 'ylera',
    powerState: 'cozy',
    bg: 'assets/bg_woods_spot.png',
    locationLabel: 'YLERA’S POV — CH. 4: WARMTH IN THE SHADOWS',
    fx: 'sunlight',
    mood: 'in_love',
    stage: [
      { id: 'ylera', x: 34, y: 4, scale: 0.92, pose: 'stand', z: 8 },
      { id: 'weliem', x: 66, y: 2, scale: 0.95, pose: 'stand', z: 7 },
    ],
    lines: [
      { speaker: 'weliem', text: '“You’re pretty easy to track when you’re painting the sky violet,” Weliem says softly, stepping out from the lantern-lit trees at the edge of Bloom.' },
      { speaker: 'ylera', text: '“Weliem!” Your mist-butterflies scatter into sparkling stardust. “Are you patrolling out here all by yourself?”' },
      { speaker: 'weliem', text: 'His jaw tightens for half a second—the weight of whatever secret he’s carrying—then softens the instant he looks back at you. “Something’s off in Nature lately. I wanted to be sure the perimeter was clear.”' },
      { speaker: 'ylera', text: 'Without overthinking, you step close enough to feel the quiet warmth beneath his dark cloak. A soft ribbon of your violet Mist wraps gently around his wrist, calming the crackling shadows at his boots.' },
      { speaker: 'weliem', text: 'Weliem exhales slowly, his thumb brushing your knuckles. “Everyone else flinches when my shadows flare up, Ylera. You just… make them quiet.”' },
    ],
    choices: [
      {
        label: 'Hold his hand steady and meet his eyes: “You don’t have to carry everything alone, Weliem.”',
        major: true,
        confidence: 8,
        love: { weliem: 10 },
        setFlags: { ylera_weliem_close: true },
        next: 'pov_ylera_ch5_tea_shop',
      },
      {
        label: 'Smile warmly: “Guess that means I’m officially your Mist-guard now.”',
        confidence: 6,
        love: { weliem: 7 },
        next: 'pov_ylera_ch5_tea_shop',
      },
    ],
  },

  pov_ylera_ch4_solo_bloom: {
    chapter: 4,
    pov: 'ylera',
    powerState: 'bubbly',
    bg: 'assets/bg_bloom_plaza.png',
    locationLabel: 'YLERA’S POV — CH. 4: MASTER OF MIST',
    fx: 'sunlight',
    mood: 'happy',
    stage: [
      { id: 'ylera', x: 32, y: 4, scale: 0.92, pose: 'excited', z: 8 },
      { id: 'birkz', x: 70, y: 2, scale: 0.93, pose: 'stand', z: 7 },
    ],
    lines: [
      { speaker: 'birkz', text: '“Whoa—check out the light show!” Birkz calls out as he jogs across Bloom Plaza, grinning wide at your swirling violet Mist illusions.' },
      { speaker: 'ylera', text: '“Pretty sharp, right?” you laugh, shaping the Mist into a miniature sparkling fountain. “I’m leveling up—just in case!”' },
      { speaker: 'birkz', text: '“Remind me never to get on your bad side, Ioe,” Birkz chuckles, tossing you a friendly wave as he heads home. “See you at Linnet tomorrow!”' },
      { speaker: 'ylera', text: 'You grin as your Mist settles around your shoulders. Powers sharp, best friend thriving, and tomorrow? Bloom Tea Shop—and Operation Matchmaker!' },
    ],
    next: 'pov_ylera_ch5_tea_shop',
  },

  // =========================================================================
  // CHAPTER 5 — BLOOM TEA SHOP, OPERATION MATCHMAKER & CONFESSIONS
  // =========================================================================
  pov_ylera_ch5_tea_shop: {
    chapter: 5,
    pov: 'ylera',
    powerState: 'scheming',
    bg: 'assets/scene_ch5_bloom_tea.png',
    locationLabel: 'YLERA’S POV — CH. 5: BLOOM TEA SHOP',
    fx: 'sunlight',
    mood: 'happy',
    stage: [
      { id: 'ylera', x: 32, y: 4, scale: 0.92, pose: 'sit', z: 8 },
      { id: 'lea', x: 68, y: 2, scale: 0.93, pose: 'sit', z: 7 },
    ],
    lines: [
      { speaker: 'ylera', text: 'Steaming mugs of rich chocolatey Bloom tea warm your hands as you lean across the cozy table, violet eyes sparkling with pure best-friend mischief.' },
      { speaker: 'ylera', text: '“Okay, Lea Tersen—you are officially the worst liar in Nature! Spill! What’s going on with you and Torrence… and Birkz?!”' },
      { speaker: 'lea', mood: 'in_love', text: 'Lea’s hair explodes into glowing pinkish-red as she hides behind her mug! “Ylera! Shhh! Okay… fine! I really, REALLY like Torrence—wait, don’t you dare tell him!”' },
      { speaker: 'ylera', text: '“My lips are sealed!” you promise—while mentally drafting a twelve-step plan to ditch Torrence at the fountain after the movie!' },
      { speaker: 'lea', mood: 'happy', showIf: { flag: 'ylera_crush_birkz' }, text: '“Wait a second—don’t change the subject!” Lea grins, pointing at your rose-tinted Mist. “What about YOU and Birkz?! I saw him floating sugar crystals around your wrist!”' },
      { speaker: 'lea', mood: 'happy', showIf: { flag: 'ylera_crush_weliem' }, text: '“Hold on—my turn to interrogate YOU!” Lea teases, eyes twinkling. “Why does Weliem only ever smile when YOU walk into the room?!”' },
      { speaker: 'lea', mood: 'happy', showIf: { flag: 'ylera_crush_none' }, text: '“Seriously though, Ylera… thank you,” Lea says softly, her hair warm sunny yellow. “I don’t know how I’d survive any of this without you.”' },
      { speaker: 'ylera', text: 'You clink your chocolatey mug against hers, laughing so hard your shoulders shake. Best afternoon EVER.' },
    ],
    choices: [
      {
        label: 'Wink mischievously: “Trust your best friend—tonight is going to be legendary!”',
        confidence: 7,
        love: { ylera: 6 },
        next: 'pov_ylera_ch5_fountain_ditch',
      },
      {
        label: 'Pinky-promise across the table: “Always got your back, Lea—no matter what!”',
        confidence: 6,
        love: { ylera: 7 },
        next: 'pov_ylera_ch5_fountain_ditch',
      },
    ],
  },

  pov_ylera_ch5_fountain_ditch: {
    chapter: 5,
    pov: 'ylera',
    powerState: 'scheming',
    bg: 'assets/bg_bloom_plaza.png',
    locationLabel: 'YLERA’S POV — CH. 5: THE ICONIC FOUNTAIN DITCH',
    fx: 'sunlight',
    mood: 'happy',
    stage: [
      { id: 'ylera', x: 24, y: 4, scale: 0.92, pose: 'excited', z: 8 },
      { id: 'torrence', x: 54, y: 2, scale: 0.94, pose: 'stand', z: 7 },
      { id: 'lea', x: 82, y: 2, scale: 0.93, pose: 'stand', z: 6 },
    ],
    lines: [
      { speaker: 'ylera', text: 'After the movie in Bloom, the three of you stop by the sparkling plaza fountain. Now or never—Operation Matchmaker is GO!' },
      { speaker: 'ylera', text: 'You bounce up on tiptoe and whisper straight into Torrence’s ear: “She likes you back, genius. Don’t blow it!”' },
      { speaker: 'torrence', text: 'Torrence’s eyes go wide as saucers, his wind bursting into a panicked swirl. “Wait—Ylera, what did you just—”' },
      { speaker: 'ylera', text: '“Oops, gotta Mist home! Bye, lovebirds!!” you sing, flashing Lea a triumphant wink as you dissolve into a cloud of giggling violet Mist—WITHOUT Torrence!' },
      { speaker: 'torrence', text: '“YLERAAAA!!” your brother’s voice echoes across the fountain as you reappear safely around the lantern-lit corner, laughing your head off!' },
    ],
    choices: [
      {
        label: 'Turn the corner—and walk straight into Birkz holding two warm cups of tea!',
        showIf: { flag: 'ylera_crush_birkz', value: true },
        next: 'pov_ylera_ch5_confession_birkz',
      },
      {
        label: 'Mist up to the quiet lantern overlook—where Weliem is waiting for you!',
        showIf: { flag: 'ylera_crush_weliem', value: true },
        next: 'pov_ylera_ch5_confession_weliem',
      },
      {
        label: 'Peek back around the fountain to watch your matchmaking masterpiece unfold!',
        showIf: { flag: 'ylera_crush_none', value: true },
        next: 'pov_ylera_ch5_victory_lap',
      },
    ],
  },

  pov_ylera_ch5_confession_birkz: {
    chapter: 5,
    pov: 'ylera',
    powerState: 'cozy',
    bg: 'assets/bg_bloom_tea.png',
    locationLabel: 'YLERA’S POV — CH. 5: BIRKZ’S CONFESSION',
    fx: 'sunlight',
    mood: 'in_love',
    stage: [
      { id: 'ylera', x: 34, y: 4, scale: 0.92, pose: 'stand', z: 8 },
      { id: 'birkz', x: 66, y: 2, scale: 0.94, pose: 'stand', z: 7 },
    ],
    lines: [
      { speaker: 'birkz', text: '“Whoa—did you just strand your own brother at the fountain?” Birkz laughs, stepping out beneath Bloom’s warm lanterns with two cups of chocolatey tea.' },
      { speaker: 'ylera', text: '“Purely for the good of true love!” you grin—and then pause as he hands you a cup. “Wait… did you buy that for me?”' },
      { speaker: 'birkz', text: 'Birkz’s playful grin softens into something breathlessly earnest. As you walk together down the quiet lane, he sets the cups on a stone ledge and takes both of your hands—his Gravity lifting both of your boots an inch off the cobblestones!' },
      { speaker: 'birkz', text: '“Okay, I’m terrible at speeches, Ylera, so I’m just going to say it,” he whispers, eyes shining. “You’re the warmest, funniest, bravest girl I’ve ever met. I’m completely crazy about you.”' },
      { speaker: 'ylera', text: 'Your heart feels like it’s floating right alongside you as rose-gold Mist blooms around you both like a halo of starlight.' },
    ],
    choices: [
      {
        label: 'Rise up on tiptoe and kiss his cheek: “I’m crazy about you too, Birkz!”',
        major: true,
        confidence: 9,
        love: { birkz: 12 },
        setFlags: { ylera_dating_birkz: true },
        next: 'pov_ylera_ch6_team_jezzy',
      },
      {
        label: 'Squeeze his hands with a dazzling grin: “Guess Operation Matchmaker worked on me too!”',
        major: true,
        confidence: 8,
        love: { birkz: 10 },
        setFlags: { ylera_dating_birkz: true },
        next: 'pov_ylera_ch6_team_jezzy',
      },
    ],
  },

  pov_ylera_ch5_confession_weliem: {
    chapter: 5,
    pov: 'ylera',
    powerState: 'cozy',
    bg: 'assets/bg_purple_woods.png',
    locationLabel: 'YLERA’S POV — CH. 5: WELIEM’S CONFESSION',
    fx: 'sunlight',
    mood: 'in_love',
    stage: [
      { id: 'ylera', x: 34, y: 4, scale: 0.92, pose: 'stand', z: 8 },
      { id: 'weliem', x: 66, y: 2, scale: 0.95, pose: 'stand', z: 7 },
    ],
    lines: [
      { speaker: 'ylera', text: 'You Mist up to the quiet purple-lit overlook above Bloom to catch your breath—and your heart skips when you spot Weliem leaning against the mossy rail, watching the town lights.' },
      { speaker: 'weliem', text: '“You actually left Torrence stranded down there, didn’t you?” Weliem says, turning with that rare, soft smile that belongs only to you.' },
      { speaker: 'ylera', text: '“Hey, someone had to push him!” you laugh softly, stepping beside him. “And… were you waiting for me?”' },
      { speaker: 'weliem', text: 'Weliem goes quiet for a heartbeat, his shadows settling completely still. Then he reaches out, gently cupping your cheek with a warm palm. “I’ve spent years keeping everyone at arm’s length, Ylera. Telling myself it was safer.”' },
      { speaker: 'weliem', text: 'His dark eyes lock onto yours, fierce and tender all at once. “And then you refused to let me stay cold. I don’t want to run past you anymore—I want to stay right here.”' },
    ],
    choices: [
      {
        label: 'Step into his arms and whisper: “I’m not going anywhere, Weliem.”',
        major: true,
        confidence: 9,
        love: { weliem: 12 },
        setFlags: { ylera_dating_weliem: true },
        next: 'pov_ylera_ch6_team_jezzy',
      },
      {
        label: 'Intertwine your fingers with his: “The fastest boy at Linnet, and you still waited for me.”',
        major: true,
        confidence: 8,
        love: { weliem: 10 },
        setFlags: { ylera_dating_weliem: true },
        next: 'pov_ylera_ch6_team_jezzy',
      },
    ],
  },

  pov_ylera_ch5_victory_lap: {
    chapter: 5,
    pov: 'ylera',
    powerState: 'bubbly',
    bg: 'assets/bg_bloom_plaza.png',
    locationLabel: 'YLERA’S POV — CH. 5: MATCHMAKER VICTORY',
    fx: 'sunlight',
    mood: 'happy',
    stage: [
      { id: 'ylera', x: 30, y: 4, scale: 0.92, pose: 'excited', z: 8 },
      { id: 'torrence', x: 60, y: 2, scale: 0.93, pose: 'stand', z: 7 },
      { id: 'lea', x: 82, y: 2, scale: 0.92, pose: 'stand', z: 6 },
    ],
    lines: [
      { speaker: 'ylera', text: 'You peek around the stone archway just in time to see Torrence blushing bright red, confessing softly to Lea before Misting away in a flustered gust!' },
      { speaker: 'lea', mood: 'in_love', text: 'Across the plaza, Lea’s hair glows the brightest, happiest pinkish-red you’ve ever seen as she presses her hands to her cheeks.' },
      { speaker: 'ylera', text: 'You do a silent, ecstatic fist-pump in your swirling violet Mist! Operation Matchmaker: ONE THOUSAND PERCENT SUCCESS!' },
      { speaker: 'ylera', text: 'Little do you know how soon your whole crew is going to need every ounce of that closeness—because tomorrow morning, everything changes.' },
    ],
    next: 'pov_ylera_ch6_team_jezzy',
  },

  // =========================================================================
  // CHAPTER 6 — TEAM JEZZY, IEZEN HEART-TO-HEART & COUNCIL SECRETS
  // =========================================================================
  pov_ylera_ch6_team_jezzy: {
    chapter: 6,
    pov: 'ylera',
    powerState: 'fierce',
    bg: 'assets/bg_bloom_plaza.png',
    locationLabel: 'YLERA’S POV — CH. 6: ALL-IN FOR JEZZY',
    fx: 'sunlight',
    mood: 'happy',
    stage: [
      { id: 'ylera', x: 26, y: 4, scale: 0.92, pose: 'stand', z: 8 },
      { id: 'lea', x: 54, y: 2, scale: 0.92, pose: 'stand', z: 7 },
      { id: 'torrence', x: 82, y: 2, scale: 0.94, pose: 'stand', z: 6 },
    ],
    lines: [
      { speaker: 'lea', mood: 'stressed', text: 'When Lea pulls you and Torrence aside and whispers the truth—her little brother Jezzy, kidnapped by the Techies—her hair pulses dark, stressed purple.' },
      { speaker: 'ylera', text: 'Every trace of playful teasing vanishes from your eyes as fierce, crackling violet Mist wraps around your boots. “If the Techies laid a finger on your brother, Lea, we are taking them DOWN. I’m all-in.”' },
      { speaker: 'torrence', text: '“Count me in too,” Torrence vows immediately, his wind snapping taut. “Nobody messes with our friends.”' },
      { speaker: 'ylera', showIf: { flag: 'ylera_dating_birkz' }, text: 'Across the plaza, Birkz catches your eye and gives your hand a quick, fierce squeeze before heading to check with Weliem—you’re not just teammates anymore, you’re partners.' },
      { speaker: 'ylera', showIf: { flag: 'ylera_dating_weliem' }, text: 'Across the plaza, Weliem meets your gaze with quiet, unwavering fire—a silent promise that he’ll watch your back through whatever comes next.' },
      { speaker: 'ylera', text: 'Still, to keep Lea smiling, you can’t resist tossing Torrence a cheeky grin: “Try not to get distracted by Iezen while I’m gone, Romeo! I’ve got my afternoon hangout with her—and then I’m grilling Mom for Council intel!”' },
    ],
    next: 'pov_ylera_ch6_iezen_hangout',
  },

  pov_ylera_ch6_iezen_hangout: {
    chapter: 6,
    pov: 'ylera',
    powerState: 'cozy',
    bg: 'assets/bg_bloom_tea.png',
    locationLabel: 'YLERA’S POV — CH. 6: HEART-TO-HEART WITH IEZEN',
    fx: 'sunlight',
    mood: 'relaxed',
    stage: [
      { id: 'ylera', x: 34, y: 4, scale: 0.92, pose: 'sit', z: 8 },
      { id: 'iezen', x: 68, y: 2, scale: 0.94, pose: 'sit', z: 7 },
    ],
    lines: [
      { speaker: 'iezen', text: 'Over warm tea in Bloom, Iezen stirs her cup with a tiny swirl of Rain, her usual sharp rivalry looking surprisingly tired. “Okay, Ylera. Be honest with me—did I ever actually have a shot with Torrence?”' },
      { speaker: 'ylera', text: 'You reach across the table and cover her hand gently. “You’re amazing, Iezen. Seriously. Sometimes people’s hearts just pull somewhere else—and it doesn’t mean you’re any less brilliant.”' },
      { speaker: 'iezen', text: 'Iezen blinks, a tiny raindrop sizzling into steam on her sleeve. “Ugh… why do you have to be so impossible to stay mad at? Fine. Lea’s… actually pretty awesome, okay? Don’t tell her I said that.”' },
      { speaker: 'ylera', text: 'You laugh, breathless—and then accidentally let slip: “Good, because with Lea, Torrence, Birkz, and Weliem hunting down the Techies, we’re going to need every friend we have!”' },
      { speaker: 'iezen', text: 'Iezen’s eyes widen, and thunder rumbles softly in her cup—not jealousy this time, pure fierce loyalty. “The TECHIES?! Ylera, if they’re threatening Nature and our friends, there is NO way I’m sitting on the sidelines!”' },
    ],
    choices: [
      {
        label: 'Pull Iezen into a tight hug: “We need your Rain on our side, Iezen—welcome to the team!”',
        confidence: 7,
        love: { iezen: 8 },
        next: 'pov_ylera_ch6_council_clue',
      },
      {
        label: 'Grin fiercely: “Knew you had a soft spot for Lea! Stay by your Bird—we’ll call you soon!”',
        confidence: 6,
        love: { iezen: 6 },
        next: 'pov_ylera_ch6_council_clue',
      },
    ],
  },

  pov_ylera_ch6_council_clue: {
    chapter: 6,
    pov: 'ylera',
    powerState: 'fierce',
    bg: 'assets/bg_mist_snow_house.png',
    locationLabel: 'YLERA’S POV — CH. 6: NIESEA’S CLUE & RINGING LEA’S BIRD',
    fx: 'snow',
    sfx: 'fanfare',
    mood: 'happy',
    stage: [
      { id: 'ylera', x: 34, y: 4, scale: 0.92, pose: 'excited', z: 8 },
      { id: 'niesea', x: 68, y: 4, scale: 0.95, pose: 'stand', z: 7 },
    ],
    lines: [
      { speaker: 'ylera', text: 'You Mist straight home to the Mist-and-Snow House, bursting into the kitchen. “Mom—please! I know you heard something from the Council about the Techies. Lea’s brother is missing!”' },
      { speaker: 'niesea', text: 'Niesea goes completely still, her cherry-pink hair shimmering against the frost. After a long, heavy beat, she reaches into her apron and presses a folded Council map-slip into your palm.' },
      { speaker: 'niesea', text: '“There’s been unusual mechanical interference near the outer border of Nature—a hidden Techie relay,” Mom whispers, gripping your shoulders. “Promise me you’ll stay together, Ylera. Don’t face them alone.”' },
      { speaker: 'ylera', showIf: { flag: 'ylera_dating_birkz' }, text: '“I won’t, Mom—I’ve got Lea, Torrence, Weliem, Iezen… and Birkz,” you smile, your heart swelling with fierce, golden warmth.' },
      { speaker: 'ylera', showIf: { flag: 'ylera_dating_weliem' }, text: '“I won’t, Mom—I’ve got Lea, Torrence, Birkz, Iezen… and Weliem,” you smile, feeling steady and unstoppable.' },
      { speaker: 'ylera', text: 'You pull out your Crystal Bird, tap Lea’s smiling face, and feel your violet Mist roar to life around your boots. “Pick up, Lea—I’ve got a huge lead on the Techies! Let’s bring Jezzy home!” (YLERA POV COMPLETE!)' },
    ],
    choices: [
      { label: '▶ Continue Lea’s Story (Chapter 6)', action: 'start_ch6' },
      { label: '💗 Open Relationships', action: 'open_love' },
      { label: '📞 Call Lea or Friends on Bird', action: 'open_call' },
      { label: '✦ Switch Character / Wardrobe', action: 'open_wardrobe' },
      { label: '↻ Replay Ylera’s POV', next: 'pov_ylera_start' },
    ],
  },
});
