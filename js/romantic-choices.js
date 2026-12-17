// ============================================================================
// Nature: The Opal's Awakening — Dynamic Non-Repeating Romantic Choice System
// Character-specific, location-aware, relationship-stage-aware choices!
// Tracks SHOWN choices so players never see the same romantic prompt twice!
// ============================================================================
(function () {
  const CHAR_CHOICES = {
    torrence: [
      { tag: '♥ SPECIAL', label: 'Tease Torrence about fixing his silver-and-blue hair just for you', reply: 'Torrence drops his hand from his hair immediately, blushing crimson: H-hey! The wind messed it up, okay?! …Okay, maybe a little for you.' },
      { tag: '♥ FLIRT', label: 'Ask Torrence to summon a tiny warm breeze just for the two of you', reply: 'Torrence grins nervously and flicks his wrist—a gentle, sparkling swirl of Wind wraps right around your shoulders like a hug.' },
      { tag: '♥ PLAYFUL', label: 'Joke that Ylera totally told you Torrence talks about you at home', reply: 'Torrence chokes on air, his ears turning bright red: SHE SAID WHAT?! I—I was only mentioning your powers! Mostly!' },
      { tag: '♥ SWEET', label: 'Catch Torrence’s hand before he can act too cool and walk away', reply: 'All of Torrence’s smooth confidence vanishes in a heartbeat—he smiles shyly and laces his fingers right through yours.' },
      { tag: '♥ BOLD', label: 'Whisper that his Wind magic isn’t the only thing taking your breath away', reply: 'Torrence freezes mid-step, staring at you with wide, dazzled eyes: Wait… did you really just say that to me?!' },
      { tag: '♥ TENDER', label: 'Tell Torrence he doesn’t always have to act confident around you', reply: 'Torrence’s shoulders relax completely, and he gives you the softest, most real smile you’ve ever seen: Thanks. With you, it’s easy.' },
      { tag: '♥ PLAYFUL', label: 'Challenge Torrence to see who can keep a straight face longer', reply: 'You barely look at him before Torrence’s grin breaks through and he laughs: Unfair! You know I can’t stay serious around you.' },
      { tag: '♥ SWEET', label: 'Ask Torrence if he saved you a seat in Tidal Study today', reply: 'Torrence glances away, smiling proudly: Obviously. Even moved my bag so nobody else would steal it.' },
      { tag: '♥ FLIRT', label: 'Brush a strand of silver-blue hair off Torrence’s forehead', reply: 'Torrence’s breath hitches and a tiny gust of Wind flutters your sleeves: Careful… you’re gonna make me forget how to talk.' },
      { tag: '♥ BOLD', label: 'Ask Torrence if he gets butterflies whenever you stand this close', reply: 'Torrence swallows hard, blushing bright pink, and whispers back: Every single time. Don’t tell Ylera.' },
    ],
    birkz: [
      { tag: '♥ SPECIAL', label: 'Touch your purple-petal necklace & smile straight at Birkz', reply: 'Birkz’s eyes light up like sunshine and two nearby pebbles accidentally float off the ground: You’re still wearing it! Best day ever.' },
      { tag: '♥ SWEET', label: 'Ask Birkz to float a tiny flower petal across the room to you', reply: 'Birkz grins so wide it’s contagious—with a gentle lift of Gravity, a glowing petal drifts right into your palm.' },
      { tag: '♥ PLAYFUL', label: 'Tease Birkz that his Gravity goes haywire whenever he blushes', reply: 'Birkz grabs a floating pencil out of midair, laughing sheepishly: Hey! You’re the one making it impossible to focus!' },
      { tag: '♥ TENDER', label: 'Tell Birkz his smile always makes the whole day feel lighter', reply: 'Birkz’s cheeks turn bright rose-pink as he steps closer: Literally or Gravity-wise? Because honestly, you do that to me too.' },
      { tag: '♥ SWEET', label: 'Split a warm dimpleberry muffin with Birkz and trade the best bites', reply: 'Birkz beams like you handed him gold: Sharing muffins with you is officially my favorite part of Linnet.' },
      { tag: '♥ BOLD', label: 'Slip your arm through Birkz’s and lean right against him', reply: 'Birkz freezes for half a second in pure joy before gently covering your hand with his: Okay, I’m never moving again.' },
      { tag: '♥ SHY', label: 'Hand Birkz a folded doodle you drew of floating stars', reply: 'Birkz opens it, gasps softly, and tucks it right over his heart: I’m keeping this forever, you know that right?' },
      { tag: '♥ FLIRT', label: 'Ask Birkz if he’d catch you if you ever forgot how Gravity works', reply: 'Birkz smiles instantly, eyes shining: Every single time, without even thinking about it.' },
      { tag: '♥ PLAYFUL', label: 'Boop Birkz lightly on the nose while he’s concentrating', reply: 'Birkz blinks in total surprise, bursts out laughing, and gently catches your wrist so you can’t run away.' },
      { tag: '♥ TENDER', label: 'Whisper that Birkz is the sweetest person in all of Nature', reply: 'Birkz turns bright red all the way to his ears and squeezes your hand: Now you’re REALLY making my heart float.' },
    ],
    weliem: [
      { tag: '♥ SPECIAL', label: 'Challenge Weliem to a sprint—winner gets a tight hug', reply: 'A rare, genuine smirk breaks across Weliem’s face: Careful—I might actually let you win just for that prize.' },
      { tag: '♥ TENDER', label: 'Tell Weliem you actually really like his quiet, guarded side', reply: 'Weliem’s expression softens in surprise; he looks down, hiding a small, warm smile: Nobody’s ever told me that before.' },
      { tag: '♥ BOLD', label: 'Step right into Weliem’s space and dare him to look away first', reply: 'Weliem holds your gaze for a breathless second before his ears turn pink and he mutters: …You’re trouble. You know that?' },
      { tag: '♥ SWEET', label: 'Walk quietly beside Weliem and let your fingers brush his', reply: 'Weliem doesn’t pull away—instead, he quietly hooks his pinky around yours and keeps walking like it’s the most natural thing in the world.' },
      { tag: '♥ PLAYFUL', label: 'Tease Weliem that you finally caught him smiling at you', reply: 'Weliem tries to school his face back into a scowl, fails completely, and laughs softly: Don’t get used to it. …Okay, maybe a little.' },
      { tag: '♥ TENDER', label: 'Ask Weliem softly if he ever gets tired of keeping everyone at arm’s length', reply: 'Weliem glances at you with quiet honesty: Everyone else? No. You? …Yeah. It’s getting pretty hard to keep you out.' },
      { tag: '♥ FLIRT', label: 'Tell Weliem he’s way sweeter than he wants anyone at Linnet to know', reply: 'Weliem’s cheeks tint faintly pink as he glances around: Keep your voice down—you’re ruining my scary reputation.' },
      { tag: '♥ SWEET', label: 'Hand Weliem your spare snack without making a big deal out of it', reply: 'Weliem takes it, his eyes softening immediately: You remembered my favorite. Thanks.' },
      { tag: '♥ BOLD', label: 'Rest your head briefly against Weliem’s arm while nobody’s looking', reply: 'Weliem goes totally still for a heartbeat, then gently shifts closer so you’re comfortable: Stay as long as you want.' },
      { tag: '♥ PLAYFUL', label: 'Ask Weliem if he’d ever slow down just to walk home with you', reply: 'Weliem smirks softly and matches your exact pace: Already doing it, aren’t I?' },
    ],
    lea: [
      { tag: '♥ SPECIAL', label: 'Tease Lea about her opalescent hair turning bright pink around you', reply: 'Lea gasps and grabs a glowing pink strand of hair: Stop looking at it!! You’re the one making it turn pink!' },
      { tag: '♥ SWEET', label: 'Tell Lea her sparkling green eyes make it impossible to concentrate', reply: 'Lea’s hair shimmers bright rose-gold as she hides her smile behind her hands: Okay, that was WAY too smooth!' },
      { tag: '♥ TENDER', label: 'Take Lea’s hand gently and promise you’ve got her back no matter what', reply: 'Lea’s smile turns soft and glowing as she squeezes your fingers tight: With you here, I’m not even scared anymore.' },
      { tag: '♥ PLAYFUL', label: 'Ask Lea what color her hair turns when she’s thinking about you', reply: 'Lea blushes furiously as her hair literally shifts to bright magenta: HEY! Don’t ask questions you already know the answer to!' },
      { tag: '♥ BOLD', label: 'Lean down and whisper that Lea is the most extraordinary girl at Linnet', reply: 'Lea’s breath catches and her hair sparkles like opal dust: Wait… say that again? My heart literally just skipped a beat.' },
      { tag: '♥ SWEET', label: 'Promise to call Lea on her Crystal Bird tonight just to hear her voice', reply: 'Lea beams ear-to-ear: Deal! I’ll keep my Crystal Bird right on my pillow waiting for you.' },
      { tag: '♥ FLIRT', label: 'Tuck a glowing strand of opalescent hair behind Lea’s ear', reply: 'Lea goes totally still, blushing bright rose-pink, and whispers: You have no idea how fast my heart is beating right now.' },
      { tag: '♥ PLAYFUL', label: 'Bet Lea a dimpleberry muffin that she can’t stop blushing for ten seconds', reply: 'Three seconds in, Lea’s cheeks are bright pink and she bursts out laughing: Fine! You win the muffin—happy?!' },
    ],
    ylera: [
      { tag: '♥ SPECIAL', label: 'Ask Ylera if she’s matchmaking everyone else—or secretly thinking of you', reply: 'Ylera’s Mist puffs bright pastel pink as she laughs nervously: W-wait, I’m supposed to be the one teasing YOU!' },
      { tag: '♥ PLAYFUL', label: 'Catch Ylera’s hand before she can vanish into a cloud of Mist', reply: 'Ylera gasps and giggles, blushing bright pink: Hey! Nobody’s ever caught me mid-Mist before—okay, I’m impressed!' },
      { tag: '♥ SWEET', label: 'Tell Ylera that her laugh is your favorite sound in all of Linnet', reply: 'Ylera stops mid-tease, her eyes going huge and sparkly: Wait, actually?! That’s the cutest thing anyone’s ever said to me!' },
      { tag: '♥ FLIRT', label: 'Ask Ylera what ship name she’d invent for the two of you', reply: 'Ylera turns bright strawberry-pink and covers her face: I—I DEFINITELY haven’t already written three of them in my notebook!!' },
      { tag: '♥ BOLD', label: 'Tell Ylera she doesn’t need Mist magic to make your head spin', reply: 'Ylera’s jaw drops, then she breaks into the biggest, happiest grin: Ohhh, okay, YOU are officially dangerous!' },
      { tag: '♥ SWEET', label: 'Offer to sneak off to the bakery with Ylera for warm dimpleberry muffins', reply: 'Ylera grabs your hand immediately: Muffins AND hanging out with you? Literally best plan ever!' },
    ],
    iezen: [
      { tag: '♥ SPECIAL', label: 'Tell Iezen her Rain magic looks breathtaking up close', reply: 'Iezen’s competitive smirk melts into a genuine, surprised blush: Okay… flattery might actually work on me.' },
      { tag: '♥ PLAYFUL', label: 'Dare Iezen to admit she’s actually glad you’re here right now', reply: 'Iezen crosses her arms, hiding a tiny smile: Fine! Maybe I’m… slightly glad. Don’t let it go to your head.' },
      { tag: '♥ BOLD', label: 'Step close and tell Iezen you love how fearless she is', reply: 'Iezen blinks, caught completely off guard, her cheeks turning pink: Whoa—you really aren’t afraid of me at all, huh?' },
      { tag: '♥ SWEET', label: 'Ask Iezen to make a tiny shimmering rainbow right between your hands', reply: 'Iezen softens, lifts her palm, and a miniature rainbow arches right over your fingers: Just this once. Because you asked.' },
      { tag: '♥ FLIRT', label: 'Tease Iezen that she’s way softer on the inside than she pretends', reply: 'Iezen glares half-heartedly while blushing bright rose: Say that to anyone else and I’ll rain on your shoes… but you get a pass.' },
      { tag: '♥ TENDER', label: 'Tell Iezen you’d still pick her side even in a pouring storm', reply: 'Iezen’s eyes widen softly and she steps closer: …Okay. That actually meant a lot.' },
    ],
  };

  const DATING_CHOICES = [
    { tag: '♥ COUPLE', label: 'Give {name} your secret couple hand-squeeze (three taps for “I like you”)', reply: '{name} grins instantly and squeezes back three times—then adds a fourth squeeze just to make you blush.' },
    { tag: '♥ COUPLE', label: 'Tease {name} about what cute couple nickname you should use', reply: '{name} laughs, turning bright pink: Say that out loud in the hallway and I’m hiding behind you!' },
    { tag: '♥ COUPLE', label: 'Ask {name} to wear your scarf or bracelet for the rest of the day', reply: '{name} puts it on immediately with a proud grin: Now everyone at Linnet knows I’m taken.' },
    { tag: '♥ COUPLE', label: 'Pull {name} into a quick, warm side-hug while walking together', reply: '{name} leans right into you, beaming: Easily the best part of being your partner.' },
    { tag: '♥ COUPLE', label: 'Whisper where you want to go for your next date after school', reply: '{name}’s eyes light up immediately: Yes!! Count me in—I’m already counting down the minutes.' },
    { tag: '♥ COUPLE', label: 'Steal a quick, sweet kiss on {name}’s cheek when they aren’t expecting it', reply: '{name} freezes with bright red cheeks, then grins ear-to-ear: Hey—now I owe you one back!' },
    { tag: '♥ COUPLE', label: 'Tell {name} softly that being with them still gives you butterflies', reply: '{name} smiles so warmly your heart melts: Good—because I still get butterflies every time you look at me.' },
    { tag: '♥ COUPLE', label: 'Interlace your fingers with {name}’s and swing your hands playfully', reply: '{name} laughs softly and pulls you half a step closer: Never letting go of this hand.' },
  ];

  const LOCATION_CHOICES = {
    school: [
      { tag: '♥ CLASS', label: 'Pass {name} a tiny folded note under the desk with a little heart', reply: '{name} sneaks a peek at your note, hides a huge grin behind their textbook, and scribbles a sweet reply right back.' },
      { tag: '♥ HALLWAY', label: 'Wait by {name}’s locker just so you can walk to class together', reply: '{name} lights up the second they spot you: You waited for me? Okay, best hallway moment all week.' },
      { tag: '♥ CLASS', label: 'Let your foot gently tap {name}’s shoe under the table and smile', reply: '{name} glances over with bright pink cheeks and taps your shoe right back.' },
      { tag: '♥ CAMPUS', label: 'Ask {name} to be your Synergy Lab partner next period', reply: '{name} grins immediately: Obviously! We’re literally the unstoppable dream team.' },
    ],
    woods: [
      { tag: '♥ WOODS', label: 'Pick a tiny wildflower along the trail and tuck it near {name}’s ear', reply: '{name} freezes, blushing bright pink, and touches the flower gently: Okay, this feels straight out of a fairytale.' },
      { tag: '♥ WOODS', label: 'Step closer to {name} under the emerald canopy and hold their hand', reply: 'Dappled sunlight dances across {name}’s face as they lace their fingers through yours with a quiet, happy smile.' },
      { tag: '♥ WOODS', label: 'Whisper that being lost in the woods wouldn’t be so bad with {name}', reply: '{name} laughs softly and squeezes your hand: Honestly? I wouldn’t mind getting lost with you either.' },
    ],
    home: [
      { tag: '♥ COZY', label: 'Sit shoulder-to-shoulder with {name} and share warm cider', reply: '{name} leans gently against your shoulder, smiling softly: This is way better than homework.' },
      { tag: '♥ COZY', label: 'Tell {name} you wish they didn’t have to leave yet', reply: '{name}’s smile turns tender and warm: Give me five more minutes? I don’t want to leave you either.' },
    ],
    night: [
      { tag: '♥ STARLIGHT', label: 'Point up at the brightest star and name it after {name}', reply: '{name} looks up at the sky, then back at you with shining eyes: That’s the sweetest thing anyone’s ever done for me.' },
      { tag: '♥ MOONLIGHT', label: 'Stand close to {name} in the cool evening air and share a quiet smile', reply: 'Under the opal moonlight, {name} gently takes both of your hands to warm them up.' },
    ],
  };

  const GENERAL_SWEET_CHOICES = [
    { tag: '♥ SWEET', label: 'Link your pinky finger quietly with {name}’s', reply: '{name} looks down at your linked pinkies, blushing bright pink, and refuses to let go.' },
    { tag: '♥ SHY', label: 'Hide your blushing face while peeking up at {name}', reply: '{name} laughs softly and gently lowers your hands: Hey, don’t hide—I really like seeing you blush.' },
    { tag: '♥ TENDER', label: 'Rest your head lightly on {name}’s shoulder for a second', reply: '{name} goes completely still, smiling so warmly you can practically feel their heart racing.' },
    { tag: '♥ SHY', label: 'Trace a tiny heart on the back of {name}’s hand', reply: '{name} freezes with bright red ears, then flips their hand over to lace their fingers right through yours.' },
    { tag: '♥ SWEET', label: 'Give {name} a quiet, lingering hug when nobody’s looking', reply: '{name} wraps both arms right around you and laughs softly: Needed that more than you know.' },
    { tag: '♥ TENDER', label: 'Tell {name} softly that you feel safe whenever they’re around', reply: '{name}’s eyes soften completely—they step closer and whisper: I’ve always got you. Always.' },
    { tag: '♥ PLAYFUL', label: 'Challenge {name} to a staring contest—first one to blush loses!', reply: 'Two seconds in, {name}’s cheeks turn bright rose-red and they burst out laughing: Okay, okay, you win! Unfair!' },
    { tag: '♥ BOLD', label: 'Ask {name} point-blank: Wait—were you staring at me just now?', reply: '{name} rubs the back of their neck, completely busted: Guilty… can you really blame me though?' },
    { tag: '♥ FLIRT', label: 'Lean close enough to make {name} forget what they were saying', reply: '{name} trails off mid-sentence, blinking fast with bright pink cheeks: Uh… what was I just talking about?' },
    { tag: '♥ PLAYFUL', label: 'Promise {name} a secret surprise after school if they stay close', reply: '{name} grins instantly, stepping right beside you: Deal! Now I’m not leaving your side all day.' },
    { tag: '♥ FLIRT', label: 'Tell {name}: Stop being so cute, I’m trying to concentrate!', reply: '{name} laughs softly and leans even closer: Sorry, not sorry—it’s way too fun watching you blush.' },
    { tag: '♥ BOLD', label: 'Catch {name}’s hand and pull them close for a heartbeat', reply: '{name}’s breath catches as they smile straight into your eyes: Careful, you’re making my heart race.' },
    { tag: '♥ PLAYFUL', label: 'Ask {name} to rate how much they’ve missed you today out of ten', reply: '{name} grins without hesitating: Easy—eleven out of ten. Maybe twelve.' },
    { tag: '♥ FLIRT', label: 'Spin {name} gently by the hand and smile up at them', reply: '{name} laughs, spinning right back into your space and refusing to let go of your hand.' },
    { tag: '♥ SWEET', label: 'Smile across the room and mouth “I like you” to {name}', reply: '{name} blinks in total delight, turning bright pink and mouthing “I like you too!” right back!' },
    { tag: '♥ TENDER', label: 'Whisper: Just so you know, you’re my favorite person in all of Linnet.', reply: '{name} stops dead in their tracks, beaming ear-to-ear: Seriously? Because you’re easily mine too.' },
  ];

  const TRIANGLE_TEMPLATES = [
    { label: 'Step right beside {pick} & lace your fingers through theirs', reply: '{pick} beams proudly and squeezes your hand, while {other} glances away with an unmistakably jealous frown!' },
    { label: 'Offer half of your dimpleberry muffin to {pick} right in front of {other}', reply: '{pick} grins triumphantly taking a bite, while {other} crosses their arms looking totally stung!' },
    { label: 'Save the seat right next to you for {pick}', reply: '{pick} slides into the seat next to you with a huge smile, while {other} sighs and sits a few steps away.' },
    { label: 'Ask {pick} to walk with you after this', reply: '{pick} lights up immediately: Wouldn’t miss it! Beside you, {other} looks quietly disappointed.' },
    { label: 'Shoot {pick} a secret, flirty wink when {other} isn’t looking', reply: '{pick} blushes bright pink and winks right back—except {other} totally caught it and looks jealous!' },
    { label: 'Lean in and whisper a private joke straight into {pick}’s ear', reply: '{pick} bursts out laughing and leans closer to you, while {other} fidgets awkwardly watching you two.' },
    { label: 'Pick {pick} to be your partner for the rest of the day', reply: '{pick} fist-pumps happily: Best partner ever! {other} forces a tight smile and looks away.' },
    { label: 'Compliment {pick} warmly while barely glancing at {other}', reply: '{pick} glows from ear to ear, while {other}’s shoulders drop with a quiet, jealous sigh.' },
    { label: 'Hold onto {pick}’s sleeve and ask them to stay close to you', reply: '{pick} steps protectively right beside you with a soft grin, making {other} narrow their eyes in jealousy.' },
    { label: 'Laugh at {pick}’s joke and lightly touch their arm', reply: '{pick} looks thrilled at your attention, while {other} clears their throat awkwardly trying to get noticed.' },
  ];

  const DISTANT_CHOICES = [
    { label: 'Keep your distance — you’re not interested in {name}', reply: 'You step back coolly. {name} blinks, their smile fading: Oh… message received. I’ll give you some space.' },
    { label: 'Brush {name} off politely: Let’s just keep things strictly classmates.', reply: '{name} looks down, clearly stung: Yeah… sure. Totally fine.' },
    { label: 'Give {name} a cold look and turn away', reply: 'The air goes tense between you two as {name} pulls back, looking hurt and guarded.' },
    { label: 'Change the subject completely — you don’t feel that way about {name}', reply: '{name} catches the hint immediately and rubs their arm awkwardly: Right… sorry. Forget I said anything.' },
    { label: 'Take a deliberate step away from {name} and cross your arms', reply: '{name} notices the distance right away and goes quiet, their expression falling.' },
    { label: 'Tell {name} honestly that you only see them as a classmate right now', reply: '{name} forces a small, sad nod: Thanks for being honest, I guess…' },
    { label: 'Look past {name} and focus on what’s ahead instead', reply: '{name} hesitates, realizes you’re tuning them out, and quietly steps back.' },
    { label: 'Shrug off {name}’s attention with a flat, uninterested “Sure, whatever.”', reply: '{name} winces slightly and backs off: Okay, wow—didn’t mean to bother you.' },
  ];

  const FIRST_KISS_LABELS = [
    'Lean in for your very first kiss with {name}',
    'Take a deep breath and share your first kiss with {name}',
    'Step close, heart pounding, and kiss {name} for the first time',
    'Catch {name}’s hand and lean in for a shy first kiss',
  ];

  const LONG_KISS_LABELS = [
    'Pull {name} close for a long, breathtaking kiss',
    'Cup {name}’s cheek and share a slow, romantic kiss',
    'Lean in and kiss {name} like time just stopped',
    'Smile softly and share a long, sweet kiss with {name}',
  ];

  const SWEET_KISS_LABELS = [
    'Steal a sweet, fluttering kiss from {name}',
    'Lean in and give {name} a soft, tender kiss',
    'Pull {name} close for a quick, heart-melting kiss',
    'Share a warm, secret kiss with {name}',
  ];

  const DATE_INVITES = [
    { spotId: 'bakery', label: 'Invite {name} for warm dimpleberry pastries at the Bakery!' },
    { spotId: 'meadow', label: 'Sneak off to the Opal Meadow on a date with {name}!' },
    { spotId: 'stargaze', label: 'Ask {name} to stargaze on the Observatory Roof!' },
    { spotId: 'picnic', label: 'Plan a lantern picnic by the creek with {name}!' },
    { spotId: 'rain_gazebo', label: 'Meet {name} under the Rain Gazebo for a cozy date!' },
    { spotId: 'fair', label: 'Go to the Bloom Twilight Fair on a date with {name}!' },
    { spotId: 'snow_walk', label: 'Take a scarf-sharing walk with {name}!' },
    { spotId: 'library_nook', label: 'Sneak away to the secret Library Nook with {name}!' },
    { spotId: 'baking_kitchen', label: 'Bake dimpleberry muffins together with {name}!' },
    { spotId: 'rooftop_sunset', label: 'Watch the golden sunset from the rooftop with {name}!' },
    { spotId: 'truth_or_dare', label: 'Play a flirty game of Truth or Dare with {name}!' },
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
    // Shuffle deterministically-ish with randomness so every playthrough feels fresh
    const indexed = pool.map((item, i) => ({ item, key: `${namespace}:${item.label || item}` , i }));
    let unseen = indexed.filter((x) => !seenMap[x.key] && !excludeKeys.has(x.key));
    if (unseen.length < count) {
      // Only reset this namespace once the whole pool has been seen!
      for (const x of indexed) delete seenMap[x.key];
      unseen = indexed.filter((x) => !excludeKeys.has(x.key));
    }
    // Fisher-Yates shuffle on unseen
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

  // ==========================================================================
  // 100% CHARACTER-PERSONALIZED ARCHETYPE CHOICES (NO GENERIC FILL-IN-THE-BLANK!)
  // ==========================================================================
  const PERSONALIZED_ARCHETYPES = {
    torrence: {
      mischief: [
        { tag: '🎭 PRANK', pts: 8, label: 'Muss up Torrence’s perfectly styled silver-and-blue hair on purpose and sprint two steps back!', reply: 'Torrence gasps in total horror, grabbing his hair: HEY!! Do you know how long that took with Wind magic?! Get back here—you’re SO dead! (He’s grinning ear-to-ear chasing you!)' },
        { tag: '🎭 TEASE', pts: 7, label: 'Whisper loudly: “Wait—should I go tell Ylera you’re blushing right now?”', reply: 'Torrence immediately slaps a hand over your mouth, ears glowing crimson: DO NOT DARE! She’ll broadcast it across all of Bloom by lunch!!' },
        { tag: '🎭 DARE', pts: 8, label: 'Dare Torrence to use his Wind to steal a floating note off the teacher’s desk without getting caught', reply: 'Torrence’s competitive smirk flashes—a tiny silver gust zips across the room and drops a folded doodle right in your lap while he winks: Too easy.' },
      ],
      bet: [
        { tag: '🔥 BET', pts: 8, label: 'Bet Torrence your water shield can block his strongest Wind gust in Tidal Study—loser buys dimpleberry pastries!', reply: 'Torrence cracks his knuckles grinning: Oh, you’re ON, Tersen! Hope you like paying for two boxes of muffins—though honestly I’d share them with you anyway.' },
        { tag: '🔥 BANTER', pts: 7, label: 'Tease Torrence: “Careful, Ioe—your ego is floating higher than Birkz’s Gravity!”', reply: 'Torrence clutches his chest in mock pain before laughing softly and stepping closer: Low blow! Keep talking like that and I’ll have to prove how sweet I actually am.' },
        { tag: '🔥 CHALLENGE', pts: 8, label: 'Challenge Torrence: “Go two whole minutes without fixing your hair or acting smooth—bet you can’t!”', reply: 'Torrence freezes, hands hovering halfway to his hair, then groans laughing: Okay, fine, you caught me! You make me nervous, alright?!' },
      ],
      deep_secret: [
        { tag: '🔮 HONEST', pts: 9, label: 'Ask Torrence quietly: “Why do you always act so confident when it’s just us?”', reply: 'Torrence’s teasing grin fades into something surprisingly real. He looks down: Honestly? Because you’re a 1000-score Opal—and half the time I’m terrified I’m not cool enough for you.' },
        { tag: '🔮 SECRET', pts: 9, label: 'Ask Torrence: “Be honest—did you ever actually like Iezen when she chased you?”', reply: 'Torrence shakes his head fast: Never! She’s super smart, sure, but I hated feeling forced. With you… everything just feels real.' },
        { tag: '🔮 DEEP', pts: 8, label: 'Tell Torrence you’re genuinely grateful he stuck with you to look for Jezzy', reply: 'Torrence’s eyes soften completely and he steps close: Hey—your brother is coming home. I’m not leaving your side until we find him.' },
      ],
      jealousy_test: [
        { tag: '⚡ JEALOUSY', pts: 6, label: 'Casually mention: “Birkz floated me a flower earlier—pretty sweet, right?”', reply: 'A sharp little gust of Wind knocks Torrence’s own pencil off the table as his jaw tightens: Oh, REALLY? Good for Birkz. I can summon a whole storm of flowers if you want!' },
        { tag: '⚡ CALL OUT', pts: 8, label: 'Look straight at Torrence’s pink ears: “You act so smooth, yet your ears turn bright red every time I stand close!”', reply: 'Torrence immediately covers both ears with his hands, completely busted: STOP LOOKING AT MY EARS!! That’s just—Wind pressure!!' },
        { tag: '⚡ TEST', pts: 9, label: 'Ask Torrence seriously: “If the Techies come after me, are you really staying in this?”', reply: 'Torrence doesn’t blink—his eyes lock onto yours with fierce loyalty: Try and stop me. Wherever you go, I’m right beside you.' },
      ],
      power_spark: [
        { tag: '✦ TIDAL SPARK', pts: 9, label: 'Lift a ribbon of shimmering water and dare Torrence to spin it into glowing Wind vapor!', reply: 'Torrence’s Wind wraps straight around your water stream, bursting into a sparkling opal-silver rainbow mist around both of you—he gasps: Whoa… nobody else can do THAT with me!' },
        { tag: '✦ POWER FLEX', pts: 8, label: 'Ask Torrence to send a tiny secret Wind breeze that only brushes your cheek', reply: 'Torrence grins softly and flicks two fingers—a warm, feather-light breeze curls right across your cheek like a whispered secret.' },
      ],
    },

    birkz: {
      mischief: [
        { tag: '🎭 PRANK', pts: 8, label: 'Sneak up behind Birkz and tap his opposite shoulder—making him accidentally float his own books!', reply: 'Birkz spins around, gasps, and THREE notebooks instantly shoot toward the ceiling! He laughs sheepishly catching them: Hey!! You KNOW my Gravity jumps when you surprise me!' },
        { tag: '🎭 TEASE', pts: 7, label: 'Steal the warm dimpleberry muffin right out of Birkz’s hand and take a triumphant bite!', reply: 'Birkz blinks in stunned amusement before grinning like sunshine: Joke’s on you—I literally baked that one FOR you anyway!' },
        { tag: '🎭 DARE', pts: 8, label: 'Dare Birkz to float a single flower petal in a loop-de-loop right over the teacher’s head', reply: 'Birkz bites his lip grinning and floats a glowing purple petal in a tiny silent spiral—both of you nearly burst out laughing as nobody notices!' },
      ],
      bet: [
        { tag: '🔥 BET', pts: 8, label: 'Bet Birkz you can catch three floating pebbles before his Gravity drops them—winner picks the next snack!', reply: 'Birkz’s eyes sparkle with excitement: Deal! Fair warning—I’m totally going to let you win just so I can watch you smile.' },
        { tag: '🔥 CHALLENGE', pts: 8, label: 'Challenge Birkz: “Try talking to me for thirty seconds without accidentally floating anything!”', reply: 'Birkz stands totally stiff concentrating—ten seconds in, a stray chalk stick slowly rises off the desk and he groans laughing: IMPOSSIBLE!! You’re too distracting!' },
        { tag: '🔥 BANTER', pts: 7, label: 'Tease Birkz that “Birkzea” is actually a pretty hilarious ship name', reply: 'Birkz turns bright strawberry-red all the way down his neck: W-WAIT—you actually remembered that?! Honestly… I kinda like how it sounds!' },
      ],
      deep_secret: [
        { tag: '🔮 HONEST', pts: 9, label: 'Touch your purple-petal necklace and ask Birkz why he really gave it to you', reply: 'Birkz’s smile turns soft and earnest: Because the first time I saw you, you looked a little overwhelmed by Nature—and I wanted you to always have something reminding you someone here cares about you.' },
        { tag: '🔮 DEEP', pts: 9, label: 'Ask Birkz: “Do you ever get tired of always being the nice, cheerful one for everyone?”', reply: 'Birkz pauses, genuinely touched that you asked: Sometimes, yeah… it’s nice not having to pretend everything’s sunny when I’m with you.' },
        { tag: '🔮 SECRET', pts: 8, label: 'Ask Birkz what he actually told his parents about you when he asked about the Techies', reply: 'Birkz rubs the back of his neck turning bright pink: Uh… maybe I called you “the bravest, coolest girl at Linnet” like… five times.' },
      ],
      jealousy_test: [
        { tag: '⚡ JEALOUSY', pts: 6, label: 'Mention casually: “Torrence was showing off his Wind magic to me earlier…”', reply: 'Birkz’s sunny smile flickers and two pencils clatter to the floor: Oh… yeah, Torrence is pretty flashy. I just hope you know I’d never just show off—I actually listen to you.' },
        { tag: '⚡ CALL OUT', pts: 8, label: 'Point straight at a floating pencil beside Birkz’s ear: “Your Gravity just snitched on your crush!”', reply: 'Birkz snatches the pencil out of midair blushing furiously: TRAITOR GRAVITY!! Okay fine—yes, you make my heart float, happy?!' },
        { tag: '⚡ TEST', pts: 9, label: 'Ask Birkz softly: “Even if things get dangerous with the Techies, are you really staying by my side?”', reply: 'Birkz takes both your hands without a second’s hesitation: Always. Through Gravity, storms, Techies—you’re never facing any of it alone.' },
      ],
      power_spark: [
        { tag: '✦ OPAL + GRAVITY', pts: 9, label: 'Summon tiny water droplets and ask Birkz to float them into a glowing ring of diamonds around you both!', reply: 'Birkz lifts his palm—dozens of shimmering water drops orbit right around your shoulders like floating stars! He breathes out in awe: Whoa… we make actual magic together!' },
        { tag: '✦ ZERO-G TRICK', pts: 8, label: 'Dare Birkz to lift you half an inch off the floor and catch you before you land', reply: 'Birkz grins nervously, lifts you weightlessly for one thrilling second, and catches your hands gently as you land laughing!' },
      ],
    },

    weliem: {
      mischief: [
        { tag: '🎭 PRANK', pts: 8, label: 'Snatch Weliem’s dark jacket sleeve and refuse to let go until he cracks a real smile!', reply: 'Weliem stares down at your hand, trying SO hard to keep his stoic scowl—before a real, warm smirk breaks through: You’re completely impossible, you know that?' },
        { tag: '🎭 TEASE', pts: 7, label: 'Tease Weliem quietly: “Careful—if anyone at Linnet sees you being nice to me, your scary reputation is ruined!”', reply: 'Weliem glances down the hallway, ears turning faintly pink: Keep your voice down. …Though honestly, I don’t care what they think anymore.' },
        { tag: '🎭 DARE', pts: 8, label: 'Dare Weliem to race you to the end of the corridor—first one there gets to ask ANY question!', reply: 'A rare competitive gleam sparks in Weliem’s eyes: You’re on. Just don’t complain when I win—I already know what I’m asking you.' },
      ],
      bet: [
        { tag: '🔥 BET', pts: 8, label: 'Bet Weliem he can’t beat you in Synergy Gym without using Shadow speed—winner picks a dare!', reply: 'Weliem smirks softly, crossing his arms: Bold bet. Deal—and if I win, you’re walking home with me after class.' },
        { tag: '🔥 BANTER', pts: 8, label: 'Call Weliem out: “You act like a lone wolf, yet you literally always show up whenever I need backup!”', reply: 'Weliem pauses, caught totally off guard, before muttering softly with a sideways glance: …Maybe you’re the only person worth showing up for.' },
        { tag: '🔥 CHALLENGE', pts: 7, label: 'Lock eyes with Weliem and dare him to look away first—no blinking!', reply: 'Weliem holds your gaze with intense, quiet focus until his cheeks tint faint rose and he exhales a soft laugh: …You win. Unfair.' },
      ],
      deep_secret: [
        { tag: '🔮 HONEST', pts: 9, label: 'Ask Weliem softly: “Why do you keep almost everyone at Linnet at arm’s length?”', reply: 'Weliem goes quiet for a beat, then speaks with rare honesty: Most people here only care about scores and status. You’re the first person who actually looked past all that.' },
        { tag: '🔮 DEEP', pts: 9, label: 'Tell Weliem: “I feel safer when you’re around—even when you don’t say much.”', reply: 'Weliem’s guarded expression melts completely; he steps half a pace closer and murmurs: …Nobody’s ever said that to me. I’ve got your back. Always.' },
        { tag: '🔮 SECRET', pts: 8, label: 'Ask Weliem what he actually does in the woods clearing when nobody else is watching', reply: 'Weliem’s lips twitch into a tiny, secret smile: Just somewhere quiet to think… though I wouldn’t mind if you came with me next time.' },
      ],
      jealousy_test: [
        { tag: '⚡ JEALOUSY', pts: 6, label: 'Mention casually: “Torrence and Birkz were both arguing over walking me to class…”', reply: 'Weliem’s jaw tightens slightly as he shoves his hands in his pockets: Let them argue. While they’re busy talking, I’m the one actually standing right here with you.' },
        { tag: '⚡ CALL OUT', pts: 8, label: 'Point out softly: “You’re smiling right now, Weliem—don’t try to hide it!”', reply: 'Weliem immediately looks away hiding his mouth behind his hand, ears pink: …Shut up. You’re the only one who makes me do that.' },
        { tag: '⚡ TEST', pts: 9, label: 'Ask Weliem point-blank: “If everyone at Linnet turned on me tomorrow, what would you do?”', reply: 'Weliem’s eyes narrow with fierce calm: Then it’s you and me against the whole school. Easy choice.' },
      ],
      power_spark: [
        { tag: '✦ SHADOW + OPAL', pts: 9, label: 'Ask Weliem to wrap a quiet veil of Shadow around you both while your Opal light glows inside it!', reply: 'A shimmering twilight dome of Shadow and pearl-opal light encloses just the two of you—Weliem whispers softly: Now nobody in Linnet can bother us.' },
        { tag: '✦ SPEED SPARK', pts: 8, label: 'Hold onto Weliem’s hand and dare him to show you how fast his sprint really is!', reply: 'Weliem grins—a real, thrilling smile—laces his fingers tight through yours, and dashes you both down the sunlit path laughing!' },
      ],
    },

    lea: {
      mischief: [
        { tag: '🎭 TEASE', pts: 8, label: 'Point straight at Lea’s glowing pink hair: “Whoa, Tersen—your hair is literally tattling on you right now!”', reply: 'Lea gasps and grabs two bright magenta strands in total panic: STOP LOOKING AT IT!! You’re the one making it turn pink!!' },
        { tag: '🎭 PRANK', pts: 7, label: 'Ask Lea to explain a “Normal Land” thing like toaster waffles with total seriousness', reply: 'Lea bursts out laughing and starts enthusiastically explaining Normal Land snacks—her hair shifting warm sunny gold as she beams at you!' },
      ],
      bet: [
        { tag: '🔥 BET', pts: 8, label: 'Bet Lea a dimpleberry muffin that she can’t keep her hair from turning pink for thirty seconds!', reply: 'Lea crosses her arms determinedly—five seconds later you smile at her, her hair flashes bright rose, and she groans laughing: CHEATER!!' },
      ],
      deep_secret: [
        { tag: '🔮 DEEP', pts: 9, label: 'Tell Lea softly: “I know you miss Jezzy—we’re going to bring your brother home, I promise.”', reply: 'Lea’s green eyes shine with fierce gratitude as she squeezes your hand tight: Having you on my side makes me believe we really can.' },
      ],
      jealousy_test: [
        { tag: '⚡ TEST', pts: 8, label: 'Ask Lea with a sly grin: “Be honest—when your hair glows rose-pink, is it for me?”', reply: 'Lea freezes, her hair literally lighting up like a neon rose sign: U-UH… NO COMMENT!! (She’s smiling way too wide to hide it!)' },
      ],
      power_spark: [
        { tag: '✦ OPAL SPARK', pts: 9, label: 'Press your palm against Lea’s and watch her Opal magic shimmer with yours!', reply: 'Iridescent rainbow light ripples right between your fingers—Lea gasps in delight: Whoa!! Our powers feel amazing together!' },
      ],
    },

    ylera: {
      mischief: [
        { tag: '🎭 PRANK', pts: 8, label: 'Catch Ylera’s wrist right before she can puff away in pastel Mist!', reply: 'Ylera shrieks laughing, turning bright pink: HEY!! Nobody’s supposed to be fast enough to catch the Mist Queen!!' },
      ],
      bet: [
        { tag: '🔥 BET', pts: 8, label: 'Bet Ylera she can’t go one whole period without matchmaking someone—loser buys bakery muffins!', reply: 'Ylera gasps dramatically: One WHOLE period?! …Fine, deal—as long as I get to hang out with YOU the whole time!' },
      ],
      deep_secret: [
        { tag: '🔮 HONEST', pts: 9, label: 'Ask Ylera: “You spend all day cheering for everyone else’s crushes—what about what YOU want?”', reply: 'Ylera’s bubbly grin softens into a shy, genuine blush: Honestly? I just wanted someone to notice me the way you just did.' },
      ],
      jealousy_test: [
        { tag: '⚡ TEASE', pts: 8, label: 'Ask Ylera what ship name she’s secretly written in her notebook for the two of you', reply: 'Ylera’s Mist puffs bright strawberry-pink as she hides her face: I—I DEFINITELY DON’T HAVE FIVE PAGES OF SHIP NAMES!!' },
      ],
      power_spark: [
        { tag: '✦ MIST SPARK', pts: 9, label: 'Step right inside Ylera’s pastel Mist cloud and spin her around laughing!', reply: 'Glittering pink Mist swirls around you both as Ylera giggles breathlessly: Okay, best Mist trick in Linnet history!' },
      ],
    },

    iezen: {
      mischief: [
        { tag: '🎭 TEASE', pts: 8, label: 'Point right above Iezen’s head: “Careful—your tiny happy rainbow just blew your tough-girl cover!”', reply: 'Iezen immediately swats at the tiny glowing rainbow, blushing furiously: SHUT UP!! That’s just—atmospheric humidity!!' },
      ],
      bet: [
        { tag: '🔥 BET', pts: 8, label: 'Challenge Iezen to see who can solve the next Power Studies puzzle faster—winner picks a dare!', reply: 'Iezen’s competitive smirk flashes bright: Oh, you’re ON! Hope you’re ready to lose—I’m the smartest mage in this room!' },
      ],
      deep_secret: [
        { tag: '🔮 HONEST', pts: 9, label: 'Tell Iezen sincerely: “People underestimate how sharp and loyal you actually are.”', reply: 'Iezen blinks, genuinely caught off guard, her voice dropping soft: …Thanks. Seriously. Most people only see the drama.' },
      ],
      jealousy_test: [
        { tag: '⚡ CALL OUT', pts: 8, label: 'Smirk at Iezen: “You act so fierce, yet you’re totally smiling right now!”', reply: 'Iezen tries to glare and fails completely, blushing rose-red: Keep talking and I’ll summon a raincloud right over your head… maybe.' },
      ],
      power_spark: [
        { tag: '✦ RAIN SPARK', pts: 9, label: 'Ask Iezen to summon a tiny shimmering sun-shower right between your palms', reply: 'A miniature glittering rainbow arches right between your hands as Iezen smiles softly: Just for you.' },
      ],
    },
  };

  // Fallback generic banks ONLY for any newly introduced NPCs (like Kaelen / Dorian)
  const ARCHETYPE_BANKS = {
    mischief: [
      { tag: '🎭 PRANK', pts: 7, label: 'Snatch {name}’s notebook and sprint three steps back grinning: “Catch me!”', reply: '{name} bursts out laughing and lunges after you—catching your wrist and pulling you close!' },
    ],
    bet: [
      { tag: '🔥 BET', pts: 8, label: 'Make a high-stakes Synergy bet with {name}—winner picks a dare!', reply: '{name}’s eyes light up with competitive fire: Deal! Hope you’re ready to lose.' },
    ],
    deep_secret: [
      { tag: '🔮 HONEST', pts: 9, label: 'Ask {name} to tell you one real secret nobody else at Linnet knows', reply: '{name} softens and leans in, whispering something genuinely personal just for you.' },
    ],
    jealousy_test: [
      { tag: '⚡ TEST', pts: 8, label: 'Test {name}’s loyalty: “If everyone turned on me tomorrow, whose side are you on?”', reply: '{name} doesn’t even hesitate: Yours. Every single time.' },
    ],
    power_spark: [
      { tag: '✦ POWER SPARK', pts: 9, label: 'Link palms with {name} and combine your Natural powers into a glowing spark!', reply: 'Your powers flare together into dazzling starlight—{name} gasps: Whoa!!' },
    ],
  };
  const ARCHETYPE_ORDER = ['mischief', 'deep_secret', 'bet', 'jealousy_test', 'power_spark', 'sweet'];

  function getSceneRomanticChoices({ node, targetId, tName, isDatingNow, romLvl, seenMap }) {
    const vars = { name: tName };
    const locKey = detectLocationKey(node);
    const charPool = CHAR_CHOICES[targetId] || [];
    const locPool = locKey && LOCATION_CHOICES[locKey] ? LOCATION_CHOICES[locKey] : [];
    const personalPack = PERSONALIZED_ARCHETYPES[targetId] || null;

    // Strictly rotate archetype per scene so consecutive screens feel COMPLETELY different AND 100% tailored to that character!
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
        pts: first.item.pts || 7,
      });
    }

    if (romLvl >= 9) {
      const second = pickUnseen(getPoolFor(archB), seenMap, `pArch:${archB}:${targetId}`, 1, exclude)[0];
      if (second) {
        out.push({
          tag: second.item.tag,
          label: fillName(second.item.label, vars),
          reply: fillName(second.item.reply, vars),
          pts: second.item.pts || 8,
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

  // ==========================================================================
  // DARING / PUBLIC / CLASSROOM / IN-FRONT-OF-SOMEONE KISSES + MANY REACTIONS
  // ==========================================================================
  const CLASSROOM_KISS_PROMPTS = [
    { tag: '♥ CLASS KISS', kind: 'class', label: 'Sneak a daring kiss with {name} right in the middle of class while the teacher turns around!' },
    { tag: '♥ DESK KISS', kind: 'class', label: 'Lean across the desk pretending to check {name}’s notes—and kiss them right in front of the whole class!' },
    { tag: '♥ HALL KISS', kind: 'hall', label: 'Pull {name} close by the lockers and kiss them right as students walk past!' },
    { tag: '♥ LAB KISS', kind: 'class', label: 'Steal a bold kiss with {name} right behind the Synergy Lab table!' },
    { tag: '♥ BACK ROW', kind: 'class', label: 'Tug {name}’s sleeve in the back row and plant a sudden, breathless kiss on their lips!' },
  ];

  const IN_FRONT_OF_PROMPTS = [
    { tag: '♥ IN FRONT OF {witnessUp}', kind: 'witness', label: 'Pull {name} close and kiss them RIGHT in front of {witness}!' },
    { tag: '♥ BOLD MOVE', kind: 'witness', label: 'Lock eyes with {witness} for half a second—then turn and kiss {name} boldly!' },
    { tag: '♥ SHOW-OFF', kind: 'witness', label: 'Dip {name} playfully and kiss them while {witness} is staring straight at you!' },
    { tag: '♥ JEALOUSY SPARK', kind: 'witness', label: 'Steal a sweet, lingering kiss from {name} right under {witness}’s nose!' },
    { tag: '♥ DRAMATIC', kind: 'witness', label: 'Grab {name}’s hand, spin them into your arms, and kiss them in front of {witness}!' },
    { tag: '♥ CHEEK KISS', kind: 'witness', label: 'Plant a loud, playful kiss on {name}’s cheek right in front of {witness} just to watch their reaction!' },
  ];

  const WILD_KISS_PROMPTS = [
    { tag: '♥ SUDDEN KISS', kind: 'wild', label: 'Interrupt {name} mid-sentence by pulling them into a sudden, movie-worthy kiss!' },
    { tag: '♥ SPIN KISS', kind: 'wild', label: 'Spin {name} right into your arms and kiss them until they’re breathless!' },
    { tag: '♥ FOREHEAD + LIPS', kind: 'wild', label: 'Kiss {name}’s forehead gently, wait half a heartbeat, then kiss their lips!' },
    { tag: '♥ SECRET CORNER', kind: 'wild', label: 'Pull {name} around the corner out of sight for a thrilling, secret kiss!' },
    { tag: '♥ POWER SPARK', kind: 'wild', label: 'Kiss {name} so boldly that their Natural power flares right around you both!' },
    { tag: '♥ RAIN / BREEZE', kind: 'wild', label: 'Catch {name}’s face in both hands and kiss them like nobody in Nature is watching!' },
  ];

  const TARGET_KISS_REACTIONS = {
    torrence: [
      'Torrence’s breath hitches against your lips; his hand rises slowly to cradle your jaw while a sudden spiral of silver Wind lifts loose parchment straight to the ceiling. When he pulls back, his ears are glowing crimson and his voice drops to a breathless laugh: “Whoa—okay, my heart completely stopped. Do that again.”',
      'For half a second Torrence goes motionless, eyes wide, before his fingers curl gently into your sleeve and he leans back in—warm Wind tugging playfully at your hair as his smirk softens into something deeply real.',
      'His bag slips right off his shoulder and hits the floor with a thud; Torrence doesn’t even look down, resting his forehead softly against yours as he exhales: “You have no idea how long I’ve been waiting for you to do that.”',
    ],
    birkz: [
      'A soft gasp escapes Birkz as his thumb brushes gently across your cheekbone—and across the room, every pencil, eraser, and stray petal lifts weightlessly into the air in a shimmering halo! He grins breathlessly against your lips: “Uh—my Gravity just gave up completely.”',
      'Birkz’s fingers tremble slightly before lacing tight through yours; his boots actually drift an inch off the floor as color rushes all the way up to his ears: “Whoa… I think you just made my heart float for real.”',
      'Warmth radiates from his palms as he cups your face gently, smiling so softly your knees nearly give out: “I didn’t know a kiss could feel like sunlight.”',
    ],
    weliem: [
      'Weliem freezes for one electric heartbeat—then every guarded wall he’s ever built melts away. His hand slides steadily to the small of your back, pulling you an inch closer as he kisses you back with quiet, breathtaking intensity.',
      'A faint flush rises along Weliem’s collar; when you pull apart, his thumb lingers softly against your cheek and a rare, devastatingly genuine smile curves his lips: “…You really aren’t afraid of me at all, are you?”',
      'His breath catches audibly; he tilts his forehead gently against yours, eyes dark and warm, murmuring low enough that only you can hear: “Okay… you win. Completely.”',
    ],
    lea: [
      'Lea’s opalescent hair ripples from pearl-white into blazing rose-gold starlight; her fingers curl tightly into your collar as she laughs breathlessly against your lips: “My hair is literally glowing like a lantern right now!”',
      'Her green eyes widen in soft, dazzling surprise before fluttering shut—she leans into your warmth, her pulse fluttering fast beneath your fingertips.',
    ],
    ylera: [
      'A warm cloud of glittering pastel-pink Mist curls softly around both of your shoulders; Ylera’s teasing grin vanishes into a shy, breathless gasp as she squeezes your hands tight.',
      'Color rushes across Ylera’s cheeks as she pulls back blinking fast, smiling like her whole world just lit up: “Okay… I’m the matchmaker and YOU just left me speechless!”',
    ],
    iezen: [
      'Above Iezen’s head, a tiny shimmering rainbow arcs out of thin air; her fierce posture softens completely as her fingers catch your wrist, her voice dropping to a stunned whisper: “Wait… you actually just kissed me.”',
      'Iezen’s eyes flutter wide, cheeks flushing bright berry-red before a slow, daring smile breaks across her face: “Bold move. Don’t think I’m not kissing you back.”',
    ],
  };

  function getWitnessReaction(witnessId, targetId, targetName, callerName, isRomanticRival) {
    // Named Linnet Teachers reacting right on stage!
    if (witnessId === 'prof_rockus') {
      return 'Professor Rockus slams his heavy leather ledger shut—every water basin in the room ripples sharply as he glares over his spectacles: “This is Tidal Study, NOT a courtship pavilion! Back to your basins immediately!”';
    }
    if (witnessId === 'coach_semenaia') {
      return 'Coach Semenaia’s silver whistle screeches across Synergy Gym, echoing off the rafters: “OH, SO WE HAVE EXTRA ENERGY FOR KISSING?! TWENTY LAPS AROUND THE MAT—MOVE IT!!”';
    }
    if (witnessId === 'prof_sympor') {
      return 'Professor Sympor’s chalk snaps in half; she blinks once, then lets out an amused, knowing chuckle: “Well! The emotional current in this classroom is certainly… electric today.”';
    }
    if (witnessId === 'prof_zain') {
      return 'Tiny static sparks pop over Professor Zain’s hair as he pushes his glasses up his nose with a dry cough: “Fascinating elemental chemistry—kindly save it until after the bell.”';
    }
    if (witnessId === 'prof_carlevity') {
      return 'Professor Carlevity claps her hands twice with a sharp, raised eyebrow: “Eyes forward! Channel that energy into your bottles, not each other!”';
    }
    // Special sibling chaos!
    if (witnessId === 'ylera' && targetId === 'torrence') {
      return 'Ylera slaps both hands over her eyes and shrieks so loud the glass panes rattle: “EW!! TORRENCE!! MY OWN BROTHER?! RIGHT IN FRONT OF ME?! I NEED EYE BLEACH!!”';
    }
    if (witnessId === 'torrence' && targetId === 'ylera') {
      return 'Torrence’s jaw hits the floor as a sudden gust of Wind knocks over a chair: “HEY!! THAT’S MY LITTLE SISTER!! NO KISSING IN FRONT OF ME!!”';
    }
    const map = {
      ylera: [
        `Ylera gasps so loud the whole room turns around, jumping up and down in a puff of pink Mist: “OMG!! DID EVERYONE JUST SEE THAT?! ${callerName.toUpperCase()} AND ${targetName.toUpperCase()}!! MY SHIP IS SAILING!!”`,
        `Ylera drops her notebook in pure joy, clutching her chest: “SCREAMING!! CRYING!! THROWING DIMPLEBERRY MUFFINS!! YOU TWO ARE SO CUTE!!”`,
      ],
      torrence: isRomanticRival
        ? [
            `Torrence freezes mid-step—a sharp, cold gust of jealous Wind slams a nearby door shut as his jaw tightens and he looks away: “…Seriously? Right in front of me?”`,
            `Torrence’s textbook slips from his fingers with a loud THUD; he forces a tight, stung smirk while his ears burn crimson: “Oh—cool. Great for you two.”`,
          ]
        : [
            `Torrence lets out a low, impressed whistle, grinning wide: “WHOA! Bold move! Didn’t know you two had that in you!”`,
          ],
      birkz: isRomanticRival
        ? [
            `Birkz’s warm smile vanishes in a heartbeat—his Gravity flickers and his notebook clatters to the tile as he stares down at his boots, clearly heartbroken…`,
            `Birkz blinks hard, taking a quiet step back with a hurt, fragile smile: “Oh… I guess I didn’t realize you and ${targetName} were like that.”`,
          ]
        : [
            `Birkz’s eyes go huge and he accidentally floats his own backpack straight to the ceiling: “WHOA!! GO YOU TWO!!”`,
          ],
      weliem: isRomanticRival
        ? [
            `Weliem goes statue-still; a shadow seems to deepen around his shoulders as he mutters “Unbelievable…” and turns coldly away—radiating pure jealousy!`,
            `Weliem’s expression shuts down ice-cold; he crosses his arms and locks a dangerous glare straight onto ${targetName}.`,
          ]
        : [
            `Weliem raises one eyebrow with a rare, amused smirk: “Huh. Bold. Didn’t expect a show today.”`,
          ],
      iezen: [
        `Iezen gasps dramatically as a tiny thundercloud crackles right above her hair: “EXCUSE ME?! RIGHT HERE?! HAVE YOU TWO COMPLETELY LOST YOUR MINDS?!”`,
        `Iezen’s jaw drops, color rising in her cheeks: “Ugh!! Get a room! Wait—why is everyone staring at ME?!”`,
      ],
      lea: [
        `Lea’s opalescent hair flashes bright shocked violet as she gasps: “WAIT A SECOND—DID THAT JUST HAPPEN RIGHT IN FRONT OF ME?!”`,
      ],
      lezel: [
        `Lezel gasps with both hands pressed to her cheeks, beaming with the biggest mom-grin ever: “OH!! SWEETHEARTS!! Wait until I tell Colper!!”`,
      ],
      colper: [
        `Colper nearly drops his mug, blinking fast in total dad-panic: “WHOA—HEY NOW! Both feet on the floor and keep the door open, you two!!”`,
      ],
      jezzy: [
        `Jezzy freezes mid-step and bursts out laughing: “HA! Okay, I’ve officially seen everything today—don’t mind me!”`,
      ],
      niesea: [
        `Niesea raises an eyebrow with a knowing, amused smile: “Well! Young love at Linnet certainly isn’t shy anymore.”`,
      ],
    };
    const pool = map[witnessId];
    if (!pool || !pool.length) return null;
    return pool[Math.floor(Math.random() * pool.length)];
  }

  const CLASSROOM_CROWD_REACTIONS = [
    'Half the room erupts in a chorus of “OOOOOHHHH!!” while Professor Rockus spins around, slamming his chalk onto the ledge: “AHEM!! Tidal Study is NOT a romance novel—eyes on the basins, NOW!!”',
    'Coach Semenaia blows her silver whistle from the doorway so loud a desk tips over: “TEN EXTRA LAPS FOR PUBLIC ROMANCE!!” while three classmates in the back cheer “FINALLY!!”',
    'Professor Sympor drops her brass rain-chart with an amused chuckle as the whole class bursts into breathless whispering: “Well, class—at least someone has figured out emotional Synergy!”',
    'Tiny sparks pop over Professor Zain’s glasses as a kid drops an entire stack of textbooks with a crash: “Fascinating… detention if you two don’t stop making the whole room blush!”',
  ];

  const HALLWAY_CROWD_REACTIONS = [
    'Two locker doors slam shut as passing students freeze mid-stride—someone yells “POWER COUPLE ALERT!!” down the corridor while Professor Carlevity sighs from the doorway: “Keep moving, lovebirds!”',
    'A cluster of classmates stops dead in their tracks, gasping and nudging each other—within ten seconds, half of Linnet Hallway is whispering about that kiss!',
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

    // 1) If there's a witness on stage, offer a "Kiss RIGHT in front of {witness}!" choice!
    if (witnesses && witnesses.length > 0) {
      const w = witnesses[0];
      const picked = pickUnseen(IN_FRONT_OF_PROMPTS, seenMap, `wKiss:${targetId}:${w.id}`, 1)[0];
      if (picked) {
        out.push({
          tag: fillName(picked.item.tag, { witnessUp: w.name.toUpperCase() }),
          kind: picked.item.kind,
          targetId,
          targetName: tName,
          witnesses,
          label: fillName(picked.item.label, { name: tName, witness: w.name }),
        });
      }
    }

    // 2) If in school/classroom/hallway, offer a Classroom / Hallway Kiss!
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
      // 3) Otherwise at romance >= 9, offer a bold wild/dramatic kiss!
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
    // 1) Non-repeating show-don't-tell target reaction!
    const tPool = TARGET_KISS_REACTIONS[targetId] || [
      `${targetName}’s breath hitches softly; their fingers curl gently around your wrist before they smile brightly and kiss you right back.`,
    ];
    parts.push(pickNonRepeat(tPool, `target:${targetId}`));

    // 2) Up to 2 witness reactions (including named Linnet teachers!)
    const jealousIds = [];
    if (witnesses && witnesses.length > 0) {
      witnesses.slice(0, 2).forEach((w) => {
        const isRival = Boolean(romanticIds && romanticIds.includes(w.id));
        const r = getWitnessReaction(w.id, targetId, targetName, callerName, isRival);
        if (r) parts.push(r);
        if (isRival) jealousIds.push(w.id);
      });
    }

    // 3) Named Teacher & Crowd reaction if in class or hallway (non-repeating!)
    if (kind === 'class') {
      parts.push(pickNonRepeat(CLASSROOM_CROWD_REACTIONS, 'crowd:class'));
    } else if (kind === 'hall') {
      parts.push(pickNonRepeat(HALLWAY_CROWD_REACTIONS, 'crowd:hall'));
    }

    return { text: parts.join(' — '), jealousIds };
  }

  const CHILLY_CHOICES = [
    { label: 'Give {name} a cool, unbothered glance and look straight past them', reply: 'Your gaze slides right past {name} like they’re invisible. Their smile falters, shoulders stiffening in awkward silence.' },
    { label: 'Answer {name} in one flat, icy word and fold your arms', reply: 'A frosty silence settles between you. {name} blinks, rubbing the back of their neck: “Uh… okay then. Cold.”' },
    { label: 'Take two deliberate steps away from {name} without saying a word', reply: '{name}’s eyes drop to the space between you; their posture shuts down coolly as they look away.' },
    { label: 'Raise one cool eyebrow at {name}: “Was there something you actually needed?”', reply: '{name} freezes mid-sentence, color draining from their smile: “Never mind. Forget I said anything.”' },
    { label: 'Check your nails calmly while {name} is talking, totally unfazed', reply: '{name} trails off awkwardly, realizing you’re giving them the absolute cold shoulder.' },
  ];

  const MEAN_CHOICES = [
    { label: 'Snap sharply at {name}: “Seriously, why are you even standing near me?”', reply: '{name} recoils like you just slapped them with ice water, jaw tightening in hurt and anger: “Wow. Fine—I won’t bother you again!”' },
    { label: 'Roll your eyes loud enough for everyone to see: “Ugh, can you go annoy someone else?”', reply: 'A sharp hush falls over nearby students as {name}’s face burns with humiliation and fury: “Unbelievable… you didn’t have to be that cruel!”' },
    { label: 'Scoff right in {name}’s face: “Don’t flatter yourself—I wouldn’t like you in a million years.”', reply: '{name} goes completely pale for a beat, then glares back ice-cold: “Good to know. Don’t ever talk to me again.”' },
    { label: 'Shove past {name}’s shoulder with a biting smirk: “Out of my way.”', reply: '{name} stumbles half a step back, eyes blazing with stung disbelief as people around you gasp at how harsh that was!' },
    { label: 'Laugh coldly at {name}: “Wait, you actually thought we were close? Hilarious.”', reply: '{name}’s expression shatters into pure anger; they spin on their heel and stalk away without another word.' },
  ];

  const INSANELY_ROMANTIC_CHOICES = {
    torrence: [
      { tag: '🔥 SNOGGING', isKiss: true, label: 'Grab Torrence by the collar, pull him into a sweeping, breathless snog right there!', reply: 'Your fingers catch the crisp fabric of Torrence’s collar and tug him down until his silver-blue eyes go wide an inch from yours. A sharp, startled breath escapes him against your lips as a spiraling ribbon of Wind whips loose papers off the desks—his hands slide automatically to your waist, pulling you flush against his chest while Professor Rockus’s ledger slams shut across the room!' },
      { tag: '🔥 GLUED TOGETHER', isKiss: false, label: 'Literally glue yourself to Torrence’s side—arms locked tight, refusing to let go even when the bell rings!', reply: 'Warmth creeps straight up the tips of Torrence’s ears as you lock both arms around his and lean your cheek onto his shoulder. Instead of pulling back, his fingers thread firmly through yours and he shifts his weight so his shoulder shields yours from the hallway crowd while Ylera groans: “ARE YOU TWO LITERALLY SUPERGLUED?!”' },
      { tag: '🔥 SWOON', isKiss: true, label: 'Spin Torrence into a dramatic dip-kiss while his Wind lifts petals all around you both!', reply: 'A surprised laugh vibrates against your lips as you dip him back—cool silver Wind curls around your ankles, lifting drifting petals in a hushed, shimmering orbit around the two of you while his thumb traces slowly along your jawline.' },
    ],
    birkz: [
      { tag: '🔥 SNOGGING', isKiss: true, label: 'Pull Birkz in for an unforgettable, breathless snog that sends his Gravity totally haywire!', reply: 'The second your lips brush his, Birkz’s shoulders drop with a quiet, dizzy exhale—and every pencil, notebook, and purple petal in the room floats silently toward the ceiling! Both of your heels lift two inches off the tile as his warm palms cradle your cheeks, holding on as if you’re the only gravity he has left.' },
      { tag: '🔥 GLUED TOGETHER', isKiss: false, label: 'Cling to Birkz’s arm and lace your fingers tight—officially glued together for the rest of the day!', reply: 'Birkz’s fingers curl warmly around yours, his thumb brushing tiny circles across your knuckles while his face glows pink down to his collar: “Best feeling ever—let’s stay glued together until graduation.”' },
      { tag: '🔥 SWOON', isKiss: true, label: 'Cup Birkz’s face in both hands, rest your forehead to his, and kiss him until you’re both dizzy!', reply: 'Hot color rushes across Birkz’s cheekbones beneath your palms; his hands tremble slightly as they settle at your waist, his forehead resting lightly against yours as he exhales softly: “I am SO hopelessly crazy about you.”' },
    ],
    weliem: [
      { tag: '🔥 SNOGGING', isKiss: true, label: 'Tug Weliem’s dark jacket straight toward you and pull him into an electric, breathless snog!', reply: 'Weliem goes dead still for half a heartbeat—then his fingers catch the small of your back with sudden, breathtaking warmth, drawing you close against his dark jacket as his breath hitches against your mouth. Nearby chatter in the corridor drops to a stunned whisper, and he doesn’t even glance their way.' },
      { tag: '🔥 GLUED TOGETHER', isKiss: false, label: 'Slide right under Weliem’s arm and refuse to move an inch—totally glued to his side!', reply: 'The corner of Weliem’s mouth twitches into a rare, quiet smirk as his arm settles heavy and warm around your shoulders, pulling you half an inch closer to his side: “Good. Stay right here—nobody’s prying you away from me.”' },
      { tag: '🔥 SWOON', isKiss: true, label: 'Back Weliem gently against the wall, lock eyes, and kiss him like nobody else in Linnet exists!', reply: 'His shoulder blades meet the cool stone behind him and a sharp, quiet intake of breath leaves his throat. His fingers slip gently into the hair at the back of your neck, tilting your head as he leans right back into your kiss.' },
    ],
    _default: [
      { tag: '🔥 SNOGGING', isKiss: true, label: 'Grab {name}’s hand, pull them flush against you, and share an unforgettable, breathless snog!', reply: '{name}’s breath hitches warm against your lips as their fingers tighten around your wrist, pulling you an inch closer while stray sparks of Natural energy shimmer around your shoulders and nearby students freeze in mid-step!' },
      { tag: '🔥 GLUED TOGETHER', isKiss: false, label: 'Lock arms with {name} and glue yourself to their side—refusing to separate even when the bell rings!', reply: 'Color climbs {name}’s cheekbones as they lean their shoulder warmly into yours, fingers refusing to unlace from yours even as the hallway bell echoes: “Honestly? Being glued to you is my new favorite thing.”' },
      { tag: '🔥 SWOON', isKiss: true, label: 'Cup {name}’s face in both hands and sweep them into a movie-worthy, heart-stopping kiss!', reply: '{name}’s palms settle gently over your wrists, their pulse drumming fast beneath your fingertips as they kiss you back slowly—when you finally step apart an inch, neither of you can stop smiling.' },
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
