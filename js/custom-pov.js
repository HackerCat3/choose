// ============================================================================
// Nature: The Opal's Awakening — Playable Custom Character 6-Chapter Storyline
// Crystal-clear pacing: 1 short scene-setter per location change + natural
// back-and-forth dialogue that explains everything clearly!
// Includes: Mom & Dad talks, Linnet school drama, rumors, rivals & Team Jezzy.
// ============================================================================
(function () {
  function buildCustomStoryline(cc) {
    if (!cc || !cc.id || !cc.name) return null;
    window.STORY_CH1 = window.STORY_CH1 || {};
    window.POV_START_NODES = window.POV_START_NODES || {};
    window.CHARACTERS = window.CHARACTERS || {};

    const id = cc.id;
    const name = cc.name;
    const shortName = name.split(' ')[0];
    const power = cc.power || 'Starlight';
    const vibe = cc.vibe || 'bold';
    const momName = (cc.momName || 'Sera').trim() || 'Sera';
    const dadName = (cc.dadName || 'Rowan').trim() || 'Rowan';
    const momId = `cc_mom_${id}`;
    const dadId = `cc_dad_${id}`;

    window.CHARACTERS[momId] = {
      id: momId,
      name: `${momName} (Mom)`,
      bio: `${shortName}’s warm, protective mother.`,
      img: 'assets/niesea.png',
      pitch: 495,
      category: 'family',
    };
    window.CHARACTERS[dadId] = {
      id: dadId,
      name: `${dadName} (Dad)`,
      bio: `${shortName}’s supportive father who knows the old border trails.`,
      img: 'assets/colper.png',
      pitch: 330,
      category: 'family',
    };

    const isBoy = cc.gender === 'boy';
    let crushPref = 'auto';
    try {
      crushPref = (window.NatureGame && window.NatureGame.getCrushPreference && window.NatureGame.getCrushPreference()) || localStorage.getItem('nature_crush_pref') || 'auto';
    } catch (_) { /* ignore */ }
    const preferGirls = crushPref === 'girls' || (crushPref === 'auto' && isBoy);
    const preferBoth = crushPref === 'both';
    const primaryCrush = preferBoth ? (isBoy ? 'lea' : 'torrence') : (preferGirls ? 'lea' : 'torrence');
    const secondCrush = preferBoth ? (isBoy ? 'birkz' : 'ylera') : (preferGirls ? 'ylera' : 'birkz');
    const thirdCrush = preferBoth ? (isBoy ? 'iezen' : 'weliem') : (preferGirls ? 'iezen' : 'weliem');
    const nameMap = { lea: 'Lea', ylera: 'Ylera', iezen: 'Iezen', torrence: 'Torrence', birkz: 'Birkz', weliem: 'Weliem' };
    const pName = nameMap[primaryCrush] || primaryCrush;
    const sName = nameMap[secondCrush] || secondCrush;
    const tName = nameMap[thirdCrush] || thirdCrush;

    const vibeReply = {
      bold: `“Don’t worry, you two—I’m not walking into Linnet to hide in the back row. Let them see what ${power} can do!”`,
      witty: `“Relax! Worst case, if I accidentally freeze a locker on day one, I’ll blame it on morning nerves.”`,
      warm: `“Thanks for making breakfast, both of you. I just want to make real friends and settle in.”`,
      mysterious: `“I’ll keep quiet and observe everyone first. You learn a lot faster when you let other people talk.”`,
    }[vibe] || `“I’m ready for my first day at Linnet—let’s see what happens!”`;

    const pfx = `cpov_${id}_`;
    window.POV_START_NODES[id] = `${pfx}ch1_start`;

    Object.assign(window.STORY_CH1, {
      // =====================================================================
      // CHAPTER 1: BREAKFAST AT HOME & ARRIVING AT LINNET ACADEMY
      // =====================================================================
      [`${pfx}ch1_start`]: {
        chapter: 1,
        pov: id,
        powerState: 'calm',
        bg: 'assets/bg_normal_home.png',
        locationLabel: `CH 1 — MORNING AT HOME WITH ${momName.toUpperCase()} & ${dadName.toUpperCase()}`,
        fx: 'sunlight',
        mood: 'happy',
        sfx: 'chime',
        stage: [
          { id: momId, x: 22, y: 2, scale: 0.93, pose: 'stand', z: 6 },
          { id, x: 50, y: 2, scale: 0.94, pose: 'stand', z: 8 },
          { id: dadId, x: 78, y: 2, scale: 0.94, pose: 'stand', z: 6 },
        ],
        lines: [
          { speaker: null, mood: 'happy', text: `It’s the morning of your very first day as a transfer student at Linnet Academy, the magic school in Bloom.` },
          { speaker: momId, mood: 'happy', text: `“${shortName}, sit down and eat a dimpleberry muffin! Your ${power} power is making the teacups rattle—are you nervous about transferring to Linnet?”` },
          { speaker: dadId, mood: 'happy', text: `“Of course they’re excited, ${momName}! Moving to Bloom and starting at Linnet is a big deal—especially with a rare power like ${power}.”` },
          { speaker: id, mood: 'happy', text: vibeReply },
          { speaker: momId, mood: 'nervous', text: `“Just promise me you’ll be careful after school, okay? Your dad and I saw strange gray smoke drifting over the woods from the Normal Land border last night.”` },
          { speaker: dadId, mood: 'nervous', text: `“Nobody knows who’s causing it yet, so stick with your classmates when you walk home. Ready to Mist to school?”` },
        ],
        choices: [
          {
            label: `“Wait—what kind of gray smoke? Do you think someone is polluting Nature on purpose?”`,
            major: true,
            confidence: 6,
            setFlags: { cc_pressed_parents: true },
            next: `${pfx}ch1_parents_reply`,
          },
          {
            label: `“I promise I’ll be careful, Mom and Dad! I’ll tell you everything about day one at dinner.”`,
            confidence: 5,
            setFlags: { cc_reassured_parents: true },
            next: `${pfx}ch1_parents_reply`,
          },
          {
            label: `“Honestly, I’m more worried about surviving Linnet school drama than weird smoke!”`,
            confidence: 5,
            setFlags: { cc_joked_parents: true },
            next: `${pfx}ch1_parents_reply`,
          },
        ],
      },

      [`${pfx}ch1_parents_reply`]: {
        chapter: 1,
        pov: id,
        powerState: 'spark',
        bg: 'assets/bg_normal_home.png',
        locationLabel: 'CH 1 — HEADING OFF TO LINNET',
        fx: 'sparkle',
        mood: 'happy',
        stage: [
          { id: momId, x: 24, y: 2, scale: 0.93, pose: 'stand', z: 6 },
          { id, x: 50, y: 2, scale: 0.94, pose: 'stand', z: 8 },
          { id: dadId, x: 76, y: 2, scale: 0.94, pose: 'stand', z: 6 },
        ],
        lines: [
          { speaker: dadId, showIf: { flag: 'cc_pressed_parents' }, mood: 'nervous', text: `“We’re not sure yet, kiddo—the leaders told families not to worry, so keep it quiet at school. Just keep your eyes open, alright?”` },
          { speaker: momId, showIf: { flag: 'cc_reassured_parents' }, mood: 'happy', text: `“That’s all we ask! Have an amazing first day, ${shortName}—we’re so proud of you.”` },
          { speaker: dadId, showIf: { flag: 'cc_joked_parents' }, mood: 'happy', text: `“Hah, fair point—middle-school drama with magic powers is no joke! Call us on your Crystal Bird if you need anything.”` },
          { speaker: id, mood: 'happy', text: `“Love you both! See you at dinner—time to Mist to Linnet Academy!”` },
        ],
        next: `${pfx}ch1_linnet_arrival`,
      },

      [`${pfx}ch1_linnet_arrival`]: {
        chapter: 1,
        pov: id,
        powerState: 'spark',
        bg: 'assets/bg_bloom_plaza.png',
        locationLabel: `CH 1 — ARRIVING AT LINNET ACADEMY`,
        fx: 'sunlight',
        mood: 'happy',
        sfx: 'mist',
        stage: [
          { id, x: 28, y: 2, scale: 0.94, pose: 'stand', z: 8 },
          { id: 'ylera', x: 64, y: 2, scale: 0.92, pose: 'excited', z: 7 },
        ],
        lines: [
          { speaker: null, mood: 'happy', text: `You teleport into the sunny courtyard outside Linnet Academy, where students are chatting before first period.` },
          { speaker: 'ylera', mood: 'happy', text: `“Hey!! Wait up—you’re ${name}, right?! The new transfer student with ${power} magic?!”` },
          { speaker: id, mood: 'surprised', text: `“Whoa—yeah, that’s me! How do you already know my name and my power?”` },
          { speaker: 'ylera', mood: 'happy', text: `“I’m Ylera Ioe! My power is Mist, and I basically know all the news at Linnet. Everyone is talking about TWO new students today—you, and a girl named Lea Tersen who just arrived from the Normal Land and scored a 1000 on her power test!”` },
          { speaker: id, mood: 'surprised', text: `“A thousand?! No wonder everyone in the courtyard is whispering.”` },
          { speaker: 'ylera', mood: 'happy', text: `“Yep! Oh, and fair warning before we go inside—Iezen Kushinatura is super competitive about being top of the class, so she’s NOT thrilled about new students. Come on, I’ll walk you to your locker!”` },
        ],
        choices: [
          { label: `“Thanks, Ylera! Give me the full tour so I don’t get lost before first period.”`, confidence: 6, love: { ylera: 8 }, boyLove: { ylera: 8 }, next: `${pfx}ch2_locker_drama` },
          { label: `“If Iezen wants a challenge on day one, she’s got one. Let’s go inside!”`, confidence: 7, love: { ylera: 5 }, setFlags: { cc_bold_rival: true }, next: `${pfx}ch2_locker_drama` },
        ],
      },

      // =====================================================================
      // CHAPTER 2: HALLWAY LOCKER DRAMA & SYNERGY GYM
      // =====================================================================
      [`${pfx}ch2_locker_drama`]: {
        chapter: 2,
        pov: id,
        powerState: 'surge',
        bg: 'assets/bg_linnet_hallway.png',
        locationLabel: 'CH 2 — LINNET HALLWAY: LOCKER DRAMA',
        fx: 'rain',
        mood: 'nervous',
        stage: [
          { id, x: 24, y: 2, scale: 0.92, pose: 'stand', z: 8 },
          { id: 'iezen', x: 54, y: 2, scale: 0.93, pose: 'stand', z: 7 },
          { id: primaryCrush, x: 80, y: 2, scale: 0.93, pose: 'stand', z: 6 },
        ],
        lines: [
          { speaker: null, mood: 'nervous', text: `Inside Linnet’s main hallway, you find your new locker—right next to a girl with a tiny raincloud crackling over her shoulder.` },
          { speaker: 'iezen', mood: 'angry', text: `“Excuse me—you’re standing in front of my locker. Let me guess: you’re ${shortName}, the ${power} transfer everyone’s hyping up.”` },
          { speaker: id, mood: 'surprised', text: `“Hi? You must be Iezen. Your raincloud is literally dripping on my backpack.”` },
          { speaker: 'iezen', mood: 'angry', text: `“Listen closely. First Lea Tersen shows up out of nowhere, and now you. Don’t think a flashy power means you get to waltz in and take over my grade.”` },
          { speaker: primaryCrush, mood: 'nervous', text: `“Hey, give them a break, Iezen! ${shortName} literally just got here five minutes ago. Leave them alone!”` },
          { speaker: 'iezen', mood: 'angry', text: `“Of COURSE ${pName} jumps right in to defend the new kid! Fine—we have Synergy Gym next period. Let’s see if your ${power} is actually worth the hype!”` },
        ],
        choices: [
          {
            label: `Answer back boldly: “See you on the gym mat, Iezen—I’m not scared of a little rain!”`,
            major: true,
            confidence: 8,
            love: { [primaryCrush]: 7, iezen: -4 },
            boyLove: { [primaryCrush]: 7, iezen: -4 },
            setFlags: { cc_clashed_iezen: true },
            next: `${pfx}ch2_gym_showdown`,
          },
          {
            label: `Stay calm: “Relax, Iezen—I’m not trying to steal anyone’s spot. Let’s just get to class.”`,
            major: true,
            confidence: 7,
            love: { iezen: 6, [primaryCrush]: 5 },
            boyLove: { iezen: 6, [primaryCrush]: 5 },
            setFlags: { cc_calm_iezen: true },
            next: `${pfx}ch2_gym_showdown`,
          },
          {
            label: `Turn to ${pName} with a grin: “Thanks for stepping in—does every morning at Linnet start with drama?”`,
            confidence: 7,
            love: { [primaryCrush]: 9 },
            boyLove: { [primaryCrush]: 9 },
            setFlags: { cc_bonded_primary: true },
            next: `${pfx}ch2_gym_showdown`,
          },
        ],
      },

      [`${pfx}ch2_gym_showdown`]: {
        chapter: 2,
        pov: id,
        powerState: 'surge',
        bg: 'assets/bg_synergy_gym.png',
        locationLabel: 'CH 2 — SYNERGY GYM: FIRST POWER TEST',
        fx: 'sparkle',
        mood: 'surprised',
        sfx: 'rumble',
        stage: [
          { id, x: 24, y: 2, scale: 0.92, pose: 'stand', z: 8 },
          { id: 'coach_semenaia', x: 52, y: 2, scale: 0.94, pose: 'stand', z: 7 },
          { id: thirdCrush, x: 80, y: 2, scale: 0.93, pose: 'stand', z: 7 },
        ],
        lines: [
          { speaker: null, mood: 'happy', text: `Next period is Synergy Gym, where Coach Semenaia pairs students up to practice controlling their powers.` },
          { speaker: 'coach_semenaia', mood: 'happy', text: `“Alright, class! Our new student ${name} is up! Step onto the mat across from ${tName} and show us a controlled burst of ${power}!”` },
          { speaker: thirdCrush, mood: 'happy', text: `“Ready, ${shortName}? Don’t hold back—I want to see what you can do!”` },
          { speaker: id, mood: 'happy', text: `“Here it comes—watch out!”` },
          { speaker: null, mood: 'surprised', text: `Your ${power} blast collides with ${tName}’s power right in the center of the mat—sending out a bright shockwave that accidentally sets off the gym’s safety alarm!` },
          { speaker: 'coach_semenaia', mood: 'surprised', text: `“WHOA—powers down, both of you! That was way stronger than expected… alright, class dismissed to lunch while I reset the alarm!”` },
          { speaker: thirdCrush, mood: 'happy', text: `“Haha, okay—I didn’t expect you to trip the alarm on day one! You’re seriously strong, ${shortName}.”` },
        ],
        choices: [
          { label: `Laugh and fist-bump ${tName}: “Next time we’ll aim away from the ceiling sensors!”`, confidence: 8, love: { [thirdCrush]: 10 }, boyLove: { [thirdCrush]: 10 }, next: `${pfx}ch3_lunch_drama` },
          { label: `Smile awkwardly at the staring class: “Oops… guess everyone at school knows my name now.”`, confidence: 6, love: { ylera: 6, [primaryCrush]: 5 }, next: `${pfx}ch3_lunch_drama` },
        ],
      },

      // =====================================================================
      // CHAPTER 3: CAFETERIA RUMOR DRAMA & DINNER WITH YOUR PARENTS
      // =====================================================================
      [`${pfx}ch3_lunch_drama`]: {
        chapter: 3,
        pov: id,
        powerState: 'spark',
        bg: 'assets/bg_lunchroom.png',
        locationLabel: 'CH 3 — LINNET CAFETERIA: THE RUMOR MILL',
        fx: 'sunlight',
        mood: 'nervous',
        stage: [
          { id, x: 22, y: 2, scale: 0.92, pose: 'stand', z: 8 },
          { id: primaryCrush, x: 52, y: 2, scale: 0.93, pose: 'stand', z: 7 },
          { id: secondCrush, x: 80, y: 2, scale: 0.93, pose: 'stand', z: 6 },
        ],
        lines: [
          { speaker: null, mood: 'nervous', text: `By lunchtime, news of the Synergy Gym alarm has already spread across the entire cafeteria.` },
          { speaker: secondCrush, mood: 'nervous', text: `“${shortName}, sit over here! Kids at the back table are already spreading a rumor that you tripped the gym alarm on purpose because you can’t control your ${power}!”` },
          { speaker: id, mood: 'angry', text: `“Seriously?! It was one training clash—I’ve been at this school for three hours and people are already making up stories about me?!”` },
          { speaker: primaryCrush, mood: 'happy', text: `“Ignore them—they’re just intimidated by how strong you are. Come sit by me, ${shortName}, I saved you a seat.”` },
          { speaker: secondCrush, showIf: { minRomance: 1 }, mood: 'happy', text: `“Hey, I brought extra dimpleberry pastries for ${shortName} first—let them pick who they want to sit with!”` },
          { speaker: secondCrush, showIf: { maxRomance: 0 }, mood: 'happy', text: `“Plus I grabbed extra dimpleberry pastries for our table—stick with us and nobody will mess with you!”` },
        ],
        choices: [
          {
            label: `Speak up loud enough for the back table to hear: “If you’ve got questions about my ${power}, come ask me directly!”`,
            major: true,
            confidence: 9,
            love: { [primaryCrush]: 7, [secondCrush]: 7 },
            setFlags: { cc_faced_rumor: true },
            next: `${pfx}ch3_parents_dinner`,
          },
          {
            label: `Sit next to ${pName}: “Thanks for saving me a spot—let’s ignore the gossip and eat.”`,
            confidence: 7,
            love: { [primaryCrush]: 10 },
            boyLove: { [primaryCrush]: 10 },
            setFlags: { cc_sat_primary: true },
            next: `${pfx}ch3_parents_dinner`,
          },
          {
            label: `Sit next to ${sName}: “You definitely won me over with dimpleberry pastries!”`,
            confidence: 7,
            love: { [secondCrush]: 10 },
            boyLove: { [secondCrush]: 10 },
            setFlags: { cc_sat_second: true },
            next: `${pfx}ch3_parents_dinner`,
          },
        ],
      },

      [`${pfx}ch3_parents_dinner`]: {
        chapter: 3,
        pov: id,
        powerState: 'calm',
        bg: 'assets/bg_normal_home.png',
        locationLabel: `CH 3 — DINNER AT HOME WITH ${momName.toUpperCase()} & ${dadName.toUpperCase()}`,
        fx: 'sunlight',
        mood: 'happy',
        stage: [
          { id: momId, x: 22, y: 2, scale: 0.93, pose: 'stand', z: 6 },
          { id, x: 50, y: 2, scale: 0.94, pose: 'stand', z: 8 },
          { id: dadId, x: 78, y: 2, scale: 0.94, pose: 'stand', z: 6 },
        ],
        lines: [
          { speaker: null, mood: 'happy', text: `After school, you Mist back home for dinner with your parents to tell them how your first day went.` },
          { speaker: momId, mood: 'happy', text: `“Okay, ${shortName}—tell us everything! How was day one at Linnet? Did you make friends?”` },
          { speaker: id, mood: 'happy', text: `“It was wild! A girl named Iezen tried to start a rivalry by my locker, I accidentally set off the Synergy Gym alarm, and people started rumors about me at lunch!”` },
          { speaker: dadId, mood: 'surprised', text: `“Haha, you tripped the Synergy Gym alarm on your FIRST DAY?! That’s definitely a family record—${momName}, don’t laugh, you’re smiling too!”` },
          { speaker: momId, mood: 'happy', text: `“Okay, maybe a little! Seriously though, sweetheart—who actually had your back today?”` },
        ],
        choices: [
          {
            label: `“${pName}, ${sName}, and Ylera jumped right in to help me. I think I found a really good friend group.”`,
            confidence: 7,
            love: { [primaryCrush]: 5, [secondCrush]: 5, ylera: 5 },
            next: `${pfx}ch4_woods_secret`,
          },
          {
            label: `♥ Smile sheepishly: “Okay, don’t tease me… I think I might already like ${pName} a little.”`,
            minRomance: 1,
            mood: 'in_love',
            confidence: 7,
            love: { [primaryCrush]: 8 },
            setFlags: { cc_told_parents_crush: true },
            next: `${pfx}ch4_woods_secret`,
          },
          {
            label: `“Friends are great, but kids at school are whispering about that gray border smoke too. What’s really going on?”`,
            major: true,
            confidence: 8,
            setFlags: { cc_asked_parents_border: true },
            next: `${pfx}ch4_woods_secret`,
          },
        ],
      },

      // =====================================================================
      // CHAPTER 4: THE PURPLE WOODS SECRET & HALLWAY CONFRONTATION
      // =====================================================================
      [`${pfx}ch4_woods_secret`]: {
        chapter: 4,
        pov: id,
        powerState: 'focused',
        bg: 'assets/bg_purple_woods.png',
        locationLabel: 'CH 4 — PURPLE WOODS: LEARNING ABOUT JEZZY',
        fx: 'mist',
        mood: 'nervous',
        stage: [
          { id, x: 24, y: 2, scale: 0.92, pose: 'stand', z: 8 },
          { id: 'lea', x: 52, y: 2, scale: 0.93, pose: 'stand', z: 7 },
          { id: 'weliem', x: 78, y: 2, scale: 0.94, pose: 'stand', z: 7 },
        ],
        lines: [
          { speaker: null, mood: 'nervous', text: `The next afternoon, while walking near the purple woods behind Linnet, you smell gray smoke and spot Lea Tersen and Weliem Hungha whispering in a clearing.` },
          { speaker: 'weliem', mood: 'nervous', text: `“Hold it—who’s there?! Oh, it’s ${shortName}. Did anyone see you come out here?”` },
          { speaker: id, mood: 'surprised', text: `“No! I smelled the same gray smoke my parents warned me about—what are you two doing out in the woods?”` },
          { speaker: 'lea', mood: 'sad', text: `“${shortName}, please keep this secret. Smugglers from the Normal Land—called the Techies—are pumping that toxic smoke across the border. And I just found out they kidnapped my little brother, Jezzy.”` },
          { speaker: id, mood: 'surprised', text: `“They kidnapped your brother?! Why aren’t the teachers or the Council stopping them?!”` },
          { speaker: 'weliem', mood: 'angry', text: `“Nobody’s moving fast enough—and we think someone at school is hiding information. We’re forming a secret team to find Jezzy, and with your ${power}, we really need your help.”` },
        ],
        choices: [
          { label: `“Count me in 100%! Nobody hurts my friends or their family.”`, major: true, confidence: 9, love: { lea: 10, weliem: 10 }, boyLove: { lea: 10, weliem: 10 }, next: `${pfx}ch4_hallway_spy` },
          { label: `“I’m in—and my dad knows the old border trails, so he might be able to help us!”`, major: true, confidence: 8, love: { lea: 9, weliem: 9 }, setFlags: { cc_parents_clue: true }, next: `${pfx}ch4_hallway_spy` },
        ],
      },

      [`${pfx}ch4_hallway_spy`]: {
        chapter: 4,
        pov: id,
        powerState: 'focused',
        bg: 'assets/bg_linnet_hallway.png',
        locationLabel: 'CH 4 — LINNET HALLWAY: CAUGHT LISTENING!',
        fx: 'sparkle',
        mood: 'surprised',
        stage: [
          { id, x: 28, y: 2, scale: 0.93, pose: 'stand', z: 8 },
          { id: 'ylera', x: 56, y: 2, scale: 0.91, pose: 'stand', z: 7 },
          { id: 'iezen', x: 82, y: 2, scale: 0.93, pose: 'stand', z: 6 },
        ],
        lines: [
          { speaker: null, mood: 'surprised', text: `Back at Linnet the next morning, you and Ylera spot Iezen standing right outside Professor Rockus’s office door.` },
          { speaker: 'ylera', mood: 'surprised', text: `“Psst, ${shortName}! Look at Iezen—she’s been listening at Professor Rockus’s door for five minutes! Think she’s spying on us?!”` },
          { speaker: 'iezen', mood: 'surprised', text: `“HEY! I can hear you two! I’m NOT spying on you—I overheard Professor Rockus talking about the Normal Land smoke and I wanted to know what’s going on!”` },
          { speaker: id, mood: 'surprised', text: `“Wait… so you weren’t the one spreading rumors about me at lunch either?”` },
          { speaker: 'iezen', mood: 'nervous', text: `“No! Look, I was harsh on your first day because I’m under a ton of pressure to stay #1—but if something dangerous is creeping into Nature, I want to help stop it too.”` },
        ],
        choices: [
          { label: `Offer Iezen your hand: “Truce! We could really use your Rain power on our team.”`, major: true, confidence: 8, love: { iezen: 12, ylera: 6 }, boyLove: { iezen: 12 }, next: `${pfx}ch5_bloom_talk` },
          { label: `“Okay, fair enough—tell us what you heard Rockus say and prove we can trust you.”`, confidence: 7, love: { iezen: 7, ylera: 7 }, next: `${pfx}ch5_bloom_talk` },
        ],
      },

      // =====================================================================
      // CHAPTER 5: BLOOM PLAZA & ASKING YOUR PARENTS FOR HELP
      // =====================================================================
      [`${pfx}ch5_bloom_talk`]: {
        chapter: 5,
        pov: id,
        powerState: 'spark',
        bg: 'assets/bg_bloom_plaza.png',
        locationLabel: 'CH 5 — EVENING IN BLOOM PLAZA',
        fx: 'sparkle',
        mood: 'happy',
        sfx: 'chime',
        stage: [
          { id, x: 34, y: 2, scale: 0.94, pose: 'stand', z: 8 },
          { id: primaryCrush, x: 67, y: 2, scale: 0.95, pose: 'stand', z: 7 },
        ],
        lines: [
          { speaker: null, mood: 'happy', text: `That evening, before heading home to talk to your parents, you stop by Bloom Plaza and run into ${pName} under the glowing lanterns.` },
          { speaker: primaryCrush, mood: 'happy', text: `“Hey, ${shortName}! Wild first week at Linnet, huh? Hallway drama, gym alarms, and now a secret rescue mission.”` },
          { speaker: id, mood: 'happy', text: `“Honestly? I’m just glad I didn’t have to deal with any of it alone. I’m heading home to ask my dad for help finding the border trail.”` },
          { speaker: primaryCrush, showIf: { minRomance: 1 }, mood: 'in_love', text: `“Be careful, okay? Ever since you showed up at Linnet with that fearless ${power} energy, you’re honestly the person I care about most.”` },
          { speaker: primaryCrush, showIf: { maxRomance: 0 }, mood: 'happy', text: `“Be careful, okay? You’ve had everyone’s back since day one—you’re the best teammate we could ask for.”` },
        ],
        choices: [
          {
            label: `Grin and bump shoulders: “We’re in this together till Jezzy is home, ${pName}!”`,
            confidence: 8,
            love: { [primaryCrush]: 9 },
            boyLove: { [primaryCrush]: 9 },
            next: `${pfx}ch5_parents_truth`,
          },
          {
            label: `♥ Smile softly and hold ${pName}’s hand: “Honestly? You’re my favorite part of Linnet too.”`,
            minRomance: 3,
            major: true,
            mood: 'in_love',
            confidence: 9,
            love: { [primaryCrush]: 13 },
            boyLove: { [primaryCrush]: 13 },
            setRel: { [primaryCrush]: 'big_crush' },
            setBoyRel: { [primaryCrush]: 'big_crush' },
            next: `${pfx}ch5_parents_truth`,
          },
          {
            label: `♥ Step closer under the golden lanterns and share a breathless kiss with ${pName}!`,
            minRomance: 8,
            major: true,
            isKiss: true,
            markKissTarget: primaryCrush,
            mood: 'in_love',
            confidence: 10,
            love: { [primaryCrush]: 16 },
            boyLove: { [primaryCrush]: 16 },
            setRel: { [primaryCrush]: 'dating' },
            setBoyRel: { [primaryCrush]: 'dating' },
            next: `${pfx}ch5_parents_truth`,
          },
        ],
      },

      [`${pfx}ch5_parents_truth`]: {
        chapter: 5,
        pov: id,
        powerState: 'focused',
        bg: 'assets/bg_normal_home.png',
        locationLabel: `CH 5 — LATE-NIGHT TALK WITH ${momName.toUpperCase()} & ${dadName.toUpperCase()}`,
        fx: 'sparkle',
        mood: 'surprised',
        stage: [
          { id: momId, x: 22, y: 2, scale: 0.93, pose: 'stand', z: 6 },
          { id, x: 50, y: 2, scale: 0.94, pose: 'stand', z: 8 },
          { id: dadId, x: 78, y: 2, scale: 0.94, pose: 'stand', z: 6 },
        ],
        lines: [
          { speaker: null, mood: 'nervous', text: `Back at home that night, you sit down at the kitchen table with your parents to tell them the truth about Jezzy.` },
          { speaker: id, mood: 'nervous', text: `“Mom, Dad—I need your help. The Techies behind that border smoke kidnapped my classmate Lea’s little brother, Jezzy. Dad, you know the old trails near the border, right?”` },
          { speaker: momId, mood: 'sad', text: `“Oh, ${shortName}… I knew you’d get pulled into this. I just want you to be safe!”` },
          { speaker: dadId, mood: 'relaxed', text: `“${momName}, look how brave our kid is—they’re not backing down from helping a friend. Here, ${shortName}: take my old border compass. It points straight through Techie smoke.”` },
          { speaker: id, mood: 'happy', text: `“Thank you both so much! I promise we’ll stick together and come right back.”` },
        ],
        next: `${pfx}ch6_team`,
      },

      // =====================================================================
      // CHAPTER 6: TEAM JEZZY FINALE
      // =====================================================================
      [`${pfx}ch6_team`]: {
        chapter: 6,
        pov: id,
        powerState: 'surge',
        bg: 'assets/bg_mansion_hall.png',
        locationLabel: `CH 6 — ${shortName.toUpperCase()} & TEAM JEZZY`,
        fx: 'sparkle',
        mood: 'happy',
        sfx: 'fanfare',
        stage: [
          { id, x: 24, y: 2, scale: 0.92, pose: 'stand', z: 8 },
          { id: 'lea', x: 52, y: 2, scale: 0.93, pose: 'stand', z: 7 },
          { id: secondCrush, x: 80, y: 2, scale: 0.93, pose: 'stand', z: 6 },
        ],
        lines: [
          { speaker: null, mood: 'happy', text: `The next morning, you meet up with Lea and your friends to share the border compass your dad gave you.` },
          { speaker: id, mood: 'happy', text: `“Look what my dad gave me—an old border compass that cuts straight through Techie smog! Now we can actually find where they’re hiding Jezzy!”` },
          { speaker: 'lea', mood: 'happy', text: `“${shortName}, you’re a lifesaver!! Between your ${power} and that compass, we finally have a real plan!”` },
          { speaker: secondCrush, mood: 'happy', text: `“From day-one hallway drama to helping lead Team Jezzy—pretty legendary first week, ${shortName}!”` },
          { speaker: null, mood: 'happy', text: `✦ ${name.toUpperCase()}’S 6-CHAPTER STORY COMPLETE! Keep exploring Relationships, Crystal Bird Calls, or try another POV! ✦` },
        ],
        choices: [
          { label: '✨ Go to the Opal Moon School Dance!', minRomance: 1, major: true, action: 'launch_school_dance_now' },
          { label: '♥ Open Relationships', action: 'open_love' },
          { label: '★ Open Crystal Bird', action: 'open_bird' },
          { label: '↩ Return to Start Screen', action: 'go_home' },
        ],
      },
    });

    return window.POV_START_NODES[id];
  }

  window.CustomPovStory = {
    buildCustomStoryline,
  };
})();
