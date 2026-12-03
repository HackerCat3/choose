// ============================================================================
// WELIEM HUNGHA — FULL MULTI-CHAPTER POV STORYLINE (CHAPTERS 1–6)
// "SHADOWS & OPALS: THE BOY WHO STOPPED RUNNING"
// Interconnected with Lea Tersen's canon story — slow-burn romance, rivalry,
// the Normal Land pollution mystery, and the hunt for Jezzy.
// ============================================================================

Object.assign(window.STORY_CH1, {
  // =========================================================================
  // CHAPTER 1: BORDER OF THE WOODS
  // =========================================================================
  pov_weliem_start: {
    chapter: 1,
    pov: 'weliem',
    powerState: 'focused',
    bg: 'assets/bg_woods_spot.png',
    locationLabel: 'CHAPTER 1 — NORMAL LAND BORDER',
    fx: 'mist',
    mood: 'stressed',
    stage: [
      { id: 'weliem', x: 50, y: 2, scale: 0.96, pose: 'stand', z: 8 },
    ],
    lines: [
      {
        speaker: 'weliem',
        text: 'Dusk settles over the treeline where Nature meets the Normal Land—and the air tastes wrong. Bitter. Metallic.',
      },
      {
        speaker: 'weliem',
        text: 'You crouch beside a withered fern and let a ribbon of Darkness unspool from your fingertips. Instead of blending with the twilight, your shadows recoil from the creeping gray haze.',
      },
      {
        speaker: 'weliem',
        text: '“Third week in a row,” you mutter, your jaw tightening. “Normal pollution doesn’t move like a living thing. Someone is pumping this across the border on purpose.”',
      },
      {
        speaker: 'weliem',
        text: 'Most Naturals never even look past the barrier. They treat the Normal territories like an afterthought—but your family taught you better. People live out there. Good people.',
      },
      {
        speaker: 'weliem',
        text: 'A tiny shadow-spider darts across your knuckle, alert to footsteps further up the trail. Only one person at Linnet knows you come out here before sunset.',
      },
    ],
    next: 'pov_weliem_ch1_birkz_whisper',
  },

  pov_weliem_ch1_birkz_whisper: {
    chapter: 1,
    pov: 'weliem',
    powerState: 'guarded',
    bg: 'assets/bg_purple_woods.png',
    locationLabel: 'CHAPTER 1 — WHISPERS ABOUT A TERSEN BOY',
    fx: 'mist',
    mood: 'nervous',
    stage: [
      { id: 'weliem', x: 34, y: 2, scale: 0.96, pose: 'stand', z: 8 },
      { id: 'birkz', x: 70, y: 2, scale: 0.95, pose: 'stand', z: 7 },
    ],
    lines: [
      {
        speaker: 'birkz',
        text: 'Birkz steps into the purple-flowered clearing, two loose pebbles orbiting his sneakers out of sheer nerves. “Weliem? You’re gonna get grounded if you keep sneaking to the border.”',
      },
      {
        speaker: 'weliem',
        text: '“Didn’t stop you from following me,” you shoot back dryly, though your shoulders ease a fraction. “Did your parents hear anything new?”',
      },
      {
        speaker: 'birkz',
        text: 'Birkz drops his voice, glancing around the silent trees. “Something weird. Right around the time the Normal Land pollution spiked, a Tersen kid went missing. Younger boy—named Jezzy.”',
      },
      {
        speaker: 'weliem',
        text: 'Your shadows snap still around your boots. “Tersen? Wait—like the family that’s supposed to have an older daughter starting at Linnet soon?”',
      },
      {
        speaker: 'birkz',
        text: '“Yeah, nobody’s supposed to talk about him. Everyone’s acting like he never existed.” Birkz frowns. “You really think a missing kid and the pollution are connected?”',
      },
      {
        speaker: 'weliem',
        text: '“Two impossible things happening in the exact same week?” You stare back toward the smog-stained horizon. “I don’t believe in coincidences, Birkz.”',
      },
    ],
    next: 'pov_weliem_ch1_oath',
  },

  pov_weliem_ch1_oath: {
    chapter: 1,
    pov: 'weliem',
    powerState: 'fierce',
    bg: 'assets/bg_woods_spot.png',
    locationLabel: 'CHAPTER 1 — A PROMISE IN THE DARK',
    fx: 'mist',
    sfx: 'rumble',
    mood: 'angry',
    stage: [
      { id: 'weliem', x: 34, y: 2, scale: 0.96, pose: 'stand', z: 8 },
      { id: 'birkz', x: 70, y: 2, scale: 0.95, pose: 'stand', z: 7 },
    ],
    lines: [
      {
        speaker: 'birkz',
        text: '“So what’s the play, Captain Shadow? We can’t exactly march across the border alone.”',
      },
      {
        speaker: 'weliem',
        text: '“We watch. We listen. And when the Tersen girl shows up at Linnet, we see what she knows—without tipping off whoever took her brother.”',
      },
      {
        speaker: 'birkz',
        text: 'Birkz hesitates, rubbing the back of his neck. “Just… promise me you won’t shut me out when things get heavy, okay? You always try to carry the whole world by yourself.”',
      },
      {
        speaker: 'weliem',
        text: 'The wind howls through the pines, carrying another faint trace of dark ash from the Normal Land. You clench your fist, Darkness curling like smoke around your knuckles.',
      },
    ],
    choices: [
      {
        label: 'Meet Birkz’s eyes: “I’ve got your back if you’ve got mine. We crack this together.”',
        confidence: 5,
        love: { birkz: 5 },
        boyLove: { birkz: 5 },
        setFlags: { wel_trusted_birkz: true },
        next: 'pov_weliem_ch2_hallway_sprint',
      },
      {
        label: 'Keep your walls up: “Just feed me whatever you hear. I move faster alone.”',
        confidence: 6,
        setFlags: { wel_lone_wolf: true },
        next: 'pov_weliem_ch2_hallway_sprint',
      },
    ],
  },

  // =========================================================================
  // CHAPTER 2: FASTEST RUNNER AT LINNET
  // =========================================================================
  pov_weliem_ch2_hallway_sprint: {
    chapter: 2,
    pov: 'weliem',
    powerState: 'blitz',
    bg: 'assets/bg_linnet_hallway.png',
    locationLabel: 'CHAPTER 2 — FASTEST RUNNER AT LINNET',
    fx: 'sunlight',
    mood: 'relaxed',
    stage: [
      { id: 'weliem', x: 32, y: 2, scale: 0.96, pose: 'stand', z: 8 },
      { id: 'iezen', x: 74, y: 2, scale: 0.92, pose: 'stand', z: 7 },
    ],
    lines: [
      {
        speaker: 'weliem',
        text: 'Monday morning at Linnet Academy—and you barely make it ten steps past the archway before the whispers start.',
      },
      {
        speaker: 'iezen',
        text: '“Oh look, it’s Mr. Untouchable,” Iezen calls out with a sharp little smirk as two younger girls practically trip over their books trying to wave at you. “Going to break another hallway sprint record escaping your fan club, Weliem?”',
      },
      {
        speaker: 'weliem',
        text: '“Depends,” you say smoothly, hands tucked into your pockets. “Are they chasing me, or are you trying to distract me from Torrence’s locker again?”',
      },
      {
        speaker: 'iezen',
        text: 'Iezen’s eyes narrow as a tiny puff of drizzle mists above her shoulder. “Excuse me—I don’t chase anyone.”',
      },
      {
        speaker: 'weliem',
        text: 'Before the cluster of giggling students can corner you, you flash a lazy half-smirk, pivot on your heel, and burst down the corridor in a blur of mist-blue hair—leaving every single one of them in the dust without even breaking a sweat.',
      },
    ],
    next: 'pov_weliem_ch2_thousand_arrival',
  },

  pov_weliem_ch2_thousand_arrival: {
    chapter: 2,
    pov: 'weliem',
    powerState: 'guarded',
    bg: 'assets/bg_linnet_hallway.png',
    locationLabel: 'CHAPTER 2 — THE 1000-SCORE ARRIVAL',
    fx: 'sunlight',
    mood: 'surprised',
    stage: [
      { id: 'weliem', x: 20, y: 2, scale: 0.94, pose: 'stand', z: 6 },
      { id: 'lea', x: 52, y: 2, scale: 0.93, pose: 'stand', z: 8 },
      { id: 'torrence', x: 78, y: 2, scale: 0.94, pose: 'stand', z: 7 },
    ],
    lines: [
      {
        speaker: 'weliem',
        text: 'You duck into a quiet shadowed alcove by the far pillars to catch your breath—and then the entire hallway hushes.',
      },
      {
        speaker: 'ylera',
        text: '“Everyone stop staring, seriously!” Ylera’s voice rings out ahead of the crowd. “Lea, ignore them—you’re going to love Linnet!”',
      },
      {
        speaker: 'torrence',
        text: 'Torrence walks beside the new girl with an easy, protective grin, his wind stirring playfully around them. “Stay close, okay? First day’s always loud.”',
      },
      {
        speaker: 'lea',
        mood: 'nervous',
        text: 'And there she is. Lea Tersen. The girl who scored a perfect thousand—her opalescent hair shifting from nervous silver-blue to shimmering pearl as sunlight catches every strand.',
      },
      {
        speaker: 'weliem',
        text: 'Your breath catches for half a second before you force your expression blank. *So that’s her.* She doesn’t look like a legend. She looks like someone trying not to drown in a world nobody prepared her for.',
      },
      {
        speaker: 'weliem',
        text: 'Still, a cynical voice in your head warns you: *Big mansion, famous score, Ioes practically rolling out the red carpet. Is she just another privileged Natural who won’t care about the Normal Land at all?*',
      },
    ],
    next: 'pov_weliem_ch2_birkz_bond',
  },

  pov_weliem_ch2_birkz_bond: {
    chapter: 2,
    pov: 'weliem',
    powerState: 'focused',
    bg: 'assets/bg_lunchroom.png',
    locationLabel: 'CHAPTER 2 — LUNCHROOM OBSERVATION',
    fx: 'sunlight',
    mood: 'relaxed',
    stage: [
      { id: 'weliem', x: 34, y: 2, scale: 0.96, pose: 'stand', z: 8 },
      { id: 'birkz', x: 70, y: 2, scale: 0.95, pose: 'stand', z: 7 },
    ],
    lines: [
      {
        speaker: 'birkz',
        text: 'At lunch, Birkz slides onto the bench across from you, already grinning like someone handed him a sunbeam. “Okay, I met her. Lea’s actually awesome, Weliem.”',
      },
      {
        speaker: 'weliem',
        text: '“Awesome,” you repeat flatly, leaning back against the wall while your gaze drifts—entirely against your will—toward the table where Lea’s hair flickers bright yellow as she laughs.',
      },
      {
        speaker: 'birkz',
        text: '“She grew up in the Normal Land! She didn’t even know about Nature until like a week ago. That’s why she’s not stuck-up like half the kids here.”',
      },
      {
        speaker: 'weliem',
        text: 'Wait—she grew up in the Normal Land? That changes everything. Your black eyes narrow thoughtfully. “If she grew up there… maybe she actually cares what happens to it.”',
      },
      {
        speaker: 'birkz',
        text: 'Birkz tilts his head, studying your face with a knowing grin. “Whoa. Did Weliem Hungha just stop scowling long enough to look impressed?”',
      },
    ],
    choices: [
      {
        label: 'Admit quietly: “Maybe. There’s something fearless in the way she holds her chin up.”',
        confidence: 5,
        love: { weliem: 4 },
        boyLove: { weliem: 5 },
        setFlags: { wel_early_admire: true },
        next: 'pov_weliem_ch2_shadow_watch',
      },
      {
        label: 'Scoff and look away: “I’m assessing a lead, Birkz. Don’t make it weird.”',
        confidence: 4,
        boyLove: { weliem: 2 },
        setFlags: { wel_denied_early: true },
        next: 'pov_weliem_ch2_shadow_watch',
      },
    ],
  },

  pov_weliem_ch2_shadow_watch: {
    chapter: 2,
    pov: 'weliem',
    powerState: 'guarded',
    bg: 'assets/bg_linnet_hallway.png',
    locationLabel: 'CHAPTER 2 — CAUGHT IN THE SHADOWS',
    fx: 'sunlight',
    mood: 'embarrassed',
    stage: [
      { id: 'weliem', x: 30, y: 2, scale: 0.95, pose: 'stand', z: 8 },
      { id: 'lea', x: 72, y: 2, scale: 0.93, pose: 'stand', z: 7 },
    ],
    lines: [
      {
        speaker: 'weliem',
        text: 'After the final bell, you lean near the stairwell shadows waiting for Birkz—and spot Lea walking down the nearly empty hall alone.',
      },
      {
        speaker: 'lea',
        mood: 'surprised',
        text: 'Most students walk right past you when you pull your shadows close. Lea doesn’t. She stops dead in her tracks and looks straight into the dim corner—right into your eyes.',
      },
      {
        speaker: 'lea',
        mood: 'relaxed',
        text: 'Her hair ripples with a curious violet sheen. “Are you… always lurking in the shadows like a movie villain, or is that just a Tuesday thing?”',
      },
      {
        speaker: 'weliem',
        text: 'A real laugh almost escapes you before you catch it. “Careful, Thousand. You’re the one talking to shadows.”',
      },
      {
        speaker: 'lea',
        mood: 'happy',
        text: 'She smirks right back—completely unfazed—and waves over her shoulder as she heads for the courtyard. “See you around, Shadow Guy!”',
      },
      {
        speaker: 'weliem',
        text: 'You stand there for three whole seconds after she turns the corner, your heartbeat annoyingly loud in your ears. *Great. Just great.*',
      },
    ],
    next: 'pov_weliem_ch3_lunchroom_spark',
  },

  // =========================================================================
  // CHAPTER 3: RACES & WATCHING FROM AFAR
  // =========================================================================
  pov_weliem_ch3_lunchroom_spark: {
    chapter: 3,
    pov: 'weliem',
    powerState: 'focused',
    bg: 'assets/bg_lunchroom.png',
    locationLabel: 'CHAPTER 3 — STANDING HER GROUND',
    fx: 'sunlight',
    mood: 'happy',
    stage: [
      { id: 'weliem', x: 20, y: 2, scale: 0.94, pose: 'stand', z: 6 },
      { id: 'lea', x: 52, y: 2, scale: 0.93, pose: 'stand', z: 8 },
      { id: 'iezen', x: 80, y: 2, scale: 0.92, pose: 'stand', z: 7 },
    ],
    lines: [
      {
        speaker: 'iezen',
        text: 'Across the lunchroom, Iezen’s voice cuts sharp over the chatter. “Just because you got a flashy score doesn’t mean you understand how things work at Linnet, Lea.”',
      },
      {
        speaker: 'weliem',
        text: 'You tense automatically, shadows coiling under your tray, ready to step in if Iezen crosses the line.',
      },
      {
        speaker: 'lea',
        mood: 'angry',
        text: 'You don’t even have to move. Lea’s hair flares fierce crimson-gold, her posture steady as stone. “I don’t need a score to know how to treat people with basic respect, Iezen.”',
      },
      {
        speaker: 'iezen',
        text: 'Iezen sputters, taken completely off guard, before spinning on her heel and storming off.',
      },
      {
        speaker: 'weliem',
        text: 'Slowly, you let your shadows relax—and realize a genuine, unguarded smirk is tugging at the corner of your mouth. *Okay. Definitely not a fragile little rich girl.*',
      },
    ],
    next: 'pov_weliem_ch3_courtyard_dare',
  },

  pov_weliem_ch3_courtyard_dare: {
    chapter: 3,
    pov: 'weliem',
    powerState: 'blitz',
    bg: 'assets/bg_bloom_plaza.png',
    locationLabel: 'CHAPTER 3 — THE COURTYARD DARE',
    fx: 'sunlight',
    mood: 'happy',
    stage: [
      { id: 'weliem', x: 34, y: 2, scale: 0.96, pose: 'stand', z: 8 },
      { id: 'lea', x: 70, y: 2, scale: 0.93, pose: 'stand', z: 7 },
    ],
    lines: [
      {
        speaker: 'weliem',
        text: 'After classes, you intercept Lea along the sunlit stone walkway near the courtyard fountain before the afternoon crowd spills out.',
      },
      {
        speaker: 'lea',
        mood: 'surprised',
        text: '“Whoa—Shadow Guy in actual sunlight?” Lea blinks, her hair sparkling warm gold. “Are you going to tell me your real name, or am I supposed to guess?”',
      },
      {
        speaker: 'weliem',
        text: '“Weliem,” you say, stepping closer with a challenge gleaming in your black eyes. “And people say you’re fast on your feet, Tersen. Prove it.”',
      },
      {
        speaker: 'lea',
        mood: 'happy',
        text: 'She raises an eyebrow, already shifting into a runner’s stance. “Are you challenging me to a race right now? Didn’t Ylera say you’re the fastest runner at Linnet?”',
      },
      {
        speaker: 'weliem',
        text: '“I am,” you say smoothly, nodding toward the far stone archway. “First one to the arch wins. Think you can keep up?”',
      },
      {
        speaker: 'lea',
        mood: 'happy',
        text: '“Oh, you are SO on, Weliem!”',
      },
    ],
    next: 'pov_weliem_ch3_neck_and_neck',
  },

  pov_weliem_ch3_neck_and_neck: {
    chapter: 3,
    pov: 'weliem',
    powerState: 'blitz',
    bg: 'assets/bg_bloom_plaza.png',
    locationLabel: 'CHAPTER 3 — NECK AND NECK!',
    fx: 'sunlight',
    sfx: 'mist',
    mood: 'in_love',
    stage: [
      { id: 'weliem', x: 36, y: 2, scale: 0.96, pose: 'stand', z: 8 },
      { id: 'lea', x: 64, y: 2, scale: 0.93, pose: 'stand', z: 8 },
    ],
    lines: [
      {
        speaker: 'weliem',
        text: 'You launch off the stones at full blitz speed—the exact burst that leaves every fan, rival, and upperclassman twenty paces behind.',
      },
      {
        speaker: 'weliem',
        text: 'Halfway to the archway, you glance sideways expecting empty air—and your jaw nearly drops.',
      },
      {
        speaker: 'lea',
        mood: 'happy',
        text: 'Lea is RIGHT THERE beside you! Her opalescent hair streams behind her in blinding flashes of gold and pink, her laugh ringing out bright over the rushing wind.',
      },
      {
        speaker: 'lea',
        mood: 'happy',
        text: '“Come on, Fastest Runner in Nature—is that all you’ve got?!” she calls out breathlessly.',
      },
      {
        speaker: 'weliem',
        text: 'Something warm and dizzying bursts open in your chest. Nobody has ever kept pace with you—not in a race, not in a conversation, not anywhere. For the first time in your life, you don’t want to outrun the person beside you.',
      },
    ],
    choices: [
      {
        label: 'Ease half a step to match her stride and flash a real, breathless grin',
        major: true,
        confidence: 7,
        love: { weliem: 7 },
        boyLove: { weliem: 8 },
        setFlags: { wel_spark_grin: true },
        next: 'pov_weliem_ch3_afterglow',
      },
      {
        label: 'Hit the arch in a dead tie and catch her hand before she stumbles',
        major: true,
        confidence: 7,
        love: { weliem: 8 },
        boyLove: { weliem: 7 },
        setFlags: { wel_spark_hand: true },
        next: 'pov_weliem_ch3_afterglow',
      },
    ],
  },

  pov_weliem_ch3_afterglow: {
    chapter: 3,
    pov: 'weliem',
    powerState: 'guarded',
    bg: 'assets/bg_linnet_hallway.png',
    locationLabel: 'CHAPTER 3 — UNGUARDED PULSE',
    fx: 'sunlight',
    mood: 'embarrassed',
    stage: [
      { id: 'weliem', x: 34, y: 2, scale: 0.96, pose: 'stand', z: 8 },
      { id: 'birkz', x: 70, y: 2, scale: 0.95, pose: 'stand', z: 7 },
    ],
    lines: [
      {
        speaker: 'weliem',
        showIf: { flag: 'wel_spark_grin' },
        text: 'Even after Lea waves goodbye and disappears down the hall, you can still see the way her hair flashed bright rose-pink the second you actually smiled at her.',
      },
      {
        speaker: 'weliem',
        showIf: { flag: 'wel_spark_hand' },
        text: 'Even after Lea waves goodbye, your fingers still tingle where you caught her hand at the archway—the way she looked up at you, breathless, her hair blooming soft pink.',
      },
      {
        speaker: 'birkz',
        text: 'Birkz jogs up beside you and blinks twice. “Whoa. Hold everything. Did I just witness Weliem Hungha… smiling? Like, an actual non-sarcastic smile?”',
      },
      {
        speaker: 'weliem',
        text: 'You immediately wipe the expression off your face and shove your hands in your pockets. “I was testing her reflexes.”',
      },
      {
        speaker: 'birkz',
        text: '“Uh-huh. Sure you were,” Birkz laughs, nudging your shoulder. “She kept up with you, didn’t she?”',
      },
      {
        speaker: 'weliem',
        text: '“Step for step,” you admit quietly, glancing back down the empty corridor. “She’s not like anyone else here, Birkz.”',
      },
    ],
    next: 'pov_weliem_ch4_darkness_training',
  },

  // =========================================================================
  // CHAPTER 4: LATE-NIGHT DARKNESS TRAINING
  // =========================================================================
  pov_weliem_ch4_darkness_training: {
    chapter: 4,
    pov: 'weliem',
    powerState: 'fierce',
    bg: 'assets/bg_woods_spot.png',
    locationLabel: 'CHAPTER 4 — LATE-NIGHT DARKNESS TRAINING',
    fx: 'mist',
    sfx: 'rumble',
    mood: 'stressed',
    stage: [
      { id: 'weliem', x: 50, y: 2, scale: 0.96, pose: 'stand', z: 8 },
    ],
    lines: [
      {
        speaker: 'weliem',
        text: 'Night wraps the woods in deep indigo. You spin a sphere of dense Darkness between your palms, threading silver-black spider silk through the edges until the air hums.',
      },
      {
        speaker: 'weliem',
        text: 'Training usually clears your head. Tonight, it isn’t working.',
      },
      {
        speaker: 'weliem',
        text: 'You heard what happened in Synergy earlier—Lea pushed herself so hard she drank five energy bottles and collapsed in the infirmary. Your shadows had nearly shredded your sleeves when Birkz told you.',
      },
      {
        speaker: 'weliem',
        text: 'Every time you try to focus on the Normal Land pollution, your mind slips right back to the shimmer of her opalescent hair—bright gold when she laughs, soft pink when she’s caught off guard.',
      },
      {
        speaker: 'weliem',
        text: 'You let the Darkness dissolve in a quiet hiss. *Focus, Weliem. She’s finally safe and resting. You have a mystery to solve—not a crush to nurse.*',
      },
    ],
    next: 'pov_weliem_ch4_birkz_debate',
  },

  pov_weliem_ch4_birkz_debate: {
    chapter: 4,
    pov: 'weliem',
    powerState: 'guarded',
    bg: 'assets/bg_purple_woods.png',
    locationLabel: 'CHAPTER 4 — SHOULD WE TELL LEA?',
    fx: 'mist',
    mood: 'nervous',
    stage: [
      { id: 'weliem', x: 34, y: 2, scale: 0.96, pose: 'stand', z: 8 },
      { id: 'birkz', x: 70, y: 2, scale: 0.95, pose: 'stand', z: 7 },
    ],
    lines: [
      {
        speaker: 'birkz',
        text: 'Birkz emerges from the trees, a soft glow of moonlight catching his hair. “Knew I’d find you out here. Lea’s doing way better, by the way—I made her a purple-petal necklace from this clearing.”',
      },
      {
        speaker: 'weliem',
        text: 'Something strangely sharp tugs in your chest at the way Birkz says her name, warm and easy. You push it down fast. “Good. She shouldn’t be pushing herself like that.”',
      },
      {
        speaker: 'birkz',
        text: '“Which is why I’m not sure we should drop the truth about Jezzy on her yet,” Birkz says seriously. “She just found out she’s a Natural, Weliem. Finding out she has a missing brother could break her.”',
      },
      {
        speaker: 'weliem',
        text: '“Keeping secrets from her is what everyone else is doing,” you counter, stepping forward. “Her parents, the professors—everybody’s treating her like glass. She’s not glass, Birkz.”',
      },
      {
        speaker: 'birkz',
        text: '“And if the Normal Land pollution really is tied to Jezzy?”',
      },
      {
        speaker: 'weliem',
        text: '“Then she deserves the truth from people who’ll actually stand beside her when she hears it.”',
      },
    ],
    next: 'pov_weliem_ch4_heart_confession_self',
  },

  pov_weliem_ch4_heart_confession_self: {
    chapter: 4,
    pov: 'weliem',
    powerState: 'focused',
    bg: 'assets/bg_purple_woods.png',
    locationLabel: 'CHAPTER 4 — UNSPOKEN TRUTH',
    fx: 'mist',
    mood: 'embarrassed',
    stage: [
      { id: 'weliem', x: 34, y: 2, scale: 0.96, pose: 'stand', z: 8 },
      { id: 'birkz', x: 70, y: 2, scale: 0.95, pose: 'stand', z: 7 },
    ],
    lines: [
      {
        speaker: 'birkz',
        text: 'Birkz goes quiet for a long beat, studying you under the silver-lit branches. “Hey, Weliem… can I ask you something honest?”',
      },
      {
        speaker: 'weliem',
        text: '“You’re going to anyway.”',
      },
      {
        speaker: 'birkz',
        text: '“You really only pulling Lea into this because of the Normal Land pollution… or is it because you actually like her?”',
      },
      {
        speaker: 'weliem',
        text: 'The question hits like a sudden gust of cold air. Shadows flicker nervously around your boots, betraying every ounce of cool you usually hide behind.',
      },
    ],
    choices: [
      {
        label: 'Exhale slowly and admit it: “I can’t stop thinking about her, Birkz. Not even when I try.”',
        major: true,
        confidence: 7,
        love: { weliem: 6 },
        boyLove: { weliem: 8, birkz: 3 },
        setFlags: { wel_admitted_feelings: true },
        next: 'pov_weliem_ch4_decision',
      },
      {
        label: 'Hide behind a crooked smirk: “I don’t do crushes. She’s just… impossible to ignore.”',
        confidence: 5,
        boyLove: { weliem: 4 },
        setFlags: { wel_hid_feelings: true },
        next: 'pov_weliem_ch4_decision',
      },
    ],
  },

  pov_weliem_ch4_decision: {
    chapter: 4,
    pov: 'weliem',
    powerState: 'focused',
    bg: 'assets/bg_woods_spot.png',
    locationLabel: 'CHAPTER 4 — TOMORROW IN SYNERGY',
    fx: 'mist',
    mood: 'relaxed',
    stage: [
      { id: 'weliem', x: 34, y: 2, scale: 0.96, pose: 'stand', z: 8 },
      { id: 'birkz', x: 70, y: 2, scale: 0.95, pose: 'stand', z: 7 },
    ],
    lines: [
      {
        speaker: 'birkz',
        showIf: { flag: 'wel_admitted_feelings' },
        text: 'Birkz lets out a soft, wry whistle—equal parts brotherly warmth and quiet rivalry. “Whoa. Weliem Hungha, actually falling for someone. Well… she’s worth it.”',
      },
      {
        speaker: 'birkz',
        showIf: { flag: 'wel_hid_feelings' },
        text: 'Birkz grins, shaking his head. “Right, ‘impossible to ignore.’ Whatever you say, man. Your shadows are practically blushing.”',
      },
      {
        speaker: 'weliem',
        text: '“Tomorrow, Coach Semenaia is pairing upperclassmen with newcomers in Synergy Lab,” you say, steadying your voice. “I’m going to ask to partner with Lea.”',
      },
      {
        speaker: 'birkz',
        text: '“With your Spiders and Darkness? That’s a pretty intense test, Weliem.”',
      },
      {
        speaker: 'weliem',
        text: '“If she doesn’t flinch in the pitch dark, she’s ready to hear the truth about her brother,” you vow softly. “Meet us in the woods after class.”',
      },
    ],
    next: 'pov_weliem_ch5_synergy_pair',
  },

  // =========================================================================
  // CHAPTER 5: SYNERGY LAB SPIDERS & THE WOODS PACT
  // =========================================================================
  pov_weliem_ch5_synergy_pair: {
    chapter: 5,
    pov: 'weliem',
    powerState: 'focused',
    bg: 'assets/bg_synergy_gym.png',
    locationLabel: 'CHAPTER 5 — SYNERGY LAB WITH LEA',
    fx: 'none',
    mood: 'happy',
    stage: [
      { id: 'weliem', x: 32, y: 2, scale: 0.96, pose: 'stand', z: 8 },
      { id: 'lea', x: 60, y: 2, scale: 0.93, pose: 'stand', z: 8 },
      { id: 'coach_semenaia', x: 86, y: 2, scale: 0.92, pose: 'stand', z: 6 },
    ],
    lines: [
      {
        speaker: 'coach_semenaia',
        text: '“Alright, Linnet! Pair up and show me some real power fusion!” Coach Semenaia’s whistle echoes across the gym. “Tersen—you’re with Hungha today!”',
      },
      {
        speaker: 'lea',
        mood: 'surprised',
        text: 'Lea jogs over, her opalescent hair flickering excited silver-blue as she stops right in front of you. “Well, well—looks like I get to see what Shadow Guy can really do.”',
      },
      {
        speaker: 'weliem',
        text: 'Up close, the faint warmth radiating off her makes your pulse kick harder than any sprint. You keep your tone steady. “Spiders and Darkness. You sure you’re not afraid of the dark, Lea?”',
      },
      {
        speaker: 'lea',
        mood: 'happy',
        text: '“Try me,” she says, holding out her palms as shimmering bubble-light gathers between her fingers. “You fill it—I’ll hold it.”',
      },
      {
        speaker: 'weliem',
        text: 'You step closer, close enough to hear her breath catch, and pour swirling Darkness straight into the spider-shaped bubble she’s weaving. *Show me what you’re made of, Lea Tersen.*',
      },
    ],
    next: 'pov_weliem_ch5_pitch_black',
  },

  pov_weliem_ch5_pitch_black: {
    chapter: 5,
    pov: 'weliem',
    powerState: 'fierce',
    bg: 'assets/scene_ch5_spider_darkness.png',
    locationLabel: 'CHAPTER 5 — PITCH BLACK!',
    fx: 'none',
    sfx: 'rumble',
    shake: true,
    mood: 'in_love',
    stage: [],
    lines: [
      {
        speaker: 'weliem',
        text: 'The spider bubble swells with velvet shadow—and then Lea snaps her fingers and POPS it!',
      },
      {
        speaker: 'coach_semenaia',
        text: 'Instantly, pitch-black Darkness floods every inch of the Synergy gym! “WHOA—Hungha! Tersen! Control the radius!” Coach Semenaia shouts over a chorus of startled gasps.',
      },
      {
        speaker: 'weliem',
        text: 'Everyone else panics—but right beside you in the total dark, Lea doesn’t flinch for even a fraction of a second.',
      },
      {
        speaker: 'lea',
        mood: 'happy',
        text: 'Instead, she laughs—bright, fearless, electric—her sleeve brushing yours in the shadows. “Okay, Weliem… that was AMAZING!”',
      },
      {
        speaker: 'weliem',
        text: 'In the dark where nobody can see, your guard shatters completely. A breathless smile breaks across your face as you pull the shadows back. *Yeah. She’s the one.*',
      },
    ],
    next: 'pov_weliem_ch5_hallway_invite',
  },

  pov_weliem_ch5_hallway_invite: {
    chapter: 5,
    pov: 'weliem',
    powerState: 'guarded',
    bg: 'assets/bg_linnet_hallway.png',
    locationLabel: 'CHAPTER 5 — “IS THIS OUR FIRST DATE?”',
    fx: 'sunlight',
    mood: 'embarrassed',
    stage: [
      { id: 'weliem', x: 34, y: 2, scale: 0.96, pose: 'stand', z: 8 },
      { id: 'lea', x: 70, y: 2, scale: 0.93, pose: 'stand', z: 7 },
    ],
    lines: [
      {
        speaker: 'weliem',
        text: 'The second class lets out, you jog to catch up with Lea in the hallway, lowering your voice. “Lea! I… have a theory for why the Normal Land has so much pollution.”',
      },
      {
        speaker: 'lea',
        mood: 'surprised',
        text: 'She turns, instantly serious. “Okay… why are you asking me?”',
      },
      {
        speaker: 'weliem',
        text: '“Because…” You catch yourself, glancing down the crowded hall, then meet her eyes intently. “Meet me and Birkz in the woods. Today.”',
      },
      {
        speaker: 'lea',
        mood: 'happy',
        text: 'A playful spark dances in her eyes—her hair flashing cheeky rose-gold. “Is this our first date, Weliem?”',
      },
      {
        speaker: 'weliem',
        text: 'Heat rushes straight to the back of your neck. Half of Linnet throws themselves at you and you don’t blink—one teasing line from Lea Tersen and your whole brain short-circuits.',
      },
    ],
    choices: [
      {
        label: 'Fight back a soft, helpless smirk: “Maybe after we save the Normal Land. Just be there.”',
        major: true,
        confidence: 7,
        love: { weliem: 7 },
        boyLove: { weliem: 8 },
        setFlags: { wel_flirted_back: true },
        next: 'pov_weliem_ch5_woods_reveal',
      },
      {
        label: 'Hold her gaze quietly: “Just be there, Lea. I need you on this.”',
        major: true,
        confidence: 6,
        love: { weliem: 6 },
        boyLove: { weliem: 7 },
        setFlags: { wel_earnest_invite: true },
        next: 'pov_weliem_ch5_woods_reveal',
      },
    ],
  },

  pov_weliem_ch5_woods_reveal: {
    chapter: 5,
    pov: 'weliem',
    powerState: 'focused',
    bg: 'assets/scene_ch5_woods_brother.png',
    locationLabel: 'CHAPTER 5 — THE TRUTH ABOUT JEZZY',
    fx: 'sunlight',
    sfx: 'rumble',
    mood: 'sad',
    stage: [],
    lines: [
      {
        speaker: 'weliem',
        text: 'Under the shaded trees after school, you and Birkz step out to meet her. Birkz lights up seeing her wear his purple-petal necklace—and then it’s your turn to shatter her world.',
      },
      {
        speaker: 'weliem',
        text: 'You lower your voice and tell her everything: the whispers about a younger Tersen brother, and how his disappearance lines up with the surge of Normal Land pollution.',
      },
      {
        speaker: 'lea',
        mood: 'angry',
        text: 'Lea goes pale, her hair flaring shock-white and red. “You’re saying my brother caused the pollution?!”',
      },
      {
        speaker: 'weliem',
        text: '“No!” you rush to reassure her, hating the hurt flashing across her face. “Two major events at the exact same time—I think he’s involved. Not good or bad, just involved.”',
      },
      {
        speaker: 'lea',
        mood: 'relaxed',
        text: 'She draws a trembling breath, her resolve locking into place. “We’ll look into it. I promise.”',
      },
      {
        speaker: 'weliem',
        text: 'Relief crashes over you so fiercely that before you even think, you pull her into a tight, grateful hug. “The normal territories are important to me. Thank you, Lea.” For one dizzy heartbeat, she fits against your shoulder like she was always meant to be there.',
      },
    ],
    next: 'pov_weliem_ch5_slow_burn_pact',
  },

  pov_weliem_ch5_slow_burn_pact: {
    chapter: 5,
    pov: 'weliem',
    powerState: 'focused',
    bg: 'assets/bg_purple_woods.png',
    locationLabel: 'CHAPTER 5 — SLOW-BURN PACT IN THE WOODS',
    fx: 'sunlight',
    mood: 'in_love',
    stage: [
      { id: 'weliem', x: 36, y: 2, scale: 0.96, pose: 'stand', z: 8 },
      { id: 'lea', x: 64, y: 2, scale: 0.93, pose: 'stand', z: 8 },
    ],
    lines: [
      {
        speaker: 'birkz',
        text: '“I’ll scout the trail ahead to make sure nobody followed us,” Birkz calls over his shoulder, leaving the two of you alone in the golden dusk.',
      },
      {
        speaker: 'lea',
        mood: 'nervous',
        text: 'Silence settles between the purple-flowered trees. Lea wraps her arms around herself, her hair shimmering uneasy blue-violet. “Weliem… what if Colper doesn’t want to tell me?”',
      },
      {
        speaker: 'weliem',
        text: 'You step closer until only a breath of evening air separates you. Every instinct you’ve ever had says *keep your walls up, stay untouchable, run before you get hurt.*',
      },
      {
        speaker: 'weliem',
        text: 'Looking into Lea’s wide, brave eyes, you realize you don’t want to run anymore.',
      },
      {
        speaker: 'lea',
        mood: 'embarrassed',
        text: 'Her hair begins to bloom warm pink as she looks up at you. “Weliem? Why are you looking at me like that?”',
      },
    ],
    choices: [
      {
        label: 'Drop every wall and hold her gaze: “Because you’re the only girl I don’t run away from, Lea.”',
        major: true,
        confidence: 9,
        love: { weliem: 10 },
        boyLove: { weliem: 12 },
        setRel: { weliem: 'crush' },
        setBoyRel: { weliem: 'crush' },
        setFlags: { wel_walls_down: true },
        next: 'pov_weliem_ch6_emergency_call',
      },
      {
        label: 'Brush her knuckles gently with yours: “Because I’m not letting you face the dark alone. Ever.”',
        major: true,
        confidence: 8,
        love: { weliem: 8 },
        boyLove: { weliem: 9 },
        setRel: { weliem: 'close_friend' },
        setBoyRel: { weliem: 'close_friend' },
        setFlags: { wel_silent_vow: true },
        next: 'pov_weliem_ch6_emergency_call',
      },
    ],
  },

  // =========================================================================
  // CHAPTER 6: EMERGENCY BIRD CALL, "BIRKZEA" JEALOUSY & TECHIE LEAD
  // =========================================================================
  pov_weliem_ch6_emergency_call: {
    chapter: 6,
    pov: 'weliem',
    powerState: 'blitz',
    bg: 'assets/bg_woods_spot.png',
    locationLabel: 'CHAPTER 6 — EMERGENCY BIRD CALL!',
    fx: 'mist',
    sfx: 'mist',
    mood: 'stressed',
    stage: [
      { id: 'weliem', x: 50, y: 2, scale: 0.96, pose: 'stand', z: 8 },
    ],
    lines: [
      {
        speaker: 'weliem',
        text: 'The next morning, your Crystal Bird chimes sharply in your palm—and the second Lea’s tear-streaked face flickers in the crystal, your stomach drops.',
      },
      {
        speaker: 'lea',
        mood: 'sad',
        text: '“Weliem… Birkz… please come to the woods,” her voice trembles over the call. “Colper told me. His name is Jezzy—and the Techies took him.”',
      },
      {
        speaker: 'weliem',
        text: '“I’m on my way, Lea—don’t move!”',
      },
      {
        speaker: 'weliem',
        text: 'You don’t even bother with the main path. You tear through the forest at full blitz speed, shadows streaming off your boots, branches whipping past your shoulders—faster than you’ve ever run in your life.',
      },
      {
        speaker: 'weliem',
        showIf: { flag: 'wel_walls_down' },
        text: 'Only one thought pounds in time with your racing heart: *Hold on, Lea. I promised I wouldn’t leave you in the dark.*',
      },
    ],
    next: 'pov_weliem_ch6_birkzea_jealousy',
  },

  pov_weliem_ch6_birkzea_jealousy: {
    chapter: 6,
    pov: 'weliem',
    powerState: 'guarded',
    bg: 'assets/bg_purple_woods.png',
    locationLabel: 'CHAPTER 6 — “BIRKZEA” & A PANG OF JEALOUSY',
    fx: 'sunlight',
    mood: 'embarrassed',
    stage: [
      { id: 'birkz', x: 28, y: 2, scale: 0.95, pose: 'stand', z: 7 },
      { id: 'lea', x: 50, y: 2, scale: 0.93, pose: 'stand', z: 8 },
      { id: 'weliem', x: 80, y: 2, scale: 0.95, pose: 'stand', z: 8 },
    ],
    lines: [
      {
        speaker: 'weliem',
        text: 'You burst into the purple-flower clearing a half-second behind Birkz—and freeze mid-stride.',
      },
      {
        speaker: 'birkz',
        text: 'Birkz already has his arms wrapped tight around Lea, gently lifting her chin to wipe a tear away with his thumb.',
      },
      {
        speaker: 'weliem',
        text: 'A sudden, razor-sharp pang of jealousy slices right through your ribs. You’ve never felt anything like it—hot, territorial, and completely out of character.',
      },
      {
        speaker: 'weliem',
        text: 'Instantly, you mask it behind your sharpest crooked smirk and clear your throat. “Hey… not to interrupt the Birkzea moment, we’ve got a mystery to crack.”',
      },
      {
        speaker: 'lea',
        mood: 'relaxed',
        text: 'Lea blinks, her cheeks flushing, then straightens up and wipes the rest of her tears away with fierce determination. “I—I got this.”',
      },
      {
        speaker: 'weliem',
        text: 'The jealousy melts into pure, aching pride as you step right up beside her. “That’s the Lea who outran me in the woods. I’ll ask my parents everything they know about the Techies—tonight.”',
      },
    ],
    next: 'pov_weliem_ch6_private_moment',
  },

  pov_weliem_ch6_private_moment: {
    chapter: 6,
    pov: 'weliem',
    powerState: 'focused',
    bg: 'assets/bg_bloom_plaza.png',
    locationLabel: 'CHAPTER 6 — AFTERNOON IN BLOOM',
    fx: 'sunlight',
    mood: 'happy',
    stage: [
      { id: 'weliem', x: 26, y: 2, scale: 0.96, pose: 'stand', z: 8 },
      { id: 'lea', x: 54, y: 2, scale: 0.93, pose: 'stand', z: 8 },
      { id: 'ylera', x: 80, y: 4, scale: 0.90, pose: 'stand', z: 7 },
    ],
    lines: [
      {
        speaker: 'weliem',
        text: 'Later in Bloom, while Lea recruits Torrence and Ylera into the mission, you linger near the sunlit archway of Bloom Tea Shop—making sure no Techie eyes are watching the plaza.',
      },
      {
        speaker: 'ylera',
        text: 'Ylera spots you immediately and narrows her eyes with unmistakable matchmaking glee. “WAIT A SECOND. Is that Weliem Hungha voluntarily hanging out in Bloom?!”',
      },
      {
        speaker: 'lea',
        mood: 'embarrassed',
        text: 'Lea glances over at you, her opalescent hair catching a soft, telling streak of pink before she quickly looks back at her tea cup.',
      },
      {
        speaker: 'weliem',
        text: 'You have five quiet minutes before you need to head home and question your parents about the Techies. Your heart already knows who you want to talk to.',
      },
    ],
    choices: [
      {
        label: 'Catch Lea by the quiet tea-shop archway for a private moment alone',
        major: true,
        confidence: 8,
        love: { weliem: 9 },
        boyLove: { weliem: 10 },
        setFlags: { wel_ch6_private_lea: true },
        next: 'pov_weliem_ch6_lea_romance',
      },
      {
        label: 'Trade teasing banter with Ylera and Iezen to keep your cool under cover',
        confidence: 6,
        love: { ylera: 5, weliem: 4 },
        boyLove: { ylera: 5, weliem: 5 },
        setFlags: { wel_ch6_ylera_banter: true },
        next: 'pov_weliem_ch6_ylera_banter',
      },
    ],
  },

  pov_weliem_ch6_lea_romance: {
    chapter: 6,
    pov: 'weliem',
    powerState: 'focused',
    bg: 'assets/bg_bloom_tea.png',
    locationLabel: 'CHAPTER 6 — STOLEN MOMENT AT BLOOM TEA',
    fx: 'sunlight',
    mood: 'in_love',
    stage: [
      { id: 'weliem', x: 38, y: 2, scale: 0.96, pose: 'stand', z: 8 },
      { id: 'lea', x: 62, y: 2, scale: 0.93, pose: 'stand', z: 8 },
    ],
    lines: [
      {
        speaker: 'lea',
        mood: 'embarrassed',
        text: 'Lea slips out beside the warm lantern-lit archway of Bloom Tea Shop. “Hey, Shadow Guy. Checking the perimeter, or checking on me?”',
      },
      {
        speaker: 'weliem',
        text: '“Both,” you admit softly, leaning against the doorframe so your shoulder nearly brushes hers. “And… for the record? That ‘Birkzea’ joke earlier wasn’t as casual as I made it sound.”',
      },
      {
        speaker: 'lea',
        mood: 'in_love',
        text: 'Her eyes widen—and right before you, her entire head of opalescent hair blooms bright, unmistakable rose-pink. “Wait… Weliem Hungha, were you actually jealous?”',
      },
      {
        speaker: 'weliem',
        showIf: { dating: 'birkz' },
        text: 'You let out a quiet, bittersweet breath. “I know you’re with Birkz, Lea—and he’s my best friend. I’m not trying to complicate your heart. I just needed you to know I’m here for you, no matter what.”',
      },
      {
        speaker: 'weliem',
        showIf: { notDating: 'birkz' },
        text: 'You reach down and lightly hook your pinky around hers, your black eyes dark and steady. “Yeah. I was. Because if anyone’s going to be there when you’re hurting, Lea… I want it to be me.”',
      },
      {
        speaker: 'lea',
        mood: 'in_love',
        text: 'She squeezes your fingers back, her smile warm enough to melt every shadow you’ve ever hidden behind. “Then don’t go running off on me, okay?”',
      },
      {
        speaker: 'weliem',
        text: '“Wouldn’t dream of it,” you whisper—and mean every word.',
      },
    ],
    next: 'pov_weliem_ch6_techie_lead',
  },

  pov_weliem_ch6_ylera_banter: {
    chapter: 6,
    pov: 'weliem',
    powerState: 'blitz',
    bg: 'assets/bg_bloom_plaza.png',
    locationLabel: 'CHAPTER 6 — YLERA’S MATCHMAKING RADAR',
    fx: 'sunlight',
    mood: 'embarrassed',
    stage: [
      { id: 'weliem', x: 26, y: 2, scale: 0.96, pose: 'stand', z: 8 },
      { id: 'ylera', x: 54, y: 4, scale: 0.90, pose: 'stand', z: 8 },
      { id: 'iezen', x: 80, y: 2, scale: 0.92, pose: 'stand', z: 7 },
    ],
    lines: [
      {
        speaker: 'ylera',
        text: 'Ylera marches straight up to you, hands on her hips, mist sparkling excitedly around her curls. “Okay, spill it, Hungha. Since when do YOU hang around after school in the woods with my best friend?”',
      },
      {
        speaker: 'iezen',
        text: 'Iezen walks past with a raised eyebrow and a skeptical scoff. “Please. Weliem doesn’t care about anyone except his own sprint times.”',
      },
      {
        speaker: 'weliem',
        text: '“Careful, Iezen—keep talking and I might actually break a sweat caring what you think,” you drawl smoothly.',
      },
      {
        speaker: 'ylera',
        text: 'Ylera waits until Iezen huffs away, then leans in with a triumphant grin. “Nice deflection! Too bad I saw Lea’s hair turn bright pink when she told me you had her back in Synergy.”',
      },
      {
        speaker: 'weliem',
        text: 'Your cool smirk stalls completely. “…Pink? Seriously?”',
      },
      {
        speaker: 'ylera',
        text: '“BINGO!” Ylera practically floats off the cobblestones. “Weliem Hungha has a CRUSH! Don’t worry—my lips are sealed… mostly. Now go get that Techie intel for her!”',
      },
    ],
    next: 'pov_weliem_ch6_techie_lead',
  },

  pov_weliem_ch6_techie_lead: {
    chapter: 6,
    pov: 'weliem',
    powerState: 'fierce',
    bg: 'assets/bg_woods_spot.png',
    locationLabel: 'CHAPTER 6 FINALE — THE TECHIE HIDEOUT LEAD',
    fx: 'mist',
    sfx: 'fanfare',
    mood: 'happy',
    item: { img: 'assets/item_bird.png', label: 'URGENT LEAD — TECHIE HIDEOUT LOCATED' },
    stage: [
      { id: 'weliem', x: 50, y: 2, scale: 0.96, pose: 'stand', z: 8 },
    ],
    lines: [
      {
        speaker: 'weliem',
        text: 'By nightfall, you stand back at the border of the woods—your heart hammering, not from running, but from what your parents just whispered to you behind closed doors.',
      },
      {
        speaker: 'weliem',
        text: 'The pollution isn’t random runoff. Your parents heard rumors of a hidden Techie outpost just beyond the poisoned ridge—a place running machines that drain Natural energy and belch dark smog into the Normal Land.',
      },
      {
        speaker: 'weliem',
        text: 'If the Techies took Jezzy… that hideout is where they’re keeping him.',
      },
      {
        speaker: 'weliem',
        text: 'You raise your Crystal Bird into the moonlight and send the glowing alert straight to Lea, Birkz, and Ylera. *I’ve got a lead on the Techie hideout. Meet at dawn.*',
      },
      {
        speaker: 'weliem',
        showIf: { flag: 'wel_ch6_private_lea' },
        text: 'Shadows crackle fiercely around your fists as you smile into the night wind, remembering the warmth of Lea’s fingers hooked around yours. *Hold on, Lea. We’re bringing your brother home.*',
      },
      {
        speaker: 'weliem',
        showIf: { notFlag: 'wel_ch6_private_lea' },
        text: 'Shadows crackle fiercely around your fists as you stare toward the polluted horizon. You used to run away from everything that mattered—not anymore. *Hold on, Lea. We’re bringing Jezzy home.* (WELIEM POV COMPLETE!)',
      },
    ],
    choices: [
      { label: '▶ Continue Lea’s Story (Chapter 6)', action: 'start_ch6' },
      { label: '♥ Open Relationships', action: 'open_love' },
      { label: '📞 Open Bird Call', action: 'open_call' },
      { label: '✦ Switch Character / Wardrobe', action: 'open_wardrobe' },
    ],
  },
});
