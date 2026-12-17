// Modular Romance Data: Boys' Thoughts of Lea & Ask-Out Dialogue
// Easy to customize whenever you want to plug in your own ask-out scenes!

window.ROMANCE_DATA = {
  // Starting affection strength (0-100) for core recurring characters!
  startingBoyLove: {
    torrence: 3,
    birkz: 5,
    weliem: 4,
    ylera: 14,
    iezen: 4,
    lezel: 78,
    colper: 76,
    jezzy: 50,
  },

  // Starting Lea feelings (0-100)
  startingLeaLove: {
    lezel: 48,
    colper: 46,
    jezzy: 45,
  },

  // Starting relationship TYPE — realistic starting attitudes!
  startingLeaRel: {
    torrence: 'acquaintance',
    birkz: 'acquaintance',
    weliem: 'acquaintance',
    ylera: 'acquaintance',
    iezen: 'wary',
    lezel: 'family',
    colper: 'family',
    jezzy: 'family',
  },
  startingBoyRel: {
    torrence: 'acquaintance',
    birkz: 'acquaintance',
    weliem: 'acquaintance',
    ylera: 'friend',
    iezen: 'wary',
    lezel: 'family',
    colper: 'family',
    jezzy: 'family',
  },

  // Exact core recurring characters shown in the Relationships panel
  coreRoster: ['torrence', 'birkz', 'weliem', 'ylera', 'iezen', 'lezel', 'colper', 'jezzy'],

  // Category grouping for the Relationships box
  categories: {
    torrence: 'boy',
    birkz: 'boy',
    weliem: 'boy',
    ylera: 'girl',
    iezen: 'girl',
    lezel: 'family',
    colper: 'family',
    jezzy: 'family',
  },

  // Boys' inner thoughts of Lea, grouped by relationship tier
  thoughts: {
    torrence: {
      enemy: '“She’s been really cold to me lately… did I say something wrong?”',
      acquaintance: '“The girl who scored 1000. I wonder what she’s really like.”',
      friend: '“She’s way funnier than I expected—and her mood hair is honestly pretty cool.”',
      close_friend: '“I really like having Tidal Power Study with just the two of us.”',
      crush: '“Every time her hair flashes pink around me, I completely forget what I was going to say…”',
      big_crush: '“I keep looking for her in the hallways. Maybe I should just ask her out already.”',
      dating: '“Best thing that ever happened at Linnet. Don’t tell Ylera I said that.”',
    },
    birkz: {
      enemy: '“Ouch… I think I really annoyed her. I should give her some space.”',
      acquaintance: '“She’s pretty cool—can’t wait to get to know her better.”',
      friend: '“She’s hilarious, and way braver than she realizes.”',
      close_friend: '“Hanging out with Lea is the best part of my day, hands down.”',
      crush: '“I’m trying not to make it obvious, but… yeah, I definitely like her.”',
      big_crush: '“Whenever she smiles at me, my Gravity power almost stops working. Should I ask her out?”',
      dating: '“Still can’t believe she said yes! I’m the luckiest guy at Linnet.”',
    },
    ylera: {
      enemy: '“Whoa… did I push too far with my Mist? I really hope Lea isn’t mad at me.”',
      wary: '“She seems a little guarded—I’ll give her some space and bake her extra dimpleberry muffins.”',
      acquaintance: '“The girl who scored 1000! I can’t wait to show her around Linnet!”',
      friend: '“Lea is SO fun—I knew we’d click! Can’t wait to bake bomb pies together!”',
      close_friend: '“Best friend material, 100%. And don’t think I haven’t noticed Torrence staring at her!”',
      best_friend: '“Lea is basically my sister now. I’ve got her back no matter what.”',
    },
    iezen: {
      enemy: '“Score 1000, Bubbling, AND Torrence keeps smiling at her?! Unbelievable.”',
      wary: '“I don’t know what her deal is with Torrence, so I’m keeping a close eye on her.”',
      acquaintance: '“Okay… filling her bubbles with my rain in Sympor’s class was actually kind of cool.”',
      friend: '“Honestly? Lea’s way nicer than I expected—even if I still have a huge crush on Torrence.”',
      close_friend: '“I’m really glad we stopped being awkward—Lea’s actually a great friend!”',
      best_friend: '“Never thought I’d say it on day one, but Lea is one of my favorite people at Linnet.”',
    },
    lezel: { family: '“I waited thirteen years to hold my daughter again. I will protect her with everything I have.”' },
    colper: { family: '“That’s my girl—1000 on The Testing and knocking Carlevity off his feet on day one!”' },
    jezzy: { family: '“I can’t wait to finally meet my big sister!”' },
    weliem: {
      enemy: '“We’ve got bigger problems in the Normal Land than arguing with each other.”',
      acquaintance: '“She’s fast, fearless, and actually cares about the Normal territories.”',
      friend: '“Lea’s the only one at Linnet who beats me in a race—and I’m glad she’s on our side.”',
      close_friend: '“Having Lea and Birkz searching for Jezzy with me makes me think we can actually win.”',
      crush: '“Wait—when did I start looking forward to seeing Lea more than winning our races?”',
      big_crush: '“All the other girls chase me, and somehow Lea is the only one I can’t stop thinking about.”',
      dating: '“Fastest runner in Nature—and somehow she picked me.”',
    },
    marza: { family: '“I miss her every single day. I just hope she knows we loved her with all our hearts.”' },
    dawen: { family: '“She’s strong and brave—just give her time, and she’ll know we only wanted her safe.”' },
    niesea: { friend: '“Lezel and Colper’s daughter is a marvel—and I’m so glad she and Ylera get along!”' },
    inde: { mentor: '“The Opal will make mistakes, yes—but her Nature heart will always guide her true.”' },
    lotus_hamphley: { mentor: '“An unprecedented 1000… Lea Tersen is going to reshape Nature’s future.”' },
    lotus_gienza: { mentor: '“Do not be frightened, little Opal. You are stronger and kinder than you know.”' },
    lotus_rokunze: { mentor: '“Most newcomers collapse under my leaf illusion. She has real grit.”' },
    lotus_depaitiea: { mentor: '“A fascinating young Natural—one we Lotuses will be watching closely.”' },
    lotus_merabel: { mentor: '“Her opalescent energy shines unlike anyone we have seen in millennia.”' },
    prof_carlevity: { mentor: '“Never in my career has a first-year’s bubble sent me flying backwards—remarkable energy!”' },
    coach_semenaia: { mentor: '“Raw bubble power paired with Birkz’s gravity? That girl has serious Synergy potential.”' },
    doctor_leazi: { mentor: '“Five bottles of energy! I’m keeping a close eye on that girl—she pushes herself too hard.”' },
    prof_rockus: { mentor: '“Water and Wind, stabilizing their own energy—she grasps Tidal theory faster than expected.”' },
    prof_sympor: { mentor: '“Reinforced walls and rain-filled bubbles already! Lea is a joy to teach.”' },
    prof_zain: { mentor: '“Raw Elemental talent means nothing without discipline. She’d better practice her homework.”' },
    // Fallback thoughts for any future boy added later (e.g., Weliem)
    _default: {
      enemy: '“Things are pretty tense between us right now.”',
      acquaintance: '“We just met, so I’m still getting to know Lea.”',
      friend: '“Lea’s a great friend to have around.”',
      close_friend: '“I really enjoy spending time with Lea.”',
      crush: '“I think I might be starting to like Lea more than just a friend…”',
      big_crush: '“I can’t stop thinking about Lea—maybe I should ask her out!”',
      dating: '“Being with Lea makes every day in Nature brighter.”',
    },
  },

  // Custom Ask-Out & Breakup dialogues for Birkz and Torrence
  askOut: {
    birkz: {
      leaAsksIntro: '“Hey, um, Birkz,” you say. “Yes, Lea?” Birkz looks at you with so much sincerity it makes you blush and melt at the same time. “I… was wondering if you would like to um, go out with me sometime,” you blurt out. “It’s totally up to you, but you’re such an amazing guy and…”',
      accept: '“Yes,” says Birkz. “I would love to.” “Really?” you ask, thrilled. Birkz gives you a tight hug. “You are every bit as special to me as I am to you,” says Birkz. “And I’m proud.”',
      thinkAboutIt: 'Birkz looks at you sincerely, blushing softly. “Give me a little bit to think about it, okay, Lea? I’ll give you my answer before the day is over.”',
      decline: '“Lea… you’re really special to me… but I’m not ready for that. Can we just be friends?” Your heart drops. “Okay.”',
      boyAsksLea: '“Lea?” Birkz says, looking slightly more nervous than usual. “Yes, Birkz?” you say curiously. “Do you want to be my girlfriend?” Birkz asks the question upfront.',
      leaSaysYes: '“Yes,” you say without hesitation. “Yes, I would love to.” Birkz gives you a tight hug. “Thank you.” “You are every bit as special to me as I am to you,” you say.',
      leaSaysNo: '“I’m really sorry, Birkz.”',
      breakup: 'Birkz’s smile fades, though he tries to stay gentle. “That hurts a bit, Lea… I just hope we can still talk someday.”',
    },
    torrence: {
      leaAsksIntro: '“Hey, Torrence,” you say. “What’s up, Lea?” Torrence gives you such a cute grin, you almost forget what you were going to say. “I… was wondering if you would like to um, go out with me sometime,” you blurt out. “It’s totally up to you, but you’re such an amazing guy and I’ve liked you since we met…”',
      accept: '“Yes,” says Torrence. “I would love to.” “Really?” you ask, thrilled. Torrence holds your hands. “I like you too,” says Torrence.',
      thinkAboutIt: 'Torrence rubs the back of his neck, flustered. “Can I think about it for a little bit, Lea? I’ll tell you my answer before the day ends.”',
      decline: '“Lea… you’re really special to me… but I’m not ready for that. Can we just be friends?” Your heart drops. “Okay.”',
      boyAsksLea: '“Lea?” Torrence says, fidgeting and flustered. “Yes, Torrence?” you say curiously. “Do you want to… to… date… me?” Torrence asks the question upfront. “I’ve liked you since the day we met.”',
      leaSaysYes: '“Yes,” you say without hesitation. “Yes, I would love to.” Torrence gives you a tight hug. “Thank you.” “You are every bit as special to me as I am to you,” you say.',
      leaSaysNo: '“I’m so sorry, Torrence,” you start. Torrence’s shoulders slump and he walks away leaving both of our hearts broken.',
      breakup: 'Torrence looks down, his wind energy going completely still. “Oh… I understand, Lea. Thanks for being honest with me.”',
    },
    _default: {
      leaAsksIntro: '“I… was wondering if you’d like to go out with me sometime,” you say nervously.',
      accept: 'He smiles warmly, looking thrilled. “Yes! I would love to.”',
      thinkAboutIt: 'He smiles warmly, looking surprised. “Can I think about it for a bit, Lea? I’ll tell you before the chapter ends.”',
      decline: '“Lea… you’re really special to me… but I’m not ready for that. Can we just be friends?” Your heart drops. “Okay.”',
      boyAsksLea: 'He stops beside you with a nervous smile. “Lea? Do you want to go out with me?”',
      leaSaysYes: '“Yes,” you say without hesitation. “Yes, I would love to.”',
      leaSaysNo: '“I’m really sorry.”',
      breakup: 'He nods quietly, looking disappointed. “I understand, Lea. Take care of yourself.”',
    },
  },

  // Dialogue when a BOY initiates a breakup with Lea
  boyBreaksUp: {
    torrence: {
      low_affection: 'Torrence stops beside your locker, his wind energy unusually still. “Hey, Lea… we need to talk. Lately it feels like we’re on completely different wavelengths, and I don’t think we should keep dating. I’m really sorry.”',
      jealousy: 'Torrence looks away, his jaw tight. “Lea, everyone at Linnet can see your hair turning pink around someone else. I like you, I really did—but I can’t be your boyfriend if your heart’s somewhere else. We should break up.”',
      replyFriends: 'Torrence exhales softly, a flicker of relief crossing his face. “Yeah… I’d like that, Lea. No hard feelings, okay?”',
      replyUnderstand: 'Torrence nods quietly, his dark blue eyes sad. “Thanks for understanding, Lea. You’re still amazing—just… take care of yourself.”',
      replyAngry: 'Torrence winces as you turn away. “I didn’t want to hurt you, Lea… I just had to be honest.”',
    },
    birkz: {
      low_affection: 'Birkz catches up to you in the hallway, rubbing the back of his neck awkwardly. “Lea… you mean a lot to me, you know that. But lately it feels like I’m trying way harder than you are, and it hurts. I think we should break up.”',
      jealousy: 'Birkz’s warm smile disappears. “Lea, I saw how you look at another guy when you think I’m not watching. You deserve to be with whoever actually makes you happy—and I deserve someone who wants to be with me. I think we’re done.”',
      replyFriends: 'Birkz manages a small, gentle smile. “Friends sounds good, Lea. Just give me a little time, okay?”',
      replyUnderstand: 'Birkz’s shoulders drop. “You’re always so kind, Lea. I really hope you’re happy.”',
      replyAngry: 'Birkz steps back, looking stung. “Okay… I’ll give you space, Lea. I’m sorry.”',
    },
    weliem: {
      low_affection: 'Weliem meets your gaze steadily, shadows curling softly around his sleeves. “Lea, I respect you too much to pretend. Between everything with the Techies and how distant you’ve been with me, this isn’t working. We should end things.”',
      jealousy: 'Weliem crosses his arms, his black eyes sharp. “I told you before—I don’t play games, Lea. If you’re chasing another boy while we’re together, then we’re over. Simple as that.”',
      replyFriends: 'Weliem gives a short nod. “Allies and friends. We still have a mission to finish, after all.”',
      replyUnderstand: 'Weliem’s expression softens slightly. “I’m glad you get it, Lea. Stay sharp out there.”',
      replyAngry: 'Weliem watches you go without chasing after you. “Fine. Maybe it’s better this way.”',
    },
    _default: {
      low_affection: 'He pulls you aside with a heavy sigh. “Lea… I’ve been thinking a lot, and I don’t think we should keep dating. It just doesn’t feel right anymore.”',
      jealousy: 'He looks hurt as he steps back. “Lea, I can tell your heart is with someone else. I think we need to break up.”',
      replyFriends: 'He nods gently. “I’d like to stay friends too, Lea.”',
      replyUnderstand: 'He offers a quiet, sad smile. “Thanks for understanding, Lea.”',
      replyAngry: 'He flinches and steps back. “I’m sorry it had to end like this, Lea.”',
    },
  },

  // Other boys starting to date around Lea (canon-friendly pairings!)
  // Note: Torrence and Ylera are siblings, so Torrence never pairs with Ylera.
  otherCouples: {
    torrence: [
      {
        partnerId: 'iezen',
        partnerName: 'Iezen Kushinatura',
        shortName: 'Iezen',
        img: 'assets/iezen.png',
        gossip: 'Word spreads fast down Linnet’s halls: Torrence Ioe and Iezen Kushinatura are officially dating! Iezen is practically floating off the floor.',
        breakupGossip: 'Rumor around Linnet says Torrence and Iezen called it quits—Torrence is single again.',
        boyThought: '“Iezen was super persistent, and honestly? She’s actually really sweet when she’s not scheming.”',
        girlThought: '“I’m FINALLY dating Torrence Ioe!! Best day in the history of Linnet!”',
      },
      {
        partnerId: 'sera_linwood',
        partnerName: 'Sera Linwood',
        shortName: 'Sera',
        img: null,
        gossip: 'Everyone in Tidal Study is whispering: Torrence Ioe just started dating Sera Linwood, a Wave-power girl from another class!',
        breakupGossip: 'Word around Linnet is that Torrence and Sera decided to just be friends.',
        boyThought: '“Sera’s really easy to talk to in Tidal Study—it’s nice having someone who keeps things light.”',
      },
    ],
    birkz: [
      {
        partnerId: 'ylera',
        partnerName: 'Ylera Ioe',
        shortName: 'Ylera',
        img: 'assets/ylera.png',
        gossip: 'Big news at Linnet! Birkz Boston and Ylera Ioe are officially dating—they were spotted sharing dimpleberry muffins in the courtyard!',
        breakupGossip: 'Ylera and Birkz decided they’re way better as baking buddies than boyfriend and girlfriend.',
        boyThought: '“Ylera’s laugh is contagious—plus she keeps sneaking me warm dimpleberry muffins between classes!”',
        girlThought: '“Okay, don’t freak out Lea, but Birkz is SO sweet! We’re officially dating!”',
      },
      {
        partnerId: 'mirella_vane',
        partnerName: 'Mirella Vane',
        shortName: 'Mirella',
        img: null,
        gossip: 'Word around Synergy Gym: Birkz Boston started dating Mirella Vane after they teamed up on a combo drill!',
        breakupGossip: 'Looks like Birkz and Mirella broke up—he’s back on the market.',
        boyThought: '“Mirella’s super fun to hang out with after Synergy Lab.”',
      },
    ],
    weliem: [
      {
        partnerId: 'talia_fen',
        partnerName: 'Talia Fen',
        shortName: 'Talia',
        img: null,
        gossip: 'Linnet gossip is buzzing: Weliem Hungha—who usually ignores every girl who chases him—just started dating Talia Fen!',
        breakupGossip: 'Word around Linnet is Weliem and Talia broke things off; Weliem is flying solo again.',
        boyThought: '“Talia actually keeps up with me on the track—she’s got real grit.”',
      },
      {
        partnerId: 'iezen',
        partnerName: 'Iezen Kushinatura',
        shortName: 'Iezen',
        img: 'assets/iezen.png',
        gossip: 'Surprise at Linnet! Weliem Hungha and Iezen Kushinatura were just seen walking together as a couple!',
        breakupGossip: 'Weliem and Iezen called it quits—guess Darkness and Rain clashed a bit too much.',
        boyThought: '“Iezen’s dramatic, sure, but she’s fierce when it counts.”',
        girlThought: '“Weliem is SO cool and mysterious—everyone at Linnet is staring at us!”',
      },
      {
        partnerId: 'ylera',
        partnerName: 'Ylera Ioe',
        shortName: 'Ylera',
        img: 'assets/ylera.png',
        gossip: 'Whoa—Ylera Ioe and Weliem Hungha are dating! Even Torrence looks shocked.',
        breakupGossip: 'Ylera and Weliem decided to stay friends after all.',
        boyThought: '“Ylera’s Mist tricks actually caught me off guard—she’s way sharper than people think.”',
        girlThought: '“Weliem acts all brooding, but he’s secretly a total softie for my bomb pies!”',
      },
    ],
  },

  // Directional relationships between any two characters (key: "idA|idB" where idA < idB alphabetically)
  // aToB = idA's feelings for idB; bToA = idB's feelings for idA
  pairRelationships: {
    'birkz|torrence': {
      aToB: { rel: 'best_friend', score: 88, thought: '“Torrence is my best friend—even if he’s totally oblivious when girls like him.”' },
      bToA: { rel: 'best_friend', score: 86, thought: '“Birkz always has my back, and somehow he makes even Synergy Lab hilarious.”' },
    },
    'birkz|ylera': {
      aToB: { rel: 'close_friend', score: 66, thought: '“Ylera’s dimpleberry muffins are legendary, and she’s always fun to hang out with!”' },
      bToA: { rel: 'close_friend', score: 68, thought: '“Birkz is way funnier than Torrence—don’t tell my brother I said that!”' },
    },
    'birkz|weliem': {
      aToB: { rel: 'friend', score: 56, thought: '“Weliem is intense, but he’s super loyal and really wants to help Lea find Jezzy.”' },
      bToA: { rel: 'friend', score: 52, thought: '“Birkz jokes around a lot, yet he’s solid when things get serious.”' },
    },
    'birkz|iezen': {
      aToB: { rel: 'acquaintance', score: 28, thought: '“Iezen is nice enough—when she’s not glaring at anyone who talks to Torrence.”' },
      bToA: { rel: 'acquaintance', score: 26, thought: '“Birkz is Torrence’s best friend, so I try to stay on his good side.”' },
    },
    'iezen|torrence': {
      aToB: { rel: 'big_crush', score: 92, thought: '“Torrence Ioe is literally the dreamiest boy at Linnet! One day he’ll notice me!”' },
      bToA: { rel: 'wary', score: 18, thought: '“Iezen is… a lot. I’m just trying to get my books out of locker 307 in peace.”' },
    },
    'torrence|ylera': {
      aToB: { rel: 'family', score: 82, thought: '“My little sister is a total menace with her Mist—but I’d still protect her from anything.”' },
      bToA: { rel: 'family', score: 80, thought: '“Teasing Torrence is my favorite hobby in Nature. Still love him though!”' },
    },
    'torrence|weliem': {
      aToB: { rel: 'acquaintance', score: 36, thought: '“Weliem’s fast and keeps to himself, but he’s definitely one of the strongest at Linnet.”' },
      bToA: { rel: 'acquaintance', score: 32, thought: '“Torrence is popular, sure—just hope he knows how serious this Techie threat is.”' },
    },
    'iezen|ylera': {
      aToB: { rel: 'wary', score: 24, thought: '“Ylera’s Torrence’s sister, so I’m polite—even when she’s secretly laughing at me.”' },
      bToA: { rel: 'wary', score: 22, thought: '“Iezen only ever wants to talk about Torrence. Exhausting!”' },
    },
    'iezen|weliem': {
      aToB: { rel: 'acquaintance', score: 32, thought: '“Weliem’s kind of mysterious and cool… though Torrence is still number one.”' },
      bToA: { rel: 'acquaintance', score: 22, thought: '“Too much drama. I’ve got bigger things to worry about.”' },
    },
    'weliem|ylera': {
      aToB: { rel: 'acquaintance', score: 34, thought: '“Ylera seems bubbly, but her Mist power makes her surprisingly sharp.”' },
      bToA: { rel: 'acquaintance', score: 38, thought: '“Weliem’s super mysterious! I kind of want to see if my bomb pies can make him smile.”' },
    },
    'colper|lezel': {
      aToB: { rel: 'family', score: 98, thought: '“Lezel is my heart and my strength—thirteen years of waiting only brought us closer.”' },
      bToA: { rel: 'family', score: 98, thought: '“Colper never once gave up hope of bringing our children home.”' },
    },
    'colper|jezzy': {
      aToB: { rel: 'family', score: 96, thought: '“Hold on, son. Your mother, your sister, and I are going to find you.”' },
      bToA: { rel: 'family', score: 95, thought: '“I remember Dad’s butterflies… I know he’s looking for me.”' },
    },
    'jezzy|lezel': {
      aToB: { rel: 'family', score: 96, thought: '“I miss Mum’s warm sunlight so much…”' },
      bToA: { rel: 'family', score: 98, thought: '“My baby boy—I won’t rest until Jezzy is safely back in my arms.”' },
    },
    'dawen|marza': {
      aToB: { rel: 'family', score: 94, thought: '“Marza gave everything to keep Lea safe for thirteen years.”' },
      bToA: { rel: 'family', score: 94, thought: '“Dawen was the gentlest father Lea could have asked for in the Normal Land.”' },
    },
    'niesea|ylera': {
      aToB: { rel: 'family', score: 95, thought: '“My bright, mischievous Ylera—always baking up trouble and treats.”' },
      bToA: { rel: 'family', score: 94, thought: '“Mum is the coolest—literally, with her Snow power!”' },
    },
    'niesea|torrence': {
      aToB: { rel: 'family', score: 95, thought: '“So proud of Torrence—809 at Linnet and eleven achievements already!”' },
      bToA: { rel: 'family', score: 92, thought: '“Mum’s awesome, even when she and Ylera team up to embarrass me.”' },
    },
    'lezel|niesea': {
      aToB: { rel: 'best_friend', score: 90, thought: '“Niesea has been by our side through the darkest years.”' },
      bToA: { rel: 'best_friend', score: 90, thought: '“Seeing Lezel finally reunite with Lea is everything I dreamed of.”' },
    },
  },
};
