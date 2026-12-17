// ============================================================================
// YLERA IOE — FULL MULTI-CHAPTER POV STORYLINE (CHAPTERS 1–6)
// "THE GIRL WHO READS EVERY ROOM"
// Crystal-clear scene transitions (1 short scene-setter per new location/time)
// + natural dialogue that explains everything clearly!
// ============================================================================

Object.assign(window.STORY_CH1, {
  // =========================================================================
  // CHAPTER 1: BAKING AT HOME & OVERHEARING TWO SECRETS
  // =========================================================================
  pov_ylera_start: {
    chapter: 1,
    pov: 'ylera',
    powerState: 'cozy',
    bg: 'assets/scene_pov_ylera_baking.png',
    locationLabel: 'CH 1 — YLERA: LATE NIGHT IN THE KITCHEN',
    fx: 'snow',
    sfx: 'sparkle',
    mood: 'surprised',
    stage: [],
    lines: [
      {
        speaker: null,
        text: 'Late at night in the Ioe kitchen, you’re using your Mist power to cool freshly baked bomb pies—when your Mist accidentally drifts through the walls and picks up two private thoughts.',
      },
      {
        speaker: 'ylera',
        text: '“Oops—too much Mist on the pies! Wait… my Mist is carrying thoughts through the floorboards again!”',
      },
      {
        speaker: 'torrence',
        text: '*(Thought from your brother upstairs)* “I heard a kid calling for help through the border wind again—if the Lotuses find out, I’m in huge trouble!”',
      },
      {
        speaker: 'niesea',
        text: '*(Thought from Mom in the parlor)* “Lea Tersen scored a thousand at Testing… if the Lotuses get scared of her power, they might lock her away before she learns what happened to her brother!”',
      },
      {
        speaker: 'ylera',
        text: '“Whoa, hold everything! Torrence is hiding a border mystery AND Mom’s worried about the new girl coming to our house tomorrow morning?! Good thing nobody knows I overheard!”',
      },
    ],
    choices: [
      {
        label: 'Decide to protect Lea quietly: “I’m becoming Lea’s best friend tomorrow—nobody’s locking her up on my watch!”',
        major: true,
        confidence: 8,
        love: { lea: 9 },
        setFlags: { ylera_secret_protector: true },
        next: 'pov_ylera_ch1_lea_arrival',
      },
      {
        label: 'Go upstairs to check on Torrence: “I’m asking my brother what he heard in the border wind right now!”',
        major: true,
        confidence: 8,
        love: { torrence: 8 },
        setFlags: { ylera_confronted_tor: true },
        next: 'pov_ylera_ch1_lea_arrival',
      },
    ],
  },

  pov_ylera_ch1_lea_arrival: {
    chapter: 1,
    pov: 'ylera',
    powerState: 'bubbly',
    bg: 'assets/scene_ch1_mist_house.png',
    locationLabel: 'CH 1 — NEXT MORNING: MEETING LEA TERSEN',
    fx: 'snow',
    mood: 'happy',
    stage: [],
    lines: [
      {
        speaker: null,
        text: 'The next morning, Lea Tersen arrives at your mist-and-snow house so you and Torrence can take her to her first day at Linnet Academy.',
      },
      {
        speaker: 'lea',
        mood: 'happy',
        text: '“Whoa… your house is literally made of snow and mist! And those dimpleberry muffins smell amazing!”',
      },
      {
        speaker: 'ylera',
        text: '“Hi, I’m Ylera! And wait—your HAIR changes color with your mood?! Officially best friends! Stick with me at Linnet and I promise I’ve got your back.”',
      },
      {
        speaker: 'lea',
        mood: 'happy',
        text: '“Deal! I literally just found out magic exists yesterday, so I’m SO glad you’re helping me!”',
      },
    ],
    next: 'pov_ylera_ch2_hallway_scan',
  },

  // =========================================================================
  // CHAPTER 2: SPOTTING BIRKZ & WELIEM’S SECRETS AT LINNET
  // =========================================================================
  pov_ylera_ch2_hallway_scan: {
    chapter: 2,
    pov: 'ylera',
    powerState: 'scheming',
    bg: 'assets/bg_linnet_hallway.png',
    locationLabel: 'CH 2 — LINNET HALLWAY: TWO BOYS, TWO SECRETS',
    fx: 'sunlight',
    mood: 'surprised',
    stage: [
      { id: 'ylera', x: 24, y: 4, scale: 0.90, pose: 'stand', z: 8 },
      { id: 'birkz', x: 54, y: 2, scale: 0.93, pose: 'stand', z: 7 },
      { id: 'weliem', x: 80, y: 2, scale: 0.94, pose: 'stand', z: 6 },
    ],
    lines: [
      {
        speaker: null,
        text: 'At Linnet Academy, you notice Birkz Boston and Weliem Hungha whispering nervously by the lockers—and your Mist picks up that they’re both hiding clues from the Normal Land border!',
      },
      {
        speaker: 'birkz',
        text: '“Shh, Weliem—keep that brass keycard out of sight! And my Techie stone won’t stop humming!”',
      },
      {
        speaker: 'weliem',
        text: '“Relax, Birkz—nobody at school knows what we found at the border.”',
      },
      {
        speaker: 'ylera',
        text: '*(Whispering to yourself)* “Oh, you two have NO idea who’s listening! Who should I corner first?”',
      },
    ],
    choices: [
      {
        label: 'Pop out in front of Birkz: “Hey Gravity Boy—why is your pocket humming like a beehive?!”',
        major: true,
        confidence: 7,
        love: { birkz: 10 },
        boyLove: { birkz: 10 },
        setFlags: { ylera_cornered_birkz: true },
        next: 'pov_ylera_ch3_lunch_sparks',
      },
      {
        label: 'Pop out beside Weliem: “Nice brass keycard, Captain Shadow—whose border door does it open?”',
        major: true,
        confidence: 8,
        love: { weliem: 10 },
        boyLove: { weliem: 10 },
        setFlags: { ylera_cornered_weliem: true },
        next: 'pov_ylera_ch3_lunch_sparks',
      },
    ],
  },

  // =========================================================================
  // CHAPTER 3: TEAMING UP AT LUNCH
  // =========================================================================
  pov_ylera_ch3_lunch_sparks: {
    chapter: 3,
    pov: 'ylera',
    powerState: 'bubbly',
    bg: 'assets/bg_lunchroom.png',
    locationLabel: 'CH 3 — LINNET LUNCHROOM: PICKING YOUR PARTNER',
    fx: 'sparkle',
    mood: 'happy',
    stage: [
      { id: 'ylera', x: 30, y: 4, scale: 0.91, pose: 'excited', z: 8 },
      { id: 'birkz', x: 60, y: 2, scale: 0.93, pose: 'stand', z: 7 },
      { id: 'weliem', x: 84, y: 2, scale: 0.94, pose: 'stand', z: 6 },
    ],
    lines: [
      {
        speaker: null,
        text: 'At lunch, Birkz and Weliem realize they can’t hide the border mystery from you anymore and slide over to your table.',
      },
      {
        speaker: 'birkz',
        showIf: { flag: 'ylera_cornered_birkz' },
        text: '“Okay, you caught me, Ylera! Meet me after class—I’ll show you the humming Techie stone I found in the woods.”',
      },
      {
        speaker: 'weliem',
        showIf: { flag: 'ylera_cornered_weliem' },
        text: '“Nobody’s ever sneaked up on my Shadows before, Ylera. You’ve got nerve—maybe we could use your Mist on our side.”',
      },
      {
        speaker: 'ylera',
        text: '“Haha, never underestimate the muffin baker! Who should I team up with to crack this border mystery?”',
      },
    ],
    choices: [
      {
        label: 'Grin at Birkz: “Deal, Birkz! You bring the border clue—I’ll bring the bomb pie!”',
        confidence: 7,
        love: { birkz: 11 },
        boyLove: { birkz: 11 },
        setRel: { birkz: 'crush' },
        setBoyRel: { birkz: 'crush' },
        setFlags: { ylera_route_birkz: true },
        next: 'pov_ylera_ch4_tea_heist',
      },
      {
        label: 'Match Weliem’s smirk: “Stick with me, Weliem—we’re solving this Techie conspiracy together!”',
        confidence: 8,
        love: { weliem: 11 },
        boyLove: { weliem: 11 },
        setRel: { weliem: 'crush' },
        setBoyRel: { weliem: 'crush' },
        setFlags: { ylera_route_weliem: true },
        next: 'pov_ylera_ch4_tea_heist',
      },
      {
        label: 'Wink at both of them: “I’ll work with BOTH of you—we’ve got a mystery to solve and Lea to protect!”',
        confidence: 8,
        love: { birkz: 5, weliem: 5 },
        setFlags: { ylera_route_solo: true },
        next: 'pov_ylera_ch4_tea_heist',
      },
    ],
  },

  // =========================================================================
  // CHAPTER 4: THE BLOOM TEA SHOP HEIST
  // =========================================================================
  pov_ylera_ch4_tea_heist: {
    chapter: 4,
    pov: 'ylera',
    powerState: 'fierce',
    bg: 'assets/bg_bloom_tea.png',
    locationLabel: 'CH 4 — BLOOM TEA SHOP: INTERCEPTING A WARNING',
    fx: 'mist',
    sfx: 'mist',
    mood: 'nervous',
    stage: [
      { id: 'ylera', x: 50, y: 4, scale: 0.92, pose: 'stand', z: 8 },
    ],
    lines: [
      {
        speaker: null,
        text: 'The next afternoon in Bloom Tea Shop, your Mist picks up a courier’s worried thought: a hooded spy is watching Lea and Torrence at Bloom Fountain right now!',
      },
      {
        speaker: 'ylera',
        text: '“Wait—a rooftop spy is watching Lea at the fountain?! If I swap the courier’s sealed order with a Mist-decoy napkin, I can grab the proof AND race outside to warn Lea and Torrence!”',
      },
    ],
    next: 'pov_ylera_ch5_fountain_decoy',
  },

  // =========================================================================
  // CHAPTER 5: SAVING LEA AT THE FOUNTAIN
  // =========================================================================
  pov_ylera_ch5_fountain_decoy: {
    chapter: 5,
    pov: 'ylera',
    powerState: 'fierce',
    bg: 'assets/bg_bloom_plaza.png',
    locationLabel: 'CH 5 — BLOOM PLAZA: THE MIST DECOY',
    fx: 'sparkle',
    sfx: 'fanfare',
    mood: 'happy',
    stage: [
      { id: 'ylera', x: 34, y: 4, scale: 0.92, pose: 'excited', z: 8 },
      { id: 'birkz', x: 64, y: 2, scale: 0.93, pose: 'stand', z: 7 },
      { id: 'weliem', x: 84, y: 2, scale: 0.94, pose: 'stand', z: 6 },
    ],
    lines: [
      {
        speaker: null,
        text: 'Using a shimmering Mist decoy, you distract the rooftop spy just long enough for Torrence’s Wind to shatter their lens—then meet up with Birkz and Weliem behind the plaza.',
      },
      {
        speaker: 'ylera',
        text: '“BOOM! My Mist decoy threw the spy off Lea, Torrence knocked their lens out of their hand, AND I swiped their surveillance note!”',
      },
      {
        speaker: 'birkz',
        showIf: { flag: 'ylera_route_birkz' },
        text: '“You pulled off a spy heist right in the middle of Bloom?! Ylera… you’re unbelievable!”',
      },
      {
        speaker: 'weliem',
        showIf: { flag: 'ylera_route_weliem' },
        text: '“Clean swap, Ylera. Didn’t even leave a trace—remind me never to get on your bad side.”',
      },
    ],
    choices: [
      {
        label: 'Grab Birkz’s hand: “Stick close to me, Birkz—we make a pretty unstoppable pair.”',
        minRomance: 4,
        major: true,
        mood: 'in_love',
        confidence: 9,
        love: { birkz: 14 },
        boyLove: { birkz: 14 },
        setRel: { birkz: 'dating' },
        setBoyRel: { birkz: 'dating' },
        setFlags: { ylera_dated_birkz: true },
        next: 'pov_ylera_ch6_mastermind_finale',
      },
      {
        label: 'Tug Weliem’s sleeve: “Admit it, Weliem—I’m your favorite partner in crime.”',
        minRomance: 4,
        major: true,
        mood: 'in_love',
        confidence: 9,
        love: { weliem: 14 },
        boyLove: { weliem: 14 },
        setRel: { weliem: 'dating' },
        setBoyRel: { weliem: 'dating' },
        setFlags: { ylera_dated_weliem: true },
        next: 'pov_ylera_ch6_mastermind_finale',
      },
      {
        label: 'Wave the stolen note: “Let’s call Lea and Torrence to the woods—it’s time to rescue Jezzy!”',
        major: true,
        confidence: 9,
        love: { birkz: 7, weliem: 7, lea: 8 },
        setFlags: { ylera_mastermind_win: true },
        next: 'pov_ylera_ch6_mastermind_finale',
      },
    ],
  },

  // =========================================================================
  // CHAPTER 6: TEAM JEZZY FINALE
  // =========================================================================
  pov_ylera_ch6_mastermind_finale: {
    chapter: 6,
    pov: 'ylera',
    powerState: 'bubbly',
    bg: 'assets/scene_ch6_team_jezzy.png',
    locationLabel: 'CH 6 — FINALE: TEAM JEZZY',
    fx: 'sparkle',
    sfx: 'fanfare',
    mood: 'happy',
    stage: [],
    lines: [
      {
        speaker: null,
        text: 'At sunset in the purple woods, you lay the stolen surveillance note down alongside everyone else’s clues—completing the map to rescue Lea’s little brother Jezzy.',
      },
      {
        speaker: 'lea',
        mood: 'happy',
        text: '“Wait—you’ve been running secret counter-espionage for me while baking bomb pies?! Ylera, you’re a literal genius!”',
      },
      {
        speaker: 'ylera',
        text: '“Hey—never underestimate the girl with the muffins and the Mist! Now let’s go bring Jezzy home!”',
      },
      {
        speaker: null,
        text: '✦ YLERA’S POV COMPLETE — “THE GIRL WHO READS EVERY ROOM” ✦ Try another POV to see every angle!',
      },
    ],
    choices: [
      { label: '↩ Return to Start Screen to play another POV', action: 'go_home' },
      { label: '↻ Replay Ylera’s POV from Chapter 1', next: 'pov_ylera_start' },
    ],
  },
});
