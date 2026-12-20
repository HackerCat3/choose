// ============================================================================
// Nature: The Opal's Awakening — Opal Moon Dance Build-Up (Ch 2 → Ch 6)
// + Mystery New Boy Invitations (Kaelen Frost & Dorian Vale)
// + Full 6-Scene Opal Moon Dance & "Walk In On Two People" Drama
// ============================================================================
(function () {
  // Register 2 totally new Linnet boys you didn't know existed (or didn't know liked you!)
  function ensureMysteryBoysRegistered() {
    window.CHARACTERS = window.CHARACTERS || {};
    if (!window.CHARACTERS.kaelen) {
      window.CHARACTERS.kaelen = {
        id: 'kaelen',
        name: 'Kaelen Frost',
        role: 'Mystery Upper-Hall Boy • Starlight & Ice',
        img: 'assets/dawen.png',
        color: '#38bdf8',
        gender: 'boy',
        isLoveInterest: true,
      };
    }
    if (!window.CHARACTERS.dorian) {
      window.CHARACTERS.dorian = {
        id: 'dorian',
        name: 'Dorian Vale',
        role: 'Quiet Synergy Lab Boy • Sunspark & Ember',
        img: 'assets/torrence.png',
        color: '#f59e0b',
        gender: 'boy',
        isLoveInterest: true,
      };
    }
  }
  ensureMysteryBoysRegistered();

  const ENTRANCE_LINES = {
    torrence: 'Torrence’s breath literally catches—a soft swirl of silver Wind flutters the opal banners overhead as he stares at you: Whoa… {caller}, you look unbelievable tonight.',
    birkz: 'Birkz’s jaw drops and three floating lanterns drift straight toward the ceiling: {caller}!! You look like you stepped straight out of a fairytale!',
    weliem: 'Weliem—wearing a sharp dark jacket nobody’s ever seen before—freezes completely, his ears turning faint pink: …You look incredible, {caller}. Seriously.',
    kaelen: 'Kaelen smiles with sparkling silver eyes as tiny frost-stars shimmer in the air around his shoulders: I can’t believe you actually said yes to me, {caller}. You’re glowing tonight.',
    dorian: 'Dorian beams so warmly golden sparks dance off his fingertips: Whoa… {caller}, I’ve been admiring you since week one, and you still just took my breath away!',
    lea: 'Lea’s opalescent hair shimmers bright rose-gold under the lanterns as she spins once with a glowing grin: Wait—are you staring at me, {caller}?!',
    ylera: 'Ylera gasps in a swirl of glittery pastel Mist and grabs both your hands: OMG!! {caller}, we are LITERALLY the best-dressed pair in all of Linnet!!',
    iezen: 'A tiny shimmering rainbow arcs above Iezen’s hair as she smirks softly, blushing: Not bad, {caller}. I guess we really are going to steal the whole night.',
  };

  const SLOW_DANCE_LINES = {
    torrence: [
      { speaker: null, mood: 'in_love', text: 'The lights dim to a dreamy opal glow as silver petals begin drifting slowly from the ceiling.' },
      { speaker: null, mood: 'in_love', text: 'Torrence steps close, resting one warm hand gently at your waist while lacing his other fingers tightly through yours. A soft, shimmering breeze curls around your ankles, lifting the petals in a slow orbit around just the two of you.' },
      { speaker: 'torrence', mood: 'in_love', text: 'I’ve been waiting all night for this song, {caller}. Literally everyone else in this hall just disappeared.' },
      { speaker: null, mood: 'in_love', text: 'He pulls you half an inch closer, his silver-blue eyes soft and shining—none of his usual cocky bravado left, just pure, breathless honesty.' },
      { speaker: 'torrence', mood: 'in_love', text: 'You have no idea how fast my heart is beating right now. Don’t let go of me, okay?' },
    ],
    birkz: [
      { speaker: null, mood: 'in_love', text: 'The lanterns soften to a warm lavender-gold as the slow song begins.' },
      { speaker: null, mood: 'in_love', text: 'Birkz smiles so tenderly your heart melts—he takes your hand, pulls you close, and halfway through the first sway, his Gravity gently lifts both of your heels an inch off the floor so you’re literally dancing on air!' },
      { speaker: 'birkz', mood: 'in_love', text: 'Whoa—sorry, my Gravity always does that when I’m this happy! Hold onto me tight, {caller}…' },
      { speaker: null, mood: 'in_love', text: 'He rests his forehead gently against yours as glowing purple petals float lazily around you both like fireflies.' },
      { speaker: 'birkz', mood: 'in_love', text: 'I’ve dreamed about dancing with you like this since the very first day I met you.' },
    ],
    weliem: [
      { speaker: null, mood: 'in_love', text: 'As the slow melody drifts across the grand hall, Weliem doesn’t even hesitate—he steps straight up, takes your hand, and pulls you close.' },
      { speaker: null, mood: 'in_love', text: 'His hand is steady and warm against your back, and for the first time ever, he doesn’t care at all who in Linnet is watching.' },
      { speaker: 'weliem', mood: 'in_love', text: 'I don’t dance with anyone, {caller}. Never have. Just you. Always just you.' },
      { speaker: null, mood: 'in_love', text: 'He lowers his head so his cheek brushes your hair, his quiet heartbeat pounding steadily against your palm.' },
      { speaker: 'weliem', mood: 'in_love', text: 'Stay right here with me until the music stops… and even after.' },
    ],
    kaelen: [
      { speaker: null, mood: 'in_love', text: 'Kaelen pulls you gently into his arms as tiny, glittering Starlight snowflakes drift harmlessly over both of your shoulders.' },
      { speaker: 'kaelen', mood: 'in_love', text: 'I used to watch you from across the courtyard wondering if you’d ever even know my name, {caller}.' },
      { speaker: null, mood: 'in_love', text: 'He squeezes your hand tenderly, his silver eyes glowing in the lantern light.' },
      { speaker: 'kaelen', mood: 'in_love', text: 'Dancing with you right now feels like the best dream I’ve ever had.' },
    ],
    dorian: [
      { speaker: null, mood: 'in_love', text: 'Dorian holds you close with a warm, golden glow pulsing softly in the lantern light, smiling down at you like you’re the brightest star in Bloom.' },
      { speaker: 'dorian', mood: 'in_love', text: 'Best risk I ever took was walking up and asking you to this dance, {caller}.' },
      { speaker: null, mood: 'in_love', text: 'He gently tucks a stray lock of hair behind your ear as you sway together in the quiet glow.' },
      { speaker: 'dorian', mood: 'in_love', text: 'I don’t ever want this night to end.' },
    ],
    lea: [
      { speaker: null, mood: 'in_love', text: 'Lea rests her head lightly against your shoulder as her opalescent hair glows soft pearl-pink in the dim lantern light.' },
      { speaker: 'lea', mood: 'in_love', text: 'My heart is beating so fast, {caller}… this is the most magical night of my whole life.' },
      { speaker: null, mood: 'in_love', text: 'She looks up into your eyes, her green eyes sparkling with pure happiness as she laces her fingers tighter with yours.' },
    ],
    ylera: [
      { speaker: null, mood: 'in_love', text: 'Ylera sways close to you, unusually quiet and glowing with pastel Mist, smiling softly up into your eyes.' },
      { speaker: 'ylera', mood: 'in_love', text: 'Okay, no jokes for once… dancing with you like this is everything I hoped for, {caller}.' },
      { speaker: null, mood: 'in_love', text: 'She squeezes your hand and leans her cheek gently against your shoulder, glowing pastel pink.' },
    ],
    iezen: [
      { speaker: null, mood: 'in_love', text: 'Iezen rests her hand on your shoulder, her fierce expression completely gone as she leans in close under the dim opal lights.' },
      { speaker: 'iezen', mood: 'in_love', text: 'Don’t tell anyone I said this, {caller}… but I’m really, really glad I’m dancing with you tonight.' },
      { speaker: null, mood: 'in_love', text: 'A tiny shimmering rainbow halos the two of you as she smiles softly and pulls you closer.' },
    ],
  };

  function fill(str, vars) {
    return String(str || '').replace(/\{(\w+)\}/g, (_, k) => (vars[k] !== undefined ? vars[k] : ''));
  }

  function getEligibleDates(povId) {
    ensureMysteryBoysRegistered();
    if (window.NatureGame && typeof window.NatureGame.getEligibleCrushIds === 'function') {
      return window.NatureGame.getEligibleCrushIds(povId, { includeExtraBoys: false });
    }
    const chObj = window.CHARACTERS && window.CHARACTERS[povId];
    const isBoy = ['torrence', 'birkz', 'weliem', 'kaelen', 'dorian'].includes(povId) || Boolean(chObj && chObj.gender === 'boy');
    const list = isBoy ? ['lea', 'ylera', 'iezen'] : ['torrence', 'birkz', 'weliem'];
    return list.filter((id) => {
      if (!window.CHARACTERS || !window.CHARACTERS[id]) return false;
      if ((povId === 'torrence' && id === 'ylera') || (povId === 'ylera' && id === 'torrence')) return false;
      return true;
    });
  }

  let _lastWalkInVariant = -1;

  function pickWalkInPair(povId, preferredCrushId, excludeIds = []) {
    const blocked = new Set(Array.isArray(excludeIds) ? excludeIds.filter(Boolean) : (excludeIds ? [excludeIds] : []));

    // 45% chance to catch an existing Linnet couple's member CHEATING with someone else (so you can choose to tell their partner!)
    if (!preferredCrushId && window.NatureGame && window.NatureGame.getActiveOtherCouples && Math.random() < 0.45) {
      const couples = window.NatureGame.getActiveOtherCouples().filter(
        (c) => c && c.boyId !== povId && c.partnerId !== povId && !blocked.has(c.boyId) && window.CHARACTERS[c.boyId]
      );
      if (couples.length > 0) {
        const c = couples[Math.floor(Math.random() * couples.length)];
        const affairPool = ['lea', 'ylera', 'iezen'].filter(
          (g) => g !== povId && g !== c.partnerId && !blocked.has(g) && window.CHARACTERS[g] && !(c.boyId === 'torrence' && g === 'ylera')
        );
        if (affairPool.length > 0) {
          const affair = affairPool[Math.floor(Math.random() * affairPool.length)];
          return { personA: c.boyId, personB: affair, involvesCrush: true, isOtherCheating: true };
        }
      }
    }

    const allPairs = [
      ['torrence', 'iezen'],
      ['birkz', 'ylera'],
      ['weliem', 'iezen'],
      ['birkz', 'iezen'],
      ['weliem', 'ylera'],
      ['torrence', 'lea'],
      ['birkz', 'lea'],
      ['weliem', 'lea'],
    ].filter(([a, b]) =>
      a !== povId && b !== povId &&
      !blocked.has(a) && !blocked.has(b) &&
      window.CHARACTERS[a] && window.CHARACTERS[b]
    );

    const crushPool = getEligibleDates(povId).filter((id) => !blocked.has(id));
    const preferredCrush = preferredCrushId && preferredCrushId !== 'solo' && !blocked.has(preferredCrushId) && crushPool.includes(preferredCrushId)
      ? preferredCrushId
      : crushPool[0];
    const crushPairs = allPairs.filter(([a, b]) => a === preferredCrush || b === preferredCrush);
    const otherPairs = allPairs.filter(([a, b]) => a !== preferredCrush && b !== preferredCrush);

    if (crushPairs.length > 0 && Math.random() < 0.7) {
      const pair = crushPairs[Math.floor(Math.random() * crushPairs.length)];
      const crushFirst = pair[0] === preferredCrush ? pair : [pair[1], pair[0]];
      return { personA: crushFirst[0], personB: crushFirst[1], involvesCrush: true };
    }
    const fallback = otherPairs.length ? otherPairs : allPairs;
    if (!fallback.length) return null;
    const chosen = fallback[Math.floor(Math.random() * fallback.length)];
    // Prefer placing an eligible crush first as personA so romantic options never target a sibling/ineligible character
    const aElig = crushPool.includes(chosen[0]);
    const bElig = crushPool.includes(chosen[1]);
    const ordered = (!aElig && bElig) ? [chosen[1], chosen[0]] : chosen;
    return {
      personA: ordered[0],
      personB: ordered[1],
      involvesCrush: aElig || bElig,
    };
  }

  function buildWalkInVariantLines(idx, tier, nameA, nameB, caller, personA, personB) {
    const variants = [
      {
        bg: 'assets/bg_linnet_hallway.png',
        label: '👀 QUIET CORRIDOR — CAUGHT BY THE LANTERNS!',
        light: [
          { speaker: null, mood: 'surprised', text: `Lantern light spills around the empty corridor bend. You slow your steps—and spot ${nameA} and ${nameB} standing way closer than usual, fingers linked and cheeks bright pink.` },
          { speaker: personA, mood: 'embarrassed', text: `${nameA} jerks back the second your shoe scrapes the stone: “${caller}?! Uh—we were just talking! Seriously!”` },
          { speaker: personB, mood: 'embarrassed', text: `${nameB} hides their face behind their collar, turning crimson: “Great timing, ${caller}…”` },
        ],
        heated: [
          { speaker: null, mood: 'surprised', text: `Around the lantern-lit bend, ${nameA} has one hand braced against the stone wall and the other cupping ${nameB}’s cheek—foreheads pressed together, sharing a hushed, breathless kiss.` },
          { speaker: personA, mood: 'embarrassed', text: `Your footstep echoes and ${nameA} breaks away fast, eyes wide: “${caller}?! Wait—how long have you been standing there?!”` },
          { speaker: personB, mood: 'embarrassed', text: `${nameB}’s hand drops from ${nameA}’s jacket, breathless and flushed: “Oh no… please tell me nobody else saw!”` },
        ],
        high_gear: [
          { speaker: null, mood: 'surprised', text: `Around the shadowed bend, elemental sparks crackle in the air—${nameA} has ${nameB} pinned gently against the stone wall, completely lost in a passionate, glued-together kiss that makes the hallway lanterns flicker!` },
          { speaker: personA, mood: 'embarrassed', text: `They don’t even notice you until you gasp—${nameA} pulls back breathless, hair tousled and eyes wide: “${caller}?! WHOA—uh, I didn’t hear you coming!!”` },
          { speaker: personB, mood: 'embarrassed', text: `${nameB} grips ${nameA}’s sleeve, cheeks burning scarlet: “Seriously, ${caller}?! Knock next time—or turn around!!”` },
        ],
      },
      {
        bg: 'assets/bg_elemental_chamber.png',
        label: '👀 EMPTY ELEMENTAL CHAMBER — AFTER-HOURS SECRET!',
        light: [
          { speaker: null, mood: 'surprised', text: `You push open the heavy Elemental Chamber door looking for your notes—and freeze as ${nameA} gently tucks a stray lock of hair behind ${nameB}’s ear by the water basin.` },
          { speaker: personB, mood: 'embarrassed', text: `${nameB} jumps two feet back with a squeak: “${caller}!! We were just—uh—practicing Power Study!!”` },
          { speaker: personA, mood: 'embarrassed', text: `${nameA} rubs the back of their neck awkwardly: “Yeah… totally normal studying.”` },
        ],
        heated: [
          { speaker: null, mood: 'surprised', text: `The Elemental Chamber looks empty—until you step past the stone pillar and walk straight in on ${nameA} pulling ${nameB} close by the waist for a slow, tender kiss beside the glowing water basin!` },
          { speaker: personA, mood: 'embarrassed', text: `${nameA} freezes mid-kiss, eyes shooting wide open: “${caller}!! We thought everyone left already!”` },
          { speaker: personB, mood: 'embarrassed', text: `${nameB}’s face turns neon pink: “Wait—don’t tell Professor Rockus OR Ylera!!”` },
        ],
        high_gear: [
          { speaker: null, mood: 'surprised', text: `Mist and sparks swirl wildly inside the empty Elemental Chamber—you swing the door open and catch ${nameA} and ${nameB} completely wrapped up in each other on the stone steps, snogging like the rest of Linnet doesn’t exist!` },
          { speaker: personA, mood: 'embarrassed', text: `${nameA} stumbles back half a step, totally breathless and blushing furiously: “${caller}?! Hold on—don’t jump to conclusions!!”` },
          { speaker: personB, mood: 'angry', text: `${nameB} fixes their crooked collar with a flustered glare: “Way to ruin the moment, ${caller}!”` },
        ],
      },
      {
        bg: 'assets/bg_bloom_plaza.png',
        label: '👀 BLOOM PLAZA ARCHWAY — HIDDEN BEHIND THE FOUNTAIN!',
        light: [
          { speaker: null, mood: 'surprised', text: `Ducking behind the flowering Bloom Plaza archway, you stumble right into ${nameA} and ${nameB} sharing a dimpleberry pastry and blushing like crazy.` },
          { speaker: personA, mood: 'embarrassed', text: `${nameA} nearly drops the pastry: “Whoa—${caller}! Didn’t expect to see you back here!”` },
          { speaker: personB, mood: 'embarrassed', text: `${nameB} smiles nervously, edging half a step away: “Hey… nice weather, right?”` },
        ],
        heated: [
          { speaker: null, mood: 'surprised', text: `Behind the ivy-draped fountain archway, soft golden light frames ${nameA} tilting ${nameB}’s chin up for a sweet, lingering kiss right under the petals!` },
          { speaker: personB, mood: 'embarrassed', text: `${nameB} gasps the instant you step through the ivy: “${caller}?! Oh my gosh, how long have you been there?!”` },
          { speaker: personA, mood: 'embarrassed', text: `${nameA}’s ears go bright red: “Okay, uh… busted.”` },
        ],
        high_gear: [
          { speaker: null, mood: 'surprised', text: `Petals whirl in a dizzying spiral behind the fountain archway—${nameA} has both arms locked around ${nameB}, kissing them so intensely neither of them hears your footsteps until you’re three feet away!` },
          { speaker: personA, mood: 'embarrassed', text: `${nameA} finally glances up, eyes widening in shock: “${caller}?! Wait—stop staring like that!”` },
          { speaker: personB, mood: 'embarrassed', text: `${nameB} covers their mouth, cheeks flaming: “I am literally going to evaporate into Mist right now!!”` },
        ],
      },
      {
        bg: 'assets/bg_synergy_gym.png',
        label: '👀 EMPTY SYNERGY GYM — BEHIND THE BLEACHERS!',
        light: [
          { speaker: null, mood: 'surprised', text: `Cutting through the quiet Synergy Gym after practice, you spot ${nameA} and ${nameB} sitting shoulder-to-shoulder on the mats, nervously lacing their fingers together.` },
          { speaker: personA, mood: 'embarrassed', text: `${nameA} yanks their hand back fast: “${caller}?! Hey—practice is over, what are you doing here?!”` },
          { speaker: personB, mood: 'embarrassed', text: `${nameB} clears their throat loudly: “Just stretching!! Totally just stretching!”` },
        ],
        heated: [
          { speaker: null, mood: 'surprised', text: `You peek behind the Synergy Gym bleachers looking for your bag—and catch ${nameA} dipping ${nameB} playfully and stealing a breathless kiss right in the shadows!` },
          { speaker: personA, mood: 'embarrassed', text: `${nameA} almost drops ${nameB} in sheer panic: “WHOA—${caller}!! Don’t sneak up on people like that!!”` },
          { speaker: personB, mood: 'embarrassed', text: `${nameB} scrambles upright blushing fiercely: “You saw NOTHING, okay?!”` },
        ],
        high_gear: [
          { speaker: null, mood: 'surprised', text: `Behind the Synergy bleachers, Coach Semenaia’s mats are empty—except for ${nameA} and ${nameB} practically glued to each other, sharing a wild, breathless make-out session with sparks dancing around their boots!` },
          { speaker: personA, mood: 'embarrassed', text: `${nameA} freezes dead in their tracks when you round the corner: “${caller}?! Uh—this is NOT what it looks like—okay, fine, it’s totally what it looks like!!”` },
          { speaker: personB, mood: 'angry', text: `${nameB} glares flustered: “Seriously, do you have a radar for interrupting us, ${caller}?!”` },
        ],
      },
      {
        bg: 'assets/bg_mansion_hall.png',
        label: '👀 MOONLIT ALCOVE — SECRET RENDEZVOUS!',
        light: [
          { speaker: null, mood: 'surprised', text: `Stepping into the moonlit stairwell alcove, you catch ${nameA} nervously handing ${nameB} a folded note while both of them blush furiously.` },
          { speaker: personB, mood: 'embarrassed', text: `${nameB} stuffs the note into their pocket fast: “${caller}!! It’s just homework!!”` },
          { speaker: personA, mood: 'embarrassed', text: `${nameA} looks anywhere except your eyes: “Yeah… very important homework.”` },
        ],
        heated: [
          { speaker: null, mood: 'surprised', text: `Silver moonlight pours into the quiet alcove where ${nameA} is whispering softly against ${nameB}’s cheek before leaning in for a warm, tender kiss.` },
          { speaker: personA, mood: 'embarrassed', text: `${nameA} turns fast at the creak of the floorboard: “${caller}?! Wait—please don’t say anything!”` },
          { speaker: personB, mood: 'embarrassed', text: `${nameB}’s hands fly to their burning cheeks: “Oh no… we are SO caught!”` },
        ],
        high_gear: [
          { speaker: null, mood: 'surprised', text: `In the dim moonlit alcove, ${nameA} has ${nameB} pulled flush against them, fingers tangled in their hair in a dizzying, movie-level kiss that stops you dead in your tracks!` },
          { speaker: personA, mood: 'embarrassed', text: `${nameA} pulls back a fraction of an inch, eyes wide and pulse visible in their throat: “${caller}?! Wait—don’t walk away yet!!”` },
          { speaker: personB, mood: 'embarrassed', text: `${nameB} hides behind ${nameA}’s shoulder turning scarlet: “Can we please pretend this never happened?!”` },
        ],
      },
      {
        bg: 'assets/bg_lunchroom.png',
        label: '👀 EMPTY LUNCHROOM CORNER — CAUGHT AFTER HOURS!',
        light: [
          { speaker: null, mood: 'surprised', text: `Popping back into the empty lunchroom for your water bottle, you spot ${nameA} and ${nameB} sitting way too close at the corner booth, laughing softly and holding hands across the table.` },
          { speaker: personA, mood: 'embarrassed', text: `${nameA} jumps up knocking their chair back: “${caller}?! We were just grabbing leftover muffins!”` },
          { speaker: personB, mood: 'embarrassed', text: `${nameB} tries to look casual and fails completely: “Hi ${caller}!! Want a muffin?!”` },
        ],
        heated: [
          { speaker: null, mood: 'surprised', text: `The lunchroom is totally deserted—except for the back booth, where ${nameA} leans right across the table to steal a sweet, breathless kiss from ${nameB}!` },
          { speaker: personB, mood: 'embarrassed', text: `${nameB} spots you over ${nameA}’s shoulder and gasps loudly: “${nameA}—${caller} IS RIGHT THERE!!”` },
          { speaker: personA, mood: 'embarrassed', text: `${nameA} spins around red as a dimpleberry: “Uh… hey ${caller}!”` },
        ],
        high_gear: [
          { speaker: null, mood: 'surprised', text: `Back in the dim, empty lunchroom, ${nameA} and ${nameB} are completely glued together in the corner booth—snogging with zero awareness of the world until your boot scrapes the tile!` },
          { speaker: personA, mood: 'embarrassed', text: `${nameA} springs back knocking a tray onto the floor with a loud CLANG: “${caller}!! I swear—wait, let me explain!!”` },
          { speaker: personB, mood: 'angry', text: `${nameB}’s face is glowing bright red: “Excuse you, ${caller}—ever heard of privacy?!”` },
        ],
      },
    ];
    const v = variants[idx % variants.length];
    return {
      bg: v.bg,
      label: v.label,
      lines: v[tier] || v.heated,
    };
  }

  function buildWalkInNodes({ povId, caller, personA, personB, nextNodeId, bg, locationLabel, returnToStory }) {
    const cA = window.CHARACTERS[personA];
    const cB = window.CHARACTERS[personB];
    const nameA = cA ? cA.name.split(' ')[0] : personA;
    const nameB = cB ? cB.name.split(' ')[0] : personB;
    const currentPartner = window.NatureGame && window.NatureGame.getDatingTarget ? window.NatureGame.getDatingTarget(povId) : null;
    const isPartnerCaught = Boolean(currentPartner && (personA === currentPartner || personB === currentPartner));
    const partnerId = isPartnerCaught ? currentPartner : personA;
    const otherId = isPartnerCaught ? (personA === currentPartner ? personB : personA) : personB;
    const pName = (window.CHARACTERS[partnerId] && window.CHARACTERS[partnerId].name.split(' ')[0]) || partnerId;
    const oName = (window.CHARACTERS[otherId] && window.CHARACTERS[otherId].name.split(' ')[0]) || otherId;

    const stage = [
      { id: povId, x: 20, y: 2, scale: 0.9, pose: 'stand', z: 8 },
      { id: partnerId, x: 56, y: 2, scale: 0.92, pose: 'stand', z: 7 },
      { id: otherId, x: 76, y: 2, scale: 0.92, pose: 'stand', z: 6 },
    ];

    const endActionChoice = returnToStory
      ? { label: '▶ Return to Story', action: 'return_from_date' }
      : { label: '▶ Head back to the Dance Floor for the Slow Dance', next: nextNodeId };

    // BIG BETRAYAL WALK-OUT SCENE when you catch YOUR OWN boyfriend/girlfriend with someone else!
    if (isPartnerCaught) {
      const comfortPool = ['ylera', 'birkz', 'torrence', 'weliem', 'lea'].filter(
        (id) => id !== povId && id !== partnerId && id !== otherId && window.CHARACTERS[id]
      );
      const comforterId = comfortPool[0] || 'ylera';
      const comforterName = (window.CHARACTERS[comforterId] && window.CHARACTERS[comforterId].name.split(' ')[0]) || 'Ylera';

      return {
        walkin_start: {
          chapter: 6,
          pov: povId,
          noKissChoice: true,
          bg: bg || 'assets/bg_linnet_hallway.png',
          locationLabel: `💔 BETRAYAL — YOU CAUGHT ${pName.toUpperCase()} WITH ${oName.toUpperCase()}!`,
          fx: 'rain',
          mood: 'angry',
          shake: true,
          sfx: 'click',
          stage,
          lines: [
            { speaker: null, mood: 'surprised', text: `You round the quiet lantern-lit corner—and your heart drops straight through the floor.` },
            { speaker: null, mood: 'angry', text: `Your own partner, ${pName}, is standing inches from ${oName}—fingers intertwined, leaning in for a secret kiss right behind your back!` },
            { speaker: partnerId, mood: 'embarrassed', text: `${caller}?! W-WAIT!! STOP—PLEASE, IT’S NOT WHAT IT LOOKS LIKE!!` },
            { speaker: otherId, mood: 'surprised', text: `Uh—${pName}?! You didn’t tell me ${caller} was right here!!` },
          ],
          choices: [
            {
              label: `💔 BREAK UP & STORM OUT HATING ${pName.toUpperCase()}!`,
              major: true,
              mood: 'angry',
              action: 'walkin_partner_walkout',
              partnerId,
              otherId,
              next: 'walkin_walkout_climax',
            },
            {
              label: `😠 Demand an explanation right here before you decide!`,
              mood: 'angry',
              next: 'walkin_demand_explain',
            },
          ],
        },
        walkin_demand_explain: {
          chapter: 6,
          pov: povId,
          noKissChoice: true,
          bg: bg || 'assets/bg_linnet_hallway.png',
          locationLabel: `😠 CONFRONTING ${pName.toUpperCase()}`,
          fx: 'wind',
          mood: 'angry',
          shake: true,
          stage,
          lines: [
            { speaker: partnerId, mood: 'sad', text: `${caller}, please listen—I messed up! I don’t know what I was thinking, I swear I still care about you!` },
            { speaker: otherId, mood: 'angry', text: `Oh, really, ${pName}?! Because two seconds ago you were looking at ME like you forgot ${caller} even existed!` },
            { speaker: null, mood: 'angry', text: `Your hands tremble with fury as ${pName} reaches toward you desperately—every single excuse feels like a slap in the face.` },
          ],
          choices: [
            {
              label: `💔 “WE ARE DONE! I hate you, ${pName}!” (Storm out hating him!)`,
              major: true,
              mood: 'angry',
              action: 'walkin_partner_walkout',
              partnerId,
              otherId,
              next: 'walkin_walkout_climax',
            },
            {
              label: `Glare coldly: “One last chance, ${pName}—and ${oName}, stay away from us.”`,
              mood: 'disappointed',
              love: { [partnerId]: -12, [otherId]: -15 },
              boyLove: { [partnerId]: -8, [otherId]: -15 },
              setRel: { [otherId]: 'enemy' },
              next: 'walkin_icy_chance',
            },
          ],
        },
        walkin_icy_chance: {
          chapter: 6,
          pov: povId,
          noKissChoice: true,
          bg: bg || 'assets/bg_linnet_hallway.png',
          locationLabel: '❄️ ON THIN ICE',
          fx: 'rain',
          mood: 'disappointed',
          stage,
          lines: [
            { speaker: otherId, mood: 'angry', text: `Fine!! Keep each other—I’m out of here!` },
            { speaker: partnerId, mood: 'sad', text: `${caller}… thank you. I swear I’ll make this up to you somehow.` },
          ],
          choices: [endActionChoice],
        },
        walkin_walkout_climax: {
          chapter: 6,
          pov: povId,
          noKissChoice: true,
          bg: bg || 'assets/bg_linnet_hallway.png',
          locationLabel: `💔 WALKING OUT — DONE WITH ${pName.toUpperCase()} FOREVER!`,
          fx: 'wind',
          mood: 'angry',
          shake: true,
          stage,
          lines: [
            { speaker: null, mood: 'angry', text: `Your Natural power flares wildly around you—sparks of pure fury lighting up the whole corridor as nearby students freeze and stare!` },
            { speaker: povId, mood: 'angry', text: `Save your breath, ${pName}! We are OVER! Don’t ever call my Crystal Bird, don’t ever talk to me again—and ${oName}, you’re officially my enemy!` },
            { speaker: partnerId, mood: 'sad', text: `${caller}—WAIT!! PLEASE DON’T WALK OUT LIKE THIS!!` },
            { speaker: null, mood: 'angry', text: `${pName} reaches for your wrist, eyes wide with panic—you yank your arm away, spin on your heel, and shove straight through the double doors into the cool night air, hating him with every beat of your heart!` },
          ],
          next: 'walkin_walkout_aftermath',
        },
        walkin_walkout_aftermath: {
          chapter: 6,
          pov: povId,
          noKissChoice: true,
          bg: 'assets/bg_bloom_plaza.png',
          locationLabel: '🌙 OUTSIDE IN THE NIGHT AIR — AFTER THE WALK-OUT',
          fx: 'rain',
          mood: 'sad',
          stage: [
            { id: povId, x: 35, y: 2, scale: 0.94, pose: 'stand', z: 8 },
            { id: comforterId, x: 67, y: 2, scale: 0.94, pose: 'stand', z: 7 },
          ],
          lines: [
            { speaker: null, mood: 'sad', text: `Out under the quiet night sky, you finally stop and catch your breath—your heart still pounding from the betrayal.` },
            { speaker: comforterId, mood: 'surprised', text: `${caller}!! Wait up! I saw you storm out—what on earth did ${pName} do?!` },
            { speaker: null, mood: 'angry', text: `When you tell ${comforterName} what you walked in on, their jaw drops in total outrage!` },
            { speaker: comforterId, mood: 'angry', text: `HE DID WHAT?! Oh, ${pName} is SO dead to me! You deserve a million times better than that, ${caller}!` },
          ],
          choices: [
            {
              label: `😠 “I never want to see ${pName}’s face again. I officially HATE him.”`,
              mood: 'angry',
              confidence: 5,
              love: { [comforterId]: 8 },
              boyLove: { [comforterId]: 8 },
              next: returnToStory ? undefined : nextNodeId,
              action: returnToStory ? 'return_from_date' : undefined,
            },
            {
              label: `♥ Lean on ${comforterName}’s shoulder: “Thanks for coming after me… I’m done with him.”`,
              mood: 'sad',
              love: { [comforterId]: 10 },
              boyLove: { [comforterId]: 10 },
              next: returnToStory ? undefined : nextNodeId,
              action: returnToStory ? 'return_from_date' : undefined,
            },
          ],
        },
      };
    }

    // Compute romantic intensity tier strictly bounded by Romance Level (no snogging when romance is low!)
    const romLvl = (window.NatureGame && window.NatureGame.getRomanceLevel) ? window.NatureGame.getRomanceLevel() : 5;
    const pairScore = (window.NatureGame && window.NatureGame.getPairScore)
      ? window.NatureGame.getPairScore(personA, personB)
      : 30;
    const effectivePairScore = pairScore + (romLvl - 5) * 3;
    let tier = 'light';
    if (romLvl >= 8 && effectivePairScore >= 52) {
      tier = 'high_gear';
    } else if (romLvl >= 6 && effectivePairScore >= 30) {
      tier = 'heated';
    }

    // Pick a non-repeating walk-in dialogue variant!
    let vIdx = Math.floor(Math.random() * 6);
    if (vIdx === _lastWalkInVariant) vIdx = (vIdx + 1) % 6;
    _lastWalkInVariant = vIdx;
    const variant = buildWalkInVariantLines(vIdx, tier, nameA, nameB, caller, personA, personB);
    const chosenBg = variant.bg || bg || 'assets/bg_linnet_hallway.png';
    const chosenLabel = locationLabel && !locationLabel.includes('YOU WALKED IN ON THEM') ? locationLabel : variant.label;

    // Check if either personA or personB is CHEATING on someone else!
    let cheaterId = null;
    let affairId = null;
    let victimInfo = null;
    if (window.NatureGame && window.NatureGame.getPartnerOf) {
      const pOfA = window.NatureGame.getPartnerOf(personA);
      const pOfB = window.NatureGame.getPartnerOf(personB);
      if (pOfA && pOfA.id !== povId && pOfA.id !== personB) {
        cheaterId = personA;
        affairId = personB;
        victimInfo = pOfA;
      } else if (pOfB && pOfB.id !== povId && pOfB.id !== personA) {
        cheaterId = personB;
        affairId = personA;
        victimInfo = pOfB;
      }
    }
    const cheaterName = cheaterId && window.CHARACTERS[cheaterId] ? window.CHARACTERS[cheaterId].name.split(' ')[0] : nameA;
    const affairName = affairId && window.CHARACTERS[affairId] ? window.CHARACTERS[affairId].name.split(' ')[0] : nameB;
    const victimName = victimInfo ? (victimInfo.shortName || victimInfo.name || victimInfo.id) : null;

    const introLines = [...variant.lines];
    if (victimInfo) {
      introLines.push({
        speaker: null,
        mood: 'surprised',
        text: `WAIT A SECOND—isn’t ${cheaterName} supposed to be dating ${victimName}?! They’re literally cheating right behind ${victimName}’s back!`,
      });
    }

    const walkChoices = [];
    if (victimInfo) {
      walkChoices.push({
        label: `📢 Go straight to ${victimName} and TELL THEM ${cheaterName} is cheating with ${affairName}!`,
        major: true,
        mood: 'angry',
        action: 'walkin_tell_victim',
        cheaterId,
        affairId,
        victimId: victimInfo.id,
        victimName,
        next: 'walkin_told_victim',
      });
    }
    const canRomanceA = getEligibleDates(povId).includes(personA);
    if (tier === 'high_gear' && canRomanceA) {
      walkChoices.push({
        label: `🔥 KICK INTO HIGH GEAR: March straight in, grab ${nameA}’s collar, and kiss ${nameA} right in front of ${nameB}!`,
        major: true,
        mood: 'in_love',
        isKiss: true,
        markKissTarget: personA,
        love: { [personA]: 14, [personB]: -12 },
        boyLove: { [personA]: 14, [personB]: -12 },
        setRel: { [personB]: 'enemy' },
        setBoyRel: { [personB]: 'enemy' },
        pairDelta: { a: personA, b: personB, delta: -16 },
        next: 'walkin_high_gear',
      });
    }
    if (canRomanceA) {
      walkChoices.push({
        label: `⚔️♥ ROMANTIC BATTLE: Fight ${nameB} for ${nameA}! (HARD — you can LOSE!)`,
        major: true,
        mood: 'in_love',
        setFlags: { walkinBattlePts: 0 },
        love: { [personA]: 2, [personB]: -6 },
        boyLove: { [personA]: 0, [personB]: -8 },
        setRel: { [personB]: 'enemy' },
        setBoyRel: { [personB]: 'enemy' },
        next: 'walkin_battle_r1',
      });
    }
    walkChoices.push(
      {
        label: `💔 Confront ${nameA} right there: “Seriously?! Right in front of me?!”`,
        major: !victimInfo && (!canRomanceA || tier !== 'high_gear'),
        mood: 'angry',
        love: { [personA]: -6, [personB]: -8 },
        boyLove: { [personA]: -4, [personB]: -8 },
        setRel: { [personB]: 'enemy' },
        setBoyRel: { [personB]: 'wary' },
        pairDelta: { a: personA, b: personB, delta: -10 },
        next: 'walkin_confront',
      },
      {
        label: `😂 Laugh loudly: “OOPS!! Wrong hallway—pretend I’m invisible!!”`,
        mood: 'happy',
        love: { [personA]: 2, [personB]: 4 },
        boyLove: { [personA]: 3, [personB]: 4 },
        pairDelta: { a: personA, b: personB, delta: 12 },
        next: 'walkin_laugh',
      },
      {
        label: `👀 Back away quietly into the shadows—now you know their secret…`,
        mood: 'nervous',
        confidence: 4,
        pairDelta: { a: personA, b: personB, delta: 14 },
        next: 'walkin_secret',
      }
    );
    if (canRomanceA) {
      walkChoices.push({
        label: `♥ Step forward boldly: “Actually ${nameA}, I came looking for YOU.”`,
        mood: 'in_love',
        love: { [personA]: 8, [personB]: -6 },
        boyLove: { [personA]: 10, [personB]: -6 },
        pairDelta: { a: personA, b: personB, delta: -12 },
        next: 'walkin_steal',
      });
    }

    return {
      walkin_start: {
        chapter: 6,
        pov: povId,
        noKissChoice: true,
        bg: chosenBg,
        locationLabel: tier === 'high_gear' ? `🔥 HIGH GEAR — ${chosenLabel}` : chosenLabel,
        fx: tier === 'high_gear' ? 'wind' : 'sparkle',
        mood: 'surprised',
        sfx: 'chime',
        stage,
        lines: introLines,
        choices: walkChoices,
      },
      walkin_battle_r1: {
        chapter: 6,
        pov: povId,
        noKissChoice: true,
        shuffleChoices: true,
        bg: chosenBg,
        locationLabel: `⚔️♥ ROMANTIC RIVALRY BATTLE — ROUND 1 (CHOOSE CAREFULLY!)`,
        fx: 'wind',
        sfx: 'chime',
        mood: 'in_love',
        stage,
        lines: [
          { speaker: null, mood: 'angry', text: `You step straight into the spotlight beside ${nameA}—and ${nameB} instantly steps up on his other side, glaring pure venom straight through you!` },
          { speaker: personB, mood: 'angry', text: `${nameB} snaps icy-cold at YOU: “Excuse me, ${caller}?! Back off—nobody invited you here!” Then ${nameB} instantly whips around, batting their eyelashes sweetly at ${nameA}: “Tell them, ${nameA}… you were having WAY more fun with me, right? ♥”` },
          { speaker: personA, mood: 'embarrassed', text: `${nameA} blinks between the two of you, genuinely torn—one wrong move here and he’s going to side with ${nameB}!` },
        ],
        choices: [
          {
            label: `✨ Softly lace your fingers through ${nameA}’s with a warm, breathtaking smile (“Nobody else here even compares to you…”) + one effortless, icy glance at ${nameB}: “Aw, you’re trying so hard.”`,
            mood: 'in_love',
            addFlags: { walkinBattlePts: 3 },
            next: 'walkin_battle_r2',
          },
          {
            label: `♥ Rest your hand on ${nameA}’s chest (“You make my heart race, ${nameA}…”) + toss a sharp look at ${nameB}: “Step aside, you’re ruining the view.”`,
            mood: 'in_love',
            addFlags: { walkinBattlePts: 1 },
            next: 'walkin_battle_r2',
          },
          {
            label: `💋 Grab ${nameA}’s collar aggressively and force a sudden kiss right in front of ${nameB}: “Watch and cry, ${nameB}!”`,
            mood: 'angry',
            addFlags: { walkinBattlePts: -1 },
            next: 'walkin_battle_r2',
          },
          {
            label: `💢 Snap nastily at ${nameB} (“Get lost, loser—nobody likes you!”) before even looking at ${nameA}!`,
            mood: 'angry',
            addFlags: { walkinBattlePts: -2 },
            next: 'walkin_battle_r2',
          },
        ],
      },
      walkin_battle_r2: {
        chapter: 6,
        pov: povId,
        noKissChoice: true,
        shuffleChoices: true,
        bg: chosenBg,
        locationLabel: `⚔️♥ ROMANTIC RIVALRY BATTLE — FINAL ROUND!`,
        fx: 'sparkle',
        sfx: 'rumble',
        shake: true,
        mood: 'in_love',
        stage,
        lines: [
          { speaker: personB, mood: 'angry', text: `${nameB}’s face burns scarlet at YOU: “Ugh, stop acting so fake, ${caller}!”` },
          { speaker: personB, mood: 'in_love', text: `In the very next breath, ${nameB} melts into pure sugar, gripping ${nameA}’s sleeve: “${nameA}, sweetheart, look at how mean ${caller} is being—come with ME instead! You know I adore you! ♥”` },
          { speaker: personA, mood: 'nervous', text: `${nameA} looks straight at YOU—this final move decides whether ${nameA} chooses YOU or walks away with ${nameB}!` },
        ],
        choices: [
          {
            label: `♥ Tilt ${nameA}’s chin gently toward yours, whispering softly (“You know I’d never have to put on an act for you, ${nameA}…”) while giving ${nameB} a cool, unbothered smirk.`,
            mood: 'in_love',
            action: 'resolve_walkin_battle',
            battleBonus: 3,
            personA,
            personB,
            winNode: 'walkin_battle_win',
            loseNode: 'walkin_battle_lose',
          },
          {
            label: `❄️ Flash a dreamy smile at ${nameA} (“I don’t need to beg like ${nameB} is…”) and shoot ${nameB} a freezing glare.`,
            mood: 'happy',
            action: 'resolve_walkin_battle',
            battleBonus: 1,
            personA,
            personB,
            winNode: 'walkin_battle_classy_win',
            loseNode: 'walkin_battle_lose',
          },
          {
            label: `🔥 Demand hotly: “Pick me RIGHT NOW, ${nameA}—or I’m walking out!”`,
            mood: 'angry',
            action: 'resolve_walkin_battle',
            battleBonus: -1,
            personA,
            personB,
            winNode: 'walkin_battle_win',
            loseNode: 'walkin_battle_lose',
          },
          {
            label: `💢 Shove ${nameB}’s hand off ${nameA}’s sleeve: “Keep your paws off him, ${nameB}!”`,
            mood: 'angry',
            action: 'resolve_walkin_battle',
            battleBonus: -2,
            personA,
            personB,
            winNode: 'walkin_battle_win',
            loseNode: 'walkin_battle_lose',
          },
        ],
      },
      walkin_battle_win: {
        chapter: 6,
        pov: povId,
        noKissChoice: true,
        bg: chosenBg,
        locationLabel: `🏆♥ HARD-FOUGHT VICTORY — ${nameA.toUpperCase()} CHOSE YOU!`,
        fx: 'sparkle',
        sfx: 'fanfare',
        mood: 'in_love',
        stage,
        lines: [
          { speaker: null, mood: 'in_love', text: `For half a heartbeat, nobody breathes. Then ${nameA}’s fingers slide gently beneath your chin, tilting your face up as his thumb brushes the warm curve of your cheek—his breath catches warm against your lips before he leans in, pulling your waist flush against his chest as if the corridor and everyone in it just dissolved.` },
          { speaker: personA, mood: 'in_love', text: `When he finally pulls back an inch, his forehead stays resting against yours, his pulse hammering under your palm and a dizzy, crooked smile tugging at his mouth: “Sorry, ${nameB}… it isn’t even close. I’m going with ${caller}.”` },
          { speaker: personB, mood: 'angry', text: `Beside you, ${nameB}’s hand drops from ${nameA}’s empty sleeve, knuckles whitening at their sides as hot color floods up their neck: “Unbelievable… you are SO my enemy now, ${caller}!”` },
        ],
        choices: [endActionChoice],
      },
      walkin_battle_classy_win: {
        chapter: 6,
        pov: povId,
        noKissChoice: true,
        bg: chosenBg,
        locationLabel: `🏆❄️ ICE-QUEEN VICTORY — ${nameA.toUpperCase()} TAKES YOUR HAND!`,
        fx: 'sparkle',
        sfx: 'fanfare',
        mood: 'happy',
        stage,
        lines: [
          { speaker: null, mood: 'happy', text: `You don’t raise your voice or twitch a muscle—just hold ${nameA}’s eyes with a slow, knowing smile while ${nameB}’s mouth opens and closes without a single comeback. A quiet laugh breaks out of ${nameA}’s chest, his shoulders finally loosening.` },
          { speaker: personA, mood: 'in_love', text: `He slips his arm smoothly out of ${nameB}’s grip, steps straight to your side, and threads his warm fingers through yours—thumb tracing lightly over your knuckles: “Okay, yeah… I definitely like your style better, ${caller}. Come walk with me.”` },
          { speaker: personB, mood: 'angry', text: `${nameB}’s jaw clenches hard, ears burning bright crimson as they spin on their heel down the stone corridor: “You haven’t seen the last of me, ${caller}!”` },
        ],
        choices: [endActionChoice],
      },
      walkin_battle_lose: {
        chapter: 6,
        pov: povId,
        noKissChoice: true,
        bg: chosenBg,
        locationLabel: `💔 BATTLE LOST — ${nameA.toUpperCase()} CHOSE ${nameB.toUpperCase()}!!`,
        fx: 'rain',
        sfx: 'rumble',
        shake: true,
        mood: 'sad',
        stage,
        lines: [
          { speaker: null, mood: 'surprised', text: `The warmth drains out of ${nameA}’s eyes in a single beat. His fingers slip slowly away from yours, and he takes a deliberate half-step back—right into ${nameB}’s space, resting his arm lightly across ${nameB}’s shoulders.` },
          { speaker: personA, mood: 'disappointed', text: `${nameA} rubs the back of his neck, unable to meet your gaze for more than a second: “Whoa—sorry, ${caller}, that was way too much. I’m actually staying with ${nameB}.”` },
          { speaker: personB, mood: 'happy', text: `${nameB} leans their cheek softly against ${nameA}’s shoulder, lacing their fingers through his and throwing one slow, syrupy smirk back over their shoulder at you: “Aww, nice try, ${caller}. Come on, ${nameA}—let’s go somewhere quieter. ♥”` },
          { speaker: null, mood: 'sad', text: `Their footsteps and quiet laughter fade around the corner, leaving your palms cold and the empty stone hallway feeling twice as wide. (-12 Confidence, ${nameA} & ${nameB} grew much closer!)` },
        ],
        choices: [endActionChoice],
      },
      walkin_high_gear: {
        chapter: 6,
        pov: povId,
        noKissChoice: true,
        bg: chosenBg,
        locationLabel: `🔥 HIGH GEAR — JAW-DROPPING POWER MOVE!`,
        fx: 'wind',
        sfx: 'fanfare',
        shake: true,
        mood: 'in_love',
        stage,
        lines: [
          { speaker: null, mood: 'in_love', text: `Your boots click sharply across the stone as you close the distance in three strides. Your fingers catch the front of ${nameA}’s collar, tugging him cleanly out of ${nameB}’s reach until his chest brushes yours—his breath hitches hot against your cheek before your lips meet, his hands flying instinctively to your waist to pull you even closer.` },
          { speaker: personA, mood: 'in_love', text: `When you finally break apart, ${nameA} blinks slowly, pupils wide in the lantern glow and his voice dropping to a stunned whisper: “Whoa… ${caller}. Okay—yeah, I’m completely yours.”` },
          { speaker: personB, mood: 'angry', text: `Three feet away, ${nameB} stands frozen with fists clenched and sparks snapping off their fingertips: “ARE YOU KIDDING ME, ${caller.toUpperCase()}?! I officially HATE you!!”` },
        ],
        choices: [endActionChoice],
      },
      walkin_told_victim: {
        chapter: 6,
        pov: povId,
        noKissChoice: true,
        bg: 'assets/bg_bloom_plaza.png',
        locationLabel: `📢 EXPOSED! YOU TOLD ${String(victimName || 'THEIR PARTNER').toUpperCase()}!`,
        fx: 'rain',
        sfx: 'rumble',
        shake: true,
        mood: 'surprised',
        stage: victimInfo && window.CHARACTERS[victimInfo.id] ? [
          { id: povId, x: 24, y: 2, scale: 0.91, pose: 'stand', z: 8 },
          { id: victimInfo.id, x: 54, y: 2, scale: 0.94, pose: 'stand', z: 7 },
          { id: cheaterId, x: 80, y: 2, scale: 0.92, pose: 'stand', z: 6 },
        ] : stage,
        lines: [
          { speaker: null, mood: 'surprised', text: `You hurry straight to ${victimName} and tell them everything you just walked in on—${cheaterName} and ${affairName} sneaking around behind their back!` },
          { speaker: victimInfo && window.CHARACTERS[victimInfo.id] ? victimInfo.id : null, mood: 'angry', text: `${victimName} goes pale, then turns blazing furious: “THEY DID WHAT?! Thank you for being honest with me, ${caller}—I’m ending this RIGHT NOW!”` },
          { speaker: null, mood: 'angry', text: `Moments later, ${victimName} confronts ${cheaterName} in front of the whole courtyard, breaks up with them on the spot, and marks ${affairName} as their ENEMY! ${cheaterName} shoots you a bitter glare for exposing them—while ${victimName} squeezes your hand gratefully.` },
        ],
        choices: [endActionChoice],
      },
      walkin_confront: {
        chapter: 6,
        pov: povId,
        noKissChoice: true,
        bg: chosenBg,
        locationLabel: '💔 CAUGHT RED-HANDED!',
        fx: 'wind',
        mood: 'angry',
        stage,
        lines: [
          { speaker: personB, mood: 'angry', text: `Excuse me, ${caller}?! Mind your own business—${nameA} and I were having a private moment!` },
          { speaker: personA, mood: 'sad', text: `${caller}, please—wait! Don’t walk away like that, let me explain!!` },
          { speaker: null, mood: 'angry', text: `Sparks practically fly in the hallway as ${nameB} glares daggers at you—and ${nameA} looks completely torn and guilty!` },
        ],
        choices: [endActionChoice],
      },
      walkin_laugh: {
        chapter: 6,
        pov: povId,
        noKissChoice: true,
        bg: bg || 'assets/bg_linnet_hallway.png',
        locationLabel: '😂 AWKWARD WALK-IN!',
        fx: 'sparkle',
        mood: 'happy',
        stage,
        lines: [
          { speaker: null, mood: 'happy', text: `Both ${nameA} and ${nameB} jump two feet apart, turning bright crimson from head to toe!` },
          { speaker: personA, mood: 'embarrassed', text: `${caller}!! Please don’t tell Ylera—the whole school will know in five seconds!!` },
          { speaker: personB, mood: 'embarrassed', text: `I am literally going to melt into the floor right now!!` },
        ],
        choices: [endActionChoice],
      },
      walkin_secret: {
        chapter: 6,
        pov: povId,
        noKissChoice: true,
        bg: bg || 'assets/bg_linnet_hallway.png',
        locationLabel: '👀 SECRET KEPT',
        fx: 'sparkle',
        mood: 'nervous',
        stage,
        lines: [
          { speaker: null, mood: 'nervous', text: `You slip quietly back around the corner before they can say another word—your heart pounding with the secret you just uncovered.` },
          { speaker: null, mood: 'happy', text: `Linnet Academy really is full of hidden crushes…` },
        ],
        choices: [endActionChoice],
      },
      walkin_steal: {
        chapter: 6,
        pov: povId,
        noKissChoice: true,
        bg: bg || 'assets/bg_linnet_hallway.png',
        locationLabel: '♥ BOLD INTERRUPTION!',
        fx: 'sparkle',
        mood: 'in_love',
        stage,
        lines: [
          { speaker: null, mood: 'in_love', text: `${nameA}’s eyes light up immediately—they step straight away from ${nameB} and walk right to your side!` },
          { speaker: personA, mood: 'in_love', text: `Seriously?! Sorry, ${nameB}—I’ve gotta go with ${caller}!` },
          { speaker: personB, mood: 'angry', text: `UNBELIEVABLE!! Did you seriously just steal ${nameA} right in front of me, ${caller}?!` },
        ],
        choices: [endActionChoice],
      },
    };
  }

  // ==========================================================================
  // SCENARIO B (VICE VERSA): YOUR PARTNER CATCHES YOU & STORMS OUT HATING YOU!
  // ==========================================================================
  function launchPartnerWalksOutOnYou(partnerId, otherId) {
    if (!window.NatureGame || !window.STORY_CH1) return false;
    ensureMysteryBoysRegistered();
    const povId = window.NatureGame.getActivePovId ? window.NatureGame.getActivePovId() : 'lea';
    const povChar = window.CHARACTERS[povId] || window.CHARACTERS.lea;
    const pChar = window.CHARACTERS[partnerId];
    const oChar = window.CHARACTERS[otherId];
    if (!pChar) return false;
    const caller = povChar ? povChar.name.split(' ')[0] : 'Lea';
    const pName = pChar.name.split(' ')[0];
    const oName = oChar ? oChar.name.split(' ')[0] : (otherId || 'them');

    const existingRet = window.NatureGame.getSavedDateReturnNode ? window.NatureGame.getSavedDateReturnNode() : null;
    const curId = window.NatureGame.getCurrentNodeId ? window.NatureGame.getCurrentNodeId() : 'start';
    if (!existingRet && curId && !curId.startsWith('crush_date_') && !curId.startsWith('rom_scene_') && !curId.startsWith('dance_') && !curId.startsWith('walkin_')) {
      if (window.NatureGame.saveDateReturnNode) window.NatureGame.saveDateReturnNode(curId);
    }

    const stage = [
      { id: povId, x: 24, y: 2, scale: 0.91, pose: 'stand', z: 8 },
      ...(oChar ? [{ id: otherId, x: 52, y: 2, scale: 0.92, pose: 'stand', z: 7 }] : []),
      { id: partnerId, x: 78, y: 2, scale: 0.94, pose: 'stand', z: 7 },
    ];

    Object.assign(window.STORY_CH1, {
      walkin_caught_you_start: {
        chapter: 6,
        pov: povId,
        noKissChoice: true,
        bg: 'assets/bg_linnet_hallway.png',
        locationLabel: `💔 BUSTED! ${pName.toUpperCase()} CAUGHT YOU WITH ${oName.toUpperCase()}!`,
        fx: 'wind',
        mood: 'embarrassed',
        shake: true,
        sfx: 'click',
        stage,
        lines: [
          { speaker: null, mood: 'surprised', text: `Footsteps stop dead behind you—you spin around and your stomach drops. ${pName} is standing right there, staring straight at you and ${oName} in total, shattered disbelief!` },
          { speaker: partnerId, mood: 'angry', text: `ARE YOU KIDDING ME, ${caller.toUpperCase()}?! We are DATING—and I catch you being romantic with ${oName} right behind my back?!` },
          { speaker: null, mood: 'angry', text: `${pName}’s Natural power crackles furiously around them as students in the hallway freeze and gasp!` },
          { speaker: partnerId, mood: 'angry', text: `Save every single excuse! We are DONE! Don’t ever speak to me again—and ${oName}, you’re officially my ENEMY!` },
          { speaker: null, mood: 'sad', text: `With a final, burning glare full of heartbreak and hate, ${pName} turns on their heel and storms straight out the double doors!` },
        ],
        choices: [
          {
            label: `😢 Chase after ${pName}: “WAIT—PLEASE! I’m so sorry, don’t hate me!”`,
            mood: 'sad',
            love: { [partnerId]: 2 },
            next: 'walkin_caught_you_chase',
          },
          {
            label: `♥ Stay right beside ${oName}: “It’s over anyway—I wanted to be with you.”`,
            mood: 'in_love',
            love: { [otherId]: 8 },
            boyLove: { [otherId]: 8 },
            next: 'walkin_caught_you_stay',
          },
          {
            label: `Stand frozen in stunned silence as the hallway erupts in whispers`,
            mood: 'embarrassed',
            action: 'return_from_date',
          },
        ],
      },
      walkin_caught_you_chase: {
        chapter: 6,
        pov: povId,
        noKissChoice: true,
        bg: 'assets/bg_bloom_plaza.png',
        locationLabel: `💔 ${pName.toUpperCase()} WALKS OUT HATING YOU`,
        fx: 'rain',
        mood: 'sad',
        stage: [
          { id: povId, x: 34, y: 2, scale: 0.93, pose: 'stand', z: 8 },
          { id: partnerId, x: 70, y: 2, scale: 0.94, pose: 'stand', z: 7 },
        ],
        lines: [
          { speaker: partnerId, mood: 'angry', text: `Don’t follow me, ${caller}! You made your choice—now live with it!` },
          { speaker: null, mood: 'sad', text: `${pName} pulls away and disappears into the rain, leaving you standing alone with your heart pounding.` },
        ],
        choices: [{ label: '▶ Return to Story', action: 'return_from_date' }],
      },
      walkin_caught_you_stay: {
        chapter: 6,
        pov: povId,
        noKissChoice: true,
        bg: 'assets/bg_linnet_hallway.png',
        locationLabel: '💔 AFTER THE EXPLOSIVE BREAKUP',
        fx: 'sparkle',
        mood: 'nervous',
        stage: [
          { id: povId, x: 35, y: 2, scale: 0.93, pose: 'stand', z: 8 },
          ...(oChar ? [{ id: otherId, x: 67, y: 2, scale: 0.94, pose: 'stand', z: 7 }] : []),
        ],
        lines: [
          { speaker: oChar ? otherId : null, mood: 'surprised', text: `Whoa… ${pName} is NEVER going to forgive either of us. Are you sure you’re okay, ${caller}?` },
          { speaker: null, mood: 'nervous', text: `Whispers ripple down the entire Linnet hallway—everyone just witnessed the biggest breakup of the semester.` },
        ],
        choices: [{ label: '▶ Return to Story', action: 'return_from_date' }],
      },
    });
    window.NatureGame.goToNode('walkin_caught_you_start');
    return true;
  }

  // ==========================================================================
  // SCENARIO C: OTHER COUPLES' WALK-OUT DRAMA HAPPENING AROUND YOU (MAYBE INVOLVING YOU!)
  // ==========================================================================
  function launchOtherCoupleDrama(povId, caller) {
    const scenarios = [
      {
        gfId: 'ylera',
        boyId: 'birkz',
        otherId: 'iezen',
        involvesPlayer: false,
        intro: [
          { speaker: null, mood: 'surprised', text: `CRASH! Down the Linnet hallway, a floating stack of books slams to the floor as Ylera catches Birkz laughing way too close with Iezen!` },
          { speaker: 'ylera', mood: 'angry', text: `EXCUSE ME, BIRKZ?! We were supposed to meet after class—and you’re flirting with IEZEN?!` },
          { speaker: 'birkz', mood: 'embarrassed', text: `Y-Ylera, wait! It’s not what it looks like—she just tripped and I caught her with Gravity!` },
          { speaker: 'ylera', mood: 'angry', text: `SAVE IT!! We are OVER! And Iezen, don’t even look at me—you’re my enemy now!!` },
          { speaker: null, mood: 'surprised', text: `Pastel Mist explodes across the corridor as Ylera storms right past you out the doors, furious!` },
        ],
      },
      {
        gfId: 'iezen',
        boyId: 'torrence',
        otherId: povId,
        involvesPlayer: true,
        intro: [
          { speaker: null, mood: 'surprised', text: `Suddenly, thunder cracks right above the hallway—Iezen storms straight up between you and Torrence, eyes blazing!` },
          { speaker: 'iezen', mood: 'angry', text: `TORRENCE IOE!! Every single time I turn around, you’re staring at ${caller} like I don’t even exist!!` },
          { speaker: 'torrence', mood: 'embarrassed', text: `Whoa—Iezen, chill out! ${caller} and I were literally just talking!` },
          { speaker: 'iezen', mood: 'angry', text: `I’M DONE!! We are SO over—and ${caller}, stay out of my way because I officially HATE you both!!` },
          { speaker: null, mood: 'surprised', text: `Iezen spins on her heel and storms straight out of the hallway, leaving rainclouds sparking behind her!` },
        ],
      },
    ].filter((sc) => {
      if (sc.gfId === povId || sc.boyId === povId) return false;
      if (!window.CHARACTERS[sc.gfId] || !window.CHARACTERS[sc.boyId]) return false;
      if (sc.involvesPlayer && window.NatureGame && window.NatureGame.isCrushTargetAllowed && !window.NatureGame.isCrushTargetAllowed(povId, sc.boyId)) return false;
      if (sc.involvesPlayer && ((povId === 'ylera' && sc.boyId === 'torrence') || (povId === 'torrence' && sc.gfId === 'ylera'))) return false;
      return true;
    });

    const sc = scenarios[Math.floor(Math.random() * scenarios.length)];
    if (!sc) return false;
    const gfName = window.CHARACTERS[sc.gfId].name.split(' ')[0];
    const boyName = window.CHARACTERS[sc.boyId].name.split(' ')[0];

    const stage = [
      { id: povId, x: 20, y: 2, scale: 0.90, pose: 'stand', z: 8 },
      { id: sc.boyId, x: 54, y: 2, scale: 0.93, pose: 'stand', z: 7 },
      { id: sc.gfId, x: 78, y: 2, scale: 0.93, pose: 'stand', z: 6 },
    ];

    Object.assign(window.STORY_CH1, {
      walkin_other_couple_start: {
        chapter: 6,
        pov: povId,
        noKissChoice: true,
        bg: 'assets/bg_linnet_hallway.png',
        locationLabel: `💔 LINNET DRAMA — ${gfName.toUpperCase()} WALKS OUT ON ${boyName.toUpperCase()}!`,
        fx: 'wind',
        mood: 'surprised',
        shake: true,
        sfx: 'click',
        stage,
        lines: sc.intro,
        choices: [
          {
            label: `Chase after ${gfName} to comfort her`,
            mood: 'sad',
            love: { [sc.gfId]: 6 },
            boyLove: { [sc.gfId]: 7 },
            next: 'walkin_other_comfort_gf',
          },
          {
            label: `Check on ${boyName}: “Whoa… are you okay after that?!”`,
            mood: 'nervous',
            love: { [sc.boyId]: 6, [sc.gfId]: -4 },
            boyLove: { [sc.boyId]: 7, [sc.gfId]: -4 },
            next: 'walkin_other_check_boy',
          },
          {
            label: `Stay out of the drama and quietly head to your next class`,
            mood: 'relaxed',
            action: 'return_from_date',
          },
        ],
      },
      walkin_other_comfort_gf: {
        chapter: 6,
        pov: povId,
        noKissChoice: true,
        bg: 'assets/bg_bloom_plaza.png',
        locationLabel: `💔 COMFORTING ${gfName.toUpperCase()}`,
        fx: 'rain',
        mood: 'sad',
        stage: [
          { id: povId, x: 35, y: 2, scale: 0.93, pose: 'stand', z: 8 },
          { id: sc.gfId, x: 67, y: 2, scale: 0.94, pose: 'stand', z: 7 },
        ],
        lines: [
          { speaker: sc.gfId, mood: 'sad', text: `Thanks for coming after me, ${caller}… I can’t believe ${boyName} did that right in front of the whole hallway. I’m SO done with him.` },
        ],
        choices: [{ label: '▶ Return to Story', action: 'return_from_date' }],
      },
      walkin_other_check_boy: {
        chapter: 6,
        pov: povId,
        noKissChoice: true,
        bg: 'assets/bg_linnet_hallway.png',
        locationLabel: `💔 AFTER ${gfName.toUpperCase()} STORMED OUT`,
        fx: 'sparkle',
        mood: 'embarrassed',
        stage: [
          { id: povId, x: 35, y: 2, scale: 0.93, pose: 'stand', z: 8 },
          { id: sc.boyId, x: 67, y: 2, scale: 0.94, pose: 'stand', z: 7 },
        ],
        lines: [
          { speaker: sc.boyId, mood: 'embarrassed', text: `Ugh… ${gfName} totally hates me now, doesn’t she? Thanks for staying, ${caller}—seriously.` },
        ],
        choices: [{ label: '▶ Return to Story', action: 'return_from_date' }],
      },
    });
    window.NatureGame.goToNode('walkin_other_couple_start');
    return true;
  }

  function launchStandaloneWalkIn() {
    if (!window.NatureGame || !window.STORY_CH1) return false;
    ensureMysteryBoysRegistered();
    const povId = window.NatureGame.getActivePovId ? window.NatureGame.getActivePovId() : 'lea';
    const povChar = window.CHARACTERS[povId] || window.CHARACTERS.lea;
    const caller = povChar ? povChar.name.split(' ')[0] : 'Lea';

    const existingRet = window.NatureGame.getSavedDateReturnNode ? window.NatureGame.getSavedDateReturnNode() : null;
    const curId = window.NatureGame.getCurrentNodeId ? window.NatureGame.getCurrentNodeId() : 'start';
    if (!existingRet && curId && !curId.startsWith('crush_date_') && !curId.startsWith('rom_scene_') && !curId.startsWith('dance_') && !curId.startsWith('walkin_')) {
      if (window.NatureGame.saveDateReturnNode) window.NatureGame.saveDateReturnNode(curId);
    }

    const currentPartner = window.NatureGame.getDatingTarget ? window.NatureGame.getDatingTarget(povId) : null;
    const roll = Math.random();
    // 40% chance of witnessing ANOTHER couple's explosive walk-out breakup right in the hallway (sometimes involving YOU!)
    if (roll < 0.40) {
      if (launchOtherCoupleDrama(povId, caller)) return true;
    }

    // If you're dating someone, 50% chance you walk in on YOUR OWN PARTNER with someone else (triggers the BIG walk-out scene!)
    const picked = (currentPartner && Math.random() < 0.55)
      ? pickWalkInPair(povId, currentPartner, null)
      : pickWalkInPair(povId, null, null);
    if (!picked) return false;
    const nodes = buildWalkInNodes({
      povId,
      caller,
      personA: picked.personA,
      personB: picked.personB,
      nextNodeId: null,
      bg: 'assets/bg_linnet_hallway.png',
      locationLabel: '👀 LINNET HALLWAY — YOU WALKED IN ON THEM!',
      returnToStory: true,
    });
    Object.assign(window.STORY_CH1, nodes);
    window.NatureGame.goToNode('walkin_start');
    return true;
  }

  // ==========================================================================
  // CHAPTER-BY-CHAPTER OPAL MOON DANCE BUILD-UP (Chapters 2, 3, 4, 5, 6!)
  // ==========================================================================
  function getDanceStatusText(chNum, danceDateId) {
    ensureMysteryBoysRegistered();
    const dChar = danceDateId && danceDateId !== 'solo' && window.CHARACTERS[danceDateId];
    const dateStr = danceDateId === 'solo'
      ? 'Going Solo'
      : dChar
        ? `Date: ${dChar.name}`
        : 'No date yet';
    if (chNum >= 6) return `✨ OPAL MOON DANCE IS TONIGHT! • ${dateStr}`;
    if (chNum === 5) return `✨ Opal Moon Dance: TOMORROW NIGHT! • ${dateStr}`;
    if (chNum === 4) return `✨ Opal Moon Dance: 2 Days Away! • ${dateStr}`;
    if (chNum === 3) return `✨ Opal Moon Dance: Next Week! • ${dateStr}`;
    if (chNum === 2) return `✨ Opal Moon Dance: Announced! • ${dateStr}`;
    return null;
  }

  function launchDanceBuildup(chNum, returnNodeId) {
    if (!window.NatureGame || !window.STORY_CH1) return false;
    ensureMysteryBoysRegistered();
    const povId = window.NatureGame.getActivePovId ? window.NatureGame.getActivePovId() : 'lea';
    const povChar = window.CHARACTERS[povId] || window.CHARACTERS.lea;
    const caller = povChar ? povChar.name.split(' ')[0] : 'Lea';
    const romLvlNow = (window.NatureGame && window.NatureGame.getRomanceLevel) ? window.NatureGame.getRomanceLevel() : 6;
    const friendSpeakerId = povId === 'ylera' ? (window.CHARACTERS.lea ? 'lea' : 'birkz') : 'ylera';
    const currentDanceDate = window.NatureGame.getDanceDate ? window.NatureGame.getDanceDate() : null;

    if (returnNodeId && window.NatureGame.saveDateReturnNode) {
      window.NatureGame.saveDateReturnNode(returnNodeId);
    }

    // CHAPTER 2: Announcement & Flyers Go Up!
    if (chNum === 2) {
      window.STORY_CH1.dance_buildup_ch2 = {
        chapter: 2,
        pov: povId,
        noKissChoice: true,
        bg: 'assets/bg_linnet_hallway.png',
        locationLabel: '✨ LINNET HALLWAY — OPAL MOON DANCE ANNOUNCED!',
        fx: 'sparkle',
        mood: 'happy',
        sfx: 'chime',
        stage: [
          { id: povId, x: 35, y: 2, scale: 0.94, pose: 'stand', z: 8 },
          { id: friendSpeakerId, x: 67, y: 2, scale: 0.95, pose: 'stand', z: 7 },
        ],
        lines: [
          { speaker: null, mood: 'happy', text: 'Floating silver posters drift right down the Linnet hallway, sparkling with opal dust: “THE OPAL MOON SCHOOL DANCE — COMING SOON!”' },
          { speaker: friendSpeakerId, mood: 'happy', text: `OMG ${caller.toUpperCase()}!! Did you see the posters?! The Opal Moon Dance is officially happening! Everyone’s going to start asking people out soon!` },
          { speaker: null, mood: 'in_love', text: 'Your heart gives a tiny flutter. Between now and Chapter 6, you can ask someone to the dance in ♥ Relationships—or wait to see who asks YOU!' },
        ],
        choices: [
          { label: '✨ “I can’t wait! I wonder who’s going to ask me…”', mood: 'in_love', action: 'return_from_date' },
          { label: '♥ Open Relationships to check who you might ask!', action: 'open_love' },
        ],
      };
      window.NatureGame.goToNode('dance_buildup_ch2');
      return true;
    }

    // CHAPTER 3: Dance Buzz & Asking Starts!
    if (chNum === 3) {
      const eligible = getEligibleDates(povId);
      const askChoices = eligible.map((id) => {
        const c = window.CHARACTERS[id];
        const shortName = c.name.split(' ')[0];
        return {
          label: `✨ Ask ${shortName} to the Opal Moon Dance right now!`,
          mood: 'in_love',
          action: 'dance_ask_target',
          targetId: id,
        };
      });
      askChoices.push({ label: 'Wait and see if someone asks you first!', mood: 'happy', action: 'return_from_date' });

      window.STORY_CH1.dance_buildup_ch3 = {
        chapter: 3,
        pov: povId,
        noKissChoice: true,
        bg: 'assets/bg_lunchroom.png',
        locationLabel: '✨ OPAL MOON DANCE — 1 WEEK AWAY!',
        fx: 'sparkle',
        mood: 'happy',
        sfx: 'chime',
        stage: [
          { id: povId, x: 35, y: 2, scale: 0.94, pose: 'stand', z: 8 },
          { id: friendSpeakerId, x: 67, y: 2, scale: 0.95, pose: 'stand', z: 7 },
        ],
        lines: [
          { speaker: null, mood: 'happy', text: 'The entire lunchroom is buzzing—students are hanging up opal star streamers, and people are already whispering about dance dates!' },
          { speaker: friendSpeakerId, mood: 'happy', text: `Only one week until the Opal Moon Dance, ${caller}! Are you going to ask someone—or make them work up the courage to ask you?!` },
        ],
        choices: askChoices,
      };
      window.NatureGame.goToNode('dance_buildup_ch3');
      return true;
    }

    // CHAPTER 4 OR 5: Someone Asks YOU! (Skipped in No-Romance 0/10 mode; respects crush preference & custom boy POVs!)
    if (chNum === 4 || chNum === 5) {
      if (romLvlNow === 0) return false;
      const mysteryId = chNum === 4 ? 'kaelen' : 'dorian';
      const mysteryAllowed = !window.NatureGame.isCrushTargetAllowed || window.NatureGame.isCrushTargetAllowed(povId, mysteryId);
      const useMysteryBoy = mysteryAllowed && (chNum === 4 ? Math.random() < 0.55 : (!currentDanceDate || Math.random() < 0.6));
      if (useMysteryBoy) {
        const mChar = window.CHARACTERS[mysteryId];
        const mName = mChar.name.split(' ')[0];
        const introLines = mysteryId === 'kaelen'
          ? [
              { speaker: null, mood: 'surprised', text: `As you close your locker, a boy you’ve never even spoken to before steps quietly into the hallway—silver eyes shining as tiny frost-stars swirl around a glowing crystal rose in his hand!` },
              { speaker: 'kaelen', mood: 'embarrassed', text: `Um—hi, ${caller}. You probably don’t even know I exist… I’m Kaelen Frost, from the upper Starlight wing.` },
              { speaker: 'kaelen', mood: 'in_love', text: `I’ve noticed you ever since your first day at Linnet, and I’ve been trying to work up the nerve to talk to you. Would you… maybe go to the Opal Moon Dance with me?` },
            ]
          : [
              { speaker: null, mood: 'surprised', text: `Just outside Synergy Lab, a warm-eyed boy you didn’t even realize was in your class steps right up holding a shimmering golden Sunspark blossom!` },
              { speaker: 'dorian', mood: 'embarrassed', text: `Hey ${caller}! I’m Dorian Vale—I sit two rows behind you in Synergy Lab and I’ve had the biggest crush on you all semester!` },
              { speaker: 'dorian', mood: 'in_love', text: `I know this is totally out of nowhere, but… would you go to the Opal Moon Dance with me tomorrow night?` },
            ];

        window.STORY_CH1[`dance_invite_${mysteryId}`] = {
          chapter: chNum,
          pov: povId,
          noKissChoice: true,
          bg: 'assets/bg_linnet_hallway.png',
          locationLabel: `✨ SURPRISE DANCE INVITE — ${mChar.name.toUpperCase()}!`,
          fx: 'sparkle',
          mood: 'surprised',
          sfx: 'fanfare',
          meet: [mysteryId],
          stage: [
            { id: povId, x: 34, y: 2, scale: 0.94, pose: 'stand', z: 8 },
            { id: mysteryId, x: 67, y: 2, scale: 0.95, pose: 'stand', z: 7 },
          ],
          lines: introLines,
          choices: [
            {
              label: `✨ “Yes, ${mName}!! I’d love to go to the Opal Moon Dance with you!”`,
              major: true,
              mood: 'in_love',
              action: 'dance_accept_invite',
              targetId: mysteryId,
              love: { [mysteryId]: 35 },
              boyLove: { [mysteryId]: 45 },
              setRel: { [mysteryId]: 'crush' },
              setBoyRel: { [mysteryId]: 'big_crush' },
            },
            {
              label: `Blush and smile: “That’s so sweet, ${mName}—can I think about it?”`,
              mood: 'embarrassed',
              love: { [mysteryId]: 15 },
              boyLove: { [mysteryId]: 20 },
              action: 'return_from_date',
            },
            {
              label: `Gently turn ${mName} down — your heart is set on someone else`,
              mood: 'sad',
              action: 'return_from_date',
            },
          ],
        };
        window.NatureGame.goToNode(`dance_invite_${mysteryId}`);
        return true;
      }

      // Otherwise, a known crush asks YOU to the dance!
      const eligible = getEligibleDates(povId).filter((id) => id !== currentDanceDate);
      const askerId = eligible[Math.floor(Math.random() * eligible.length)] || getEligibleDates(povId)[0];
      const aChar = window.CHARACTERS[askerId];
      const aName = aChar ? aChar.name.split(' ')[0] : askerId;
      const askLinesByChar = {
        torrence: [
          { speaker: null, mood: 'surprised', text: 'A playful swirl of silver Wind floats a folded blue note straight into your hands—and when you look up, Torrence is standing right there, blushing crimson!' },
          { speaker: 'torrence', mood: 'in_love', text: `Hey ${caller}… I know everyone’s asking people to the Opal Moon Dance, and I really didn’t want anyone else to beat me to it. Will you go with me?` },
        ],
        birkz: [
          { speaker: null, mood: 'surprised', text: 'A single glowing purple petal floats gently down in front of your nose—and Birkz steps out smiling shyly, holding a tiny bouquet of floating wildflowers!' },
          { speaker: 'birkz', mood: 'in_love', text: `${caller}, going to the Opal Moon Dance with you would literally be the best night of my life. Will you be my date?` },
        ],
        weliem: [
          { speaker: null, mood: 'surprised', text: 'Weliem catches up to you in the quiet hallway, hands shoved in his pockets and ears faintly pink—looking more nervous than you’ve ever seen him.' },
          { speaker: 'weliem', mood: 'in_love', text: `Look, ${caller}… I don’t usually do school dances. At all. But if you’ll go with me, I’ll be there. What do you say?` },
        ],
        lea: [
          { speaker: null, mood: 'surprised', text: 'Lea’s opalescent hair glows bright rose-pink as she steps up beside you, beaming shyly!' },
          { speaker: 'lea', mood: 'in_love', text: `Hey ${caller}… would you maybe want to go to the Opal Moon Dance with me?` },
        ],
        ylera: [
          { speaker: 'ylera', mood: 'in_love', text: `Okay ${caller}, forget matchmaking everyone else—will YOU go to the Opal Moon Dance with me?!` },
        ],
        iezen: [
          { speaker: 'iezen', mood: 'embarrassed', text: `Listen, ${caller}—don’t make a big deal out of this, okay? I’m only asking once: go to the Opal Moon Dance with me.` },
        ],
      };

      window.STORY_CH1[`dance_invite_${askerId}`] = {
        chapter: chNum,
        pov: povId,
        noKissChoice: true,
        bg: 'assets/bg_bloom_plaza.png',
        locationLabel: `✨ ${aName.toUpperCase()} ASKS YOU TO THE DANCE!`,
        fx: 'sparkle',
        mood: 'in_love',
        sfx: 'fanfare',
        stage: [
          { id: povId, x: 34, y: 2, scale: 0.94, pose: 'stand', z: 8 },
          { id: askerId, x: 67, y: 2, scale: 0.95, pose: 'stand', z: 7 },
        ],
        lines: askLinesByChar[askerId] || [{ speaker: askerId, mood: 'in_love', text: `Will you go to the Opal Moon Dance with me, ${caller}?` }],
        choices: [
          {
            label: `✨ “YES, ${aName}!! I’d love to go to the dance with you!”`,
            major: true,
            mood: 'in_love',
            action: 'dance_accept_invite',
            targetId: askerId,
            love: { [askerId]: 14 },
            boyLove: { [askerId]: 16 },
            setRel: { [askerId]: 'big_crush' },
          },
          {
            label: `“Let me think about it for a little bit, ${aName}!”`,
            mood: 'embarrassed',
            love: { [askerId]: 4 },
            action: 'return_from_date',
          },
          {
            label: `Gently turn ${aName} down — you want to go with someone else`,
            mood: 'sad',
            love: { [askerId]: -4 },
            boyLove: { [askerId]: -5 },
            action: 'return_from_date',
          },
        ],
      };
      window.NatureGame.goToNode(`dance_invite_${askerId}`);
      return true;
    }

    // CHAPTER 6: IT'S THE DAY!! Launch the Opal Moon Dance!
    if (chNum === 6) {
      window.STORY_CH1.dance_day_arrived = {
        chapter: 6,
        pov: povId,
        noKissChoice: true,
        bg: 'assets/bg_mansion_hall.png',
        locationLabel: '✨ IT’S FINALLY THE DAY — OPAL MOON DANCE NIGHT!',
        fx: 'sparkle',
        mood: 'in_love',
        sfx: 'fanfare',
        stage: [{ id: povId, x: 50, y: 2, scale: 0.95, pose: 'stand', z: 8 }],
        lines: [
          { speaker: null, mood: 'in_love', text: 'After weeks of buildup, posters, whispers, and invitations… IT IS FINALLY THE NIGHT OF THE OPAL MOON DANCE!' },
          { speaker: null, mood: 'in_love', text: currentDanceDate && window.CHARACTERS[currentDanceDate]
            ? `Glowing lanterns float over Linnet Academy as ${window.CHARACTERS[currentDanceDate].name} waits for you at the grand entrance!`
            : `Glowing lanterns float over Linnet Academy—music is pulsing from the grand hall, and everyone is waiting!` },
        ],
        choices: [
          { label: '✨ Step into the Opal Moon School Dance!', major: true, action: 'launch_school_dance_now' },
          { label: 'Finish this chapter scene first (go from ♥ Relationships later)', action: 'return_from_date' },
        ],
      };
      window.NatureGame.goToNode('dance_day_arrived');
      return true;
    }

    return false;
  }

  function getPronouns(id) {
    const c = window.CHARACTERS && window.CHARACTERS[id];
    const isGirl = ['lea', 'ylera', 'iezen'].includes(id) || Boolean(c && c.gender === 'girl');
    return isGirl
      ? { sub: 'she', obj: 'her', pos: 'her', Sub: 'She' }
      : { sub: 'he', obj: 'him', pos: 'his', Sub: 'He' };
  }

  const DANCE_THEMES = [
    {
      id: 'opal_ball',
      badge: '✨ STARLIGHT OPAL BALL • NIGHT 1/4',
      name: 'STARLIGHT OPAL BALL',
      bg: 'assets/bg_mansion_hall.png',
      slowBg: 'assets/bg_mansion_hall.png',
      balconyBg: 'assets/bg_bloom_plaza.png',
      fx: 'sparkle',
      entranceDesc: 'Linnet’s grand ballroom blazes with floating opal chandeliers, silver silk banners, and towering crystal punch fountains pouring fizzy dimpleberry cider!',
      entranceSpeech: (caller, pName, mode) => mode === 'no'
        ? `“Whoa—look at those chandeliers, ${caller}! Come on, let’s hit the punch fountain before Ylera drinks it all!”`
        : mode === 'bal'
          ? `“You look seriously amazing under these lights, ${caller}. Glad I get to walk in with you.”`
          : `“Every lantern in this hall just dimmed compared to you, ${caller}…”`,
      entranceChoices: (pName, mode) => mode === 'no' ? [
        `Toast sparkling dimpleberry cups with ${pName} under the chandeliers`,
        `Challenge ${pName} to the fastest spin on the marble ballroom floor!`,
      ] : mode === 'bal' ? [
        `Take ${pName}’s arm and glide down the red-carpet lantern tunnel`,
        `Tease ${pName} about fixing their collar three times before walking in`,
      ] : [
        `✨ Pull ${pName} right under the giant opal chandelier and strike a dazzling pose!`,
        `♥ Steal a breathtaking red-carpet kiss right in front of the flashing Mist cameras!`,
        `Whisper in ${pName}’s ear: “Try to keep up with me tonight.”`,
      ],
      kissRxLines: (caller, pName, pr) => [
        { speaker: null, mood: 'in_love', text: `Camera-mist flashes pop like fireworks across the red carpet! Ylera gasps loud enough to echo off the rafters while ${pName} pulls back breathless, ${pr.pos} cheeks glowing crimson beneath the crystal chandeliers!` },
        { speaker: null, mood: 'in_love', text: `“Okay—we just broke every ballroom record at Linnet, ${caller}!”` },
      ],
      floorTitle: '✨ SCENE 3/6 — BEST-DRESSED SPOTLIGHT CONTEST!',
      floorLines: (caller, pName, rName, primaryId, rivalId) => [
        { speaker: null, mood: 'happy', text: 'A blinding silver spotlight sweeps the marble floor as Ylera snatches the crystal mic: “EVERYONE FREEZE!! Time for the Starlight Ball BEST-DRESSED SPOTLIGHT!!”' },
        { speaker: null, mood: 'surprised', text: `The beam locks straight onto you and ${pName}—the exact second ${rName} glides smoothly into the circle of light with a confident smirk!` },
        { speaker: rivalId, mood: 'in_love', text: `“Sorry, ${pName}—I’m stealing ${caller} for the spotlight pose!”` },
        { speaker: primaryId, mood: 'embarrassed', text: `“Back off, ${rName}—${caller} walked the red carpet with ME!”` },
      ],
      stayLabel: (pName) => `✨ Dip dramatically into ${pName}’s arms as the spotlight explodes with silver sparks!`,
      switchLabel: (rName, pName) => `🔥 Take ${rName}’s outstretched hand and steal the Starlight trophy right in front of ${pName}!`,
      escapeLabel: () => `👀 Slip behind the velvet ballroom curtains to see who’s whispering backstage…`,
      stayLines: (pName, rName, pr) => [
        `“Haha, YES!! Sorry ${rName}—better luck next gala!”`,
        `${pName} sweeps you into a dizzying ballroom spin as silver confetti rains from the chandeliers—${pr.pos} palm warm against your back, both of you laughing breathlessly.`,
        `When the applause fades, you step behind the velvet curtains for a cup of cold cider—and freeze as hushed, urgent voices drift from the alcove…`,
      ],
      switchLines: (pName, rName, pr) => [
        `${rName} catches your fingers with a victorious flash of teeth, spinning you straight into the center beam as ${pName}’s jaw tightens and ${pName} slips quietly off the marble floor.`,
        `${rName} pulls you close under the glowing chandelier—${pr.pos} heartbeat racing right against your palm.`,
        `As the spotlight moves on, you duck behind the velvet backstage curtains to catch your breath—and stop cold at the sound of whispered voices…`,
      ],
      slowLabel: '✨ SCENE 5/6 — CHANDELIER WALTZ',
      slowIntro: 'The floating chandeliers drift down to shoulder height, bathing the marble floor in warm pearl light as the violins begin a sweeping waltz.',
      slowPickA: (pName) => `✨ Take ${pName}’s hand for the Chandelier Waltz`,
      slowPickB: (rName) => `✨ Cut in and waltz with ${rName} under the floating lights`,
      slowChoices: (name, mode) => mode === 'no' ? [
        `Spin ${name} wildly like a goofy royal waltz until you’re both cracking up`,
      ] : mode === 'bal' ? [
        `Sway smoothly under the drifting chandeliers, trading quiet laughs with ${name}`,
        `Let your fingers brush ${name}’s wrist as the violins swell`,
      ] : [
        `♥ Lean back into a dramatic chandelier dip—and kiss ${name} right as the music peaks!`,
        `♥ Press your forehead to ${name}’s shoulder and whisper “Don’t let go of me tonight.”`,
      ],
      balconyTitle: '✨ SCENE 6/6 — ROOFTOP STARLIGHT OBSERVATORY',
      balconyDesc: 'Twelve midnight chimes ring out over Bloom as you step onto the crystal-railed observatory balcony beneath a shower of silver shooting stars.',
      balconySpeech: (caller, name, mode) => mode === 'no'
        ? `“Best Starlight Ball ever, ${caller}! Did you see Coach Semenaia trying to waltz?!”`
        : mode === 'bal'
          ? `“I’m really glad we slipped up here to watch the stars together, ${caller}.”`
          : `“Look up, ${caller}—a shooting star… though honestly, I wasn’t even looking at the sky. I was looking at you.”`,
      balconyChoices: (name, mode) => mode === 'no' ? [
        `Clink punch cups with ${name} under the shooting stars and head home grinning`,
      ] : mode === 'bal' ? [
        `Bump shoulders warmly with ${name}: “Best night at Linnet so far.”`,
        `Hold ${name}’s hand on the cool marble railing as the last star streaks past`,
      ] : [
        `♥ Cup ${name}’s face and share a breathless midnight kiss beneath the shooting stars!`,
        `♥ Wrap your arms tight around ${name} and make a silent wish together`,
      ],
      kissFinaleText: (caller, name, pr) => [
        `Cool observatory wind lifts your cloak as a silver streak crosses the midnight sky. ${name} lifts a warm hand to your jaw, ${pr.pos} thumb brushing softly over your cheekbone—then ${pr.sub} leans in, kissing you slowly as the distant waltz fades to a hush and chandelier light shimmers across both of your shoulders.`,
        `When the twelfth chime fades, ${pr.sub} rests ${pr.pos} forehead gently against yours, breathing softly: “Wish granted, ${caller}. Walk home with me?”`,
      ],
      hugFinaleText: (name) => `Shooting stars arc quietly above the observatory railing as ${name} wraps both arms around your shoulders, warm laughter lingering in the crisp midnight air.`,
    },
    {
      id: 'masquerade',
      badge: '🎭 MIDNIGHT MASQUERADE • NIGHT 2/4',
      name: 'MIDNIGHT LANTERN MASQUERADE',
      bg: 'assets/bg_bloom_plaza.png',
      slowBg: 'assets/bg_mansion_hall.png',
      balconyBg: 'assets/bg_mansion_hall.png',
      fx: 'mist',
      entranceDesc: 'Tonight’s dance is a velvet-and-silver Masquerade! Paper lanterns sway in violet Mist, and a mysterious wax-sealed riddle card is pressed into your palm at the gate!',
      entranceSpeech: (caller, pName, mode) => mode === 'no'
        ? `“Haha, nice silver mask, ${caller}! Wait—what’s on that secret riddle card they just handed you?!”`
        : mode === 'bal'
          ? `“Even behind a silver mask, I’d recognize you in half a second, ${caller}.”`
          : `“You look dangerously enchanting behind that mask, ${caller}… care to keep a secret with me tonight?”`,
      entranceChoices: (pName, mode) => mode === 'no' ? [
        `Crack open the wax-sealed riddle card with ${pName} and race to solve it!`,
        `Swap masks with ${pName} to confuse Ylera and the teachers!`,
      ] : mode === 'bal' ? [
        `Pretend you don’t recognize ${pName}: “And who might this mysterious stranger be?”`,
        `Swap silk masks with ${pName} under the violet lanterns`,
      ] : [
        `🎭 Tilt ${pName}’s chin up gently: “Take off the mask only for me later.”`,
        `♥ Pull ${pName} behind a velvet lantern drape for a secret masked kiss!`,
        `Slip the wax-sealed riddle into ${pName}’s pocket with a mischievous smirk`,
      ],
      kissRxLines: (caller, pName, pr) => [
        { speaker: null, mood: 'in_love', text: `Velvet curtains sway shut around you as ${pName}’s silver mask brushes yours—${pr.pos} fingers catching your wrist as ${pr.sub} kisses you back in the violet lantern glow!` },
        { speaker: null, mood: 'in_love', text: `“Whoa… best masquerade secret I’ve ever kept, ${caller}!”` },
      ],
      floorTitle: '🎭 SCENE 3/6 — THE MASKED SWITCHEROO!',
      floorLines: (caller, pName, rName, primaryId, rivalId) => [
        { speaker: null, mood: 'surprised', text: 'Violet Mist billows thick across the masquerade plaza—for three heartbeats nobody can see an inch ahead! When the mist parts, a silver-masked partner is gripping your hand… and it’s NOT who you started the song with!' },
        { speaker: rivalId, mood: 'in_love', text: `They tilt their mask up with a daring, breathless grin—it’s ${rName}!! “Surprise, ${caller}… steal one mysterious dance with me?”` },
        { speaker: primaryId, mood: 'angry', text: `Three steps away, ${pName} yanks their own mask off, eyes flashing: “Seriously, ${rName}?! Using Mist to swap partners?!”` },
      ],
      stayLabel: (pName) => `🎭 Laugh off the disguise, slip past ${pName}’s rival, and spin straight back into ${pName}’s arms!`,
      switchLabel: (rName, pName) => `🔥 Keep your mask on and vanish into the violet mist with ${rName} right in front of ${pName}!`,
      escapeLabel: () => `👀 Follow a trail of dropped crimson wax seals behind the lantern curtains…`,
      stayLines: (pName, rName, pr) => [
        `“Nice try, ${rName}—my partner’s not that easy to steal!”`,
        `${pName} tugs you snugly against ${pr.pos} side, adjusting ${pr.pos} silk mask with a relieved, radiant grin as lantern sparks drift past.`,
        `When the song ends, you follow a stray glowing paper lantern behind the velvet archway—and freeze as hushed, guilty voices echo from the shadows…`,
      ],
      switchLines: (pName, rName, pr) => [
        `${rName} lets out a stunned, delighted laugh and sweeps you deep into the violet Mist—leaving ${pName} staring darkly after you both before turning away.`,
        `${rName}’s masked face hovers inches from yours as ${pr.sub} spins you through the hanging paper lanterns.`,
        `When the violin chord fades, you slip behind the lantern-draped curtain to catch your breath—and halt at the sound of whispered voices…`,
      ],
      slowLabel: '🎭 SCENE 5/6 — MIDNIGHT UNMASKING COUNTDOWN',
      slowIntro: 'A velvety cello swells across the hall as the announcer whispers: “Five seconds to the Midnight Unmasking… choose who sees your face first!”',
      slowPickA: (pName) => `🎭 Step close to ${pName} for the Midnight Unmasking`,
      slowPickB: (rName) => `🎭 Reach for ${rName}’s silver mask as the countdown begins!`,
      slowChoices: (name, mode) => mode === 'no' ? [
        `Rip your mask off dramatically at zero and yell “PLOT TWIST!” to make ${name} burst out laughing`,
      ] : mode === 'bal' ? [
        `Untie your mask with a warm smile: “Guess the mystery’s over, ${name}.”`,
        `Help ${name} slip off their silver mask as the lanterns brighten`,
      ] : [
        `♥ Untie ${name}’s silver mask at zero—and kiss them the exact second it falls away!`,
        `♥ Lean close so your masks touch and whisper: “I knew it was you the whole time.”`,
      ],
      balconyTitle: '🎭 SCENE 6/6 — THE HIDDEN LANTERN GAZEBO',
      balconyDesc: 'Paper lanterns bob softly around the quiet stone gazebo as velvet Mist clears to reveal the silver moon.',
      balconySpeech: (caller, name, mode) => mode === 'no'
        ? `“Okay, that masquerade mystery was actually SO fun, ${caller}! Keep your mask as a souvenir!”`
        : mode === 'bal'
          ? `“No more masks, ${caller}—I had the best night with you.”`
          : `“Masks off, no pretending, ${caller}… you’re the only person I wanted to find in that crowd tonight.”`,
      balconyChoices: (name, mode) => mode === 'no' ? [
        `Trade masquerade masks as lucky charms with ${name} and head home`,
      ] : mode === 'bal' ? [
        `Tie your ribbon onto ${name}’s wrist as a keepsake and smile warmly`,
        `Sit side-by-side on the gazebo bench watching the paper lanterns drift away`,
      ] : [
        `♥ Pull ${name} into the lantern-lit shadows of the gazebo for a slow, unmasked kiss!`,
        `♥ Tuck your silver mask into ${name}’s hand and hold on tight`,
      ],
      kissFinaleText: (caller, name, pr) => [
        `Gold paper-lantern light flickers across the gazebo pillars as ${name} slips ${pr.pos} silk mask into ${pr.pos} pocket and steps close. ${pr.Sub} traces a finger lightly along your jawline—no disguises, no crowd—and kisses you warmly until the last lantern floats above the treetops.`,
        `${pr.Sub} exhales softly with a crooked smile: “Best secret of the whole masquerade, ${caller}.”`,
      ],
      hugFinaleText: (name) => `Violet Mist curls gently around the gazebo steps as ${name} pulls you into a warm, unhurried hug, both of your silver masks dangling from your wrists.`,
    },
    {
      id: 'garden_gala',
      badge: '🌸 BLOSSOM GARDEN GALA • NIGHT 3/4',
      name: 'BLOSSOM GARDEN GALA',
      bg: 'assets/bg_purple_woods.png',
      slowBg: 'assets/bg_purple_woods.png',
      balconyBg: 'assets/bg_bloom_plaza.png',
      fx: 'sunlight',
      entranceDesc: 'Bioluminescent purple blossoms glow like constellations in the moonlit clearing, their petals swirling upward in gentle waves of zero-gravity magic!',
      entranceSpeech: (caller, pName, mode) => mode === 'no'
        ? `“WHOA—my boots just floated an inch off the grass, ${caller}!! Let’s see how high we can jump!”`
        : mode === 'bal'
          ? `“The purple blossoms look awesome tonight—and honestly, so do you, ${caller}.”`
          : `“A whole glowing garden, ${caller}, and I still can’t take my eyes off you…”`,
      entranceChoices: (pName, mode) => mode === 'no' ? [
        `Race ${pName} across the floating stepping stones to the nectar punch table!`,
        `Catch a glowing purple blossom midair and stick it on ${pName}’s head!`,
      ] : mode === 'bal' ? [
        `Catch a drifting blossom and tuck it gently beside ${pName}’s collar`,
        `Stroll down the fairy-lit garden path trading jokes with ${pName}`,
      ] : [
        `🌸 Catch a glowing purple petal and tuck it softly behind ${pName}’s ear`,
        `♥ Pull ${pName} onto a floating petal current for a weightless entrance kiss!`,
        `Dare ${pName} to leap up to the fairy-lit blossom canopy with you`,
      ],
      kissRxLines: (caller, pName, pr) => [
        { speaker: null, mood: 'in_love', text: `Both of your heels lift two inches off the mossy grass as glowing purple petals orbit around you! ${pName} laughs softly against your lips, ${pr.pos} hands steadying your waist midair!` },
        { speaker: null, mood: 'in_love', text: `“Careful, ${caller}—kiss me like that and I’ll float straight into orbit!”` },
      ],
      floorTitle: '🌸 SCENE 3/6 — ZERO-GRAVITY PETAL DANCE-OFF!',
      floorLines: (caller, pName, rName, primaryId, rivalId) => [
        { speaker: null, mood: 'happy', text: 'Birkz’s Gravity and Ylera’s Mist collide right over the center meadow—WHOOSH! Everyone lifts three feet off the ground as glowing purple blossoms spiral like a galaxy!' },
        { speaker: null, mood: 'surprised', text: `Drifting weightlessly among the lanterns, ${pName} reaches for your hand—just as ${rName} swoops through midair from the other side and catches your wrist!` },
        { speaker: rivalId, mood: 'in_love', text: `“Soar up to the glowing willow canopy with me, ${caller}—best view in all of Nature!”` },
        { speaker: primaryId, mood: 'embarrassed', text: `“Hey, ${rName}—let go! ${caller} is floating with ME!”` },
      ],
      stayLabel: (pName) => `🌸 Kick off the air and spin weightlessly straight into ${pName}’s arms!`,
      switchLabel: (rName, pName) => `🔥 Let go of gravity and soar up into the fairy-lit treetops with ${rName}!`,
      escapeLabel: () => `👀 Drift quietly over the glowing hedge maze toward the hidden conservatory…`,
      stayLines: (pName, rName, pr) => [
        `“Hah—gravity ALWAYS wins, ${rName}!”`,
        `${pName} catches you smoothly midair, both of you tumbling slowly through a cloud of luminous petals as ${pr.sub} grins right into your eyes.`,
        `When gravity settles you back onto the grass, you wander past the glowing hedge maze for water—and freeze as hushed voices drift from the glass conservatory…`,
      ],
      switchLines: (pName, rName, pr) => [
        `${rName} whoops with triumph, pulling you upward into the fairy-lit branches while ${pName} drops back to the grass with a hurt scowl and walks off.`,
        `Hovering beneath the glowing purple canopy, ${rName} pulls you close—${pr.pos} eyes shining with reflected fairy lights.`,
        `When you float back down behind the hedge maze, you stop dead in your tracks at the sound of whispered voices inside the conservatory…`,
      ],
      slowLabel: '🌸 SCENE 5/6 — WEIGHTLESS UNDER THE PURPLE WILLOW',
      slowIntro: 'Soft harp notes drift through the clearing as a gentle zero-gravity breeze lifts everyone inches above the glowing clover.',
      slowPickA: (pName) => `🌸 Float weightlessly with ${pName} beneath the purple willow`,
      slowPickB: (rName) => `🌸 Drift across the glowing petals into ${rName}’s arms!`,
      slowChoices: (name, mode) => mode === 'no' ? [
        `Do a slow-motion zero-gravity somersault with ${name} and try not to crash into a bush`,
      ] : mode === 'bal' ? [
        `Drift gently hand-in-hand above the clover, laughing whenever a petal lands on ${name}’s nose`,
        `Squeeze ${name}’s fingers softly as you touch back down on the moss`,
      ] : [
        `♥ Float forehead-to-forehead above the glowing grass and kiss ${name} in midair!`,
        `♥ Tangle your fingers with ${name}’s as glowing purple petals swirl around you both`,
      ],
      balconyTitle: '🌸 SCENE 6/6 — THE MOONLIT GARDEN BRIDGE',
      balconyDesc: 'Fireflies and glowing lily pads shimmer beneath the arched stone bridge as midnight chimes echo softly from Linnet’s tower.',
      balconySpeech: (caller, name, mode) => mode === 'no'
        ? `“Zero-gravity gala for the win, ${caller}! I’m still finding purple petals in my pockets!”`
        : mode === 'bal'
          ? `“This bridge is so peaceful… thanks for spending the gala with me, ${caller}.”`
          : `“Look at the fireflies over the water, ${caller}… I wish we could freeze this exact minute forever.”`,
      balconyChoices: (name, mode) => mode === 'no' ? [
        `Skip a glowing pebble across the lily pond with ${name} and head home`,
      ] : mode === 'bal' ? [
        `Lean on the stone bridge beside ${name} watching fireflies until the music fades`,
        `Give ${name} a warm, lingering hug beneath the willow branches`,
      ] : [
        `♥ Pull ${name} close on the moonlit bridge for a dreamy, petal-swept midnight kiss!`,
        `♥ Weave a glowing blossom into ${name}’s hand and promise to come back here`,
      ],
      kissFinaleText: (caller, name, pr) => [
        `Fireflies blink gold over the lily pond as ${name} brushes a stray glowing petal from your cheek. ${pr.Sub} leans in slowly over the moonlit bridge railing, kissing you with breathless warmth while the scent of night-blooming blossoms wraps around you both.`,
        `${pr.Sub} whispers with a soft laugh: “Best magic in all of Nature, ${caller}.”`,
      ],
      hugFinaleText: (name) => `Fireflies drift past the arched bridge as ${name} wraps warm arms around you, purple petals catching lightly in both of your hair.`,
    },
    {
      id: 'rain_dance',
      badge: '🌧️ CRYSTAL RAIN DANCE • NIGHT 4/4',
      name: 'CRYSTAL FOUNTAIN RAIN DANCE',
      bg: 'assets/bg_bloom_plaza.png',
      slowBg: 'assets/bg_bloom_plaza.png',
      balconyBg: 'assets/bg_bloom_plaza.png',
      fx: 'rain',
      entranceDesc: 'A warm, glittering prism shower dances across Bloom Plaza—every raindrop catching rainbow lantern beams over the steaming Crystal Fountain!',
      entranceSpeech: (caller, pName, mode) => mode === 'no'
        ? `“No way—warm glowing rain?! Race you to the Crystal Fountain, ${caller}!”`
        : mode === 'bal'
          ? `“Good thing this rain is warm, huh ${caller}? Somehow you even make a rainstorm look awesome.”`
          : `“Rainbow light in your hair, warm rain on the cobblestones… you’re unreal, ${caller}.”`,
      entranceChoices: (pName, mode) => mode === 'no' ? [
        `Splash straight through a glowing rainbow puddle with ${pName}!`,
        `Hold a shimmering cape canopy over both of you and sprint for the punch tent!`,
      ] : mode === 'bal' ? [
        `Duck under ${pName}’s cloak shoulder-to-shoulder as the prism rain sparkles`,
        `Splash ${pName}’s boots playfully and dart toward the fountain!`,
      ] : [
        `🌧️ Pull ${pName} straight out into the warm glowing rainbow rain!`,
        `♥ Grab ${pName}’s lapels and steal a cinematic rain-soaked kiss right under the prism arch!`,
        `Share one dry cloak with ${pName}, standing impossibly close`,
      ],
      kissRxLines: (caller, pName, pr) => [
        { speaker: null, mood: 'in_love', text: `Warm glowing droplets bead on your eyelashes as ${pName} catches you around the waist—kissing you right under a shimmering rainbow arc while the plaza cheers!` },
        { speaker: null, mood: 'in_love', text: `“Okay, that officially felt like a movie scene, ${caller}!!”` },
      ],
      floorTitle: '🌧️ SCENE 3/6 — LANTERN BLACKOUT & PRISM DARE!',
      floorLines: (caller, pName, rName, primaryId, rivalId) => [
        { speaker: null, mood: 'surprised', text: 'CRACK-FIZZ! A playful surge knocks out half the plaza lanterns—plunging the rain-slick dance floor into electric twilight lit ONLY by glowing Opal sparks and rainbow mist!' },
        { speaker: rivalId, mood: 'in_love', text: `${rName} splashes straight through the glowing fountain spray, shaking wet hair back with a reckless grin: “Come dance in the blackout rain with me, ${caller}—bet ${pName} is scared to get soaked!”` },
        { speaker: primaryId, mood: 'angry', text: `${pName} laughs sharply, stepping right into the glowing rain beside you: “Try me, ${rName}—${caller} isn’t going anywhere with you!”` },
      ],
      stayLabel: (pName) => `🌧️ Grip ${pName}’s hand in the glowing dark and spin straight through the rainbow rain!`,
      switchLabel: (rName, pName) => `🔥 Accept ${rName}’s reckless blackout dare and bolt into the fountain spray together!`,
      escapeLabel: () => `👀 Duck under the dry stone awning where two silhouettes are whispering in the dark…`,
      stayLines: (pName, rName, pr) => [
        `“Watch and learn, ${rName}!”`,
        `${pName} pulls you laughing into the shimmering prism spray, water droplets flashing like diamonds as ${pr.pos} fingers lock tight with yours.`,
        `When the lanterns flicker back on, you duck under the stone awning to towel off—and freeze as hushed, breathless voices drift around the pillar…`,
      ],
      switchLines: (pName, rName, pr) => [
        `${rName} flashes a wild grin and spins you straight into the fountain spray while ${pName}’s shoulders stiffen and ${pName} retreats into the crowd.`,
        `Warm rainbow rain streams between you as ${rName} pulls you close—both of you soaked, laughing, hearts pounding.`,
        `When the song slows, you duck under the dry stone awning to catch your breath—and halt at the sound of whispered voices…`,
      ],
      slowLabel: '🌧️ SCENE 5/6 — SLOW DANCE IN THE RAINBOW MIST',
      slowIntro: 'The storm softens into a warm, glowing silver drizzle as a single silver moonbow arcs over the steaming Crystal Fountain.',
      slowPickA: (pName) => `🌧️ Pull ${pName} into the warm rainbow mist for the slow song`,
      slowPickB: (rName) => `🌧️ Spin barefoot through the glowing puddles into ${rName}’s arms!`,
      slowChoices: (name, mode) => mode === 'no' ? [
        `Stomp a giant rainbow puddle together with ${name} like total chaos gremlins`,
      ] : mode === 'bal' ? [
        `Sway slowly under the silver moonbow, sharing ${name}’s dry cloak`,
        `Smile warmly as ${name} brushes a wet strand of hair back from your forehead`,
      ] : [
        `♥ Pull ${name} close in the warm glowing rain for a breathtaking, drenched kiss!`,
        `♥ Wrap ${name}’s cloak around both of your shoulders and lean your cheek against theirs`,
      ],
      balconyTitle: '🌧️ SCENE 6/6 — THE STEAMING CRYSTAL FOUNTAIN',
      balconyDesc: 'Midnight chimes echo across the mirror-bright cobblestones as warm steam rises from the Crystal Fountain beneath a glowing silver moonbow.',
      balconySpeech: (caller, name, mode) => mode === 'no'
        ? `“We are 100% soaked and it was 1000% worth it, ${caller}!”`
        : mode === 'bal'
          ? `“Dancing in the rain with you beat every normal school dance ever, ${caller}.”`
          : `“Look at the moonbow reflected in the fountain, ${caller}… tonight felt like magic I never want to wake up from.”`,
      balconyChoices: (name, mode) => mode === 'no' ? [
        `Toss a lucky glowing pebble into the fountain with ${name} and race home`,
      ] : mode === 'bal' ? [
        `Sit on the warm fountain rim sharing dry towels and laughs with ${name}`,
        `Squeeze ${name}’s hand as the rainbow mist clears into crisp starlight`,
      ] : [
        `♥ Kiss ${name} softly beside the steaming Crystal Fountain as the midnight bells chime!`,
        `♥ Lean against ${name} under the silver moonbow, fingers laced tight`,
      ],
      kissFinaleText: (caller, name, pr) => [
        `Warm mist curls off the Crystal Fountain as the midnight bells echo across the rain-glossy plaza. ${name} lifts ${pr.pos} hands to frame your rain-cooled cheeks, ${pr.pos} eyes shimmering with reflected moonbow light—then ${pr.sub} kisses you slowly, warmly, shutting out the whole soaking world.`,
        `${pr.Sub} laughs softly against your temple, shivering only a little: “Best rainstorm of my life, ${caller}.”`,
      ],
      hugFinaleText: (name) => `Warm mist rises from the glowing fountain as ${name} wraps both arms tight around you under the silver moonbow, both of you drenched and grinning.`,
    },
  ];

  function launchSchoolDance(lockedDateId = null) {
    if (!window.NatureGame || !window.STORY_CH1) return false;
    ensureMysteryBoysRegistered();
    let prevIdx = -1;
    try { prevIdx = parseInt(localStorage.getItem('nature_last_dance_theme') || '-1', 10); } catch (_) {}
    const tIdx = (Number.isFinite(prevIdx) && prevIdx >= 0)
      ? (prevIdx + 1) % DANCE_THEMES.length
      : Math.floor(Math.random() * DANCE_THEMES.length);
    try { localStorage.setItem('nature_last_dance_theme', String(tIdx)); } catch (_) {}
    const theme = DANCE_THEMES[tIdx];
    window.SchoolDance._activeTheme = theme;
    const povId = window.NatureGame.getActivePovId ? window.NatureGame.getActivePovId() : 'lea';
    const povChar = window.CHARACTERS[povId] || window.CHARACTERS.lea;
    const caller = povChar ? povChar.name.split(' ')[0] : 'Lea';
    const eligible = getEligibleDates(povId);
    const savedDanceDate = lockedDateId || (window.NatureGame.getDanceDate ? window.NatureGame.getDanceDate() : null);
    const currentPartner = window.NatureGame.getDatingTarget ? window.NatureGame.getDatingTarget(povId) : null;

    const existingRet = window.NatureGame.getSavedDateReturnNode ? window.NatureGame.getSavedDateReturnNode() : null;
    const curId = window.NatureGame.getCurrentNodeId ? window.NatureGame.getCurrentNodeId() : 'start';
    if (!existingRet && curId && !curId.startsWith('crush_date_') && !curId.startsWith('rom_scene_') && !curId.startsWith('dance_') && !curId.startsWith('walkin_')) {
      if (window.NatureGame.saveDateReturnNode) window.NatureGame.saveDateReturnNode(curId);
    }

    const buildAfterDatePick = (dateId) => {
      const isSolo = dateId === 'solo';
      const primaryId = isSolo ? eligible[0] : dateId;
      if (!primaryId) return false;
      const fallbackRivalPool = ['torrence', 'birkz', 'weliem', 'lea', 'ylera', 'iezen'].filter((id) =>
        id !== povId && id !== primaryId && window.CHARACTERS[id] &&
        !((povId === 'torrence' && id === 'ylera') || (povId === 'ylera' && id === 'torrence'))
      );
      const rivalId = eligible.find((id) => id !== primaryId) || fallbackRivalPool[0] || primaryId;
      const pChar = window.CHARACTERS[primaryId];
      const rChar = window.CHARACTERS[rivalId];
      const pName = pChar ? pChar.name.split(' ')[0] : primaryId;
      const rName = rChar ? rChar.name.split(' ')[0] : rivalId;
      const pPr = getPronouns(primaryId);
      const rPr = getPronouns(rivalId);
      const vars = { caller, name: pName };

      const stageDuo = [
        { id: povId, x: 34, y: 2, scale: 0.94, pose: 'stand', z: 8 },
        { id: primaryId, x: 67, y: 2, scale: 0.95, pose: 'stand', z: 7 },
      ];
      const stageTrio = [
        { id: povId, x: 26, y: 2, scale: 0.91, pose: 'stand', z: 8 },
        { id: primaryId, x: 54, y: 2, scale: 0.93, pose: 'stand', z: 7 },
        { id: rivalId, x: 80, y: 2, scale: 0.92, pose: 'stand', z: 6 },
      ];

      // Two separate walk-in branches so ONLY whoever is actually standing next to you is excluded!
      const walkPairStay = pickWalkInPair(povId, rivalId, [primaryId]) || pickWalkInPair(povId, null, null);
      if (!walkPairStay) return false;
      const walkNodesStay = buildWalkInNodes({
        povId,
        caller,
        personA: walkPairStay.personA,
        personB: walkPairStay.personB,
        nextNodeId: 'dance_s5_slow_choose',
        bg: 'assets/bg_linnet_hallway.png',
        locationLabel: `👀 ${theme.name} — CAUGHT IN THE ACT!`,
        returnToStory: false,
      });

      const walkPairSwitch = ((Math.random() < 0.65)
        ? pickWalkInPair(povId, primaryId, [rivalId])
        : pickWalkInPair(povId, null, [rivalId])) || walkPairStay;
      const walkNodesSwitchRaw = buildWalkInNodes({
        povId,
        caller,
        personA: walkPairSwitch.personA,
        personB: walkPairSwitch.personB,
        nextNodeId: 'dance_s5_slow_choose',
        bg: 'assets/bg_linnet_hallway.png',
        locationLabel: `💔 ${theme.name} — WAIT… IS THAT YOUR DATE?!`,
        returnToStory: false,
      });
      const walkNodesSwitch = {};
      for (const [k, v] of Object.entries(walkNodesSwitchRaw)) {
        const mapped = { ...v };
        if (mapped.next && walkNodesSwitchRaw[mapped.next]) mapped.next = `sw_${mapped.next}`;
        if (Array.isArray(mapped.choices)) {
          mapped.choices = mapped.choices.map((ch) => ({
            ...ch,
            next: (ch.next && walkNodesSwitchRaw[ch.next]) ? `sw_${ch.next}` : ch.next,
            winNode: (ch.winNode && walkNodesSwitchRaw[ch.winNode]) ? `sw_${ch.winNode}` : ch.winNode,
            loseNode: (ch.loseNode && walkNodesSwitchRaw[ch.loseNode]) ? `sw_${ch.loseNode}` : ch.loseNode,
          }));
        }
        walkNodesSwitch[`sw_${k}`] = mapped;
      }
      const walkNodes = { ...walkNodesStay, ...walkNodesSwitch };

      const romLvl = (window.NatureGame && window.NatureGame.getRomanceLevel) ? window.NatureGame.getRomanceLevel() : 5;
      const isNoRom = romLvl === 0;
      const isBalancedRom = romLvl > 0 && romLvl <= 6;
      const isHighRom = romLvl >= 7;
      const romMode = isNoRom ? 'no' : isBalancedRom ? 'bal' : 'high';

      const buildSlowLines = (charId, charName) => isNoRom ? [
        { speaker: null, mood: 'happy', text: theme.slowIntro },
        { speaker: charId, mood: 'happy', text: `Haha, okay—no mushy slow-dancing for us, ${caller}! Let’s own this song our own way!` },
      ] : isBalancedRom ? [
        { speaker: null, mood: 'happy', text: theme.slowIntro },
        { speaker: charId, mood: 'happy', text: `${charName} smiles warmly and holds out a hand: “Save this song for me, ${caller}? Promise I won’t step on your shoes.”` },
        { speaker: null, mood: 'happy', text: `You sway easily together through the ${theme.name.toLowerCase()}, laughing softly as Ylera spins past in a blur of pastel Mist.` },
      ] : [
        { speaker: null, mood: 'in_love', text: theme.slowIntro },
        ...(SLOW_DANCE_LINES[charId] || [
          { speaker: charId, mood: 'in_love', text: `Dancing with you at the ${theme.name.toLowerCase()} feels like pure magic, ${caller}.` },
        ]).map((l) => ({ ...l, text: fill(l.text, { caller, name: charName }) })),
      ];

      const entLabels = theme.entranceChoices(pName, romMode);
      const entranceChoices = isNoRom ? [
        { label: entLabels[0], mood: 'happy', love: { [primaryId]: 5 }, boyLove: { [primaryId]: 5 }, next: 'dance_s3_floor' },
        { label: entLabels[1], mood: 'happy', love: { [primaryId]: 6 }, boyLove: { [primaryId]: 6 }, next: 'dance_s3_floor' },
      ] : isBalancedRom ? [
        { label: entLabels[0], mood: 'happy', love: { [primaryId]: 6 }, boyLove: { [primaryId]: 6 }, next: 'dance_s3_floor' },
        { label: entLabels[1], mood: 'happy', love: { [primaryId]: 5 }, boyLove: { [primaryId]: 6 }, next: 'dance_s3_floor' },
      ] : [
        { label: entLabels[0], mood: 'in_love', love: { [primaryId]: 10 }, boyLove: { [primaryId]: 10 }, next: 'dance_s3_floor' },
        {
          label: entLabels[1],
          major: true,
          mood: 'in_love',
          isKiss: true,
          markKissTarget: primaryId,
          love: { [primaryId]: 14 },
          boyLove: { [primaryId]: 14 },
          setRel: { [primaryId]: 'big_crush' },
          setBoyRel: { [primaryId]: 'big_crush' },
          next: 'dance_s2_kiss_rx',
        },
        { label: entLabels[2], mood: 'happy', love: { [primaryId]: 8 }, boyLove: { [primaryId]: 9 }, next: 'dance_s3_floor' },
      ];

      const buildSlowChoices = (tId, tName, nextBalcony) => {
        const lbls = theme.slowChoices(tName, romMode);
        if (isNoRom) {
          return [{ label: lbls[0], mood: 'happy', love: { [tId]: 5 }, boyLove: { [tId]: 5 }, next: nextBalcony }];
        }
        if (isBalancedRom) {
          return [
            { label: lbls[0], mood: 'happy', love: { [tId]: 6 }, boyLove: { [tId]: 6 }, next: nextBalcony },
            { label: lbls[1], mood: 'happy', love: { [tId]: 8 }, boyLove: { [tId]: 8 }, next: nextBalcony },
          ];
        }
        return [
          {
            label: lbls[0],
            major: true,
            mood: 'in_love',
            isKiss: true,
            markKissTarget: tId,
            love: { [tId]: 15 },
            boyLove: { [tId]: 15 },
            setRel: { [tId]: 'big_crush' },
            setBoyRel: { [tId]: 'big_crush' },
            next: nextBalcony,
          },
          { label: lbls[1], mood: 'in_love', love: { [tId]: 12 }, boyLove: { [tId]: 13 }, next: nextBalcony },
        ];
      };

      const buildBalconyChoices = (tId, tName, nextKiss, nextHug) => {
        const lbls = theme.balconyChoices(tName, romMode);
        if (isNoRom) {
          return [{ label: lbls[0], mood: 'happy', love: { [tId]: 6 }, boyLove: { [tId]: 6 }, next: nextHug }];
        }
        if (isBalancedRom) {
          return [
            { label: lbls[0], mood: 'happy', love: { [tId]: 7 }, boyLove: { [tId]: 7 }, next: nextHug },
            { label: lbls[1], mood: 'happy', love: { [tId]: 8 }, boyLove: { [tId]: 8 }, next: nextHug },
          ];
        }
        return [
          {
            label: lbls[0],
            major: true,
            mood: 'in_love',
            isKiss: true,
            markKissTarget: tId,
            love: { [tId]: 18 },
            boyLove: { [tId]: 18 },
            setRel: { [tId]: 'big_crush' },
            setBoyRel: { [tId]: 'big_crush' },
            next: nextKiss,
          },
          { label: lbls[1], mood: 'in_love', love: { [tId]: 12 }, boyLove: { [tId]: 12 }, next: nextHug },
        ];
      };

      const stayTxt = theme.stayLines(pName, rName, pPr);
      const switchTxt = theme.switchLines(pName, rName, rPr);
      const kissFinP = theme.kissFinaleText(caller, pName, pPr);
      const kissFinR = theme.kissFinaleText(caller, rName, rPr);

      const finaleActions = [
        { label: '🎲 Try a Different Dance Theme!', major: true, action: 'launch_school_dance_now' },
        { label: '▶ Return to Story', action: 'return_from_date' },
        { label: '♥ Open Relationships', action: 'open_love' },
      ];

      const nodes = {
        ...walkNodes,
        dance_s2_entrance: {
          chapter: 6,
          pov: povId,
          danceTheme: theme.id,
          danceBadge: theme.badge,
          noKissChoice: true,
          bg: theme.bg,
          locationLabel: `✨ SCENE 2/6 — ${theme.name}`,
          fx: theme.fx,
          mood: isHighRom ? 'in_love' : 'happy',
          sfx: 'fanfare',
          stage: stageDuo,
          lines: [
            { speaker: null, mood: 'happy', text: theme.entranceDesc },
            { speaker: null, mood: 'happy', text: isSolo
              ? `You stride into the ${theme.name.toLowerCase()}—and ${pName} spots you immediately and heads straight over!`
              : `You arrive at the ${theme.name.toLowerCase()} with ${pName} right beside you!` },
            { speaker: primaryId, mood: isHighRom ? 'in_love' : 'happy', text: theme.entranceSpeech(caller, pName, romMode) },
          ],
          choices: entranceChoices,
        },
        dance_s2_kiss_rx: {
          chapter: 6,
          pov: povId,
          danceTheme: theme.id,
          danceBadge: theme.badge,
          noKissChoice: true,
          bg: theme.bg,
          locationLabel: `✨ ${theme.name} — BOLD ENTRANCE!`,
          fx: theme.fx,
          mood: 'in_love',
          sfx: 'sparkle',
          stage: stageDuo,
          lines: theme.kissRxLines(caller, pName, pPr),
          next: 'dance_s3_floor',
        },
        dance_s3_floor: {
          chapter: 6,
          pov: povId,
          danceTheme: theme.id,
          danceBadge: theme.badge,
          noKissChoice: true,
          bg: theme.bg,
          locationLabel: theme.floorTitle,
          fx: theme.fx,
          mood: 'happy',
          sfx: 'chime',
          stage: stageTrio,
          lines: theme.floorLines(caller, pName, rName, primaryId, rivalId),
          choices: [
            {
              label: theme.stayLabel(pName),
              mood: isHighRom ? 'in_love' : 'happy',
              love: { [primaryId]: 10, [rivalId]: -4 },
              boyLove: { [primaryId]: 12, [rivalId]: -5 },
              next: 'dance_s3_stay',
            },
            {
              label: theme.switchLabel(rName, pName),
              major: true,
              mood: isHighRom ? 'in_love' : 'happy',
              love: { [rivalId]: 11, [primaryId]: -5 },
              boyLove: { [rivalId]: 12, [primaryId]: -6 },
              setRel: { [rivalId]: isNoRom ? 'friend' : 'crush' },
              next: 'dance_s3_switch',
            },
            {
              label: theme.escapeLabel(),
              mood: 'happy',
              next: 'walkin_start',
            },
            {
              label: `🎲 ALL-IN GAMBLE (45%): Grab BOTH ${pName} & ${rName} for a wild center-floor power spin—win huge (+16 both, +15 Conf) or wipe out (-12 Conf)!`,
              major: true,
              gamble: {
                chance: 45,
                winToast: `Showstopper! Both ${pName} & ${rName} are totally stunned!`,
                loseToast: `Whoops—tangled boots right in the middle of the floor!`,
                winEffects: { mood: 'in_love', confidence: 15, love: { [primaryId]: 16, [rivalId]: 12 }, boyLove: { [primaryId]: 16, [rivalId]: 12 } },
                loseEffects: { mood: 'embarrassed', confidence: -12, love: { [primaryId]: -6, [rivalId]: -6 }, boyLove: { [primaryId]: -6, [rivalId]: -6 } },
                winNext: 'dance_s3_stay',
                loseNext: 'walkin_start',
              },
            },
          ],
        },
        dance_s3_stay: {
          chapter: 6,
          pov: povId,
          danceTheme: theme.id,
          danceBadge: theme.badge,
          noKissChoice: true,
          bg: theme.bg,
          locationLabel: `✨ ${theme.name} — WITH ${pName.toUpperCase()}`,
          fx: theme.fx,
          mood: isHighRom ? 'in_love' : 'happy',
          stage: stageDuo,
          lines: [
            { speaker: primaryId, mood: isHighRom ? 'in_love' : 'happy', text: stayTxt[0] },
            { speaker: null, mood: isHighRom ? 'in_love' : 'happy', text: stayTxt[1] },
            { speaker: null, mood: 'surprised', text: stayTxt[2] },
          ],
          next: 'walkin_start',
        },
        dance_s3_switch: {
          chapter: 6,
          pov: povId,
          danceTheme: theme.id,
          danceBadge: theme.badge,
          noKissChoice: true,
          bg: theme.bg,
          locationLabel: `🔥 ${theme.name} — DARING SWITCH!`,
          fx: theme.fx,
          mood: isHighRom ? 'in_love' : 'happy',
          stage: stageTrio,
          lines: [
            { speaker: rivalId, mood: isHighRom ? 'in_love' : 'happy', text: switchTxt[0] },
            { speaker: null, mood: isHighRom ? 'in_love' : 'happy', text: switchTxt[1] },
            { speaker: null, mood: 'surprised', text: switchTxt[2] },
          ],
          next: 'sw_walkin_start',
        },
        dance_s5_slow_choose: {
          chapter: 6,
          pov: povId,
          danceTheme: theme.id,
          danceBadge: theme.badge,
          noKissChoice: true,
          bg: theme.slowBg,
          locationLabel: theme.slowLabel,
          fx: theme.fx,
          mood: isHighRom ? 'in_love' : 'happy',
          sfx: 'chime',
          stage: stageTrio,
          lines: [
            { speaker: null, mood: isHighRom ? 'in_love' : 'happy', text: theme.slowIntro },
            { speaker: null, mood: isHighRom ? 'in_love' : 'happy', text: `Across the floor, both ${pName} and ${rName} turn straight toward you, waiting to see whose hand you take…` },
          ],
          choices: [
            {
              label: theme.slowPickA(pName),
              major: true,
              mood: isHighRom ? 'in_love' : 'happy',
              love: { [primaryId]: 12 },
              boyLove: { [primaryId]: 12 },
              next: 'dance_s5_slow_primary',
            },
            {
              label: theme.slowPickB(rName),
              major: true,
              mood: isHighRom ? 'in_love' : 'happy',
              love: { [rivalId]: 12, [primaryId]: -4 },
              boyLove: { [rivalId]: 12, [primaryId]: -4 },
              next: 'dance_s5_slow_rival',
            },
          ],
        },
        dance_s5_slow_primary: {
          chapter: 6,
          pov: povId,
          danceTheme: theme.id,
          danceBadge: theme.badge,
          noKissChoice: true,
          bg: theme.slowBg,
          locationLabel: `${theme.slowLabel} — ${pName.toUpperCase()}`,
          fx: theme.fx,
          mood: isHighRom ? 'in_love' : 'happy',
          stage: stageDuo,
          lines: buildSlowLines(primaryId, pName),
          choices: buildSlowChoices(primaryId, pName, 'dance_s6_balcony_primary'),
        },
        dance_s5_slow_rival: {
          chapter: 6,
          pov: povId,
          danceTheme: theme.id,
          danceBadge: theme.badge,
          noKissChoice: true,
          bg: theme.slowBg,
          locationLabel: `${theme.slowLabel} — ${rName.toUpperCase()}`,
          fx: theme.fx,
          mood: isHighRom ? 'in_love' : 'happy',
          stage: [
            { id: povId, x: 34, y: 2, scale: 0.94, pose: 'stand', z: 8 },
            { id: rivalId, x: 67, y: 2, scale: 0.95, pose: 'stand', z: 7 },
          ],
          lines: buildSlowLines(rivalId, rName),
          choices: buildSlowChoices(rivalId, rName, 'dance_s6_balcony_rival'),
        },
        dance_s6_balcony_primary: {
          chapter: 6,
          pov: povId,
          danceTheme: theme.id,
          danceBadge: theme.badge,
          noKissChoice: true,
          bg: theme.balconyBg,
          locationLabel: `${theme.balconyTitle} — ${pName.toUpperCase()}`,
          fx: theme.fx,
          mood: isHighRom ? 'in_love' : 'happy',
          stage: stageDuo,
          lines: [
            { speaker: null, mood: isHighRom ? 'in_love' : 'happy', text: theme.balconyDesc },
            { speaker: primaryId, mood: isHighRom ? 'in_love' : 'happy', text: theme.balconySpeech(caller, pName, romMode) },
          ],
          choices: buildBalconyChoices(primaryId, pName, 'dance_s6_kiss_primary', 'dance_s6_hug_primary'),
        },
        dance_s6_balcony_rival: {
          chapter: 6,
          pov: povId,
          danceTheme: theme.id,
          danceBadge: theme.badge,
          noKissChoice: true,
          bg: theme.balconyBg,
          locationLabel: `${theme.balconyTitle} — ${rName.toUpperCase()}`,
          fx: theme.fx,
          mood: isHighRom ? 'in_love' : 'happy',
          stage: [
            { id: povId, x: 34, y: 2, scale: 0.94, pose: 'stand', z: 8 },
            { id: rivalId, x: 67, y: 2, scale: 0.95, pose: 'stand', z: 7 },
          ],
          lines: [
            { speaker: null, mood: isHighRom ? 'in_love' : 'happy', text: theme.balconyDesc },
            { speaker: rivalId, mood: isHighRom ? 'in_love' : 'happy', text: theme.balconySpeech(caller, rName, romMode) },
          ],
          choices: buildBalconyChoices(rivalId, rName, 'dance_s6_kiss_rival', 'dance_s6_hug_rival'),
        },
        dance_s6_kiss_primary: {
          chapter: 6,
          pov: povId,
          danceTheme: theme.id,
          danceBadge: theme.badge,
          noKissChoice: true,
          bg: theme.balconyBg,
          locationLabel: `✨ ${theme.name} — MIDNIGHT KISS`,
          fx: theme.fx,
          sfx: 'fanfare',
          mood: 'in_love',
          stage: stageDuo,
          lines: [
            { speaker: null, mood: 'in_love', text: kissFinP[0] },
            { speaker: primaryId, mood: 'in_love', text: kissFinP[1] },
          ],
          choices: finaleActions,
        },
        dance_s6_hug_primary: {
          chapter: 6,
          pov: povId,
          danceTheme: theme.id,
          danceBadge: theme.badge,
          noKissChoice: true,
          bg: theme.balconyBg,
          locationLabel: `✨ ${theme.name} — FINALE`,
          fx: theme.fx,
          mood: 'happy',
          stage: stageDuo,
          lines: [
            { speaker: null, mood: 'happy', text: theme.hugFinaleText(pName) },
          ],
          choices: finaleActions,
        },
        dance_s6_kiss_rival: {
          chapter: 6,
          pov: povId,
          danceTheme: theme.id,
          danceBadge: theme.badge,
          noKissChoice: true,
          bg: theme.balconyBg,
          locationLabel: `✨ ${theme.name} — MIDNIGHT KISS`,
          fx: theme.fx,
          sfx: 'fanfare',
          mood: 'in_love',
          stage: [
            { id: povId, x: 34, y: 2, scale: 0.94, pose: 'stand', z: 8 },
            { id: rivalId, x: 67, y: 2, scale: 0.95, pose: 'stand', z: 7 },
          ],
          lines: [
            { speaker: null, mood: 'in_love', text: kissFinR[0] },
            { speaker: rivalId, mood: 'in_love', text: kissFinR[1] },
          ],
          choices: finaleActions,
        },
        dance_s6_hug_rival: {
          chapter: 6,
          pov: povId,
          danceTheme: theme.id,
          danceBadge: theme.badge,
          noKissChoice: true,
          bg: theme.balconyBg,
          locationLabel: `✨ ${theme.name} — FINALE`,
          fx: theme.fx,
          mood: 'happy',
          stage: [
            { id: povId, x: 34, y: 2, scale: 0.94, pose: 'stand', z: 8 },
            { id: rivalId, x: 67, y: 2, scale: 0.95, pose: 'stand', z: 7 },
          ],
          lines: [
            { speaker: null, mood: 'happy', text: theme.hugFinaleText(rName) },
          ],
          choices: finaleActions,
        },
      };

      Object.assign(window.STORY_CH1, nodes);
      window.NatureGame.goToNode('dance_s2_entrance');
    };

    window.SchoolDance._pickDate = buildAfterDatePick;

    // If you ALREADY have a confirmed dance date from Chapters 2–5, go straight to getting ready with them!
    if (savedDanceDate && (savedDanceDate === 'solo' || window.CHARACTERS[savedDanceDate])) {
      buildAfterDatePick(savedDanceDate);
      return true;
    }

    // Otherwise, let you choose last-minute in Scene 1!
    const prepRomLvl = (window.NatureGame && window.NatureGame.getRomanceLevel) ? window.NatureGame.getRomanceLevel() : 5;
    const prepNoRom = prepRomLvl === 0;
    const dateChoices = eligible.map((id) => {
      const c = window.CHARACTERS[id];
      const shortName = c.name.split(' ')[0];
      const tag = (!prepNoRom && currentPartner === id) ? ' (Your Partner!)' : '';
      return {
        label: prepNoRom
          ? `✨ Head to the ${theme.name} with ${shortName} as friends!`
          : `✨ Go to the ${theme.name} with ${shortName}${tag}`,
        major: !prepNoRom && currentPartner === id,
        mood: prepNoRom ? 'happy' : 'in_love',
        action: 'dance_pick_date',
        danceDateId: id,
      };
    });
    dateChoices.push({
      label: prepNoRom
        ? `✨ Go Solo to the ${theme.name} and hang out with the whole crew!`
        : `✨ Go Solo to the ${theme.name} and see who sweeps you off your feet!`,
      mood: 'happy',
      action: 'dance_pick_date',
      danceDateId: 'solo',
    });
    dateChoices.push({
      label: `🎲 Switch Dance Theme (Currently: ${theme.badge})`,
      mood: 'happy',
      action: 'launch_school_dance_now',
    });

    window.STORY_CH1.dance_s1_prep = {
      chapter: 6,
      pov: povId,
      danceTheme: theme.id,
      danceBadge: theme.badge,
      noKissChoice: true,
      bg: 'assets/bg_lea_bedroom.png',
      locationLabel: `✨ SCENE 1/6 — GETTING READY FOR ${theme.name}`,
      fx: theme.fx,
      mood: 'happy',
      sfx: 'fanfare',
      stage: [{ id: povId, x: 50, y: 2, scale: 0.95, pose: 'stand', z: 8 }],
      lines: [
        { speaker: null, mood: 'happy', text: `Tonight’s special theme is ${theme.badge}! ${theme.entranceDesc}` },
        { speaker: null, mood: prepNoRom ? 'happy' : 'in_love', text: prepNoRom ? `You check your outfit one last time, grinning—who are you hanging out with at the ${theme.name.toLowerCase()} tonight, ${caller}?` : `Your heart flutters as you check your reflection one last time. Who are you taking to the ${theme.name.toLowerCase()} tonight, ${caller}?` },
      ],
      choices: dateChoices,
    };

    window.NatureGame.goToNode('dance_s1_prep');
    return true;
  }

  // ==========================================================================
  // MEND RELATIONSHIP CONVERSATION (3-Turn Sincere Make-Up Scene!)
  // ==========================================================================
  function launchMendConversation(targetId) {
    if (!window.NatureGame || !window.STORY_CH1 || !window.CHARACTERS[targetId]) return false;
    ensureMysteryBoysRegistered();
    const povId = window.NatureGame.getActivePovId ? window.NatureGame.getActivePovId() : 'lea';
    const povChar = window.CHARACTERS[povId] || window.CHARACTERS.lea;
    const targetChar = window.CHARACTERS[targetId];
    const caller = povChar ? povChar.name.split(' ')[0] : 'Lea';
    const name = targetChar.name.split(' ')[0];

    const existingRetM = window.NatureGame.getSavedDateReturnNode ? window.NatureGame.getSavedDateReturnNode() : null;
    const curId = window.NatureGame.getCurrentNodeId ? window.NatureGame.getCurrentNodeId() : 'start';
    if (!existingRetM && curId && !curId.startsWith('crush_date_') && !curId.startsWith('rom_scene_') && !curId.startsWith('dance_') && !curId.startsWith('walkin_') && !curId.startsWith('mend_')) {
      if (window.NatureGame.saveDateReturnNode) window.NatureGame.saveDateReturnNode(curId);
    }

    const stage = [
      { id: povId, x: 34, y: 2, scale: 0.93, pose: 'stand', z: 8 },
      { id: targetId, x: 67, y: 2, scale: 0.94, pose: 'stand', z: 7 },
    ];

    Object.assign(window.STORY_CH1, {
      mend_q1: {
        chapter: 6,
        pov: povId,
        noKissChoice: true,
        shuffleChoices: true,
        bg: 'assets/bg_bloom_plaza.png',
        locationLabel: `🤝 MEND QUEST — ${name.toUpperCase()} (1/5 • HARD • NEED 13/15 PTS)`,
        fx: 'sunlight',
        mood: 'nervous',
        sfx: 'click',
        setFlags: { mendPts: 0 },
        stage,
        lines: [
          { speaker: null, mood: 'nervous', text: `You catch up to ${name} in a quiet corner of Bloom Plaza. The second they see you, they stop cold and cross their arms, jaw tight.` },
          { speaker: targetId, mood: 'angry', text: `“What do you want, ${caller}? Because if you’re here to make excuses, save your breath.”` },
        ],
        choices: [
          {
            label: `“No excuses, ${name}. I messed up, and if you’re willing to hear me out for two minutes, I want to listen to your side too.”`,
            mood: 'sad',
            addFlags: { mendPts: 3 },
            next: 'mend_q2',
          },
          {
            label: `“I never meant to hurt you—I was just super stressed and wasn’t thinking straight!”`,
            mood: 'nervous',
            addFlags: { mendPts: 1 },
            next: 'mend_q2',
          },
          {
            label: `“I hate how awkward things are between us. Can’t we just call a truce and move on?”`,
            mood: 'nervous',
            addFlags: { mendPts: 0 },
            next: 'mend_q2',
          },
          {
            label: `“Look, we BOTH said things—you’re not completely innocent either.”`,
            mood: 'angry',
            addFlags: { mendPts: -2 },
            next: 'mend_q2',
          },
        ],
      },
      mend_q2: {
        chapter: 6,
        pov: povId,
        noKissChoice: true,
        shuffleChoices: true,
        bg: 'assets/bg_bloom_plaza.png',
        locationLabel: `🤝 MEND QUEST — ACCOUNTABILITY (2/5 • HARD • NEED 13/15 PTS)`,
        fx: 'sunlight',
        mood: 'sad',
        stage,
        lines: [
          { speaker: targetId, mood: 'sad', text: `${name} doesn’t uncross their arms. “You really hurt me, ${caller}. It felt like you didn’t care about how I’d feel at all.”` },
        ],
        choices: [
          {
            label: `“You’re completely right to feel that way. I was selfish, and you didn’t deserve to be treated like that.”`,
            mood: 'sad',
            addFlags: { mendPts: 3 },
            next: 'mend_q3',
          },
          {
            label: `“I DO care about you! I’ve been feeling terrible about this all week!”`,
            mood: 'sad',
            addFlags: { mendPts: 1 },
            next: 'mend_q3',
          },
          {
            label: `“I’m sorry you felt hurt—I honestly didn’t think it would be that big of a deal.”`,
            mood: 'nervous',
            addFlags: { mendPts: 0 },
            next: 'mend_q3',
          },
          {
            label: `“I already said I’m sorry—what else do you want me to say?”`,
            mood: 'angry',
            addFlags: { mendPts: -2 },
            next: 'mend_q3',
          },
        ],
      },
      mend_q3: {
        chapter: 6,
        pov: povId,
        noKissChoice: true,
        shuffleChoices: true,
        bg: 'assets/bg_bloom_plaza.png',
        locationLabel: `🤝 MEND QUEST — TRUST TEST (3/5 • HARD • NEED 13/15 PTS)`,
        fx: 'sunlight',
        mood: 'nervous',
        stage,
        lines: [
          { speaker: targetId, mood: 'nervous', text: `${name} watches you carefully, eyes narrowed. “Words are easy, ${caller}. How do I know you won’t just do the exact same thing again next week?”` },
        ],
        choices: [
          {
            label: `“You don’t have to take my word for it. Give me a chance to prove it through how I act from now on—at your pace.”`,
            mood: 'sad',
            addFlags: { mendPts: 3 },
            next: 'mend_q4',
          },
          {
            label: `“I promise on my Opal magic I’ll never mess up again—just trust me!”`,
            mood: 'nervous',
            addFlags: { mendPts: 1 },
            next: 'mend_q4',
          },
          {
            label: `“Because I really miss hanging out with you and I’m lonely without you!”`,
            mood: 'sad',
            addFlags: { mendPts: 0 },
            next: 'mend_q4',
          },
          {
            label: `“If you’re going to hold a grudge forever, maybe I shouldn’t have bothered.”`,
            mood: 'angry',
            addFlags: { mendPts: -2 },
            next: 'mend_q4',
          },
        ],
      },
      mend_q4: {
        chapter: 6,
        pov: povId,
        noKissChoice: true,
        shuffleChoices: true,
        bg: 'assets/bg_bloom_plaza.png',
        locationLabel: `🤝 MEND QUEST — BOUNDARIES (4/5 • HARD • NEED 13/15 PTS)`,
        fx: 'sunlight',
        mood: 'nervous',
        stage,
        lines: [
          { speaker: targetId, mood: 'sad', text: `${name} exhales slowly, looking away toward the lanterns. “Even if I forgive you, ${caller}, things aren’t magically going back to how they were overnight.”` },
        ],
        choices: [
          {
            label: `“I know—and I respect that completely. I’m not asking to skip past what happened; I just want to start from scratch if you’re okay with that.”`,
            mood: 'relaxed',
            addFlags: { mendPts: 3 },
            next: 'mend_q5',
          },
          {
            label: `“I get it… though maybe if we hang out later today it’ll feel normal again fast!”`,
            mood: 'happy',
            addFlags: { mendPts: 1 },
            next: 'mend_q5',
          },
          {
            label: `“Wait, so you’re still going to be mad at me even after I apologized?”`,
            mood: 'nervous',
            addFlags: { mendPts: 0 },
            next: 'mend_q5',
          },
          {
            label: `“Fine, whatever—let me know when you’re over it then.”`,
            mood: 'angry',
            addFlags: { mendPts: -2 },
            next: 'mend_q5',
          },
        ],
      },
      mend_q5: {
        chapter: 6,
        pov: povId,
        noKissChoice: true,
        shuffleChoices: true,
        bg: 'assets/bg_bloom_plaza.png',
        locationLabel: `🤝 MEND QUEST — FINAL MOMENT (5/5 • HARD • NEED 13/15 PTS)`,
        fx: 'sparkle',
        mood: 'nervous',
        stage,
        lines: [
          { speaker: null, mood: 'nervous', text: `Silence stretches between you under the courtyard lanterns. ${name} finally meets your eyes—still guarded, weighing every word you’ve said.` },
          { speaker: targetId, mood: 'nervous', text: `“Last question, ${caller}. Why did you actually come find me today?”` },
        ],
        choices: [
          {
            label: `“Because you deserved a real, honest apology—whether you decide to forgive me today or not.”`,
            mood: 'relaxed',
            addFlags: { mendPts: 3 },
            nextByFlagPoints: { flag: 'mendPts', min: 13, pass: 'mend_pass', fail: 'mend_fail' },
          },
          {
            label: `“Because I want us to be close again like before!”`,
            mood: 'happy',
            addFlags: { mendPts: 1 },
            nextByFlagPoints: { flag: 'mendPts', min: 13, pass: 'mend_pass', fail: 'mend_fail' },
          },
          {
            label: `“Because everyone at Linnet keeps staring at us when we walk past each other.”`,
            mood: 'nervous',
            addFlags: { mendPts: 0 },
            nextByFlagPoints: { flag: 'mendPts', min: 13, pass: 'mend_pass', fail: 'mend_fail' },
          },
          {
            label: `Shrug: “Figured I should at least try once.”`,
            mood: 'relaxed',
            addFlags: { mendPts: -2 },
            nextByFlagPoints: { flag: 'mendPts', min: 13, pass: 'mend_pass', fail: 'mend_fail' },
          },
        ],
      },
      mend_pass: {
        chapter: 6,
        pov: povId,
        noKissChoice: true,
        bg: 'assets/bg_bloom_plaza.png',
        locationLabel: `🤝 TRUCE EARNED WITH ${name.toUpperCase()}`,
        fx: 'sparkle',
        mood: 'happy',
        sfx: 'chime',
        stage,
        lines: [
          { speaker: null, mood: 'relaxed', text: `${name} lets out a long, quiet breath and finally lowers their arms—still careful, but the sharp anger in their eyes fades.` },
          { speaker: targetId, mood: 'relaxed', text: `“Okay, ${caller}… thank you for actually owning it and not rushing me. We’re not back to where we were yet, but… we can start fresh.”` },
          { speaker: null, mood: 'happy', text: `🤝 You earned a fresh start with ${name}! The hostility is cleared, though rebuilding real closeness will still take time.` },
        ],
        choices: [
          {
            label: `🤝 Nod sincerely: “Thank you, ${name}. I won’t waste this chance.” (Finish & return)`,
            major: true,
            action: 'mend_apply_success',
            targetId,
          },
        ],
      },
      mend_fail: {
        chapter: 6,
        pov: povId,
        noKissChoice: true,
        bg: 'assets/bg_bloom_plaza.png',
        locationLabel: `😔 MEND FAILED — ${name.toUpperCase()} WALKED AWAY`,
        fx: 'rain',
        mood: 'sad',
        stage,
        lines: [
          { speaker: targetId, mood: 'angry', text: `${name} shakes their head sharply and steps back. “That’s what I thought, ${caller}. You still don’t really get why I’m hurt. Please leave me alone.”` },
          { speaker: null, mood: 'sad', text: `They turn and walk away down the plaza. Mending failed—give them space and try again next chapter.` },
        ],
        choices: [
          { label: '▶ Return to Story', action: 'mend_apply_fail', targetId },
        ],
      },
    });
    window.NatureGame.goToNode('mend_q1');
    return true;
  }

  window.SchoolDance = {
    ensureMysteryBoysRegistered,
    getDanceStatusText,
    launchDanceBuildup,
    launchSchoolDance,
    launchStandaloneWalkIn,
    launchPartnerWalksOutOnYou,
    launchMendConversation,
    _pickDate: null,
  };
})();
