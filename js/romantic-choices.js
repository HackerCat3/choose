// ============================================================================
// Nature: The Opal's Awakening — Optional Character Moments & Reactions
// Grounded YA dialogue matched to the book's tone. Tracks seen prompts so
// players don't repeat the same moment back-to-back.
// ============================================================================
(function () {
  const CHAR_CHOICES = {
    torrence: [
      { tag: 'Tease', label: 'Tease Torrence about fixing his hair again', reply: 'Torrence drops his hand from his hair right away. “The wind messed it up,” he says, looking a little caught out.' },
      { tag: 'Talk', label: 'Ask Torrence how he got so good at controlling Wind', reply: 'Torrence shrugs, though he looks pleased you asked. “Lots of knocking over lamps in my room until Mum made me practice outside.”' },
      { tag: 'Tease', label: 'Mention that Ylera told you he talks about you at home', reply: 'Torrence’s ears turn red. “She said what? I only mentioned your score. Mostly.”' },
      { tag: 'Quiet', label: 'Reach for Torrence’s hand while you walk', reply: 'Torrence glances down, surprised for a second, then holds your hand back without saying anything.' },
      { tag: 'Talk', label: 'Ask if he saved you a seat in Tidal Study', reply: '“Of course I did,” Torrence says. “Put my bag on the chair so nobody else would take it.”' },
      { tag: 'Quiet', label: 'Tell Torrence he doesn’t have to act confident all the time', reply: 'Torrence lets out a quiet breath and gives you a smaller, more real smile. “Thanks, Lea. It’s easier around you.”' },
      { tag: 'Tease', label: 'See who can keep a straight face longer', reply: 'You barely last three seconds before Torrence grins and laughs. “Not fair. You know I’m bad at that.”' },
      { tag: 'Talk', label: 'Ask if he ever misses quiet afternoons before school started', reply: '“Sometimes,” Torrence says, walking a little closer. “Though Linnet’s been a lot more interesting since you got here.”' },
    ],
    birkz: [
      { tag: 'Quiet', label: 'Touch the purple-petal necklace and smile at Birkz', reply: 'Birkz notices right away and smiles. “You’re still wearing it. I’m really glad you liked it.”' },
      { tag: 'Talk', label: 'Ask Birkz to float a flower petal over to you', reply: 'Birkz lifts a hand, and a single petal drifts gently across the space between you and lands in your palm.' },
      { tag: 'Tease', label: 'Point out that his pencil is floating again', reply: 'Birkz grabs the pencil out of the air and laughs, embarrassed. “It only happens when I’m distracted.”' },
      { tag: 'Quiet', label: 'Tell Birkz you’re glad he’s your Synergy partner', reply: 'Birkz looks genuinely happy. “Me too. Honestly, it’s the best part of my day.”' },
      { tag: 'Talk', label: 'Offer to split a dimpleberry muffin with Birkz', reply: '“Yes, please,” Birkz says, taking half. “Ylera makes the best ones, doesn’t she?”' },
      { tag: 'Quiet', label: 'Walk a little closer so your shoulders brush', reply: 'Birkz doesn’t move away. He slows his pace to match yours and smiles down at the floor.' },
      { tag: 'Talk', label: 'Ask Birkz how he first figured out his Gravity power', reply: '“I dropped a bowl of soup and it just stopped halfway to the floor,” Birkz says, grinning. “My parents didn’t know whether to be proud or annoyed.”' },
      { tag: 'Quiet', label: 'Tell Birkz he’s one of the kindest people you’ve met here', reply: 'Birkz’s cheeks turn pink. “Thanks, Lea. That really means a lot.”' },
    ],
    weliem: [
      { tag: 'Tease', label: 'Ask Weliem if he’s ready for a rematch on the track', reply: 'A brief smirk crosses Weliem’s face. “Anytime you want. Just don’t expect me to go easy on you.”' },
      { tag: 'Quiet', label: 'Tell Weliem you don’t mind when he’s quiet', reply: 'Weliem looks surprised, then nods once. “Good. Most people try too hard to fill the silence.”' },
      { tag: 'Quiet', label: 'Walk beside Weliem without saying anything', reply: 'Weliem keeps his hands in his pockets, matching your pace. After a moment, his shoulders relax.' },
      { tag: 'Tease', label: 'Point out that you actually caught him smiling', reply: 'Weliem tries to look serious again and mostly fails. “Don’t make a habit of pointing it out.”' },
      { tag: 'Talk', label: 'Offer Weliem half of your snack', reply: 'Weliem hesitates for a second, then takes it. “Thanks. Didn’t expect you to share.”' },
      { tag: 'Quiet', label: 'Ask if he’s doing okay with everything going on', reply: 'Weliem glances at you quietly. “Better than I was. Having people I can actually trust helps.”' },
      { tag: 'Talk', label: 'Ask if he wants to walk part of the way home together', reply: 'Weliem nods. “Sure. I was heading that direction anyway.”' },
    ],
    lea: [
      { tag: 'Tease', label: 'Point out that Lea’s hair just turned pink', reply: 'Lea grabs a strand of hair, looking caught out. “Hey, don’t look at it. I can’t control that part yet.”' },
      { tag: 'Quiet', label: 'Tell Lea you’ve got her back no matter what happens', reply: 'Lea’s shoulders relax and she gives you a grateful smile. “Thanks. It helps knowing I’m not doing this alone.”' },
      { tag: 'Talk', label: 'Ask Lea what she misses most about the Normal Land', reply: 'Lea thinks for a second. “Weirdly? Quiet mornings. Everything here is so big and bright all the time.”' },
      { tag: 'Quiet', label: 'Offer to call her on her Crystal Bird later', reply: '“Yeah, I’d like that,” Lea says, smiling. “I’ll keep it by my bed.”' },
      { tag: 'Tease', label: 'Ask what color her hair turns when she’s nervous', reply: '“Neon yellow,” Lea admits with a quiet laugh. “Which is basically half the school day.”' },
    ],
    ylera: [
      { tag: 'Tease', label: 'Ask Ylera if she’s still trying to set everyone up', reply: 'Ylera laughs and shrugs. “Somebody has to notice when people like each other.”' },
      { tag: 'Talk', label: 'Ask Ylera what she’s baking next', reply: 'Ylera lights up. “Dimpleberry muffins, probably. Or bomb pies if Mum lets me use the big oven.”' },
      { tag: 'Quiet', label: 'Tell Ylera you’re really glad she was your first friend here', reply: 'Ylera smiles warmly and squeezes your arm. “Me too, Lea. Really.”' },
      { tag: 'Tease', label: 'Catch Ylera’s hand before she can Mist away', reply: 'Ylera blinks, surprised, then laughs. “Okay, quick reflexes. Most people miss.”' },
    ],
    iezen: [
      { tag: 'Talk', label: 'Tell Iezen her Rain control in class was impressive', reply: 'Iezen looks surprised for a second, then gives a small nod. “Thanks. I’ve practiced a lot.”' },
      { tag: 'Tease', label: 'Ask if she’s at least a little glad we’re on the same side now', reply: 'Iezen crosses her arms, hiding a small smile. “Maybe a little. Don’t make a big deal out of it.”' },
      { tag: 'Talk', label: 'Ask Iezen to make a tiny rainbow between your hands', reply: 'Iezen lifts her palm, and a small, faint rainbow appears over the mist. “Just for a second,” she says.' },
      { tag: 'Quiet', label: 'Tell Iezen you’re glad things aren’t awkward between you anymore', reply: 'Iezen’s expression softens. “Yeah. Me too, honestly.”' },
    ],
  };

  const DATING_CHOICES = [
    { tag: 'Couple', label: 'Squeeze {name}’s hand lightly', reply: '{name} smiles and squeezes your hand back.' },
    { tag: 'Couple', label: 'Walk arm-in-arm with {name} for a bit', reply: '{name} matches your step, looking quietly happy.' },
    { tag: 'Couple', label: 'Ask {name} where they want to go after school', reply: '“Anywhere quiet,” {name} says, smiling. “As long as it’s with you.”' },
    { tag: 'Couple', label: 'Give {name} a quick kiss on the cheek', reply: '{name} blinks, turns pink, and gives you a shy smile.' },
    { tag: 'Couple', label: 'Tell {name} you’re really glad you’re together', reply: '{name} looks at you warmly. “Me too. More than I can really say.”' },
  ];

  const LOCATION_CHOICES = {
    school: [
      { tag: 'School', label: 'Pass {name} a short folded note across the desk', reply: '{name} opens it under the desk, smiles, and scribbles a quick reply back.' },
      { tag: 'School', label: 'Wait by {name}’s locker so you can walk to class together', reply: '{name} looks pleased when they spot you waiting. “Hey. Ready for next period?”' },
      { tag: 'School', label: 'Ask {name} to partner up in the next lab', reply: '“Definitely,” {name} says right away.' },
    ],
    woods: [
      { tag: 'Woods', label: 'Pick a small wildflower along the path and hand it to {name}', reply: '{name} takes it carefully, smiling. “Thanks. It’s really pretty out here.”' },
      { tag: 'Woods', label: 'Walk a little closer to {name} under the trees', reply: 'The woods are quiet around you as {name} reaches over to hold your hand.' },
    ],
    home: [
      { tag: 'Home', label: 'Sit beside {name} with a warm cup of cider', reply: '{name} leans back comfortably. “This is nice. Way better than studying.”' },
      { tag: 'Home', label: 'Tell {name} you wish they didn’t have to leave yet', reply: '{name} smiles softly. “I can stay a few more minutes.”' },
    ],
    night: [
      { tag: 'Evening', label: 'Stand next to {name} and look up at the stars', reply: '{name} glances up at the sky, then back at you with a quiet smile.' },
      { tag: 'Evening', label: 'Hold {name}’s hand in the cool evening air', reply: '{name} laces their fingers with yours. “Your hands are cold,” they say gently.' },
    ],
  };

  const GENERAL_SWEET_CHOICES = [
    { tag: 'Quiet', label: 'Walk close enough that your hands brush', reply: '{name} glances down and gently takes your hand.' },
    { tag: 'Quiet', label: 'Give {name} a quick, warm hug', reply: '{name} hugs you back and smiles. “Thanks. I needed that.”' },
    { tag: 'Quiet', label: 'Tell {name} you feel safer when they’re around', reply: '{name}’s expression softens. “I’ve got your back, okay?”' },
    { tag: 'Talk', label: 'Smile at {name} from across the room', reply: '{name} catches your eye and smiles back right away.' },
    { tag: 'Quiet', label: 'Ask {name} how their day has really been', reply: '{name} pauses, clearly glad you asked, and tells you honestly.' },
  ];

  const TRIANGLE_TEMPLATES = [
    { label: 'Stand beside {pick} and take their hand', reply: '{pick} smiles and holds your hand, while {other} looks away quietly.' },
    { label: 'Offer half your muffin to {pick}', reply: '{pick} grins and takes it. Beside you, {other} looks a little left out.' },
    { label: 'Save the seat next to you for {pick}', reply: '{pick} sits down beside you right away, while {other} takes a seat a few steps back.' },
    { label: 'Ask {pick} to walk with you after this', reply: '“Sure,” {pick} says, brightening. {other} watches you two for a second before looking down.' },
    { label: 'Pick {pick} as your partner for the rest of the day', reply: '{pick} looks pleased. {other} gives a polite nod and steps back.' },
  ];

  const DISTANT_CHOICES = [
    { label: 'Keep some distance from {name}', reply: 'You take a step back. {name} notices and gives you some space.' },
    { label: 'Keep things polite and casual with {name}', reply: '{name} nods, keeping the conversation brief.' },
    { label: 'Change the subject back to schoolwork', reply: '{name} catches the hint and drops the topic. “Right. Back to what we were doing.”' },
    { label: 'Tell {name} you just see them as a friend', reply: '{name} looks a little disappointed, then nods. “Thanks for being honest.”' },
  ];

  const FIRST_KISS_LABELS = [
    'Lean in for your first kiss with {name}',
    'Take a breath and kiss {name} for the first time',
    'Hold {name}’s hand and lean in for a quiet first kiss',
  ];

  const LONG_KISS_LABELS = [
    'Step close and kiss {name}',
    'Hold {name}’s hand and share a slow, quiet kiss',
    'Smile softly and kiss {name}',
  ];

  const SWEET_KISS_LABELS = [
    'Give {name} a quick, quiet kiss',
    'Lean in and kiss {name} softly',
    'Share a brief kiss with {name}',
  ];

  const DATE_INVITES = [
    { spotId: 'flour_fight', label: 'Ask {name} to bake dimpleberry pastries with you after school' },
    { spotId: 'woods', label: 'Ask {name} to walk out to the Purple Woods with you' },
    { spotId: 'starry_woods', label: 'Ask {name} to stargaze under the glowing woods tonight' },
    { spotId: 'fountain', label: 'Ask {name} to meet by the sparkling Bloom Fountain' },
    { spotId: 'rain_shelter', label: 'Meet {name} under the cozy rain awning later' },
    { spotId: 'lantern_dance', label: 'Ask {name} to the Bloom Lantern Plaza together' },
    { spotId: 'shared_scarf', label: 'Ask {name} to take a breezy evening walk with you' },
    { spotId: 'tea', label: 'Grab dimpleberry tea with {name} at Bloom Tea Shop' },
    { spotId: 'twilight', label: 'Watch the twilight sky with {name} in the courtyard' },
    { spotId: 'doorstep_goodnight', label: 'Walk {name} home at sunset' },
    { spotId: 'truth_or_dare', label: 'Play a round of Truth or Dare with {name}' },
  ];

  function detectLocationKey(node) {
    if (!node) return null;
    const hay = `${node.bg || ''} ${node.locationLabel || ''}`.toLowerCase();
    if (/wood|forest|trail|meadow|clearing|tree/.test(hay)) return 'woods';
    if (/night|moon|star|roof|evening|dark/.test(hay)) return 'night';
    if (/bedroom|kitchen|home|house|living|tersen/.test(hay)) return 'home';
    if (/class|school|linnet|hall|locker|lab|gym|campus|courtyard/.test(hay)) return 'school';
    return null;
  }

  function fillName(str, vars) {
    return String(str || '').replace(/\{(\w+)\}/g, (_, k) => (vars[k] !== undefined ? vars[k] : ''));
  }

  function pickUnseen(pool, seenMap, namespace, count, excludeKeys = new Set()) {
    const picked = [];
    const indexed = pool.map((item, i) => ({ item, key: `${namespace}:${item.label || item}`, i }));
    let unseen = indexed.filter((x) => !seenMap[x.key] && !excludeKeys.has(x.key));
    if (unseen.length < count) {
      for (const x of indexed) delete seenMap[x.key];
      unseen = indexed.filter((x) => !excludeKeys.has(x.key));
    }
    for (let i = unseen.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = unseen[i];
      unseen[i] = unseen[j];
      unseen[j] = tmp;
    }
    for (const x of unseen) {
      if (picked.length >= count) break;
      seenMap[x.key] = true;
      excludeKeys.add(x.key);
      picked.push(x);
    }
    return picked;
  }

  const PERSONALIZED_ARCHETYPES = {
    torrence: {
      mischief: [
        { tag: 'Tease', pts: 6, label: 'Mess up Torrence’s hair and step back', reply: 'Torrence groans and tries to flatten it back down. “Hey, do you know how long that took?” He’s trying not to grin.' },
        { tag: 'Tease', pts: 6, label: 'Ask if you should tell Ylera his ears are turning red', reply: '“Don’t you dare,” Torrence says quickly. “She’ll tell half the school by lunch.”' },
      ],
      bet: [
        { tag: 'Challenge', pts: 7, label: 'Bet Torrence your water shield can stop his Wind in Tidal Study', reply: 'Torrence grins. “You’re on. Loser buys muffins after class.”' },
        { tag: 'Challenge', pts: 6, label: 'Tell Torrence to go two minutes without fixing his hair', reply: 'Torrence pauses with his hand halfway up, then laughs. “Okay, fair point.”' },
      ],
      deep_secret: [
        { tag: 'Honest', pts: 8, label: 'Ask Torrence why he always tries to look so composed', reply: 'Torrence looks down for a second. “Honestly? You scored a thousand. Sometimes I feel like I’m just trying to keep up.”' },
        { tag: 'Honest', pts: 8, label: 'Thank Torrence for helping you look for Jezzy', reply: 'Torrence looks at you steadily. “Of course I’m helping. We’re going to find him, Lea.”' },
      ],
      jealousy_test: [
        { tag: 'Talk', pts: 5, label: 'Mention that Birkz showed you a Gravity trick earlier', reply: 'Torrence shrugs a little too quickly. “Birkz is good at that. I can show you something with Wind later if you want.”' },
        { tag: 'Honest', pts: 8, label: 'Ask Torrence if he’s really staying in this if the Techies show up', reply: '“I’m not going anywhere,” Torrence says, completely serious. “You don’t have to ask twice.”' },
      ],
      power_spark: [
        { tag: 'Powers', pts: 7, label: 'Lift a small ribbon of water and see if Torrence’s Wind can spin it', reply: 'Torrence’s breeze catches the water and turns it into a fine silver mist between you. “Whoa,” he says quietly. “That actually worked.”' },
      ],
    },
    birkz: {
      mischief: [
        { tag: 'Tease', pts: 6, label: 'Tap Birkz on the opposite shoulder when he isn’t looking', reply: 'Birkz turns the wrong way, startles, and two of his notebooks lift off the desk. He catches them laughing. “You know my Gravity jumps when you do that.”' },
        { tag: 'Tease', pts: 6, label: 'Take a bite of Birkz’s muffin before he notices', reply: 'Birkz blinks, then laughs. “Joke’s on you, I brought that one for you anyway.”' },
      ],
      bet: [
        { tag: 'Challenge', pts: 7, label: 'See if you can catch three floating pebbles before he drops them', reply: 'Birkz grins and lifts three small stones. “Alright, ready? Don’t blink.”' },
        { tag: 'Challenge', pts: 6, label: 'Challenge Birkz to talk for a minute without floating anything', reply: 'Ten seconds in, a stray pen starts hovering beside his elbow. Birkz sighs and laughs. “Okay, I lose.”' },
      ],
      deep_secret: [
        { tag: 'Honest', pts: 8, label: 'Ask Birkz why he made you the purple-petal necklace', reply: 'Birkz’s smile softens. “You seemed a little overwhelmed on your first day. I wanted you to have something nice from here.”' },
        { tag: 'Honest', pts: 8, label: 'Ask Birkz if he ever gets tired of cheering everyone else up', reply: 'Birkz pauses, clearly glad you asked. “Sometimes, yeah. It’s nice not having to pretend around you.”' },
      ],
      jealousy_test: [
        { tag: 'Talk', pts: 5, label: 'Mention that Torrence was showing you his Wind tricks earlier', reply: 'Birkz gives a small smile, though his pen drops to the desk. “Torrence is pretty good at showing off. I’m still glad we’re partners, though.”' },
        { tag: 'Honest', pts: 8, label: 'Ask Birkz if he’s sure about getting involved with the Techies', reply: 'Birkz doesn’t hesitate. “You’re my friend, Lea. I’m not letting you deal with that alone.”' },
      ],
      power_spark: [
        { tag: 'Powers', pts: 7, label: 'Make a few water droplets and let Birkz float them in a circle', reply: 'Birkz lifts his palm and the droplets drift gently between you like tiny glass beads. “That’s really cool,” he says softly.' },
      ],
    },
    weliem: {
      mischief: [
        { tag: 'Tease', pts: 6, label: 'Tell Weliem his serious reputation is in danger if anyone sees him being nice', reply: 'Weliem glances down the hall. “Keep your voice down,” he mutters, though the corner of his mouth twitches.' },
        { tag: 'Challenge', pts: 7, label: 'Dare Weliem to race you to the end of the hall', reply: 'Weliem looks interested. “You’re on. Don’t complain when I win.”' },
      ],
      bet: [
        { tag: 'Challenge', pts: 7, label: 'Bet Weliem you can beat his time without powers', reply: 'Weliem crosses his arms, amused. “Bold claim. Alright, deal.”' },
      ],
      deep_secret: [
        { tag: 'Honest', pts: 8, label: 'Ask Weliem why he keeps most people at a distance', reply: 'Weliem is quiet for a beat. “Most people here only care about scores. You actually pay attention to what matters.”' },
        { tag: 'Honest', pts: 8, label: 'Tell Weliem you feel steadier when he’s around', reply: 'Weliem looks away briefly, then nods. “Good. I’ve got your back.”' },
      ],
      jealousy_test: [
        { tag: 'Honest', pts: 8, label: 'Ask Weliem whose side he’d take if things get rough at Linnet', reply: '“Yours,” Weliem says simply. “Not even a question.”' },
      ],
      power_spark: [
        { tag: 'Talk', pts: 7, label: 'Ask Weliem where he goes when he wants some quiet', reply: '“There’s a clearing past the track,” Weliem says. “You can come sometime, if you want.”' },
      ],
    },
    lea: {
      mischief: [
        { tag: 'Tease', pts: 6, label: 'Ask Lea to explain a Normal Land snack like toaster waffles', reply: 'Lea laughs and tries to explain how a toaster works while her hair shifts bright yellow.' },
      ],
      bet: [
        { tag: 'Challenge', pts: 6, label: 'Bet Lea a muffin she can’t keep her hair one color for thirty seconds', reply: 'Lea tries to keep a straight face, lasts five seconds, and gives up laughing.' },
      ],
      deep_secret: [
        { tag: 'Honest', pts: 8, label: 'Tell Lea you’re going to help her find Jezzy', reply: 'Lea’s expression steadies and she nods. “Thank you. That means everything to me.”' },
      ],
    },
    ylera: {
      mischief: [
        { tag: 'Tease', pts: 6, label: 'Ask Ylera what Torrence was like when he was ten', reply: 'Ylera grins immediately. “Oh, I have stories. Give me five minutes.”' },
      ],
      deep_secret: [
        { tag: 'Honest', pts: 8, label: 'Thank Ylera for making your first week feel less scary', reply: 'Ylera smiles warmly. “Anytime. That’s what friends are for.”' },
      ],
    },
    iezen: {
      bet: [
        { tag: 'Challenge', pts: 7, label: 'Challenge Iezen to see who finishes the next class drill first', reply: 'Iezen smiles slightly. “You’re on. Don’t fall behind.”' },
      ],
      deep_secret: [
        { tag: 'Honest', pts: 8, label: 'Tell Iezen people underestimate how loyal she is', reply: 'Iezen blinks, caught off guard. “Thanks. Honestly, most people don’t bother noticing.”' },
      ],
      power_spark: [
        { tag: 'Powers', pts: 7, label: 'Ask Iezen to make a small mist rainbow between your hands', reply: 'A faint rainbow shimmers over her palm. “There,” Iezen says with a small smile.' },
      ],
    },
  };

  const ARCHETYPE_BANKS = {
    mischief: [
      { tag: 'Tease', pts: 6, label: 'Crack a quiet joke with {name}', reply: '{name} laughs quietly, shaking their head.' },
    ],
    bet: [
      { tag: 'Challenge', pts: 7, label: 'Make a friendly bet with {name} on the next class', reply: '{name} smiles. “Deal. Don’t regret it later.”' },
    ],
    deep_secret: [
      { tag: 'Honest', pts: 8, label: 'Ask {name} how they’re really holding up', reply: '{name} pauses, then answers you honestly.' },
    ],
    jealousy_test: [
      { tag: 'Honest', pts: 7, label: 'Ask {name} if you can count on them when it matters', reply: '“Always,” {name} says without hesitating.' },
    ],
    power_spark: [
      { tag: 'Talk', pts: 7, label: 'Ask {name} about how they practice their power', reply: '{name} brightens and explains how they learned to control it.' },
    ],
  };
  const ARCHETYPE_ORDER = ['sweet', 'deep_secret', 'mischief', 'bet', 'power_spark', 'jealousy_test'];

  function getSceneRomanticChoices({ node, targetId, tName, isDatingNow, romLvl, seenMap }) {
    const vars = { name: tName };
    const locKey = detectLocationKey(node);
    const charPool = CHAR_CHOICES[targetId] || [];
    const locPool = locKey && LOCATION_CHOICES[locKey] ? LOCATION_CHOICES[locKey] : [];
    const personalPack = PERSONALIZED_ARCHETYPES[targetId] || null;

    seenMap._archStep = ((seenMap._archStep || 0) + 1) % ARCHETYPE_ORDER.length;
    const archA = ARCHETYPE_ORDER[seenMap._archStep];
    const archB = ARCHETYPE_ORDER[(seenMap._archStep + 2) % ARCHETYPE_ORDER.length];

    const getPoolFor = (arch) => {
      if (arch === 'sweet') {
        return [...charPool, ...(isDatingNow ? DATING_CHOICES : []), ...locPool];
      }
      if (personalPack && personalPack[arch] && personalPack[arch].length) {
        return personalPack[arch];
      }
      return ARCHETYPE_BANKS[arch] || charPool || GENERAL_SWEET_CHOICES;
    };

    const exclude = new Set();
    const out = [];

    const first = pickUnseen(getPoolFor(archA), seenMap, `pArch:${archA}:${targetId}`, 1, exclude)[0];
    if (first) {
      out.push({
        tag: first.item.tag,
        label: fillName(first.item.label, vars),
        reply: fillName(first.item.reply, vars),
        pts: first.item.pts || 6,
      });
    }

    if (romLvl >= 9) {
      const second = pickUnseen(getPoolFor(archB), seenMap, `pArch:${archB}:${targetId}`, 1, exclude)[0];
      if (second) {
        out.push({
          tag: second.item.tag,
          label: fillName(second.item.label, vars),
          reply: fillName(second.item.reply, vars),
          pts: second.item.pts || 7,
        });
      }
    }

    return out;
  }

  function getDistantChoice(targetId, tName, seenMap) {
    const picked = pickUnseen(DISTANT_CHOICES, seenMap, `dist:${targetId}`, 1)[0];
    const item = picked ? picked.item : DISTANT_CHOICES[0];
    return {
      label: fillName(item.label, { name: tName }),
      reply: fillName(item.reply, { name: tName }),
    };
  }

  function getKissPrompt(kissKind, targetId, tName, seenMap) {
    const bank = kissKind === 'long_kiss'
      ? LONG_KISS_LABELS
      : kissKind === 'first_kiss'
        ? FIRST_KISS_LABELS
        : SWEET_KISS_LABELS;
    const picked = pickUnseen(bank, seenMap, `kiss:${kissKind}:${targetId}`, 1)[0];
    return fillName(picked ? picked.item : bank[0], { name: tName });
  }

  function getDateInvite(targetId, tName, seenMap) {
    const picked = pickUnseen(DATE_INVITES, seenMap, `date:${targetId}`, 1)[0];
    const item = picked ? picked.item : DATE_INVITES[0];
    return {
      spotId: item.spotId,
      label: fillName(item.label, { name: tName }),
    };
  }

  function getTriangleChoices(aId, aName, bId, bName, seenMap) {
    const picked = pickUnseen(TRIANGLE_TEMPLATES, seenMap, `tri:${aId}|${bId}`, 2);
    const tA = picked[0] ? picked[0].item : TRIANGLE_TEMPLATES[0];
    const tB = picked[1] ? picked[1].item : TRIANGLE_TEMPLATES[1];
    return [
      {
        pickId: aId,
        pickName: aName,
        otherId: bId,
        otherName: bName,
        label: fillName(tA.label, { pick: aName, other: bName }),
        reply: fillName(tA.reply, { pick: aName, other: bName }),
      },
      {
        pickId: bId,
        pickName: bName,
        otherId: aId,
        otherName: aName,
        label: fillName(tB.label, { pick: bName, other: aName }),
        reply: fillName(tB.reply, { pick: bName, other: aName }),
      },
    ];
  }

  const CLASSROOM_KISS_PROMPTS = [
    { tag: 'Kiss', kind: 'class', label: 'Steal a quick kiss from {name} when nobody is looking' },
    { tag: 'Kiss', kind: 'hall', label: 'Kiss {name} quickly by the lockers before class' },
  ];

  const IN_FRONT_OF_PROMPTS = [
    { tag: 'Kiss', kind: 'witness', label: 'Kiss {name} even though {witness} is right there' },
    { tag: 'Kiss', kind: 'witness', label: 'Give {name} a quick kiss on the cheek in front of {witness}' },
  ];

  const WILD_KISS_PROMPTS = [
    { tag: 'Kiss', kind: 'wild', label: 'Step close and kiss {name} before they finish their sentence' },
    { tag: 'Kiss', kind: 'wild', label: 'Pull {name} aside for a quiet kiss' },
  ];

  const TARGET_KISS_REACTIONS = {
    torrence: [
      'Torrence blinks, completely caught off guard, then smiles and kisses you back. His ears are bright red when he steps back.',
      'Torrence’s bag slips down his shoulder as he leans in. When you pull apart, he laughs softly. “Okay, I wasn’t expecting that.”',
    ],
    birkz: [
      'Birkz freezes for half a second, and a nearby pencil drifts an inch off the desk. He smiles shyly when you pull back. “My Gravity always gives me away.”',
      'Birkz’s cheeks turn pink as he holds your hand gently. “I’m really glad you did that.”',
    ],
    weliem: [
      'Weliem goes still for a moment, then relaxes and kisses you back quietly. When you step apart, he gives you a rare, small smile.',
      'Weliem’s shoulders drop slightly as he rests his hand over yours. “Didn’t expect you to be the bold one,” he murmurs.',
    ],
    lea: [
      'Lea’s hair shifts warm pink right away. She laughs softly when you pull back. “You’re making my hair glow again.”',
    ],
    ylera: [
      'A small puff of Mist curls around Ylera’s shoulders as she blinks in surprise, then smiles brightly. “Okay, I did not see that coming.”',
    ],
    iezen: [
      'Iezen looks surprised for a second, then smiles. “Bold move,” she says quietly.',
    ],
  };

  function getWitnessReaction(witnessId, targetId, targetName, callerName, isRomanticRival) {
    if (witnessId === 'prof_rockus') {
      return 'Professor Rockus closes his ledger with a firm tap. “Eyes on your basins, please.”';
    }
    if (witnessId === 'coach_semenaia') {
      return 'Coach Semenaia blows her whistle once. “Focus up, everyone. Save it for after practice.”';
    }
    if (witnessId === 'prof_sympor') {
      return 'Professor Sympor raises an eyebrow with a small smile. “Let’s keep our attention on the lesson, class.”';
    }
    if (witnessId === 'prof_zain') {
      return 'Professor Zain clears his throat dryly. “After the bell, if you don’t mind.”';
    }
    if (witnessId === 'prof_carlevity') {
      return 'Professor Carlevity claps once. “Back to work, everyone.”';
    }
    if (witnessId === 'ylera' && targetId === 'torrence') {
      return 'Ylera covers her eyes and groans. “Torrence, seriously? Right in front of me?”';
    }
    if (witnessId === 'torrence' && targetId === 'ylera') {
      return 'Torrence coughs awkwardly and looks at the ceiling. “That’s my sister, you know.”';
    }
    const map = {
      ylera: [
        `Ylera gasps quietly and grins. “Okay, I knew it. You two are cute.”`,
      ],
      torrence: isRomanticRival
        ? [`Torrence looks away, his jaw tightening slightly. “Right. I’ll leave you two to it.”`]
        : [`Torrence raises his eyebrows with a grin. “Alright, bold move.”`],
      birkz: isRomanticRival
        ? [`Birkz’s smile fades a little and he looks down at his notebook. “Oh. I didn’t realize.”`]
        : [`Birkz blinks, surprised, then smiles warmly for you both.`],
      weliem: isRomanticRival
        ? [`Weliem’s expression shuts down and he turns away without a word.`]
        : [`Weliem raises an eyebrow, mildly amused, and looks back ahead.`],
      iezen: [
        `Iezen rolls her eyes, though she looks a little flustered. “Honestly, do you have to do that right here?”`,
      ],
      lea: [
        `Lea’s hair flashes startled violet as she blinks. “Whoa—okay, wasn’t expecting that.”`,
      ],
      lezel: [
        `Lezel smiles fondly and pretends to look busy elsewhere.`,
      ],
      colper: [
        `Colper clears his throat loudly. “Alright, you two, keep the door open.”`,
      ],
      jezzy: [
        `Jezzy laughs and waves a hand. “Don’t mind me, I’ll just go look at the wall.”`,
      ],
      niesea: [
        `Niesea smiles quietly to herself and changes the subject.`,
      ],
    };
    const pool = map[witnessId];
    if (!pool || !pool.length) return null;
    return pool[Math.floor(Math.random() * pool.length)];
  }

  const CLASSROOM_CROWD_REACTIONS = [
    'A couple of classmates whisper in the back row until the teacher clears their throat.',
    'Someone drops a pencil and hastily looks back down at their notes.',
  ];

  const HALLWAY_CROWD_REACTIONS = [
    'A few students passing by glance over and smile before heading to class.',
    'Two classmates by the lockers nudge each other quietly as they walk past.',
  ];

  const usedRxIndices = {};
  function pickNonRepeat(pool, key) {
    if (!pool || !pool.length) return '';
    usedRxIndices[key] = usedRxIndices[key] || 0;
    const item = pool[usedRxIndices[key] % pool.length];
    usedRxIndices[key] += 1;
    return item;
  }

  function getDaringKissChoices({ node, targetId, tName, witnesses, romLvl, seenMap }) {
    if (romLvl < 8) return [];
    const locKey = detectLocationKey(node);
    const out = [];

    if (witnesses && witnesses.length > 0) {
      const w = witnesses[0];
      const picked = pickUnseen(IN_FRONT_OF_PROMPTS, seenMap, `wKiss:${targetId}:${w.id}`, 1)[0];
      if (picked) {
        out.push({
          tag: picked.item.tag,
          kind: picked.item.kind,
          targetId,
          targetName: tName,
          witnesses,
          label: fillName(picked.item.label, { name: tName, witness: w.name }),
        });
      }
    }

    if (locKey === 'school') {
      const picked = pickUnseen(CLASSROOM_KISS_PROMPTS, seenMap, `cKiss:${targetId}`, 1)[0];
      if (picked) {
        out.push({
          tag: picked.item.tag,
          kind: picked.item.kind,
          targetId,
          targetName: tName,
          witnesses: witnesses || [],
          label: fillName(picked.item.label, { name: tName }),
        });
      }
    } else if (romLvl >= 9 && out.length === 0) {
      const picked = pickUnseen(WILD_KISS_PROMPTS, seenMap, `wildKiss:${targetId}`, 1)[0];
      if (picked) {
        out.push({
          tag: picked.item.tag,
          kind: picked.item.kind,
          targetId,
          targetName: tName,
          witnesses: witnesses || [],
          label: fillName(picked.item.label, { name: tName }),
        });
      }
    }

    return out;
  }

  function buildDaringKissReactions({ kind, targetId, targetName, callerName, witnesses, romanticIds }) {
    const parts = [];
    const tPool = TARGET_KISS_REACTIONS[targetId] || [
      `${targetName} blinks in surprise, then smiles and kisses you back.`,
    ];
    parts.push(pickNonRepeat(tPool, `target:${targetId}`));

    const jealousIds = [];
    if (witnesses && witnesses.length > 0) {
      witnesses.slice(0, 2).forEach((w) => {
        const isRival = Boolean(romanticIds && romanticIds.includes(w.id));
        const r = getWitnessReaction(w.id, targetId, targetName, callerName, isRival);
        if (r) parts.push(r);
        if (isRival) jealousIds.push(w.id);
      });
    }

    if (kind === 'class') {
      parts.push(pickNonRepeat(CLASSROOM_CROWD_REACTIONS, 'crowd:class'));
    } else if (kind === 'hall') {
      parts.push(pickNonRepeat(HALLWAY_CROWD_REACTIONS, 'crowd:hall'));
    }

    return { text: parts.join(' '), jealousIds };
  }

  const CHILLY_CHOICES = [
    { label: 'Look past {name} without saying much', reply: 'You look away. {name} hesitates, then steps back into quiet.' },
    { label: 'Give {name} a short, flat answer', reply: 'The conversation stalls. {name} nods slowly. “Okay. Sorry to bother you.”' },
    { label: 'Take a step back from {name}', reply: '{name} notices the distance right away and goes quiet.' },
  ];

  const MEAN_CHOICES = [
    { label: 'Tell {name} sharply to leave you alone', reply: '{name} steps back, looking stung. “Fine. I won’t bother you.”' },
    { label: 'Brush past {name} without apologizing', reply: '{name} stares after you, clearly hurt, and doesn’t follow.' },
    { label: 'Tell {name} coldly that you aren’t interested in talking', reply: '{name}’s face falls. “Got it. I’ll stay out of your way.”' },
  ];

  const INSANELY_ROMANTIC_CHOICES = {
    torrence: [
      { tag: 'Kiss', isKiss: true, label: 'Pull Torrence close and kiss him', reply: 'Torrence’s breath catches for a second before he kisses you back, a gentle breeze stirring the edge of your cloak.' },
      { tag: 'Close', isKiss: false, label: 'Stay right at Torrence’s side and hold his hand', reply: 'Torrence’s ears turn pink, though he doesn’t let go. He walks a little closer as you head down the hall.' },
    ],
    birkz: [
      { tag: 'Kiss', isKiss: true, label: 'Hold Birkz’s hand and kiss him softly', reply: 'Birkz smiles against your cheek, and a couple of stray petals float gently up around you both.' },
      { tag: 'Close', isKiss: false, label: 'Walk arm-in-arm with Birkz for the rest of the way', reply: 'Birkz grins warmly and keeps pace with you. “I could get used to this.”' },
    ],
    weliem: [
      { tag: 'Kiss', isKiss: true, label: 'Step close and kiss Weliem', reply: 'Weliem goes still for a second, then steadies his hand on your shoulder and kisses you back quietly.' },
      { tag: 'Close', isKiss: false, label: 'Stay close to Weliem while you walk', reply: 'Weliem glances down at you with a quiet smile and keeps his arm around your shoulders.' },
    ],
    _default: [
      { tag: 'Kiss', isKiss: true, label: 'Pull {name} close and kiss them', reply: '{name} smiles softly and kisses you back.' },
      { tag: 'Close', isKiss: false, label: 'Hold {name}’s hand and stay by their side', reply: '{name} laces their fingers with yours and smiles.' },
    ],
  };

  function getChillyChoice(targetId, tName, seenMap) {
    const picked = pickUnseen(CHILLY_CHOICES, seenMap, `chilly:${targetId}`, 1)[0];
    const item = picked ? picked.item : CHILLY_CHOICES[0];
    return {
      label: fillName(item.label, { name: tName }),
      reply: fillName(item.reply, { name: tName }),
    };
  }

  function getMeanChoice(targetId, tName, seenMap) {
    const picked = pickUnseen(MEAN_CHOICES, seenMap, `mean:${targetId}`, 1)[0];
    const item = picked ? picked.item : MEAN_CHOICES[0];
    return {
      label: fillName(item.label, { name: tName }),
      reply: fillName(item.reply, { name: tName }),
    };
  }

  function getInsanelyRomanticChoice(targetId, tName, seenMap) {
    const bank = INSANELY_ROMANTIC_CHOICES[targetId] || INSANELY_ROMANTIC_CHOICES._default;
    const picked = pickUnseen(bank, seenMap, `insaneRom:${targetId}`, 1)[0];
    const item = picked ? picked.item : bank[0];
    return {
      tag: item.tag,
      isKiss: Boolean(item.isKiss),
      label: fillName(item.label, { name: tName }),
      reply: fillName(item.reply, { name: tName }),
    };
  }

  window.RomanticChoices = {
    getSceneRomanticChoices,
    getDistantChoice,
    getChillyChoice,
    getMeanChoice,
    getInsanelyRomanticChoice,
    getKissPrompt,
    getDateInvite,
    getTriangleChoices,
    getDaringKissChoices,
    buildDaringKissReactions,
  };
})();
