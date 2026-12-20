// Chapter 6: Secrets of the Techies
// Turn-by-turn back-and-forth dialogue with large, unmistakable romance & friendship hints!

Object.assign(window.STORY_CH1, {
  // =========================================================
  // CH6 SCENE 1: MORNING AT THE TERSEN MANSION — COLPER & JEZZY
  // =========================================================
  ch6_start: {
    chapter: 6,
    bg: 'assets/bg_lea_bedroom.png',
    locationLabel: 'CHAPTER 6 — MORNING AT TERSEN MANSION',
    locationKey: 'ch6_morning',
    fx: 'sunlight',
    mood: 'nervous',
    stage: [
      { id: 'lea', x: 50, y: 2, scale: 0.94, pose: 'stand', z: 8 },
    ],
    speaker: 'lea',
    lines: [
      {
        speaker: 'lea',
        mood: 'nervous',
        text: 'Morning light spills across your bedroom floor. You barely slept—your mind kept circling back to Weliem’s secret about your younger brother and the Normal Land pollution.',
      },
      {
        speaker: 'lea',
        mood: 'relaxed',
        text: 'You take a deep breath and head downstairs. Today, you’re getting answers.',
      },
    ],
    next: 'ch6_colper_hall',
  },

  ch6_colper_hall: {
    chapter: 6,
    bg: 'assets/bg_mansion_hall.png',
    locationLabel: 'TERSEN MANSION — MORNING WITH COLPER',
    fx: 'sunlight',
    mood: 'nervous',
    stage: [
      { id: 'lea', x: 30, y: 2, scale: 0.92, pose: 'stand', z: 8 },
      { id: 'colper', x: 74, y: 2, scale: 0.95, pose: 'stand', z: 7 },
    ],
    speaker: 'lea',
    lines: [
      {
        speaker: 'lea',
        mood: 'nervous',
        text: 'You find Colper in the sunlit hall before Lezel wakes up. “Colper?”',
      },
      {
        speaker: 'colper',
        text: 'He turns with a warm smile. “Lea!”',
      },
      {
        speaker: 'colper',
        showIf: { char: 'colper', minLove: 55 },
        text: 'Because you’ve grown so close, he immediately spots the nervous flicker in your opalescent hair and sets his mug down gently. “Hey—what’s on your mind, kiddo?”',
      },
      {
        speaker: 'lea',
        mood: 'stressed',
        text: '“I need you to tell me about my brother.”',
      },
      {
        speaker: 'colper',
        text: 'The sunlight in the hall suddenly feels cold. Colper freezes, his shoulders sinking as if he’s been dreading this exact morning for thirteen years.',
      },
    ],
    choices: [
      {
        label: 'Ask softly before Lezel wakes up: “Please, Colper… I deserve to know who he is.”',
        mood: 'sad',
        confidence: 4,
        love: { colper: 6 },
        boyLove: { colper: 6 },
        next: 'ch6_colper_jezzy',
      },
      {
        label: 'Shout angrily: “Don’t hide this from me like everyone hid Nature!!”',
        mood: 'angry',
        confidence: -8,
        rememberBy: 'Colper & Lezel',
        love: { colper: -6, lezel: -6 },
        boyLove: { colper: -6, lezel: -6 },
        next: 'ch6_colper_lezel_overhears',
      },
      {
        label: 'Speak with calm maturity: “I can handle the truth, Dad. Secrets only make it harder to stay safe.”',
        mood: 'relaxed',
        statReq: { stat: 'honesty', min: 6 },
        confidence: 8,
        rememberBy: 'Colper',
        love: { colper: 10 },
        boyLove: { colper: 10 },
        setFlags: { colperDeepTrust: true },
        next: 'ch6_colper_jezzy',
      },
    ],
  },

  ch6_colper_lezel_overhears: {
    chapter: 6,
    bg: 'assets/bg_mansion_hall.png',
    locationLabel: 'TERSEN MANSION — LEZEL OVERHEARS! (WRONG CHOICE!)',
    fx: 'rain',
    mood: 'sad',
    meet: ['jezzy'],
    love: { jezzy: 8 },
    stage: [
      { id: 'lezel', x: 22, y: 2, scale: 0.92, pose: 'stand', z: 7 },
      { id: 'lea', x: 50, y: 2, scale: 0.92, pose: 'stand', z: 8 },
      { id: 'colper', x: 78, y: 2, scale: 0.94, pose: 'stand', z: 7 },
    ],
    speaker: 'lezel',
    timed: { seconds: 10, prompt: 'Lezel overheard — answer quickly', defaultChoiceIdx: 1 },
    lines: [
      {
        speaker: null,
        mood: 'surprised',
        text: 'WRONG CHOICE! Your voice echoes loudly up the marble stairwell—a door flies open upstairs, and Lezel rushes down pale as snow, clutching the banister! (-8 Confidence)',
      },
      {
        speaker: 'lezel',
        mood: 'sad',
        text: '“Jezzy?!” Lezel’s voice breaks completely. “Lea, PLEASE—the Techies took your baby brother AND killed my best friend in the Normal Land! Promise me right now you will NOT go looking for them—you are staying inside this house today!”',
      },
      {
        speaker: 'colper',
        mood: 'sad',
        text: 'Colper looks heartbroken between you and Lezel, gently gripping her shaking shoulders: “Lea… I tried to keep your mom from reliving this.”',
      },
    ],
    choices: [
      {
        label: 'Hug Lezel softly until she calms down, then slip quietly out to the woods later',
        mood: 'sad',
        confidence: 4,
        love: { lezel: 6, colper: 4 },
        boyLove: { lezel: 6, colper: 4 },
        next: 'ch6_bird_call',
      },
      {
        label: 'Bolt straight out the side door before she can stop you!',
        mood: 'angry',
        health: -4,
        confidence: -4,
        rememberBy: 'Lezel',
        love: { lezel: -6 },
        boyLove: { lezel: -6 },
        next: 'ch6_bird_call',
      },
      {
        label: 'Take Lezel’s trembling hands and calm her panic with heartfelt empathy!',
        mood: 'sad',
        skillCheck: {
          stat: 'compassion',
          dc: 13,
          itemBonus: 'petal_necklace',
          passNext: 'ch6_bird_call',
          failNext: 'ch6_bird_call',
          passReward: {
            confidence: 8,
            love: { lezel: 10, colper: 6 },
            boyLove: { lezel: 10, colper: 6 },
          },
          failPenalty: { confidence: -5, love: { lezel: -4 } },
        },
      },
    ],
  },

  ch6_colper_jezzy: {
    chapter: 6,
    bg: 'assets/bg_mansion_hall.png',
    locationLabel: 'TERSEN MANSION — JEZZY & THE TECHIES',
    fx: 'mist',
    mood: 'sad',
    meet: ['jezzy'],
    love: { jezzy: 8 },
    stage: [
      { id: 'lea', x: 30, y: 2, scale: 0.92, pose: 'stand', z: 8 },
      { id: 'colper', x: 74, y: 2, scale: 0.95, pose: 'stand', z: 7 },
    ],
    speaker: 'colper',
    lines: [
      {
        speaker: 'colper',
        text: 'Painfully, Colper sighs. “Where did you hear…”',
      },
      {
        speaker: 'lea',
        mood: 'happy',
        text: '“A friend.” You smile faintly, thinking of Weliem.',
      },
      {
        speaker: 'colper',
        mood: 'sad',
        text: '“Okay…” Colper says quietly. “His name is Jezzy, and he’s been taken.”',
      },
      {
        speaker: 'lea',
        mood: 'surprised',
        text: '“By who?” you ask eagerly.',
      },
      {
        speaker: 'colper',
        text: '“By… I’m not sure, really. But we have these enemies called the Techies who try and denaturalize all the lands, like the Normal Land and Nature. Those are our prime suspects.”',
      },
      {
        speaker: 'lea',
        mood: 'surprised',
        text: 'You gasp. “The pollution…”',
      },
      {
        speaker: 'colper',
        text: '“Was caused by them,” says Colper grimly. “But don’t talk about it with your mom. They… they killed her best friend in the Normal Land.”',
      },
      {
        speaker: 'lea',
        mood: 'sad',
        text: 'Your hand flies over your mouth. Suddenly Lezel’s wince last night—and her terror of losing you—makes heartbreaking sense.',
      },
      {
        speaker: 'colper',
        text: '“Enough!” says Colper, his voice cracking. “I’m sorry, I shouldn’t—”',
      },
      {
        speaker: 'lea',
        mood: 'sad',
        text: 'You’re already out the door, sprinting into the cool woods before your tears can spill.',
      },
    ],
    next: 'ch6_bird_call',
  },

  // =========================================================
  // CH6 SCENE 2: CRYSTAL BIRD CALL & THE WOODS CLEARING
  // =========================================================
  ch6_bird_call: {
    chapter: 6,
    bg: 'assets/bg_purple_woods.png',
    locationLabel: 'QUIET WOODS CLEARING — CRYSTAL BIRD CALL',
    locationKey: 'ch6_woods_meeting',
    fx: 'mist',
    mood: 'sad',
    sfx: 'chime',
    item: { img: 'assets/item_bird.png', label: 'CRYSTAL BIRD — GROUP CALL' },
    stage: [
      { id: 'lea', x: 50, y: 2, scale: 0.92, pose: 'sit', z: 8 },
    ],
    speaker: 'lea',
    lines: [
      {
        speaker: 'lea',
        mood: 'sad',
        text: 'You pull out your Crystal Bird with shaking hands, tap on Weliem and Birkz’s faces, and wait. Seconds later, both of their faces shimmer onto the crystal.',
      },
      {
        speaker: 'lea',
        mood: 'sad',
        text: '“I found a lot of info.”',
      },
      {
        speaker: 'birkz',
        text: 'Birkz’s eyes go wide the instant he sees your face. “Hold on, Lea! Don’t move—we’re Misting over right now!”',
      },
      {
        speaker: 'weliem',
        text: 'Weliem nods sharply beside him. “Stay put. Ten seconds.”',
      },
    ],
    next: 'ch6_boys_arrive',
  },

  ch6_boys_arrive: {
    chapter: 6,
    bg: 'assets/bg_purple_woods.png',
    locationLabel: 'QUIET WOODS CLEARING — BACKUP ARRIVES',
    fx: 'mist',
    mood: 'sad',
    sfx: 'mist',
    stage: [
      { id: 'birkz', x: 24, y: 2, scale: 0.94, pose: 'stand', z: 7 },
      { id: 'lea', x: 52, y: 2, scale: 0.92, pose: 'sit', z: 8 },
      { id: 'weliem', x: 80, y: 2, scale: 0.94, pose: 'stand', z: 7 },
    ],
    speaker: 'birkz',
    lines: [
      {
        speaker: 'birkz',
        text: 'Soon, silver mist swirls into the clearing—they are here. “Lea!” says Birkz. Seeing you with your head buried in your knees, he drops beside you and hugs you hard. “Lea, what did you learn?”',
      },
      {
        speaker: 'weliem',
        text: 'Weliem kneels right across from you, his eyes focused and steady. “Please, can you tell us?”',
      },
      {
        speaker: 'lea',
        mood: 'sad',
        text: 'You tell them everything—Jezzy, the Techies trying to denaturalize both worlds, the pollution, and what they did to Lezel’s best friend.',
      },
      {
        speaker: 'weliem',
        text: 'Weliem clenches his fists, dark shadows crackling around his boots. “We need info about the Techies.”',
      },
      {
        speaker: 'birkz',
        text: '“Okay,” says Birkz—then softens completely as he looks only at you. “But is Lea okay?”',
      },
      {
        speaker: 'lea',
        mood: 'sad',
        text: 'You sniff. “I don’t know.” Tears start running down your cheeks.',
      },
    ],
    choices: [
      {
        label: 'Let Birkz comfort you',
        mood: 'sad',
        confidence: 4,
        health: 4,
        love: { birkz: 8 },
        boyLove: { birkz: 8 },
        setFlags: { ch6_birkz_comfort: true },
        next: 'ch6_birkz_comfort',
      },
      {
        label: 'Afraid of showing up weak — stand up and wipe your tears',
        mood: 'relaxed',
        confidence: 6,
        love: { weliem: 5, birkz: 2 },
        boyLove: { weliem: 6, birkz: 3 },
        setFlags: { ch6_stood_strong: true },
        next: 'ch6_stand_strong',
      },
    ],
  },

  ch6_birkz_comfort: {
    chapter: 6,
    bg: 'assets/scene_ch6_birkz_hug.png',
    locationLabel: 'QUIET WOODS CLEARING — “BIRKZEA”',
    fx: 'sunlight',
    mood: 'embarrassed',
    stage: [],
    speaker: 'birkz',
    lines: [
      {
        speaker: 'birkz',
        text: 'Birkz hugs you close and you bury your head into his tunic. Gently, he lifts your chin and wipes away your tears with his thumb.',
      },
      {
        speaker: 'weliem',
        text: '“Hey.” Weliem clears his throat with a wry smirk. “Not to interrupt the Birkzea moment… we’ve got a mystery to crack.”',
      },
    ],
    next: 'ch6_strategy_talk',
  },

  ch6_stand_strong: {
    chapter: 6,
    bg: 'assets/bg_purple_woods.png',
    locationLabel: 'QUIET WOODS CLEARING — RESOLVED',
    fx: 'sunlight',
    mood: 'relaxed',
    stage: [
      { id: 'birkz', x: 24, y: 2, scale: 0.94, pose: 'stand', z: 7 },
      { id: 'lea', x: 52, y: 2, scale: 0.93, pose: 'stand', z: 8 },
      { id: 'weliem', x: 80, y: 2, scale: 0.94, pose: 'stand', z: 7 },
    ],
    speaker: 'lea',
    lines: [
      {
        speaker: 'lea',
        mood: 'relaxed',
        text: 'You stand up, resolved, and wipe away your tears. “I—I got this.”',
      },
      {
        speaker: 'weliem',
        text: 'Weliem gives you a sharp, impressed nod. “That’s the Lea who outran me in the woods.”',
      },
      {
        speaker: 'birkz',
        text: 'Birkz rises beside you with quiet pride. “You’re way braver than you realize, Lea. Tell us how you want to play this.”',
      },
    ],
    next: 'ch6_strategy_talk',
  },

  ch6_strategy_talk: {
    chapter: 6,
    timed: { seconds: 12, prompt: 'Decide who you can trust with Jezzy’s secret', defaultChoiceIdx: 1 },
    bg: 'assets/bg_purple_woods.png',
    locationLabel: 'QUIET WOODS CLEARING — THE PLAN',
    fx: 'sunlight',
    mood: 'relaxed',
    stage: [
      { id: 'birkz', x: 24, y: 2, scale: 0.94, pose: 'stand', z: 7 },
      { id: 'lea', x: 52, y: 2, scale: 0.93, pose: 'stand', z: 8 },
      { id: 'weliem', x: 80, y: 2, scale: 0.94, pose: 'stand', z: 7 },
    ],
    speaker: 'weliem',
    lines: [
      {
        speaker: 'weliem',
        text: '“How are we going to get the info?” Weliem’s question hangs in the quiet woods.',
      },
      {
        speaker: 'birkz',
        text: '“I can… ask my parents,” Birkz says, thinking it through. “They hear a lot of news around Nature, and they would love to help.”',
      },
      {
        speaker: 'weliem',
        text: '“I’ll ask mine too,” says Weliem, nodding. “If the Techies really are behind both the pollution and Jezzy disappearing, someone’s bound to know something. Oh—and the more people in this thing, the better.”',
      },
      {
        speaker: 'lea',
        mood: 'happy',
        text: 'You nod, determination sparking back in your eyes. “I can recruit a few.”',
      },
    ],
    choices: [
      {
        label: '“I’ll recruit Torrence and Ylera in Bloom—the more people helping, the better.”',
        major: true,
        mood: 'happy',
        health: 4,
        confidence: 4,
        love: { birkz: 4, weliem: 4 },
        boyLove: { birkz: 4, weliem: 4 },
        next: 'ch6_meet_ioes',
      },
      {
        label: '“No—keep our circle tight. Just the three of us for now.”',
        major: true,
        mood: 'relaxed',
        confidence: 6,
        rememberBy: 'Birkz & Weliem',
        love: { weliem: 7, birkz: 6 },
        boyLove: { weliem: 8, birkz: 6 },
        setRel: { weliem: 'close_friend' },
        setBoyRel: { weliem: 'close_friend' },
        setFlags: { ch6TightCircle: true },
        next: 'ch6_tight_circle',
      },
      {
        label: 'Set up a private encrypted Team Jezzy channel on your Crystal Bird, then recruit Bloom Plaza!',
        requireItem: 'crystal_bird',
        major: true,
        mood: 'happy',
        confidence: 8,
        rememberBy: 'Team Jezzy',
        love: { birkz: 6, weliem: 6 },
        boyLove: { birkz: 6, weliem: 6 },
        setFlags: { encryptedBirdNetwork: true },
        next: 'ch6_meet_ioes',
      },
    ],
  },

  // =========================================================
  // CH6 ALTERNATE PATH: KEEP THE CIRCLE TIGHT (JUST LEA, WELIEM & BIRKZ)
  // =========================================================
  ch6_tight_circle: {
    chapter: 6,
    bg: 'assets/bg_purple_woods.png',
    locationLabel: 'QUIET WOODS CLEARING — A TIGHT CIRCLE',
    fx: 'sunlight',
    mood: 'relaxed',
    stage: [
      { id: 'birkz', x: 24, y: 2, scale: 0.94, pose: 'stand', z: 7 },
      { id: 'lea', x: 52, y: 2, scale: 0.93, pose: 'stand', z: 8 },
      { id: 'weliem', x: 80, y: 2, scale: 0.94, pose: 'stand', z: 7 },
    ],
    speaker: 'weliem',
    lines: [
      {
        speaker: 'weliem',
        mood: 'relaxed',
        text: 'Weliem gives a sharp, approving nod. “Smart. Fewer people means less chance word gets back to the Techies—or your mom.”',
      },
      {
        speaker: 'birkz',
        mood: 'happy',
        text: 'Birkz smiles warmly, holding out his hand for a pact: “Then it’s the three of us. We’ll ask our parents tonight and message you the second we hear anything.”',
      },
      {
        speaker: 'lea',
        mood: 'happy',
        text: 'You put your hand over theirs—skipping Bloom Plaza altogether so you can focus completely on finding Jezzy.',
      },
    ],
    next: 'ch6_finale',
  },

  // =========================================================
  // CH6 SCENE 3: RECRUITING TORRENCE & YLERA IN BLOOM
  // =========================================================
  ch6_meet_ioes: {
    chapter: 6,
    bg: 'assets/bg_bloom_plaza.png',
    locationLabel: 'BLOOM PLAZA — RECRUITING THE TEAM',
    locationKey: 'ch6_bloom_recruit',
    fx: 'sunlight',
    mood: 'happy',
    sfx: 'mist',
    love: { ylera: 5, torrence: 4 },
    boyLove: { ylera: 6, torrence: 4 },
    stage: [
      { id: 'ylera', x: 24, y: 4, scale: 0.90, pose: 'stand', z: 6 },
      { id: 'lea', x: 52, y: 2, scale: 0.92, pose: 'stand', z: 8 },
      { id: 'torrence', x: 80, y: 2, scale: 0.94, pose: 'stand', z: 7 },
    ],
    speaker: 'lea',
    lines: [
      {
        speaker: 'lea',
        mood: 'happy',
        text: 'Torrence and Ylera were more than willing. You were going to see them in Bloom anyway, and the second you tell them about Jezzy and the Techies, both of them are all in.',
      },
      {
        speaker: 'ylera',
        showIf: { char: 'ylera', leaRel: ['close_friend', 'best_friend'] },
        text: 'Ylera immediately loops her arm around yours. “Best friends don’t let Techies kidnap little brothers—we’re getting Jezzy back, period!”',
      },
      {
        speaker: 'torrence',
        text: 'Torrence’s usual teasing grin disappears as he listens carefully. “The Techies… and your brother? Count me in, Lea. We’ll ask our parents everything they know.”',
      },
      {
        speaker: 'ylera',
        text: '“We’ll ask our parents tonight.” Ylera taps notes into her Crystal Bird so she won’t forget a single detail, then gasps. “Ooh—I’ll be late! I’m hanging out with Iezen.” She grins wickedly at Torrence.',
      },
      {
        speaker: 'lea',
        showIf: { char: 'iezen', leaRel: ['friend', 'close_friend', 'best_friend'] },
        text: 'You chuckle—ever since rain-bubbling together in Sympor’s class, Iezen has actually become a good friend, even if she’s still wildly dramatic about Torrence!',
      },
      {
        speaker: 'lea',
        showIf: { char: 'iezen', leaRel: ['enemy', 'wary'] },
        text: 'You wince a little—you still remember the icy glares Iezen threw your way in Synergy Lab and the lunchroom.',
      },
      {
        speaker: 'torrence',
        text: 'He groans loudly. “Ughhhh.”',
      },
      {
        speaker: 'torrence',
        mood: 'embarrassed',
        text: 'Torrence glances at you, his voice dropping softer: “Iezen’s madly in love with me. If she were… my crush… I wouldn’t mind.”',
      },
    ],
    next: 'ch6_torrence_question',
  },

  // =========================================================
  // CH6 SCENE 4: ALONE WITH TORRENCE — THE BIG HEART CHOICE
  // =========================================================
  ch6_torrence_question: {
    chapter: 6,
    bg: 'assets/bg_bloom_plaza.png',
    locationLabel: 'BLOOM PLAZA — WHAT WILL YOU DO?',
    fx: 'sunlight',
    mood: 'nervous',
    sfx: 'mist',
    stage: [
      { id: 'lea', x: 34, y: 2, scale: 0.93, pose: 'stand', z: 8 },
      { id: 'torrence', x: 70, y: 2, scale: 0.95, pose: 'stand', z: 7 },
    ],
    speaker: 'torrence',
    lines: [
      {
        speaker: 'ylera',
        text: '“Have fun, you two!” Ylera winks—and Mists away, leaving just you and Torrence by the fountain.',
      },
      {
        speaker: 'lea',
        showIf: { char: 'ylera', leaRel: ['close_friend', 'best_friend'] },
        text: '(Ylera 100% abandoned you two on purpose—classic best-friend matchmaking!)',
      },
      {
        speaker: 'torrence',
        mood: 'nervous',
        text: 'Torrence raises an eyebrow at you. He’s asking—without even needing to say it out loud—if you know what you’re going to do about the situation… about who you really want.',
      },
      {
        speaker: 'torrence',
        showIf: { dating: 'torrence' },
        text: '“I know we’re already dating, Lea.” He takes a step closer. “I just want to be sure your heart’s still with me.”',
      },
      {
        speaker: 'torrence',
        showIf: { dating: 'birkz' },
        text: 'His eyes glance down at the purple-petal necklace at your throat. “I know you’re with Birkz, Lea… I just had to ask if your feelings are really settled.”',
      },
      {
        speaker: 'torrence',
        showIf: { dating: 'weliem' },
        text: '“I saw how close you and Weliem have gotten,” he says with a half-smile. “Just wondering where your heart’s at.”',
      },
      {
        speaker: 'torrence',
        showIf: { notDating: 'torrence', char: 'torrence', boyRel: ['crush', 'big_crush'] },
        text: 'He fidgets nervously with his sleeve, his wind energy swirling tiny ripples across the fountain as he waits for your answer.',
      },
    ],
    choices: [
      {
        label: '♥ Choose Birkz',
        major: true,
        mood: 'in_love',
        love: { birkz: 10, torrence: -4 },
        boyLove: { birkz: 8, torrence: -3 },
        setRel: { birkz: 'big_crush' },
        setFlags: { ch6_heart_choice: 'birkz' },
        next: 'ch6_choose_birkz',
      },
      {
        label: '♥ Choose Torrence',
        major: true,
        mood: 'in_love',
        love: { torrence: 12, birkz: -4 },
        boyLove: { torrence: 5, birkz: -3 },
        setRel: { torrence: 'big_crush' },
        setFlags: { ch6_heart_choice: 'torrence' },
        next: 'ch6_choose_torrence',
      },
      {
        label: '♥ Choose Weliem',
        major: true,
        mood: 'in_love',
        love: { weliem: 10 },
        boyLove: { weliem: 3 },
        setRel: { weliem: 'crush' },
        setFlags: { ch6_heart_choice: 'weliem' },
        next: 'ch6_choose_weliem',
      },
      {
        label: '✦ None — I don’t want to pick anyone romantically',
        mood: 'relaxed',
        confidence: 8,
        love: { ylera: 4 },
        setFlags: { ch6_heart_choice: 'none' },
        next: 'ch6_choose_none',
      },
      {
        label: '… “Let me think about it.”',
        mood: 'nervous',
        confidence: 2,
        love: { torrence: 3, birkz: 3 },
        boyLove: { torrence: 3 },
        setFlags: { ch6_heart_choice: 'think' },
        next: 'ch6_choose_think',
      },
      {
        label: '✕ “Not right now—we have a brother to save.”',
        mood: 'stressed',
        confidence: 6,
        love: { jezzy: 5, torrence: 2 },
        boyLove: { torrence: 4 },
        setFlags: { ch6_heart_choice: 'not_now' },
        next: 'ch6_choose_not_now',
      },
    ],
  },

  ch6_choose_birkz: {
    chapter: 6,
    bg: 'assets/scene_ch6_birkz_hug.png',
    locationLabel: 'BLOOM PLAZA — HEART SET ON BIRKZ',
    fx: 'sunlight',
    mood: 'embarrassed',
    stage: [],
    speaker: 'lea',
    lines: [
      {
        speaker: 'lea',
        mood: 'embarrassed',
        text: '“I really care about you as a friend, Torrence… but my heart is with Birkz.”',
      },
      {
        speaker: 'torrence',
        showIf: { dating: 'birkz' },
        text: 'Torrence’s smile turns bittersweet. “I figured—he makes you really happy, Lea. Tell him he’d better keep taking great care of you.”',
      },
      {
        speaker: 'torrence',
        showIf: { notDating: 'birkz', char: 'torrence', boyRel: ['crush', 'big_crush'] },
        text: '“Ouch… okay, that stings a little.” Torrence forces a brave grin. “But Birkz is a good guy. And I’m still on your team—for Jezzy, always.”',
      },
      {
        speaker: 'torrence',
        showIf: { notDating: 'birkz', char: 'torrence', boyRel: ['acquaintance', 'friend', 'close_friend'] },
        text: '“Honestly? You two are adorable together,” Torrence grins. “Just don’t tell Ylera I said that!”',
      },
    ],
    next: 'ch6_finale',
  },

  ch6_choose_torrence: {
    chapter: 6,
    bg: 'assets/scene_ch6_torrence_promise.png',
    locationLabel: 'BLOOM PLAZA — HEART SET ON TORRENCE',
    fx: 'sunlight',
    mood: 'in_love',
    sfx: 'fanfare',
    stage: [],
    speaker: 'lea',
    lines: [
      {
        speaker: 'lea',
        mood: 'in_love',
        text: 'Your hair blooms bright rose-pink as you step closer. “It’s you, Torrence. You’re the one I can’t stop thinking about.”',
      },
      {
        speaker: 'torrence',
        showIf: { dating: 'torrence' },
        text: 'Torrence catches both of your hands and pulls you into a thrilled hug. “Best answer I could’ve hoped for!”',
      },
      {
        speaker: 'torrence',
        showIf: { dating: 'birkz' },
        text: 'Torrence’s eyes widen in shock. “Wait—seriously? Lea, you’re with Birkz right now… if you really mean that, you should be honest with him first, okay?”',
      },
      {
        speaker: 'torrence',
        showIf: { notDating: ['torrence', 'birkz'] },
        text: 'Torrence’s entire face lights up—a warm breeze swirls sparkling mist around you both. “Really?! Ylera is NEVER going to let me live this down—and I don’t even care!”',
      },
    ],
    next: 'ch6_finale',
  },

  ch6_choose_weliem: {
    chapter: 6,
    bg: 'assets/scene_ch6_weliem_oath.png',
    locationLabel: 'BLOOM PLAZA — SURPRISE FEELINGS FOR WELIEM',
    fx: 'sunlight',
    mood: 'embarrassed',
    stage: [],
    speaker: 'lea',
    lines: [
      {
        speaker: 'lea',
        mood: 'embarrassed',
        text: '“Honestly? I think… I’m starting to really like Weliem.”',
      },
      {
        speaker: 'torrence',
        showIf: { dating: 'weliem' },
        text: '“Okay, fair—I walked right into that one,” Torrence laughs. “Just make sure Mr. Fastest-Runner-in-Nature treats you right!”',
      },
      {
        speaker: 'torrence',
        showIf: { notDating: 'weliem', char: 'torrence', boyRel: ['crush', 'big_crush'] },
        text: '“Weliem Hungha?” Torrence stares, half jealous and half surprised. “The guy who avoids half the school? Alright, Lea—if anyone can get through to him, it’s probably you.”',
      },
      {
        speaker: 'torrence',
        showIf: { notDating: 'weliem', char: 'torrence', boyRel: ['acquaintance', 'friend', 'close_friend'] },
        text: '“Whoa—did NOT see that plot twist coming!” Torrence grins. “Weliem’s lucky to have you in his corner.”',
      },
    ],
    next: 'ch6_finale',
  },

  ch6_choose_none: {
    chapter: 6,
    bg: 'assets/bg_bloom_plaza.png',
    locationLabel: 'BLOOM PLAZA — FRIENDS FIRST',
    fx: 'sunlight',
    mood: 'relaxed',
    stage: [
      { id: 'lea', x: 34, y: 2, scale: 0.93, pose: 'stand', z: 8 },
      { id: 'torrence', x: 70, y: 2, scale: 0.95, pose: 'stand', z: 7 },
    ],
    speaker: 'lea',
    lines: [
      {
        speaker: 'lea',
        mood: 'relaxed',
        text: '“Honestly, Torrence? None of it. I just want to be great friends with everyone—no romance drama.”',
      },
      {
        speaker: 'torrence',
        showIf: { char: 'torrence', boyRel: ['crush', 'big_crush'] },
        text: 'A tiny shadow of disappointment crosses his eyes, but he hides it with a warm smile. “Fair enough, Lea. I’m still glad to be your friend.”',
      },
      {
        speaker: 'torrence',
        showIf: { char: 'torrence', boyRel: ['acquaintance', 'friend', 'close_friend'] },
        text: '“Honestly, that’s super refreshing,” Torrence grins. “No drama—just a team ready to find Jezzy.”',
      },
    ],
    next: 'ch6_finale',
  },

  ch6_choose_think: {
    chapter: 6,
    bg: 'assets/bg_bloom_plaza.png',
    locationLabel: 'BLOOM PLAZA — NEEDING TIME',
    fx: 'sunlight',
    mood: 'nervous',
    stage: [
      { id: 'lea', x: 34, y: 2, scale: 0.93, pose: 'stand', z: 8 },
      { id: 'torrence', x: 70, y: 2, scale: 0.95, pose: 'stand', z: 7 },
    ],
    speaker: 'lea',
    lines: [
      {
        speaker: 'lea',
        mood: 'nervous',
        text: '“Let me think about it, okay? Everything in Nature happened so fast—I need a little time to sort out my heart.”',
      },
      {
        speaker: 'torrence',
        showIf: { char: 'torrence', boyRel: ['crush', 'big_crush', 'dating'] },
        text: 'Torrence’s eyes soften immediately. “Take all the time you need, Lea. I’m not going anywhere.”',
      },
      {
        speaker: 'torrence',
        showIf: { char: 'torrence', boyRel: ['acquaintance', 'friend', 'close_friend'] },
        text: '“Fair enough,” Torrence says with a smile. “You just found out you have powers, a 1000 score, and a missing brother. No rush.”',
      },
    ],
    next: 'ch6_finale',
  },

  ch6_choose_not_now: {
    chapter: 6,
    bg: 'assets/bg_bloom_plaza.png',
    locationLabel: 'BLOOM PLAZA — MISSION FIRST',
    fx: 'sunlight',
    mood: 'relaxed',
    stage: [
      { id: 'lea', x: 34, y: 2, scale: 0.93, pose: 'stand', z: 8 },
      { id: 'torrence', x: 70, y: 2, scale: 0.95, pose: 'stand', z: 7 },
    ],
    speaker: 'lea',
    lines: [
      {
        speaker: 'lea',
        mood: 'relaxed',
        text: '“Not right now, Torrence. My brother is out there and the Techies are behind the pollution. Everything else has to wait until Jezzy is safe.”',
      },
      {
        speaker: 'torrence',
        showIf: { char: 'torrence', boyRel: ['crush', 'big_crush', 'dating'] },
        text: 'Admiration flickers across Torrence’s face. “You’re incredible, Lea. Okay—Jezzy first. We’ll talk about everything else when he’s home.”',
      },
      {
        speaker: 'torrence',
        showIf: { char: 'torrence', boyRel: ['acquaintance', 'friend', 'close_friend'] },
        text: 'Torrence snaps a crisp salute. “Say no more, Captain. Jezzy comes first.”',
      },
    ],
    next: 'ch6_finale',
  },

  // =========================================================
  // CH6 FINALE: THE BIRDS CHIME — THE INVESTIGATION BEGINS!
  // =========================================================
  ch6_finale: {
    chapter: 6,
    bg: 'assets/scene_ch6_team_jezzy.png',
    locationLabel: 'END OF CHAPTER 6 — THE HUNT FOR THE TECHIES',
    fx: 'sunlight',
    sfx: 'fanfare',
    mood: 'surprised',
    item: { img: 'assets/item_bird.png', label: 'INCOMING MESSAGES — BIRKZ, WELIEM & YLERA' },
    stage: [],
    speaker: 'lea',
    lines: [
      {
        speaker: 'lea',
        mood: 'surprised',
        text: 'Before either of you can say another word, both of your Crystal Birds chime at once—bright glowing alerts from Birkz, Weliem, and Ylera!',
      },
      {
        speaker: 'torrence',
        text: '“Their parents have answers about the Techies… Come on, Lea. Let’s go save your brother!” (CHAPTER 6 COMPLETE!)',
      },
    ],
    choices: [
      { label: 'Continue to Chapter 7: Jezzy Comes Home', major: true, next: 'ch7_start' },
      { label: '♥ Open Relationships', action: 'open_love' },
      { label: '★ Open Crystal Bird', action: 'open_bird' },
      { label: '↻ Replay Chapter 6', action: 'start_ch6' },
      { label: '↻ Replay from Chapter 1', action: 'restart' },
    ],
  },
});
