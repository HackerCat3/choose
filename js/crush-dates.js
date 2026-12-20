// Playable Romantic Dates for 9-10/10 Crush Story Mode!
// Includes: (1) Real acceptance check based on feelings, (2) Surprise "Run Into Someone!" encounters,
// and (3) Chance of really romantic, character-initiated kissing moments!

(() => {
  function getPairKissScene(a, b) {
    const key = [a, b].sort().join('|');
    const MAP = {
      'birkz|lea': 'assets/scene_ch6_birkz_hug.png',
      'lea|torrence': 'assets/scene_ch6_torrence_promise.png',
      'lea|weliem': 'assets/scene_ch6_weliem_oath.png',
      'iezen|torrence': 'assets/scene_pov_torrence_iezen.png',
      'birkz|ylera': 'assets/scene_pov_birkz_ylera.png',
      'weliem|ylera': 'assets/scene_pov_weliem_ylera.png',
      'birkz|iezen': 'assets/scene_pov_iezen_birkz.png',
      'iezen|weliem': 'assets/scene_pov_iezen_weliem.png',
    };
    return MAP[key] || null;
  }

  const DATE_SPOTS = [
    {
      id: 'fountain',
      title: 'Sunset at the Bloom Fountain',
      bg: 'assets/bg_bloom_plaza.png',
      fx: 'sunlight',
      intro: 'Golden sunset light turns the Bloom fountain into liquid gold as you and {name} walk together to a quiet stone bench.',
      midNarration: '{name} sits close enough that your shoulders brush, watching the sparkling mist drift between you.',
      midLine: 'Honestly? I’ve been waiting all day just to get some quiet time alone with you, {caller}.',
      choiceA: 'Slip your hand into {name}’s and lean your head on their shoulder',
      choiceB: 'Smile shyly and tell {name} they make your heart race',
      replyA: '{name}’s face glows bright pink as they lace their fingers gently through yours. {flair}.',
      replyB: '{name} laughs softly, blushing head-to-toe: You have no idea how long I’ve wanted to hear you say that.',
      climaxLine: 'The sunset fades into deep rose-gold as {name} turns to look straight into your eyes, holding both of your hands.',
    },
    {
      id: 'woods',
      title: 'Picnic in the Purple-Flower Woods',
      bg: 'assets/bg_purple_woods.png',
      fx: 'sunlight',
      intro: 'Soft purple blossoms drift down like snow in the hidden woods clearing where {name} laid out a cozy blanket and warm dimpleberry muffins.',
      midNarration: '{name} hands you the biggest muffin with a sheepish grin, brushing a stray purple petal out of your hair.',
      midLine: 'Everything at Linnet is so loud and chaotic… being out here with you feels like our own little world.',
      choiceA: 'Tuck a purple flower behind {name}’s ear',
      choiceB: 'Scoot closer until your knees touch and smile up at {name}',
      replyA: '{name} freezes for a heartbeat, grinning so wide it makes your stomach flip. {flair}.',
      replyB: '{name}’s breath catches—they gently reach over and rest their hand right on top of yours. {flair}.',
      climaxLine: 'As golden sunbeams slant through the purple branches, {name} leans just an inch closer, smiling softly.',
    },
    {
      id: 'tea',
      title: 'Cozy Booth at Bloom Tea Shop',
      bg: 'assets/bg_bloom_tea.png',
      fx: 'sunlight',
      intro: 'Warm chocolatey steam rises between your mugs in the quiet back booth of Bloom Tea Shop—just you and {name}.',
      midNarration: 'Across the tiny wooden table, {name} keeps glancing up at you over their cup and smiling every time you catch them.',
      midLine: 'Okay, real talk—is it crazy that I already think about you way more than any of my classes?',
      choiceA: 'Reach across the table and hold {name}’s hands',
      choiceB: 'Blush bright pink: Not crazy at all… because I’m the exact same way.',
      replyA: '{name} immediately squeezes your hands back, eyes sparkling warmly. {flair}.',
      replyB: '{name} breaks into the biggest, happiest grin and reaches across to link their pinky with yours. {flair}.',
      climaxLine: 'When you step outside into the warm Bloom breeze, {name} stops beside the doorway, not ready to let the date end.',
    },
    {
      id: 'twilight',
      title: 'Twilight Mist Walk',
      bg: 'assets/bg_woods_spot.png',
      fx: 'mist',
      intro: 'Silver twilight mist curls around the quiet forest trail as you and {name} walk slowly side by side under the first stars.',
      midNarration: 'Neither of you rushes; every few steps, {name}’s hand brushes against yours until they finally hold on.',
      midLine: 'I think I’m falling for you way harder than I ever expected, {caller}.',
      choiceA: 'Squeeze their hand tight: I’m falling for you too.',
      choiceB: 'Pull {name} into a long, warm hug under the stars',
      replyA: '{name} exhales with a dizzy, relieved smile, stepping right into your space. {flair}.',
      replyB: '{name} wraps both arms around you immediately, resting their chin lightly by your head. {flair}.',
      climaxLine: 'Under the shimmering twilight sky, everything goes completely still as {name} looks at you like you’re the only person in Nature.',
    },
    {
      id: 'lantern_dance',
      title: 'Slow-Dancing Under Floating Lanterns',
      bg: 'assets/bg_bloom_plaza.png',
      fx: 'sunlight',
      intro: 'Glowing paper lanterns drift across Bloom Plaza as soft music floats from the tea shop—and {name} holds out a hand with a playful bow.',
      midNarration: 'The lantern light turns the plaza golden as {name} pulls you gently onto the cobblestones.',
      midLine: 'May I have this dance, {caller}? Warning: I’m terrible at dancing, so you’ll have to hold on tight.',
      choiceA: 'Take {name}’s hand and let them spin you under the lanterns',
      choiceB: 'Step close, wrap your arms around {name}’s neck, and sway slowly',
      replyA: '{name} spins you right into their chest—both of you burst out laughing, suddenly inches apart. {flair}.',
      replyB: '{name}’s hands settle gently at your waist as the music slows, their eyes shining warm gold in the lantern light. {flair}.',
      climaxLine: 'Mid-sway, the music fades to a hush as {name} smiles softly right beneath a glowing lantern.',
    },
    {
      id: 'shared_scarf',
      title: 'Snowy Courtyard & One Shared Scarf',
      bg: 'assets/bg_mist_snow_house.png',
      fx: 'snow',
      intro: 'Flurries swirl around the mist-and-snow steps, and when you shiver once, {name} immediately loops half of their warm scarf right around your neck—pulling you snug against them!',
      midNarration: 'Snowflakes catch in {name}’s hair as the two of you sit side-by-side on the snowy steps.',
      midLine: 'There—now we’re literally tied together. Guess you can’t escape me now, {caller}.',
      choiceA: 'Tug the scarf gently to pull {name} even closer',
      choiceB: 'Tuck your freezing hands right into {name}’s warm coat pockets',
      replyA: '{name} stumbles forward half a step with a startled laugh, cheeks pinker than the winter sunset. {flair}.',
      replyB: '{name} catches your cold fingers inside their pocket and warms them between both hands, grinning softly. {flair}.',
      climaxLine: 'Snowflakes drift slowly between your faces as {name} tugs the shared scarf one inch closer.',
    },
    {
      id: 'flour_fight',
      title: 'Dimpleberry Muffin Baking Date',
      bg: 'assets/bg_bloom_tea.png',
      fx: 'sunlight',
      intro: 'Your baking date goes hilariously sideways—within five minutes, {name} has flour across their cheek and a smudge right on the tip of your nose!',
      midNarration: 'Warm cinnamon and dimpleberry steam fills the kitchen as {name} tries and fails to stop laughing.',
      midLine: 'Hold still—you’ve got flour right there. No, seriously, stop laughing or I’ll make it worse!',
      choiceA: 'Boop {name}’s nose with a tiny pinch of flour right back',
      choiceB: 'Stay completely still as {name} leans close to brush the flour off your cheek',
      replyA: '{name} gasps in mock outrage, catches both of your wrists, and laughs so hard they lean their forehead against yours. {flair}.',
      replyB: '{name}’s thumb brushes softly across your cheek—and suddenly neither of you is laughing anymore, your hearts pounding. {flair}.',
      climaxLine: 'With flour still dusting both of your noses, {name} grins softly right beside the mixing bowls.',
    },
    {
      id: 'rain_shelter',
      title: 'Rainstorm Shelter in Bloom',
      bg: 'assets/bg_bloom_plaza.png',
      fx: 'rain',
      intro: 'A sudden warm downpour sweeps across Bloom Plaza, forcing you and {name} to duck shoulder-to-shoulder under a tiny flower-covered archway!',
      midNarration: 'There’s barely room for two—you’re standing so close you can feel {name}’s heartbeat racing right beside yours.',
      midLine: 'Whoa… okay, I’m not even mad about the rain anymore. You look kind of magical right now, {caller}.',
      choiceA: 'Reach up and brush a raindrop off {name}’s cheek',
      choiceB: 'Step even closer and lace your fingers with {name}’s',
      replyA: '{name}’s breath hitches—they lean gently into your hand, eyes sparkling with pure adoration. {flair}.',
      replyB: '{name} squeezes your hand tight, pulling you safely out of the rain and smiling softly down at you. {flair}.',
      climaxLine: 'Outside the archway, rain patters softly on the petals as {name} looks straight into your eyes.',
    },
    {
      id: 'truth_or_dare',
      title: 'Truth or Dare by the Fountain',
      bg: 'assets/bg_bloom_plaza.png',
      fx: 'sunlight',
      intro: 'Sitting on the edge of the sparkling Bloom fountain, {name} flips a shiny coin with a mischievous grin.',
      midNarration: 'Cool fountain spray sparkles in the air as {name} leans forward on their elbows, watching you.',
      midLine: 'Truth or dare, {caller}? And no chickening out—I’m picking truth next if you’re brave enough.',
      choiceA: 'Pick Truth: Ask {name} when they first realized they liked you',
      choiceB: 'Pick Dare: Dare {name} to tell you their biggest secret right now',
      replyA: '{name}’s ears go bright red: Honestly? The very first time you laughed and looked at me like I mattered. {flair}.',
      replyB: '{name} looks straight into your eyes, all teasing gone: My biggest secret? Every single day I wake up hoping I’ll get to see you. {flair}.',
      climaxLine: 'My turn for a dare, {name} whispers with a fluttering smile, leaning in close.',
    },
    {
      id: 'starry_woods',
      title: 'Stargazing in the Purple Woods',
      bg: 'assets/bg_purple_woods.png',
      fx: 'mist',
      intro: 'Just before dusk, {name} pulls you gently by the hand into the quiet purple-flower clearing as the very first stars blink awake above the trees.',
      midNarration: 'Lying back on the mossy grass together, the whole sky above Nature shimmers like an opal.',
      midLine: 'Everyone thinks Nature is all about powers and scores… honestly? The most magical thing here is getting to be with you, {caller}.',
      choiceA: 'Rest your head on {name}’s shoulder and watch the stars together',
      choiceB: 'Look straight into {name}’s eyes and whisper how much you like them',
      replyA: '{name} gently wraps an arm around you, pulling you snug against their side. {flair}.',
      replyB: '{name} cups your cheek softly, smiling with pure happiness in their eyes. {flair}.',
      climaxLine: 'Under the canopy of purple petals and starlight, {name} tilts your chin up gently.',
    },
    {
      id: 'doorstep_goodnight',
      title: 'Twilight Walk & Front-Door Goodnight',
      bg: 'assets/scene_ch1_mansion.png',
      fx: 'mist',
      intro: '{name} walks you all the way to the front steps at twilight—yet neither of you lets go of the other’s hand when it’s time to say goodnight.',
      midNarration: 'Warm porch light glows across the steps as {name} shifts from foot to foot, not wanting to leave.',
      midLine: 'I know I should Mist home before it gets too late… I just really don’t want to say bye to you yet, {caller}.',
      choiceA: 'Step down one stair so you’re eye-to-eye and smile softly',
      choiceB: 'Hold onto {name}’s sleeve: Stay five more minutes—please?',
      replyA: '{name} catches their breath, smiling softly as the opal moon glows above you both. {flair}.',
      replyB: '{name} grins immediately, stepping right back up beside you: Make it ten minutes—I’m not going anywhere. {flair}.',
      climaxLine: 'Right on the front steps under the opal moon, {name} pulls you close for a lingering goodnight.',
    },
  ];

  const POWER_FLAIRS = {
    torrence: 'A warm gust of Wind swirls sparkling mist around you both',
    birkz: 'His Gravity flickers and tiny purple petals float right off the ground',
    weliem: 'His cool, guarded walls melt into the rarest, brightest smile',
    lea: 'Her opalescent hair bursts into glowing rose-pink and gold',
    ylera: 'Pastel pink Mist curls happily around the two of you',
    iezen: 'The twilight clouds part into a tiny shimmering rainbow',
  };

  let returnNodeId = null;

  function fill(str, vars) {
    return str
      .replace(/\{name\}/g, vars.name)
      .replace(/\{caller\}/g, vars.caller)
      .replace(/\{flair\}/g, vars.flair);
  }

  function getDateAcceptChance(povId, targetId) {
    if (!window.NatureGame) return 30;
    if (window.NatureGame.isDatingTarget && window.NatureGame.isDatingTarget(povId, targetId)) return 96;
    const pair = window.NatureGame.getPairInfo ? window.NatureGame.getPairInfo(povId, targetId) : null;
    if (!pair || !pair.bToA) return 10;
    const rel = pair.bToA.rel;
    const score = pair.bToA.score || 0;
    if (rel === 'enemy' || rel === 'wary') return 0;
    if (rel === 'dating') return 96;
    if (score < 20 && rel !== 'crush' && rel !== 'big_crush') return 0;
    let chance = 0;
    if (rel === 'big_crush') chance = Math.min(85, 65 + Math.round(score * 0.25));
    else if (rel === 'crush') chance = Math.min(65, 36 + Math.round(score * 0.35));
    else if (rel === 'best_friend' || rel === 'close_friend') chance = Math.min(42, 18 + Math.round(score * 0.3));
    else if (rel === 'friend') chance = Math.min(22, 6 + Math.round(score * 0.25));
    else chance = 0;
    const gf = window.NatureGame.getBoyCurrentGirlfriend ? window.NatureGame.getBoyCurrentGirlfriend(targetId) : null;
    if (gf && gf.id !== povId && chance > 0) chance = Math.max(10, chance - 15);
    return Math.max(0, Math.min(96, chance));
  }

  function requestDate(targetId, fromModal = false, spotId = null) {
    if (!window.NatureGame || !window.CHARACTERS[targetId]) return false;
    const povId = window.NatureGame.getActivePovId ? window.NatureGame.getActivePovId() : 'lea';
    const povChar = window.CHARACTERS[povId] || window.CHARACTERS.lea;
    const targetChar = window.CHARACTERS[targetId];
    const caller = povChar ? povChar.name.split(' ')[0] : 'Lea';
    const name = targetChar.name.split(' ')[0];

    if (window.NatureGame.isDateOnCooldown && window.NatureGame.isDateOnCooldown(povId, targetId)) {
      if (window.ArcadeAudio) window.ArcadeAudio.click();
      if (window.NatureGame.showDateDeclineMessage) {
        window.NatureGame.showDateDeclineMessage(`You already asked ${name} on a date this chapter — try again next chapter!`, fromModal);
      }
      return false;
    }

    const chance = getDateAcceptChance(povId, targetId);
    const accepted = (Math.random() * 100) < chance;

    if (!accepted) {
      if (window.ArcadeAudio) window.ArcadeAudio.click();
      if (window.NatureGame.setDateCooldown) window.NatureGame.setDateCooldown(povId, targetId);
      const declineMsg = chance === 0
        ? `${name} crosses their arms and shakes their head. No way, ${caller}—not right now. (Date accept chance: 0%)`
        : `${name} rubs the back of their neck with an apologetic smile. Uh, maybe another time, ${caller}? I’m not really ready for a date yet. (Try again next chapter — chance was ${chance}%)`;
      if (window.NatureGame.showDateDeclineMessage) {
        window.NatureGame.showDateDeclineMessage(declineMsg, fromModal);
      }
      return false;
    }

    if (window.ArcadeAudio) window.ArcadeAudio.fanfare();
    launchDate(targetId, spotId);
    return true;
  }

  function pickBystander(povId, targetId) {
    const hasMet = (id) => !window.NatureGame || !window.NatureGame.hasMet || window.NatureGame.hasMet(id);
    const candidates = ['lezel', 'colper', 'ylera', 'torrence', 'birkz', 'weliem', 'iezen']
      .filter((id) => id !== povId && id !== targetId && window.CHARACTERS[id] && hasMet(id));
    if (!candidates.length) return null;
    const id = candidates[Math.floor(Math.random() * candidates.length)];
    const c = window.CHARACTERS[id];
    const bName = c.name.split(' ')[0];
    let lines = [];
    if (id === 'lezel') {
      lines = [
        { speaker: null, mood: 'embarrassed', text: `Footsteps pause right beside the path—and Lezel spots the two of you together, beaming with a knowing mom-grin!` },
        { speaker: 'lezel', mood: 'embarrassed', text: `Oh! Don’t mind me—I’m just passing through! Have a wonderful date, you two—and don’t forget to be home before dark!` },
      ];
    } else if (id === 'ylera') {
      lines = [
        { speaker: null, mood: 'surprised', text: `Suddenly, a swirl of silver Mist pops right beside you—and Ylera gasps loud enough for all of Bloom to hear!` },
        { speaker: 'ylera', mood: 'embarrassed', text: `OMG!! ARE YOU TWO ON A DATE?! Wait—don’t move, I’m literally Misting away right now, pretend you never saw me!!` },
      ];
    } else if (id === 'iezen') {
      lines = [
        { speaker: null, mood: 'surprised', text: `Wait—Iezen walks right past the path, stops dead in her tracks, and stares wide-eyed at the two of you together!` },
        { speaker: 'iezen', mood: 'embarrassed', text: `Excuse me?! Since when are YOU two going on romantic dates?!` },
      ];
    } else if (id === 'colper') {
      lines = [
        { speaker: null, mood: 'embarrassed', text: `Footsteps crunch nearby—and Colper turns the corner holding groceries, blinking in total dad-surprise!` },
        { speaker: 'colper', mood: 'embarrassed', text: `Oh! Well—uh, hello there! Have a nice time, you two… just don’t stay out too late, okay?` },
      ];
    } else {
      // Romantic rival bump-in (Torrence, Birkz, or Weliem!)
      lines = [
        { speaker: null, mood: 'surprised', text: `Out of nowhere, ${bName} rounds the corner and freezes the second he sees how close you and ${window.CHARACTERS[targetId].name.split(' ')[0]} are sitting!` },
        { speaker: id, mood: 'embarrassed', text: `Oh—sorry, didn’t realize you two were… busy. I’ll just leave you alone.` },
      ];
    }
    return { id, name: bName, lines };
  }

  const usedDateSpotIds = new Set();

  function pickFreshDateSpot(spotId) {
    if (spotId) {
      const exact = DATE_SPOTS.find((s) => s.id === spotId);
      if (exact) return exact;
    }
    let unseen = DATE_SPOTS.filter((s) => !usedDateSpotIds.has(s.id));
    if (unseen.length === 0) {
      usedDateSpotIds.clear();
      unseen = DATE_SPOTS;
    }
    const chosen = unseen[Math.floor(Math.random() * unseen.length)];
    usedDateSpotIds.add(chosen.id);
    return chosen;
  }

  function launchDate(targetId, spotId) {
    if (!window.NatureGame || !window.STORY_CH1) return;
    const povId = window.NatureGame.getActivePovId ? window.NatureGame.getActivePovId() : 'lea';
    const povChar = window.CHARACTERS[povId] || window.CHARACTERS.lea;
    const targetChar = window.CHARACTERS[targetId];
    if (!targetChar) return;

    const spot = pickFreshDateSpot(spotId);
    const caller = povChar ? povChar.name.split(' ')[0] : 'Lea';
    const name = targetChar.name.split(' ')[0];
    const flair = POWER_FLAIRS[targetId] || 'Warm Natural energy shimmers around you both';
    const vars = { name, caller, flair };

    const curId = window.NatureGame.getCurrentNodeId ? window.NatureGame.getCurrentNodeId() : 'start';
    if (curId && !curId.startsWith('crush_date_')) {
      returnNodeId = curId;
      if (window.NatureGame.saveDateReturnNode) window.NatureGame.saveDateReturnNode(curId);
    } else if (window.NatureGame.getSavedDateReturnNode && window.NatureGame.getSavedDateReturnNode()) {
      returnNodeId = window.NatureGame.getSavedDateReturnNode();
    }
    const stage = [
      { id: povId, x: 35, y: 2, scale: 0.94, pose: 'stand', z: 8 },
      { id: targetId, x: 67, y: 2, scale: 0.95, pose: 'stand', z: 7 },
    ];

    const isDatingNow = window.NatureGame.isDatingTarget ? window.NatureGame.isDatingTarget(povId, targetId) : false;
    const alreadyKissed = window.NatureGame.hasKissed ? window.NatureGame.hasKissed(povId, targetId) : false;

    // If the boy on this date is already dating someone else, she finds out, breaks up with him, & makes the other girl her ENEMY!
    const boysList = ['torrence', 'birkz', 'weliem'];
    const dateBoyId = boysList.includes(povId) ? povId : (boysList.includes(targetId) ? targetId : null);
    const dateGirlId = dateBoyId ? (dateBoyId === povId ? targetId : povId) : null;
    let cheatingBreakup = null;
    if (dateBoyId && dateGirlId && window.NatureGame.checkBoyCheatingBreakup) {
      cheatingBreakup = window.NatureGame.checkBoyCheatingBreakup(dateBoyId, dateGirlId, 'date');
    }

    // ~65% chance of running into someone during the date — or 100% confrontation if he was dating someone else!
    const runIntoSomeone = Boolean(cheatingBreakup) || Math.random() < 0.65;
    let bystander = null;
    if (cheatingBreakup) {
      const gf = cheatingBreakup.gf;
      const boyShort = cheatingBreakup.boyShort;
      const rivalShort = cheatingBreakup.otherGirlShort;
      if (cheatingBreakup.brokeUp) {
        bystander = {
          id: gf.id,
          name: gf.shortName,
          isCheatingConfrontation: true,
          lines: [
            {
              speaker: null,
              mood: 'angry',
              text: `Suddenly, footsteps storm straight onto the path—${gf.shortName} freezes and glares at the two of you in total fury!`,
            },
            {
              speaker: window.CHARACTERS[gf.id] ? gf.id : null,
              mood: 'angry',
              text: `That’s IT!! ${boyShort}, I already warned you—and now you’re on a romantic date with ${rivalShort}?! We are OVER—and ${rivalShort}, don’t ever talk to me again! You’re my enemy now!`,
            },
            {
              speaker: null,
              mood: 'embarrassed',
              text: `💔 ${gf.shortName} broke up with ${boyShort} on the spot and stormed away—she now considers ${rivalShort} her ENEMY!`,
            },
          ],
        };
      } else {
        bystander = {
          id: gf.id,
          name: gf.shortName,
          isCheatingConfrontation: true,
          lines: [
            {
              speaker: null,
              mood: 'surprised',
              text: `Uh-oh… ${gf.shortName} walks right past the path, stops dead in her tracks, and stares at how close ${boyShort} and ${rivalShort} are!`,
            },
            {
              speaker: window.CHARACTERS[gf.id] ? gf.id : null,
              mood: 'angry',
              text: `Wait a second… ${boyShort}?! What are you doing out here with ${rivalShort} like this? Don’t push me—one more stunt like this and we’re DONE!`,
            },
            {
              speaker: null,
              mood: 'embarrassed',
              text: `⚠️ ${gf.shortName} glares daggers at ${rivalShort} before walking off—tension is at the breaking point (${cheatingBreakup.tension}/3)!`,
            },
          ],
        };
      }
    } else if (runIntoSomeone) {
      bystander = pickBystander(povId, targetId);
    }

    // ~60% chance of a super romantic character-initiated kiss climax!
    const superRomanticClimax = Math.random() < 0.65;
    const climaxTarget = superRomanticClimax ? 'crush_date_super_romantic' : 'crush_date_climax';
    const needsCoupleStyle = !window.NatureGame.getCoupleStyle || !window.NatureGame.getCoupleStyle();
    const preClimaxNext = needsCoupleStyle ? 'crush_date_couple_style' : climaxTarget;
    const afterMidNext = bystander ? 'crush_date_bump_in' : preClimaxNext;

    const climaxChoices = [];
    if (isDatingNow) {
      climaxChoices.push({
        label: `♥ Share a long, deeply romantic kiss with ${name}`,
        major: true,
        mood: 'in_love',
        love: { [targetId]: 18 },
        boyLove: { [targetId]: 18 },
        next: 'crush_date_kiss_long',
      });
    } else if (!alreadyKissed) {
      climaxChoices.push({
        label: `♥ Lean in for your very first kiss with ${name}`,
        major: true,
        mood: 'in_love',
        love: { [targetId]: 18 },
        boyLove: { [targetId]: 18 },
        setRel: { [targetId]: 'big_crush' },
        setBoyRel: { [targetId]: 'big_crush' },
        next: 'crush_date_kiss_first',
      });
    } else {
      climaxChoices.push({
        label: `♥ Share a long, sweet kiss with ${name}`,
        major: true,
        mood: 'in_love',
        love: { [targetId]: 16 },
        boyLove: { [targetId]: 16 },
        next: 'crush_date_kiss_long',
      });
    }
    if (!isDatingNow) {
      climaxChoices.push({
        label: `💞 Ask ${name} to be your ${targetId === 'lea' || targetId === 'ylera' || targetId === 'iezen' ? 'girlfriend' : 'boyfriend'}!`,
        mood: 'in_love',
        action: 'date_askout_target',
        targetId,
      });
    }
    climaxChoices.push({
      label: `♥ Hug ${name} tight and walk home hand-in-hand`,
      mood: 'happy',
      love: { [targetId]: 10 },
      boyLove: { [targetId]: 10 },
      next: 'crush_date_hug_end',
    });

    const nodes = {
      crush_date_start: {
        chapter: 6,
        pov: povId,
        noKissChoice: true,
        bg: spot.bg,
        locationLabel: `♥ DATE WITH ${name.toUpperCase()} — ${spot.title.toUpperCase()}`,
        fx: spot.fx,
        mood: 'in_love',
        sfx: 'chime',
        stage,
        lines: [
          { speaker: targetId, mood: 'in_love', text: `Yes! I’d love to go on a date with you, ${caller}!` },
          { speaker: null, mood: 'in_love', text: fill(spot.intro, vars) },
          { speaker: null, mood: 'in_love', text: fill(spot.midNarration, vars) },
          { speaker: targetId, mood: 'in_love', text: fill(spot.midLine, vars) },
        ],
        choices: [
          {
            label: fill(spot.choiceA, vars),
            mood: 'in_love',
            love: { [targetId]: 10 },
            boyLove: { [targetId]: 10 },
            setRel: { [targetId]: isDatingNow ? 'dating' : 'crush' },
            setBoyRel: { [targetId]: isDatingNow ? 'dating' : 'crush' },
            next: 'crush_date_mid_a',
          },
          {
            label: fill(spot.choiceB, vars),
            mood: 'in_love',
            love: { [targetId]: 10 },
            boyLove: { [targetId]: 10 },
            setRel: { [targetId]: isDatingNow ? 'dating' : 'crush' },
            setBoyRel: { [targetId]: isDatingNow ? 'dating' : 'crush' },
            next: 'crush_date_mid_b',
          },
        ],
      },
      crush_date_mid_a: {
        chapter: 6,
        pov: povId,
        noKissChoice: true,
        bg: spot.bg,
        locationLabel: `♥ DATE WITH ${name.toUpperCase()}`,
        fx: spot.fx,
        mood: 'in_love',
        stage,
        lines: [{ speaker: null, mood: 'in_love', text: fill(spot.replyA, vars) }],
        next: afterMidNext,
      },
      crush_date_mid_b: {
        chapter: 6,
        pov: povId,
        noKissChoice: true,
        bg: spot.bg,
        locationLabel: `♥ DATE WITH ${name.toUpperCase()}`,
        fx: spot.fx,
        mood: 'in_love',
        stage,
        lines: [{ speaker: null, mood: 'in_love', text: fill(spot.replyB, vars) }],
        next: afterMidNext,
      },
      crush_date_couple_style: {
        chapter: 6,
        pov: povId,
        noKissChoice: true,
        bg: spot.bg,
        locationLabel: `♥ DATE WITH ${name.toUpperCase()} — WHAT KIND OF COUPLE?`,
        fx: spot.fx,
        mood: 'in_love',
        stage,
        lines: [
          { speaker: null, mood: 'in_love', text: `${name} looks over at you with a soft, curious smile, squeezing your hand.` },
          { speaker: targetId, mood: 'in_love', text: `Hey, ${caller}… when we’re together at Linnet and Bloom, what kind of couple do you want us to be?` },
        ],
        choices: [
          {
            label: '📣 Show it loud, show it proud! Hold hands & kiss right in front of everyone!',
            action: 'set_couple_style',
            coupleStyle: 'loud_proud',
            mood: 'in_love',
            love: { [targetId]: 8 },
            boyLove: { [targetId]: 8 },
            next: climaxTarget,
          },
          {
            label: '🌙 A sweet, private couple — quiet glances in public, deeply romantic alone',
            action: 'set_couple_style',
            coupleStyle: 'private',
            mood: 'in_love',
            love: { [targetId]: 8 },
            boyLove: { [targetId]: 8 },
            next: climaxTarget,
          },
          {
            label: '✨ Playful & teasing — best friends who flirt and laugh nonstop',
            action: 'set_couple_style',
            coupleStyle: 'playful',
            mood: 'happy',
            love: { [targetId]: 8 },
            boyLove: { [targetId]: 8 },
            next: climaxTarget,
          },
          {
            label: '🤫 A thrilling secret romance — nobody at Linnet knows yet!',
            action: 'set_couple_style',
            coupleStyle: 'secret',
            mood: 'embarrassed',
            love: { [targetId]: 8 },
            boyLove: { [targetId]: 8 },
            next: climaxTarget,
          },
        ],
      },
      crush_date_climax: {
        chapter: 6,
        pov: povId,
        noKissChoice: true,
        bg: spot.bg,
        locationLabel: `♥ DATE WITH ${name.toUpperCase()} — UNDER THE SKY`,
        fx: spot.fx,
        mood: 'in_love',
        stage,
        lines: [{ speaker: null, mood: 'in_love', text: fill(spot.climaxLine, vars) }],
        choices: climaxChoices,
      },
      crush_date_super_romantic: {
        chapter: 6,
        pov: povId,
        noKissChoice: true,
        bg: spot.bg,
        locationLabel: `♥ DATE WITH ${name.toUpperCase()} — HEARTBEAT MOMENT`,
        fx: spot.fx,
        sfx: 'chime',
        mood: 'in_love',
        stage,
        lines: [
          { speaker: null, mood: 'in_love', text: fill(spot.climaxLine, vars) },
          { speaker: null, mood: 'in_love', text: `${name} gently reaches up to brush a strand of hair behind your ear, their hand warm against your cheek. ${flair}.` },
          { speaker: targetId, mood: 'in_love', text: `${caller}… I’ve been wanting to kiss you this entire date. Can I?` },
        ],
        choices: [
          {
            label: `♥ Smile and kiss ${name} right back—a long, breathtaking kiss`,
            major: true,
            mood: 'in_love',
            love: { [targetId]: 20 },
            boyLove: { [targetId]: 20 },
            setRel: { [targetId]: isDatingNow ? 'dating' : 'big_crush' },
            setBoyRel: { [targetId]: isDatingNow ? 'dating' : 'big_crush' },
            next: 'crush_date_kiss_long',
          },
          {
            label: `♥ Blush bright pink and give ${name} a sweet, shy kiss`,
            mood: 'in_love',
            love: { [targetId]: 16 },
            boyLove: { [targetId]: 16 },
            next: 'crush_date_kiss_first',
          },
          {
            label: `♥ Laugh softly and pull ${name} into a tight hug instead`,
            mood: 'happy',
            love: { [targetId]: 10 },
            boyLove: { [targetId]: 10 },
            next: 'crush_date_hug_end',
          },
        ],
      },
      crush_date_kiss_long: {
        chapter: 6,
        pov: povId,
        noKissChoice: true,
        markKissTarget: targetId,
        get setFlags() {
          return (window.NatureGame && window.NatureGame.getCoupleStyle && window.NatureGame.getCoupleStyle() === 'loud_proud')
            ? { loudProudKissedPublic: true, loudProudKissPartner: targetId }
            : undefined;
        },
        bg: spot.bg,
        locationLabel: `♥ DATE WITH ${name.toUpperCase()} — BREATHLESS KISS`,
        fx: spot.fx,
        sfx: 'fanfare',
        mood: 'in_love',
        stage,
        get lines() {
          const isLoud = Boolean(window.NatureGame && window.NatureGame.getCoupleStyle && window.NatureGame.getCoupleStyle() === 'loud_proud');
          if (isLoud) {
            const cheerId = (povId === 'ylera' || targetId === 'ylera')
              ? (povId !== 'lea' && targetId !== 'lea' && window.CHARACTERS.lea ? 'lea' : (povId !== 'birkz' && targetId !== 'birkz' ? 'birkz' : 'iezen'))
              : 'ylera';
            const cheerName = (window.CHARACTERS[cheerId] && window.CHARACTERS[cheerId].name.split(' ')[0]) || 'Ylera';
            return [
              { speaker: null, mood: 'in_love', text: `Right out in the open, ${name} gently cradles your face in both hands, pulls you close, and kisses you long, deeply, and fearlessly. ${flair}!` },
              { speaker: null, mood: 'in_love', text: `Across Bloom, a small crowd of Linnet classmates—and ${cheerName}!—catch sight of the two of you and erupt into cheers and gasps!` },
              { speaker: cheerId, mood: 'happy', text: `YES!! LINNET’S OFFICIAL POWER COUPLE!! WAIT TILL EVERYONE HEARS ABOUT THIS!!` },
              { speaker: targetId, mood: 'in_love', text: `Let them all see, ${caller}! Show it loud, show it proud—I’m crazy about you.` },
              { speaker: null, mood: 'in_love', text: `(Storyline Shifted: Word of your famous Loud & Proud kiss is spreading all across Linnet—friends, rivals, and parents will react to it!)` },
            ];
          }
          return [
            { speaker: null, mood: 'in_love', text: `Time seems to stop as ${name} gently cradles your face in both hands, pulls you close, and kisses you softly, then deeper—long, warm, and breathtaking. ${flair}!` },
            { speaker: null, mood: 'in_love', text: `Your heart hammers against your ribs as you melt into their arms, the whole world of Nature glowing rose-gold around the two of you.` },
            { speaker: null, mood: 'in_love', text: `When you finally pull apart, ${name} rests their forehead softly against yours, smiling like they’re completely enchanted.` },
            { speaker: targetId, mood: 'in_love', text: `Whoa… ${caller}, I never want this date to end. You’re literally everything to me.` },
            { speaker: povId, mood: 'in_love', text: `Best date ever. Don’t let go of my hand yet, okay?` },
          ];
        },
        choices: [
          { label: '▶ Return to Story', action: 'return_from_date' },
          { label: '♥ Open Relationships', action: 'open_love' },
        ],
      },
      crush_date_kiss_first: {
        chapter: 6,
        pov: povId,
        noKissChoice: true,
        markKissTarget: targetId,
        bg: spot.bg,
        locationLabel: `♥ DATE WITH ${name.toUpperCase()} — ${alreadyKissed ? 'SWEET KISS' : 'FIRST KISS!'}`,
        fx: spot.fx,
        sfx: 'fanfare',
        mood: 'in_love',
        stage,
        lines: [
          { speaker: null, mood: 'in_love', text: `Everything goes quiet as you and ${name} lean in and share a sweet, breathless ${alreadyKissed ? 'kiss' : 'first kiss'}. ${flair}!` },
          { speaker: targetId, mood: 'in_love', text: `Whoa… ${caller}, my heart is beating so fast right now. I’ve been wanting to do that forever.` },
          { speaker: povId, mood: 'in_love', text: `Me too. I’m so glad it was with you, ${name}.` },
        ],
        choices: [
          { label: '▶ Return to Story', action: 'return_from_date' },
          { label: '♥ Open Relationships', action: 'open_love' },
        ],
      },
      crush_date_hug_end: {
        chapter: 6,
        pov: povId,
        noKissChoice: true,
        bg: spot.bg,
        locationLabel: `♥ DATE WITH ${name.toUpperCase()} — HAND IN HAND`,
        fx: spot.fx,
        sfx: 'chime',
        mood: 'in_love',
        stage,
        lines: [
          { speaker: null, mood: 'in_love', text: `You wrap ${name} in a warm, tight hug before walking back hand-in-hand, both of you smiling the entire way.` },
          { speaker: targetId, mood: 'in_love', text: `Same time tomorrow, ${caller}? I already miss you.` },
        ],
        choices: [
          { label: '▶ Return to Story', action: 'return_from_date' },
          { label: '♥ Open Relationships', action: 'open_love' },
        ],
      },
    };

    if (bystander) {
      const bumpStage = window.CHARACTERS[bystander.id]
        ? [
            { id: povId, x: 26, y: 2, scale: 0.92, pose: 'stand', z: 8 },
            { id: targetId, x: 52, y: 2, scale: 0.93, pose: 'stand', z: 7 },
            { id: bystander.id, x: 80, y: 2, scale: 0.93, pose: 'stand', z: 6 },
          ]
        : stage;
      const postBumpNext = preClimaxNext;
      const curStyle = window.NatureGame.getCoupleStyle ? window.NatureGame.getCoupleStyle() : null;
      const styleBumpExtra = curStyle === 'loud_proud'
        ? [{ speaker: targetId, mood: 'in_love', text: `Yep, ${bystander.name}—we’re on a date! Come here, ${caller}! (${name} pulls you close with a proud grin!)` }]
        : curStyle === 'secret'
          ? [{ speaker: targetId, mood: 'nervous', text: `Uhh—hi ${bystander.name}! We’re totally just studying for Synergy Lab! Totally NOT a secret date!` }]
          : curStyle === 'playful'
            ? [{ speaker: targetId, mood: 'happy', text: `Haha busted! Don’t worry, ${bystander.name}, we’ll save you a dimpleberry muffin!` }]
            : curStyle === 'private'
              ? [{ speaker: null, mood: 'embarrassed', text: `${name} gives your hand a quiet, reassuring squeeze before offering ${bystander.name} a polite, calm smile.` }]
              : [];
      nodes.crush_date_bump_in = {
        chapter: 6,
        pov: povId,
        noKissChoice: true,
        bg: spot.bg,
        locationLabel: bystander.isCheatingConfrontation
          ? `💔 BREAKUP DRAMA — ${bystander.name.toUpperCase()} CAUGHT YOU!`
          : `♥ DATE INTERRUPTED — RAN INTO ${bystander.name.toUpperCase()}!`,
        fx: spot.fx,
        mood: bystander.isCheatingConfrontation ? 'embarrassed' : 'surprised',
        stage: bumpStage,
        lines: bystander.isCheatingConfrontation ? bystander.lines : [...bystander.lines, ...styleBumpExtra],
        choices: [
          {
            label: `Hold ${name}’s hand proudly right in front of ${bystander.name}!`,
            mood: 'in_love',
            confidence: 6,
            love: { [targetId]: 8 },
            boyLove: { [targetId]: 10 },
            next: postBumpNext,
          },
          {
            label: `Blush bright red and wave awkwardly until ${bystander.name} leaves`,
            mood: 'embarrassed',
            love: { [targetId]: 4 },
            boyLove: { [targetId]: 4 },
            next: postBumpNext,
          },
        ],
      };
    }

    Object.assign(window.STORY_CH1, nodes);

    if (window.NatureGame.goToNode) {
      window.NatureGame.goToNode('crush_date_start');
    }
  }

  // 6 Full, Non-Repeating Romantic Story Interludes that trigger automatically during 10/10 Crush Story Mode!
  const CRUSH_INTERLUDES = [
    {
      id: 'locker_note',
      title: 'A SECRET NOTE IN YOUR LOCKER',
      bg: 'assets/bg_linnet_hallway.png',
      fx: 'sunlight',
      lines: [
        { speaker: null, mood: 'surprised', text: 'When you open your Linnet locker, a folded lavender note flutters right into your hands—smelling faintly of {name}’s favorite woods breeze.' },
        { speaker: null, mood: 'in_love', text: 'Inside, in neat, slightly hurried handwriting: Stop being so distracting in class. I literally can’t focus when you smile. Meet me by the window after? — {name}' },
        { speaker: 'TARGET', mood: 'in_love', text: 'Wait—you found it already?! Don’t look at me like that, I was trying to be smooth!' },
      ],
      choiceA: 'Press the note to your heart and pull {name} into a warm hug',
      choiceB: 'Tease {name} softly: Smooth? You’re turning brighter pink than my hair!',
      replyA: '{name} melts right into your hug, resting their chin lightly by your shoulder. {flair}.',
      replyB: '{name} laughs, catching your hand and refusing to let go: Okay, guilty—you make me ridiculously nervous, {caller}.',
    },
    {
      id: 'rain_shelter',
      title: 'CAUGHT IN A SUDDEN RAINSTORM',
      bg: 'assets/bg_bloom_plaza.png',
      fx: 'rain',
      lines: [
        { speaker: null, mood: 'surprised', text: 'A sudden warm downpour sweeps across Bloom Plaza, forcing you and {name} to duck shoulder-to-shoulder under a tiny flower-covered archway!' },
        { speaker: null, mood: 'in_love', text: 'There’s barely room for two—you’re standing so close you can feel {name}’s heartbeat racing right beside yours.' },
        { speaker: 'TARGET', mood: 'in_love', text: 'Whoa… okay, I’m not even mad about the rain anymore. You look kind of magical right now, {caller}.' },
      ],
      choiceA: 'Reach up and brush a raindrop off {name}’s cheek',
      choiceB: 'Step even closer and lace your fingers with {name}’s',
      replyA: '{name}’s breath hitches—they lean gently into your hand, eyes sparkling with pure adoration. {flair}.',
      replyB: '{name} squeezes your hand tight, pulling you safely out of the rain and smiling softly down at you. {flair}.',
    },
    {
      id: 'caught_staring',
      title: 'CAUGHT STARING AT LUNCH',
      bg: 'assets/bg_lunchroom.png',
      fx: 'sunlight',
      lines: [
        { speaker: null, mood: 'embarrassed', text: 'Halfway through lunch, you look up—and catch {name} staring straight at you from across the table with the softest, most hopelessly smitten smile.' },
        { speaker: 'TARGET', mood: 'embarrassed', text: 'Uh—I wasn’t staring! Wait… okay, fine, I was totally staring. Can you blame me?' },
        { speaker: 'POV', mood: 'in_love', text: 'My whole face feels warm—why does it feel like everyone else in the lunchroom just disappeared?' },
      ],
      choiceA: 'Slide into the seat right next to {name} and hold their hand under the table',
      choiceB: 'Smile back boldly: Good—keep staring, I like it.',
      replyA: '{name} immediately shifts closer so your shoulders touch, beaming like they just won the whole semester. {flair}.',
      replyB: '{name} freezes for half a second, blushing bright crimson before grinning ear-to-ear: Careful, {caller}, you’re gonna make me fall even harder.',
    },
    {
      id: 'rival_sparks',
      title: 'JEALOUS SPARKS IN THE HALLWAY',
      bg: 'assets/bg_linnet_hallway.png',
      fx: 'sunlight',
      lines: [
        { speaker: null, mood: 'surprised', text: 'Right as you’re walking past the courtyard, {name} steps right in front of you—looking adorably jealous after seeing someone else trying to make you laugh!' },
        { speaker: 'TARGET', mood: 'embarrassed', text: 'Hey… tell me the truth, {caller}. They aren’t actually funnier than me, right?' },
        { speaker: 'POV', mood: 'in_love', text: 'Wait—is {name} actually jealous right now?! That is way too cute!' },
      ],
      choiceA: 'Take both of {name}’s hands: Nobody even comes close to you.',
      choiceB: 'Give {name} a quick, sweet kiss on the cheek to calm them down',
      replyA: '{name} exhales with the biggest, most relieved smile and pulls you close: Good. Because I’m completely crazy about you.',
      replyB: '{name} touches their cheek, totally stunned and blushing head-to-toe. {flair}.',
    },
    {
      id: 'midnight_bird',
      title: 'LATE-NIGHT CRYSTAL BIRD CONFESSION',
      bg: 'assets/bg_lea_bedroom.png',
      fx: 'mist',
      lines: [
        { speaker: null, mood: 'surprised', text: 'Late at night, your Crystal Bird chimes softly on your pillow—{name}’s glowing face appears in the moonlight, looking shy and wide awake.' },
        { speaker: 'TARGET', mood: 'in_love', text: 'Hey… sorry it’s late. I just couldn’t sleep without hearing your voice, {caller}.' },
        { speaker: 'TARGET', mood: 'in_love', text: 'Is it weird that every time I close my eyes, I just keep replaying the last time you smiled at me?' },
      ],
      choiceA: 'Whisper back: Not weird at all—I was literally just thinking about you too.',
      choiceB: 'Promise softly: Meet me first thing tomorrow so I can hug you for real.',
      replyA: '{name} smiles so warmly the whole Crystal Bird seems to glow brighter: Sweet dreams, {caller}. You’re my favorite person in Nature.',
      replyB: '{name} beams, resting their chin on their hand: Deal. Counting down the seconds until morning, {caller}.',
    },
    {
      id: 'starry_woods',
      title: 'STARGAZING IN THE PURPLE WOODS',
      bg: 'assets/bg_purple_woods.png',
      fx: 'mist',
      lines: [
        { speaker: null, mood: 'in_love', text: 'Just before dusk, {name} pulls you gently by the hand into the quiet purple-flower clearing as the very first stars blink awake above the trees.' },
        { speaker: 'TARGET', mood: 'in_love', text: 'Everyone thinks Nature is all about powers and scores… honestly? The most magical thing here is getting to be with you, {caller}.' },
      ],
      choiceA: 'Rest your head on {name}’s shoulder and watch the stars together',
      choiceB: 'Look straight into {name}’s eyes and whisper how much you like them',
      replyA: '{name} gently wraps an arm around you, pulling you snug against their side. {flair}.',
      replyB: '{name} cups your cheek softly, smiling with tears of happiness in their eyes. {flair}.',
      kissLines: [
        { speaker: null, text: 'Under the canopy of purple petals and starlight, {name} tilts your chin up gently and kisses you while tiny blossoms drift down around your shoulders.' },
        { speaker: 'TARGET', text: 'If I could freeze one night in Nature forever, {caller}, it’s right here with you.' },
      ],
    },
    {
      id: 'lantern_dance',
      title: 'SLOW-DANCING UNDER FLOATING LANTERNS',
      bg: 'assets/bg_bloom_plaza.png',
      fx: 'sunlight',
      lines: [
        { speaker: null, mood: 'happy', text: 'Glowing paper lanterns drift across Bloom Plaza as soft music floats from the tea shop—and {name} holds out a hand with a dramatic little bow.' },
        { speaker: 'TARGET', mood: 'in_love', text: 'May I have this dance, {caller}? Warning: I’m terrible at dancing, so you’ll have to hold on tight.' },
      ],
      choiceA: 'Take {name}’s hand and let them spin you under the lanterns',
      choiceB: 'Step close, wrap your arms around {name}’s neck, and sway slowly',
      replyA: '{name} spins you right into their chest—both of you burst out laughing, suddenly inches apart. {flair}.',
      replyB: '{name}’s hands settle gently at your waist as the music slows, their eyes shining warm gold in the lantern light.',
      kissLines: [
        { speaker: null, text: 'Mid-sway, the music fades to a hush—{name} smiles shyly, leans down, and kisses you softly right beneath a glowing lantern.' },
        { speaker: 'TARGET', text: 'Okay… best dance of my entire life. Not even close.' },
      ],
    },
    {
      id: 'shared_scarf',
      title: 'ONE SCARF IN THE SNOWY COURTYARD',
      bg: 'assets/bg_mist_snow_house.png',
      fx: 'snow',
      lines: [
        { speaker: null, mood: 'relaxed', text: 'Flurries swirl around the mist-and-snow steps, and when you shiver once, {name} immediately unwraps their warm scarf and loops half of it right around your neck—pulling you snug against them!' },
        { speaker: 'TARGET', mood: 'in_love', text: 'There—now we’re literally tied together. Guess you can’t escape me now, {caller}.' },
      ],
      choiceA: 'Tug the scarf gently to pull {name} even closer',
      choiceB: 'Tuck your freezing hands right into {name}’s warm coat pockets',
      replyA: '{name} stumbles forward half a step with a startled laugh, cheeks pinker than the winter sunset. {flair}.',
      replyB: '{name} catches your cold fingers inside their pocket and warms them between both hands, grinning softly.',
      kissLines: [
        { speaker: null, text: 'Snowflakes catch in {name}’s hair as they tug the shared scarf one inch closer and kiss you warm in the middle of the falling snow.' },
        { speaker: 'TARGET', text: 'Suddenly I don’t feel cold at all… come here again.' },
      ],
    },
    {
      id: 'flour_fight',
      title: 'MUFFIN BAKING DISASTER',
      bg: 'assets/bg_bloom_tea.png',
      fx: 'sunlight',
      lines: [
        { speaker: null, mood: 'happy', text: 'Trying to bake dimpleberry muffins together goes hilariously sideways—within five minutes, {name} has flour across their cheek and a smudge right on the tip of your nose!' },
        { speaker: 'TARGET', mood: 'happy', text: 'Hold still—you’ve got flour right there. No, seriously, stop laughing or I’ll make it worse!' },
      ],
      choiceA: 'Boop {name}’s nose with a tiny pinch of flour right back',
      choiceB: 'Stay completely still as {name} leans close to brush the flour off your cheek',
      replyA: '{name} gasps in mock outrage, catches both of your wrists, and laughs so hard they lean their forehead against yours.',
      replyB: '{name}’s thumb brushes softly across your cheek—and suddenly neither of you is laughing anymore, your hearts pounding.',
      kissLines: [
        { speaker: null, text: 'With flour still dusting both of your noses, {name} grins, leans in, and steals a sweet, laughing kiss right beside the mixing bowls.' },
        { speaker: 'TARGET', text: 'Okay, the muffins are definitely ruined—totally worth it though.' },
      ],
    },
    {
      id: 'shoulder_nap',
      title: 'FALLING ASLEEP ON THEIR SHOULDER',
      bg: 'assets/bg_woods_spot.png',
      fx: 'sunlight',
      lines: [
        { speaker: null, mood: 'relaxed', text: 'Exhausted after a long afternoon of power training, you lean back against the mossy tree—and accidentally drift off right onto {name}’s shoulder.' },
        { speaker: null, mood: 'in_love', text: 'When you blink awake twenty minutes later, {name} is sitting completely still so they wouldn’t wake you, gently brushing a stray lock of hair off your forehead.' },
        { speaker: 'TARGET', mood: 'in_love', text: 'Hey, sleepyhead. You looked so peaceful I couldn’t bear to move.' },
      ],
      choiceA: 'Stay right where you are and lace your fingers with {name}’s',
      choiceB: 'Sit up, blushing bright red, and thank {name} with a tight hug',
      replyA: '{name} lets out a quiet, happy sigh and leans their head gently on top of yours. {flair}.',
      replyB: '{name} laughs softly and pulls you right back into their side: Anytime you need a pillow, I’m right here.',
      kissLines: [
        { speaker: null, text: 'Still half-warm from the afternoon sun, {name} presses a gentle kiss to your temple, then—when you look up—a soft, tender kiss right on your lips.' },
        { speaker: 'TARGET', text: 'Best afternoon I’ve had all year, {caller}.' },
      ],
    },
    {
      id: 'truth_or_dare',
      title: 'TRUTH OR DARE BY THE FOUNTAIN',
      bg: 'assets/bg_bloom_plaza.png',
      fx: 'sunlight',
      lines: [
        { speaker: null, mood: 'happy', text: 'Sitting on the edge of the sparkling Bloom fountain, {name} flips a shiny coin with a mischievous grin.' },
        { speaker: 'TARGET', mood: 'embarrassed', text: 'Truth or dare, {caller}? And no chickening out—I’m picking truth next if you’re brave enough.' },
      ],
      choiceA: 'Pick Truth: Ask {name} when they first realized they liked you',
      choiceB: 'Pick Dare: Dare {name} to tell you their biggest secret right now',
      replyA: '{name}’s ears go bright red: Honestly? The very first time you laughed and looked at me like I mattered.',
      replyB: '{name} looks straight into your eyes, all teasing gone: My biggest secret? Every single day I wake up hoping I’ll get to see you.',
      kissLines: [
        { speaker: null, text: '“My turn for a dare,” {name} whispers with a fluttering smile—and before you can even blink, you’re leaning in together for a dizzy, heart-pounding kiss.' },
        { speaker: 'TARGET', text: 'Okay… I think we both just won Truth or Dare.' },
      ],
    },
    {
      id: 'doorstep_goodnight',
      title: 'LINGERING AT THE FRONT DOOR',
      bg: 'assets/scene_ch1_mansion.png',
      fx: 'mist',
      lines: [
        { speaker: null, mood: 'in_love', text: '{name} walks you all the way to the front steps at twilight—yet neither of you lets go of the other’s hand when it’s time to say goodnight.' },
        { speaker: 'TARGET', mood: 'embarrassed', text: 'I know I should Mist home before it gets too late… I just really don’t want to say bye to you yet, {caller}.' },
      ],
      choiceA: 'Step down one stair so you’re eye-to-eye and smile softly',
      choiceB: 'Hold onto {name}’s sleeve: Stay five more minutes—please?',
      replyA: '{name} catches their breath, smiling softly as the porch light glows warm across both of your faces. {flair}.',
      replyB: '{name} grins immediately, stepping right back up beside you: Make it ten minutes—I’m not going anywhere.',
      kissLines: [
        { speaker: null, text: 'Right on the front steps under the opal moon, {name} pulls you close for a lingering, movie-perfect goodnight kiss that leaves your heart soaring.' },
        { speaker: 'TARGET', text: 'Goodnight, {caller}. Dream about me, okay?' },
      ],
    },
  ];

  function maybeTriggerCrushInterlude(nextStoryNodeId, povId, seenMap) {
    if (!window.NatureGame || !window.STORY_CH1) return false;
    if (!nextStoryNodeId || nextStoryNodeId.startsWith('crush_date_') || nextStoryNodeId.startsWith('crush_interlude_')) return false;
    const unseen = CRUSH_INTERLUDES.filter((ev) => !seenMap[ev.id]);
    if (unseen.length === 0) return false;

    const ev = unseen[Math.floor(Math.random() * unseen.length)];
    const hasMet = (id) => !window.NatureGame || !window.NatureGame.hasMet || window.NatureGame.hasMet(id);
    const partner = window.NatureGame.getDatingTarget ? window.NatureGame.getDatingTarget(povId) : null;
    const eligibleIds = (window.NatureGame.getEligibleCrushIds)
      ? window.NatureGame.getEligibleCrushIds(povId, { includeExtraBoys: false })
      : (['torrence', 'birkz', 'weliem'].includes(povId)
          ? ['lea', 'ylera', 'iezen'].filter((id) => !(povId === 'torrence' && id === 'ylera'))
          : ['torrence', 'birkz', 'weliem'].filter((id) => !(povId === 'ylera' && id === 'torrence')));
    const pool = eligibleIds.filter((id) => {
      if (!hasMet(id)) return false;
      const pInfo = window.NatureGame.getPairInfo ? window.NatureGame.getPairInfo(povId, id) : null;
      if (pInfo && pInfo.aToB && (pInfo.aToB.rel === 'enemy' || pInfo.aToB.rel === 'wary')) return false;
      return true;
    });
    const targetId = (partner && hasMet(partner)) ? partner : (pool.length ? pool[Math.floor(Math.random() * pool.length)] : null);
    if (!targetId || !window.CHARACTERS[targetId]) return false;

    seenMap[ev.id] = true;
    returnNodeId = nextStoryNodeId;
    if (window.NatureGame.saveDateReturnNode) window.NatureGame.saveDateReturnNode(nextStoryNodeId);

    const povChar = window.CHARACTERS[povId] || window.CHARACTERS.lea;
    const targetChar = window.CHARACTERS[targetId];
    const caller = povChar ? povChar.name.split(' ')[0] : 'Lea';
    const name = targetChar.name.split(' ')[0];
    const flair = POWER_FLAIRS[targetId] || 'Warm Natural energy shimmers around you both';
    const vars = { name, caller, flair };
    const isDatingNow = partner === targetId;
    const alreadyKissed = window.NatureGame.hasKissed ? window.NatureGame.hasKissed(povId, targetId) : false;

    const stage = [
      { id: povId, x: 35, y: 2, scale: 0.94, pose: 'stand', z: 8 },
      { id: targetId, x: 67, y: 2, scale: 0.95, pose: 'stand', z: 7 },
    ];

    const mappedLines = ev.lines.map((ln) => ({
      speaker: ln.speaker === 'TARGET' ? targetId : ln.speaker === 'POV' ? povId : ln.speaker,
      mood: ln.mood || 'in_love',
      text: fill(ln.text, vars),
    }));

    const finishChoices = [
      {
        label: isDatingNow
          ? `♥ Pull ${name} close for a long, breathless kiss`
          : !alreadyKissed
            ? `♥ Lean in for your first kiss with ${name}!`
            : `♥ Share a sweet kiss with ${name}`,
        major: true,
        mood: 'in_love',
        love: { [targetId]: 16 },
        boyLove: { [targetId]: 16 },
        setRel: { [targetId]: isDatingNow ? 'dating' : 'big_crush' },
        setBoyRel: { [targetId]: isDatingNow ? 'dating' : 'big_crush' },
        next: 'crush_interlude_kiss',
      },
      {
        label: `♥ Smile warmly & continue together`,
        action: 'return_from_date',
      },
    ];

    Object.assign(window.STORY_CH1, {
      crush_interlude_start: {
        chapter: 6,
        pov: povId,
        noKissChoice: true,
        bg: ev.bg,
        locationLabel: `♥ CRUSH STORY EVENT — ${ev.title}`,
        fx: ev.fx,
        sfx: 'chime',
        mood: 'in_love',
        stage,
        lines: mappedLines,
        choices: [
          {
            label: fill(ev.choiceA, vars),
            mood: 'in_love',
            love: { [targetId]: 10 },
            boyLove: { [targetId]: 10 },
            setRel: { [targetId]: isDatingNow ? 'dating' : 'crush' },
            setBoyRel: { [targetId]: isDatingNow ? 'dating' : 'crush' },
            next: 'crush_interlude_res_a',
          },
          {
            label: fill(ev.choiceB, vars),
            mood: 'in_love',
            love: { [targetId]: 10 },
            boyLove: { [targetId]: 10 },
            setRel: { [targetId]: isDatingNow ? 'dating' : 'crush' },
            setBoyRel: { [targetId]: isDatingNow ? 'dating' : 'crush' },
            next: 'crush_interlude_res_b',
          },
          {
            label: `Confess boldly: ${name}, you literally make my heart race every time I see you!`,
            mood: 'in_love',
            love: { [targetId]: 12 },
            boyLove: { [targetId]: 14 },
            setRel: { [targetId]: isDatingNow ? 'dating' : 'big_crush' },
            setBoyRel: { [targetId]: isDatingNow ? 'dating' : 'big_crush' },
            next: 'crush_interlude_res_c',
          },
          {
            label: `✕ Pull back: Sorry ${name}, I don’t feel that way about you.`,
            mood: 'disappointed',
            love: { [targetId]: -8 },
            boyLove: { [targetId]: -8 },
            setRel: { [targetId]: 'wary' },
            next: 'crush_interlude_reject',
          },
        ],
      },
      crush_interlude_reject: {
        chapter: 6,
        pov: povId,
        noKissChoice: true,
        bg: ev.bg,
        locationLabel: `✕ CRUSH STORY EVENT — TURNED DOWN`,
        fx: ev.fx,
        mood: 'disappointed',
        stage,
        lines: [
          { speaker: null, mood: 'disappointed', text: `${name}’s smile fades immediately, their shoulders dropping as they step back.` },
          { speaker: targetId, mood: 'sad', text: `Oh… okay. Thanks for being honest with me, ${caller}. I’ll back off.` },
        ],
        choices: [
          { label: '▶ Continue Story', action: 'return_from_date' },
        ],
      },
      crush_interlude_res_c: {
        chapter: 6,
        pov: povId,
        noKissChoice: true,
        bg: ev.bg,
        locationLabel: `♥ CRUSH STORY EVENT — BOLD CONFESSION`,
        fx: ev.fx,
        mood: 'in_love',
        stage,
        lines: [
          { speaker: null, mood: 'in_love', text: `${name} freezes for a breathless second, blushing head-to-toe. ${flair}!` },
          { speaker: targetId, mood: 'in_love', text: `Seriously, ${caller}?! Because I’m completely, hopelessly crazy about you too.` },
        ],
        choices: finishChoices,
      },
      crush_interlude_res_a: {
        chapter: 6,
        pov: povId,
        noKissChoice: true,
        bg: ev.bg,
        locationLabel: `♥ CRUSH STORY EVENT — ${ev.title}`,
        fx: ev.fx,
        mood: 'in_love',
        stage,
        lines: [{ speaker: null, mood: 'in_love', text: fill(ev.replyA, vars) }],
        choices: finishChoices,
      },
      crush_interlude_res_b: {
        chapter: 6,
        pov: povId,
        noKissChoice: true,
        bg: ev.bg,
        locationLabel: `♥ CRUSH STORY EVENT — ${ev.title}`,
        fx: ev.fx,
        mood: 'in_love',
        stage,
        lines: [{ speaker: null, mood: 'in_love', text: fill(ev.replyB, vars) }],
        choices: finishChoices,
      },
      crush_interlude_kiss: {
        chapter: 6,
        pov: povId,
        noKissChoice: true,
        markKissTarget: targetId,
        bg: ev.bg,
        locationLabel: `♥ CRUSH STORY EVENT — ${ev.title}`,
        fx: ev.fx,
        sfx: 'fanfare',
        mood: 'in_love',
        stage,
        lines: Array.isArray(ev.kissLines)
          ? ev.kissLines.map((kl) => ({
              speaker: kl.speaker === 'TARGET' ? targetId : kl.speaker === 'POV' ? povId : kl.speaker,
              mood: 'in_love',
              text: fill(kl.text, vars),
            }))
          : [
              { speaker: null, mood: 'in_love', text: `${name} cups your cheek gently and shares a sweet, unforgettable kiss with you. ${flair}!` },
              { speaker: targetId, mood: 'in_love', text: `Whoa… ${caller}, I swear I fall for you harder every single day.` },
            ],
        choices: [
          { label: '▶ Continue Story', action: 'return_from_date' },
        ],
      },
    });

    if (window.NatureGame.goToNode) {
      window.NatureGame.goToNode('crush_interlude_start');
      return true;
    }
    return false;
  }

  window.CrushDateSystem = {
    DATE_SPOTS,
    requestDate,
    launchDate,
    maybeTriggerCrushInterlude,
    getReturnNodeId: () => returnNodeId || 'start',
    resetRuntime: () => { returnNodeId = null; },
  };
})();
