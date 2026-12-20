// ============================================================================
// Nature: The Opal's Awakening — Chapter 7: Jezzy Comes Home
// ============================================================================

window.STORY_CH1 = window.STORY_CH1 || {};
window.CHARACTERS = window.CHARACTERS || {};

if (!window.CHARACTERS.jezzy) {
  window.CHARACTERS.jezzy = {
    name: 'Jezzy Tersen',
    bio: 'Lea’s younger brother. Same misty blue-gray eyes and opalescent mood-shifting hair, finally brought home to Nature after years away.',
    pitch: 560,
  };
}

Object.assign(window.STORY_CH1, {
  // =========================================================
  // CH7 SCENE 1: THE HALLWAY REUNION
  // =========================================================
  ch7_start: {
    chapter: 7,
    bg: 'assets/bg_mansion_hall.png',
    locationLabel: 'CHAPTER 7 — TERSEN MANSION',
    locationKey: 'ch7_reunion_hall',
    fx: 'sunlight',
    mood: 'surprised',
    sfx: 'chime',
    meet: ['jezzy'],
    love: { jezzy: 10, lezel: 6, colper: 6 },
    stage: [
      { id: 'lezel', x: 26, y: 2, scale: 0.94, pose: 'stand', z: 7 },
      { id: 'lea', x: 52, y: 2, scale: 0.93, pose: 'stand', z: 8 },
      { id: 'colper', x: 78, y: 2, scale: 0.95, pose: 'stand', z: 6 },
    ],
    speaker: 'lezel',
    lines: [
      {
        speaker: null,
        mood: 'relaxed',
        text: 'Sunlight slants across the marble floor of the Tersen mansion. You are heading down the stairs with your Crystal Bird in hand when the front doors swing open.',
      },
      {
        speaker: 'lezel',
        mood: 'surprised',
        text: 'Lea!',
      },
      {
        speaker: null,
        mood: 'surprised',
        text: 'You turn and see her standing in the doorway with a young boy who looks just like you. Same misty blue-gray eyes. Same pale opalescent hair, flickering nervously at the tips.',
      },
      {
        speaker: 'lezel',
        mood: 'happy',
        text: 'We got Jezzy back!',
      },
      {
        speaker: null,
        mood: 'happy',
        text: 'Colper steps in behind them and shuts the tall door. His velvet cloak has a faint smear of gray dust on the sleeve, and he looks tired, but his smile is the brightest you have ever seen.',
      },
      {
        speaker: 'colper',
        text: 'He is safe, Lea. He is finally home.',
      },
      {
        speaker: null,
        mood: 'happy',
        text: 'Jezzy shifts from one foot to the other, holding onto Lezel’s hand. He looks up at you, eyes wide, taking in your hair as it shifts from shocked white to warm yellow.',
      },
    ],
    choices: [
      {
        label: 'Run over and hug him right away',
        mood: 'happy',
        trait: 'warm',
        love: { jezzy: 8, lezel: 4 },
        next: 'ch7_greet_hug',
      },
      {
        label: 'Kneel down to his eye level and say hi gently',
        mood: 'relaxed',
        trait: 'warm',
        love: { jezzy: 8, colper: 4 },
        next: 'ch7_greet_gentle',
      },
      {
        label: 'Ask Mom and Dad how they managed to bring him home',
        mood: 'surprised',
        trait: 'curious',
        love: { jezzy: 5, colper: 5, lezel: 5 },
        next: 'ch7_greet_ask',
      },
    ],
  },

  ch7_greet_hug: {
    chapter: 7,
    bg: 'assets/bg_mansion_hall.png',
    locationLabel: 'TERSEN MANSION — FIRST HUG',
    fx: 'sunlight',
    mood: 'happy',
    stage: [
      { id: 'lezel', x: 24, y: 2, scale: 0.94, pose: 'stand', z: 7 },
      { id: 'lea', x: 50, y: 2, scale: 0.93, pose: 'stand', z: 8 },
      { id: 'colper', x: 78, y: 2, scale: 0.95, pose: 'stand', z: 6 },
    ],
    speaker: 'lea',
    lines: [
      {
        speaker: null,
        mood: 'happy',
        text: 'You cross the hall in three quick steps and wrap your arms around him. For a second he freezes, surprised, and then he leans right into the hug.',
      },
      {
        speaker: 'lea',
        mood: 'happy',
        text: 'Hi, Jezzy. I’m Lea. Your sister.',
      },
      {
        speaker: 'jezzy',
        text: 'I know. Mom told me about you on the way back. Your hair really does change colors.',
      },
      {
        speaker: 'lea',
        mood: 'happy',
        text: 'So does yours. Look, it’s turning yellow right now.',
      },
      {
        speaker: null,
        mood: 'happy',
        text: 'Jezzy tugs a strand down to see for himself and lets out a small, surprised laugh. Lezel wipes quickly at the corner of her eye.',
      },
    ],
    next: 'ch7_rescue_story',
  },

  ch7_greet_gentle: {
    chapter: 7,
    bg: 'assets/bg_mansion_hall.png',
    locationLabel: 'TERSEN MANSION — MEETING JEZZY',
    fx: 'sunlight',
    mood: 'happy',
    stage: [
      { id: 'lezel', x: 24, y: 2, scale: 0.94, pose: 'stand', z: 7 },
      { id: 'lea', x: 50, y: 2, scale: 0.93, pose: 'stand', z: 8 },
      { id: 'colper', x: 78, y: 2, scale: 0.95, pose: 'stand', z: 6 },
    ],
    speaker: 'lea',
    lines: [
      {
        speaker: null,
        mood: 'relaxed',
        text: 'You walk over slowly and kneel down so you aren’t towering over him. Your hair settles into a calm, friendly green.',
      },
      {
        speaker: 'lea',
        mood: 'happy',
        text: 'Hey, Jezzy. I’m Lea. I’ve been waiting a really long time to meet you.',
      },
      {
        speaker: 'jezzy',
        text: 'You look like me. Or I guess I look like you.',
      },
      {
        speaker: 'lea',
        mood: 'happy',
        text: 'Fair point. I’m older, so I get to claim it first.',
      },
      {
        speaker: null,
        mood: 'happy',
        text: 'A real smile breaks across Jezzy’s face. He lets go of Lezel’s hand and steps closer to you, his hair warming to sunny yellow.',
      },
    ],
    next: 'ch7_rescue_story',
  },

  ch7_greet_ask: {
    chapter: 7,
    bg: 'assets/bg_mansion_hall.png',
    locationLabel: 'TERSEN MANSION — HOME AT LAST',
    fx: 'sunlight',
    mood: 'surprised',
    stage: [
      { id: 'lezel', x: 24, y: 2, scale: 0.94, pose: 'stand', z: 7 },
      { id: 'lea', x: 50, y: 2, scale: 0.93, pose: 'stand', z: 8 },
      { id: 'colper', x: 78, y: 2, scale: 0.95, pose: 'stand', z: 6 },
    ],
    speaker: 'lea',
    lines: [
      {
        speaker: 'lea',
        mood: 'surprised',
        text: 'How did you find him? Yesterday nobody even knew where the Techies were keeping him.',
      },
      {
        speaker: 'colper',
        text: 'We owe a lot to Niesea and Kserut, and to the Lotuses. Once we had a lead near the Normal Land border, we didn’t wait.',
      },
      {
        speaker: 'jezzy',
        text: 'Dad made the whole hallway go bright as daytime so they couldn’t see us leave. It was awesome.',
      },
      {
        speaker: null,
        mood: 'happy',
        text: 'Colper chuckles, ruffling Jezzy’s hair. Jezzy looks over at you with a shy grin, and you reach out to squeeze his hand.',
      },
    ],
    next: 'ch7_rescue_story',
  },

  // =========================================================
  // CH7 SCENE 2: DIMPLEBERRY TOAST & WHAT JEZZY REMEMBERS
  // =========================================================
  ch7_rescue_story: {
    chapter: 7,
    bg: 'assets/bg_mansion_hall.png',
    locationLabel: 'TERSEN MANSION — PARLOR',
    fx: 'sunlight',
    mood: 'relaxed',
    stage: [
      { id: 'lezel', x: 24, y: 2, scale: 0.94, pose: 'stand', z: 7 },
      { id: 'lea', x: 50, y: 2, scale: 0.93, pose: 'stand', z: 8 },
      { id: 'colper', x: 78, y: 2, scale: 0.95, pose: 'stand', z: 6 },
    ],
    speaker: 'lezel',
    lines: [
      {
        speaker: null,
        mood: 'relaxed',
        text: 'Lezel brings out a plate of warm dimpleberry toast and sweet orange tanuties. Floofy trots into the room, sniffs Jezzy’s shoes once, and hops straight into his lap.',
      },
      {
        speaker: 'jezzy',
        text: 'Whoa. Does she always do that?',
      },
      {
        speaker: 'lea',
        mood: 'happy',
        text: 'Only if she likes you. Consider yourself officially approved.',
      },
      {
        speaker: null,
        mood: 'relaxed',
        text: 'Jezzy pets Floofy behind the ears while he eats. After a quiet minute, his expression turns serious.',
      },
      {
        speaker: 'jezzy',
        text: 'The place they kept me was all gray walls and humming machines. Whenever the machines turned on, my powers felt heavy, like I couldn’t lift my arms.',
      },
      {
        speaker: 'colper',
        text: 'That’s how they were keeping you from Misting away.',
      },
      {
        speaker: 'jezzy',
        text: 'Yeah. And they kept talking about someone on our side. Someone in Nature who was sending them notes about students at Linnet.',
      },
      {
        speaker: null,
        mood: 'nervous',
        text: 'The sunny room goes quiet. Lezel sets her teacup down slowly, her sky-blue eyes meeting Colper’s.',
      },
    ],
    choices: [
      {
        label: 'Tell Jezzy he doesn’t have to think about the Techies tonight',
        mood: 'relaxed',
        trait: 'warm',
        love: { jezzy: 7, lezel: 5 },
        next: 'ch7_clue_comfort',
      },
      {
        label: 'Ask gently if he remembers any name or detail about that person',
        mood: 'nervous',
        trait: 'curious',
        confidence: 4,
        love: { jezzy: 4, colper: 5 },
        setFlags: { ch7_asked_jezzy_clue: true },
        next: 'ch7_clue_ask',
      },
      {
        label: 'Promise Mom and Dad you’ll warn your friends at Linnet to stay careful',
        mood: 'relaxed',
        trait: 'bold',
        confidence: 4,
        love: { colper: 6, lezel: 6 },
        next: 'ch7_clue_promise',
      },
    ],
  },

  ch7_clue_comfort: {
    chapter: 7,
    bg: 'assets/bg_mansion_hall.png',
    locationLabel: 'TERSEN MANSION — SAFE AT HOME',
    fx: 'sunlight',
    mood: 'happy',
    stage: [
      { id: 'lezel', x: 24, y: 2, scale: 0.94, pose: 'stand', z: 7 },
      { id: 'lea', x: 50, y: 2, scale: 0.93, pose: 'stand', z: 8 },
      { id: 'colper', x: 78, y: 2, scale: 0.95, pose: 'stand', z: 6 },
    ],
    speaker: 'lea',
    lines: [
      {
        speaker: 'lea',
        mood: 'relaxed',
        text: 'Hey, you just got home. You don’t have to figure any of that out tonight. Eat your toast and let Mom and Dad handle the Lotuses.',
      },
      {
        speaker: 'jezzy',
        text: 'Okay. The toast is way better than anything they had over there anyway.',
      },
      {
        speaker: 'lezel',
        text: 'Thank you, Lea. We’ll tell the Lotuses what he heard tomorrow morning. Tonight is just for our family.',
      },
    ],
    next: 'ch7_bird_call',
  },

  ch7_clue_ask: {
    chapter: 7,
    bg: 'assets/bg_mansion_hall.png',
    locationLabel: 'TERSEN MANSION — JEZZY’S CLUE',
    fx: 'sunlight',
    mood: 'nervous',
    stage: [
      { id: 'lezel', x: 24, y: 2, scale: 0.94, pose: 'stand', z: 7 },
      { id: 'lea', x: 50, y: 2, scale: 0.93, pose: 'stand', z: 8 },
      { id: 'colper', x: 78, y: 2, scale: 0.95, pose: 'stand', z: 6 },
    ],
    speaker: 'lea',
    lines: [
      {
        speaker: 'lea',
        mood: 'nervous',
        text: 'Only if you feel okay talking about it, Jezzy. Did they ever say who was sending them notes?',
      },
      {
        speaker: 'jezzy',
        text: 'No name. Just that they wore a silver pin and knew a lot about Tidal powers. That’s all I heard before the door shut.',
      },
      {
        speaker: 'colper',
        text: 'That is more than enough, buddy. I’ll pass that straight to Hamphley and Gienza. You did great.',
      },
      {
        speaker: null,
        mood: 'relaxed',
        text: 'Jezzy nods, looking relieved to hand the secret over, and goes back to scratching Floofy’s chin.',
      },
    ],
    next: 'ch7_bird_call',
  },

  ch7_clue_promise: {
    chapter: 7,
    bg: 'assets/bg_mansion_hall.png',
    locationLabel: 'TERSEN MANSION — FAMILY PROMISE',
    fx: 'sunlight',
    mood: 'relaxed',
    stage: [
      { id: 'lezel', x: 24, y: 2, scale: 0.94, pose: 'stand', z: 7 },
      { id: 'lea', x: 50, y: 2, scale: 0.93, pose: 'stand', z: 8 },
      { id: 'colper', x: 78, y: 2, scale: 0.95, pose: 'stand', z: 6 },
    ],
    speaker: 'lea',
    lines: [
      {
        speaker: 'lea',
        mood: 'relaxed',
        text: 'I’ll tell Ylera, Torrence, Birkz, and Weliem to be careful at school. None of us are going off alone.',
      },
      {
        speaker: 'lezel',
        text: 'Good. And no sneaking out to investigate on your own either, Lea. We just got both of our kids under one roof.',
      },
      {
        speaker: 'lea',
        mood: 'happy',
        text: 'Deal. I promise.',
      },
    ],
    next: 'ch7_bird_call',
  },

  // =========================================================
  // CH7 SCENE 3: TELLING YOUR FRIENDS
  // =========================================================
  ch7_bird_call: {
    chapter: 7,
    bg: 'assets/bg_mansion_hall.png',
    locationLabel: 'TERSEN MANSION — CRYSTAL BIRD',
    fx: 'sunlight',
    mood: 'happy',
    stage: [
      { id: 'lea', x: 50, y: 2, scale: 0.93, pose: 'stand', z: 8 },
    ],
    speaker: 'lea',
    lines: [
      {
        speaker: null,
        mood: 'happy',
        text: 'Just then, your Crystal Bird chimes in your pocket. Your friends have been waiting all day for news about Jezzy.',
      },
      {
        speaker: 'lea',
        mood: 'happy',
        text: 'They’re going to be so relieved when I tell them.',
      },
    ],
    choices: [
      {
        label: 'Call Torrence and Ylera first',
        mood: 'happy',
        love: { torrence: 6, ylera: 6 },
        boyLove: { torrence: 5, ylera: 5 },
        next: 'ch7_squad_ioes',
      },
      {
        label: 'Call Birkz and Weliem first',
        mood: 'happy',
        love: { birkz: 6, weliem: 6 },
        boyLove: { birkz: 5, weliem: 5 },
        next: 'ch7_squad_boys',
      },
      {
        label: 'Send a group message to all four of them at once',
        mood: 'happy',
        love: { torrence: 4, ylera: 4, birkz: 4, weliem: 4 },
        boyLove: { torrence: 3, ylera: 3, birkz: 3, weliem: 3 },
        next: 'ch7_squad_all',
      },
    ],
  },

  ch7_squad_ioes: {
    chapter: 7,
    bg: 'assets/bg_mansion_hall.png',
    locationLabel: 'CRYSTAL BIRD — TORRENCE & YLERA',
    fx: 'sunlight',
    mood: 'happy',
    stage: [
      { id: 'lea', x: 30, y: 2, scale: 0.92, pose: 'stand', z: 8 },
      { id: 'torrence', x: 64, y: 2, scale: 0.94, pose: 'stand', z: 7 },
      { id: 'ylera', x: 84, y: 4, scale: 0.88, pose: 'stand', z: 6 },
    ],
    speaker: 'ylera',
    lines: [
      {
        speaker: null,
        mood: 'happy',
        text: 'The holographic screen lights up with Ylera and Torrence crowding into the frame together.',
      },
      {
        speaker: 'lea',
        mood: 'happy',
        text: 'Hey guys. Mom and Dad brought Jezzy home. He’s right here.',
      },
      {
        speaker: 'ylera',
        text: 'Wait, really? Oh thank goodness! Mom wouldn’t tell us anything after she left this morning!',
      },
      {
        speaker: 'torrence',
        showIf: { dating: 'torrence' },
        mood: 'in_love',
        text: 'I’m so glad, Lea. Seriously. You look way happier than you did yesterday.',
      },
      {
        speaker: 'torrence',
        showIf: { notDating: ['torrence'] },
        text: 'That is the best news all week, Lea. Tell your parents we’re glad he’s safe.',
      },
      {
        speaker: null,
        mood: 'happy',
        text: 'Jezzy leans into the projection to wave, and Ylera immediately starts promising to bake him bomb pies tomorrow.',
      },
    ],
    next: 'ch7_bedroom_night',
  },

  ch7_squad_boys: {
    chapter: 7,
    bg: 'assets/bg_mansion_hall.png',
    locationLabel: 'CRYSTAL BIRD — BIRKZ & WELIEM',
    fx: 'sunlight',
    mood: 'happy',
    stage: [
      { id: 'lea', x: 30, y: 2, scale: 0.92, pose: 'stand', z: 8 },
      { id: 'birkz', x: 64, y: 2, scale: 0.94, pose: 'stand', z: 7 },
      { id: 'weliem', x: 84, y: 2, scale: 0.92, pose: 'stand', z: 6 },
    ],
    speaker: 'birkz',
    lines: [
      {
        speaker: null,
        mood: 'happy',
        text: 'Birkz picks up almost immediately, with Weliem standing right behind his shoulder.',
      },
      {
        speaker: 'lea',
        mood: 'happy',
        text: 'You guys don’t have to worry anymore. Mom and Dad got Jezzy back.',
      },
      {
        speaker: 'birkz',
        showIf: { dating: 'birkz' },
        mood: 'in_love',
        text: 'No way! Lea, that’s amazing. I’m bringing over extra purple flowers for both of you tomorrow.',
      },
      {
        speaker: 'birkz',
        showIf: { notDating: ['birkz'] },
        text: 'That’s awesome, Lea! Wait, is he really right there? Tell him I’m the funniest friend you’ve got.',
      },
      {
        speaker: 'weliem',
        text: 'I’m glad I told you when I did. Take care of him, Lea.',
      },
      {
        speaker: null,
        mood: 'happy',
        text: 'Weliem’s expression softens for a moment, and you smile back—grateful he trusted you with the truth in the first place.',
      },
    ],
    next: 'ch7_bedroom_night',
  },

  ch7_squad_all: {
    chapter: 7,
    bg: 'assets/bg_mansion_hall.png',
    locationLabel: 'CRYSTAL BIRD — GROUP CHANNEL',
    fx: 'sunlight',
    mood: 'happy',
    stage: [
      { id: 'ylera', x: 18, y: 4, scale: 0.88, pose: 'stand', z: 6 },
      { id: 'birkz', x: 38, y: 2, scale: 0.92, pose: 'stand', z: 7 },
      { id: 'lea', x: 56, y: 2, scale: 0.93, pose: 'stand', z: 8 },
      { id: 'torrence', x: 76, y: 2, scale: 0.92, pose: 'stand', z: 7 },
    ],
    speaker: 'lea',
    lines: [
      {
        speaker: 'lea',
        mood: 'happy',
        text: 'Everyone, Jezzy is home. Mom and Dad got him back safe.',
      },
      {
        speaker: 'ylera',
        text: 'Best news ever! We are all coming over to meet him as soon as your mom lets us.',
      },
      {
        speaker: 'birkz',
        text: 'Tell him he already has a whole crew at Linnet waiting to meet him.',
      },
      {
        speaker: 'torrence',
        text: 'I’m really glad, Lea. Rest up tonight—you earned it.',
      },
      {
        speaker: 'weliem',
        text: 'Good. Keep your guard up at school tomorrow, all of you.',
      },
    ],
    next: 'ch7_bedroom_night',
  },

  // =========================================================
  // CH7 SCENE 4: EVENING IN LEA'S BEDROOM
  // =========================================================
  ch7_bedroom_night: {
    chapter: 7,
    bg: 'assets/bg_lea_bedroom.png',
    locationLabel: 'TERSEN MANSION — EVENING',
    fx: 'sparkle',
    mood: 'relaxed',
    stage: [
      { id: 'lea', x: 50, y: 2, scale: 0.94, pose: 'stand', z: 8 },
    ],
    speaker: 'lea',
    lines: [
      {
        speaker: null,
        mood: 'relaxed',
        text: 'Later that evening, the sun-ray chandelier dims to a soft golden glow. You show Jezzy your bedroom and the window looking out over the quiet woods.',
      },
      {
        speaker: 'jezzy',
        text: 'It’s so bright here. Even at night, it feels different from the Normal Land.',
      },
      {
        speaker: 'lea',
        mood: 'happy',
        text: 'I thought the exact same thing on my first night. You get used to it fast.',
      },
      {
        speaker: null,
        mood: 'relaxed',
        text: 'Floofy curls up on the dark-blue canopy quilt between the two of you, purring softly.',
      },
    ],
    choices: [
      {
        label: 'Make a small glowing bubble for Jezzy to pop',
        mood: 'happy',
        love: { jezzy: 8 },
        next: 'ch7_night_bubble',
      },
      {
        label: 'Ask Jezzy what he wants to see first in Bloom tomorrow',
        mood: 'happy',
        love: { jezzy: 8 },
        next: 'ch7_night_bloom',
      },
      {
        label: 'Sit quietly by the window with him and Floofy',
        mood: 'relaxed',
        love: { jezzy: 8 },
        next: 'ch7_night_quiet',
      },
    ],
  },

  ch7_night_bubble: {
    chapter: 7,
    bg: 'assets/bg_lea_bedroom.png',
    locationLabel: 'TERSEN MANSION — NIGHT',
    fx: 'sparkle',
    mood: 'happy',
    stage: [{ id: 'lea', x: 50, y: 2, scale: 0.94, pose: 'stand', z: 8 }],
    speaker: 'lea',
    lines: [
      {
        speaker: null,
        mood: 'happy',
        text: 'You cup your hands and float a tiny opalescent bubble across the room. Jezzy pokes it with one finger, and it bursts into a cool shimmer of mist.',
      },
      {
        speaker: 'jezzy',
        text: 'Do another one! Can you teach me how to do that?',
      },
      {
        speaker: 'lea',
        mood: 'happy',
        text: 'Anytime you want.',
      },
    ],
    next: 'ch7_finale',
  },

  ch7_night_bloom: {
    chapter: 7,
    bg: 'assets/bg_lea_bedroom.png',
    locationLabel: 'TERSEN MANSION — NIGHT',
    fx: 'sparkle',
    mood: 'happy',
    stage: [{ id: 'lea', x: 50, y: 2, scale: 0.94, pose: 'stand', z: 8 }],
    speaker: 'lea',
    lines: [
      {
        speaker: 'lea',
        mood: 'happy',
        text: 'Tomorrow Mom and Dad are taking us into Bloom. There’s a clothing plaza where you get your own shop, and a fountain right in the middle of town.',
      },
      {
        speaker: 'jezzy',
        text: 'My own shop? Okay, I definitely want to see that first.',
      },
      {
        speaker: null,
        mood: 'happy',
        text: 'His hair glows bright yellow, and for the first time all day he doesn’t look nervous at all.',
      },
    ],
    next: 'ch7_finale',
  },

  ch7_night_quiet: {
    chapter: 7,
    bg: 'assets/bg_lea_bedroom.png',
    locationLabel: 'TERSEN MANSION — NIGHT',
    fx: 'sparkle',
    mood: 'relaxed',
    stage: [{ id: 'lea', x: 50, y: 2, scale: 0.94, pose: 'stand', z: 8 }],
    speaker: 'lea',
    lines: [
      {
        speaker: null,
        mood: 'relaxed',
        text: 'You sit together by the window watching the moonlight silver the tops of the trees. Neither of you feels the need to fill the silence.',
      },
      {
        speaker: 'jezzy',
        text: 'I’m glad you’re my sister, Lea.',
      },
      {
        speaker: 'lea',
        mood: 'happy',
        text: 'I’m glad you’re home, Jezzy.',
      },
    ],
    next: 'ch7_finale',
  },

  // =========================================================
  // CH7 FINALE
  // =========================================================
  ch7_finale: {
    chapter: 7,
    bg: 'assets/bg_lea_bedroom.png',
    locationLabel: 'END OF CHAPTER 7 — JEZZY COMES HOME',
    fx: 'sparkle',
    sfx: 'fanfare',
    mood: 'happy',
    stage: [{ id: 'lea', x: 50, y: 2, scale: 0.95, pose: 'stand', z: 8 }],
    speaker: 'lea',
    lines: [
      {
        speaker: null,
        mood: 'happy',
        text: 'For the first time in thirteen years, the Tersen family is whole. Whatever the Techies are still planning, Jezzy is safe, and you are not facing any of it alone. (CHAPTER 7 COMPLETE!)',
      },
    ],
    choices: [
      { label: 'Open Relationships', action: 'open_love' },
      { label: 'Open Crystal Bird', action: 'open_bird' },
      { label: 'Replay Chapter 7', action: 'start_ch7' },
      { label: 'Replay from Chapter 1', action: 'restart' },
    ],
  },
});
