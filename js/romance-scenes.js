// ============================================================================
// Nature: The Opal's Awakening — 18 Bespoke Multi-Turn Romantic Story Scenes
// Each scene plays ONCE per playthrough with real back-and-forth dialogue,
// branching choices, and sweet/bold/kiss endings — then returns to the story!
// ============================================================================
(function () {
  const SCENES = {
    torrence: [
      {
        id: 'tor_secret_poems',
        title: '💌 You accidentally find Torrence’s hidden love poems inside his Wind notes!',
        bg: 'assets/bg_linnet_hallway.png',
        fx: 'wind',
        location: 'LINNET HALLWAY — BUSTED!',
        intro: [
          { speaker: null, mood: 'surprised', text: 'Torrence’s notebook slips off his desk and a folded blue sheet flutters straight to your feet—covered in terrible, hilariously heartfelt rhymes about “sparkling green eyes” and “opalescent hair”!' },
          { speaker: 'torrence', mood: 'embarrassed', text: 'WAIT!! DO NOT READ THAT!! GIVE IT BACK, {caller}—THAT’S CLASSIFIED WIND RESEARCH!!' },
          { speaker: null, mood: 'happy', text: 'He lunges for the paper, turning literally the color of a dimpleberry while trying to summon a gust of Wind to blow it out of your hands!' },
        ],
        choices: [
          {
            label: '🎭 Hold it over your head and read the cheesiest line out loud dramatically!',
            mood: 'happy',
            endLines: [
              { speaker: 'torrence', mood: 'embarrassed', text: 'STOP!! OH MY GOSH, I’M MOVING BACK TO THE NORMAL LAND!! …Okay fine, yes, it’s about you! Happy now?!' },
              { speaker: null, mood: 'in_love', text: 'He buries his face in his hands groaning—then peeks through his fingers with the most helpless, adorable grin.' },
            ],
          },
          {
            label: '🔮 Fold it gently and hand it back without teasing: “I think it’s really sweet, Torrence.”',
            mood: 'in_love',
            endLines: [
              { speaker: 'torrence', mood: 'in_love', text: 'Wait… you’re not gonna laugh at me? Nobody’s ever seen me write stuff like that, {caller}… thanks.' },
            ],
          },
          {
            label: '♥ Hand it back and whisper: “Write one more line—about what happens next.” (Kiss him!)',
            mood: 'in_love',
            isKiss: true,
            endLines: [
              { speaker: null, mood: 'in_love', text: 'Torrence’s Wind scatters every paper in his binder straight into the air as he kisses you back in total stunned delight!' },
            ],
          },
        ],
      },
      {
        id: 'tor_windstorm',
        title: 'Get caught in a sudden Windstorm under the bleachers with Torrence',
        bg: 'assets/bg_bloom_plaza.png',
        fx: 'wind',
        location: 'LINNET BLEACHERS — SUDDEN WINDSTORM',
        intro: [
          { speaker: null, mood: 'surprised', text: 'A sudden gust of icy wind sweeps across the Linnet courtyard, sending leaves spinning wildly!' },
          { speaker: 'torrence', mood: 'happy', text: 'Quick—under the bleachers! I’ve got us!' },
          { speaker: null, mood: 'in_love', text: 'Torrence pulls you in beside him and raises one hand, spinning a warm, glowing dome of calm Wind right around the two of you. You’re standing barely an inch apart.' },
          { speaker: 'torrence', mood: 'embarrassed', text: 'Okay… I’m not gonna lie, {caller}. I’ve been hoping for an excuse to get you alone all day.' },
        ],
        choices: [
          {
            label: '♥ Step even closer inside his Wind shield and lace your fingers with his',
            mood: 'in_love',
            love: { torrence: 12 },
            boyLove: { torrence: 12 },
            setRel: { torrence: 'big_crush' },
            endLines: [
              { speaker: null, mood: 'in_love', text: 'Torrence’s breath catches—the Wind dome around you glows bright silver-blue as he squeezes your hand tight.' },
              { speaker: 'torrence', mood: 'in_love', text: 'Whoa… my heart is racing way faster than any windstorm. Stay right here with me, {caller}.' },
            ],
          },
          {
            label: '♥ Kiss Torrence softly while the storm howls outside',
            mood: 'in_love',
            isKiss: true,
            love: { torrence: 16 },
            boyLove: { torrence: 16 },
            setRel: { torrence: 'big_crush' },
            setBoyRel: { torrence: 'big_crush' },
            endLines: [
              { speaker: null, mood: 'in_love', text: 'You rise onto your tiptoes and kiss him—Torrence gasps softly, then wraps both arms around you as sparkling Wind petals swirl around your feet!' },
              { speaker: 'torrence', mood: 'in_love', text: 'Best storm in the history of Nature… I’m never forgetting this moment, {caller}.' },
            ],
          },
          {
            label: 'Tease him: Smooth move—did you summon this storm just for me?',
            mood: 'happy',
            love: { torrence: 9 },
            boyLove: { torrence: 10 },
            endLines: [
              { speaker: 'torrence', mood: 'embarrassed', text: 'H-hey! I’m powerful, not THAT dramatic! …Okay, maybe I helped the breeze a tiny bit.' },
              { speaker: null, mood: 'happy', text: 'You both burst out laughing as he sheepishly drapes his arm around your shoulders.' },
            ],
          },
        ],
      },
      {
        id: 'tor_closet',
        title: 'Ylera “accidentally” locks you and Torrence in the Synergy closet!',
        bg: 'assets/bg_linnet_hallway.png',
        fx: 'sparkle',
        location: 'SYNERGY LAB — SUPPLY CLOSET',
        intro: [
          { speaker: null, mood: 'surprised', text: 'CLICK! The supply closet door swings shut behind you—and through the frosted glass, Ylera waves with the world’s most mischievous grin!' },
          { speaker: 'ylera', mood: 'happy', text: 'OOPS!! Looks like the latch is stuck! Talk about your feelings, lovebirds—I’ll be back in ten minutes!!' },
          { speaker: 'torrence', mood: 'embarrassed', text: 'YLERA!! I swear, when I get out of here—! …Uh. Sorry about my sister, {caller}.' },
          { speaker: null, mood: 'in_love', text: 'The closet is tiny—your knees are practically touching, and in the soft dim light Torrence’s ears are bright red.' },
        ],
        choices: [
          {
            label: '♥ Smile softly: Honestly? I don’t mind being stuck in here with you.',
            mood: 'in_love',
            love: { torrence: 12 },
            boyLove: { torrence: 14 },
            setRel: { torrence: 'big_crush' },
            endLines: [
              { speaker: 'torrence', mood: 'in_love', text: 'Wait—really? Because honestly… I’m kinda glad Ylera locked the door.' },
              { speaker: null, mood: 'in_love', text: 'He gently tucks a strand of hair behind your ear, smiling so warmly your heart flutters.' },
            ],
          },
          {
            label: '♥ Whisper “Well, we have ten minutes…” and kiss him in the dark!',
            minRomance: 8,
            mood: 'in_love',
            isKiss: true,
            love: { torrence: 16 },
            boyLove: { torrence: 16 },
            setRel: { torrence: 'big_crush' },
            setBoyRel: { torrence: 'big_crush' },
            endLines: [
              { speaker: null, mood: 'in_love', text: 'Torrence’s eyes widen in breathless delight as you lean in—when Ylera finally unlocks the door, both of you are blushing bright crimson!' },
              { speaker: 'ylera', mood: 'happy', text: 'OH!! MY!! GOSH!! I KNEW IT!! BEST MATCHMAKER IN LINNET!!' },
            ],
          },
          {
            label: 'Laugh and bang on the door together yelling at Ylera',
            mood: 'happy',
            love: { torrence: 8 },
            boyLove: { torrence: 9 },
            endLines: [
              { speaker: null, mood: 'happy', text: 'You and Torrence end up laughing so hard you’re leaning on each other’s shoulders when the door finally pops open.' },
            ],
          },
        ],
      },
      {
        id: 'tor_jacket',
        title: 'Walk home in the rain with Torrence’s warm jacket over your shoulders',
        bg: 'assets/bg_purple_woods.png',
        fx: 'rain',
        location: 'BLOOM LANE — EVENING RAIN',
        intro: [
          { speaker: null, mood: 'surprised', text: 'Cool evening rain starts pattering down just as you step off the Linnet path. Before you can even shiver, Torrence shrugs off his jacket and wraps it right over your shoulders.' },
          { speaker: 'torrence', mood: 'happy', text: 'Here—it smells like cedar and Wind magic, hope you don’t mind.' },
          { speaker: null, mood: 'in_love', text: 'His jacket is huge and warm, and Torrence steps right beside you, bumping your shoulder gently as the raindrops shimmer around you.' },
          { speaker: 'torrence', mood: 'in_love', text: 'Hey, {caller}… you look ridiculously cute in my jacket.' },
        ],
        choices: [
          {
            label: '♥ Pull the jacket tighter and slip your hand into his pocket with his',
            mood: 'in_love',
            love: { torrence: 13 },
            boyLove: { torrence: 13 },
            setRel: { torrence: 'big_crush' },
            endLines: [
              { speaker: null, mood: 'in_love', text: 'Torrence beams ear-to-ear as your fingers intertwine inside the warm pocket—neither of you rushes home at all.' },
              { speaker: 'torrence', mood: 'in_love', text: 'You can keep the jacket forever if it means I get to walk you home every day.' },
            ],
          },
          {
            label: '♥ Tug him close by his collar and share a sweet kiss in the rain',
            mood: 'in_love',
            isKiss: true,
            love: { torrence: 16 },
            boyLove: { torrence: 16 },
            setRel: { torrence: 'big_crush' },
            setBoyRel: { torrence: 'big_crush' },
            endLines: [
              { speaker: null, mood: 'in_love', text: 'Raindrops hover midair around you both as Torrence kisses you back tenderly, smiling against your lips!' },
              { speaker: 'torrence', mood: 'in_love', text: 'Whoa… okay, rainy walks with you are officially my favorite thing in Nature.' },
            ],
          },
        ],
      },
      {
        id: 'tor_windlesson',
        title: 'Private Wind control lesson where Torrence stands way too close',
        bg: 'assets/bg_woods_spot.png',
        fx: 'wind',
        location: 'OPAL MEADOW — PRIVATE PRACTICE',
        intro: [
          { speaker: 'torrence', mood: 'happy', text: 'Okay, close your eyes and lift your palms—I’ll show you how to feel the silver current.' },
          { speaker: null, mood: 'in_love', text: 'Torrence steps right behind you, gently placing his hands over yours to guide your wrists. You can feel how fast his heart is hammering.' },
          { speaker: 'torrence', mood: 'embarrassed', text: 'Uh… {caller}? I totally forgot what step two was. You’re kinda distracting.' },
        ],
        choices: [
          {
            label: '♥ Turn around in his arms and look straight up into his eyes',
            mood: 'in_love',
            love: { torrence: 14 },
            boyLove: { torrence: 14 },
            setRel: { torrence: 'big_crush' },
            endLines: [
              { speaker: null, mood: 'in_love', text: 'Torrence forgets all about Wind magic completely, cupping your cheek gently with a breathless smile.' },
              { speaker: 'torrence', mood: 'in_love', text: 'Forget practice… all I want to do right now is look at you.' },
            ],
          },
          {
            label: '♥ Spin around and kiss him before he can finish his sentence',
            mood: 'in_love',
            isKiss: true,
            love: { torrence: 16 },
            boyLove: { torrence: 16 },
            setRel: { torrence: 'big_crush' },
            setBoyRel: { torrence: 'big_crush' },
            endLines: [
              { speaker: null, mood: 'in_love', text: 'A ring of glowing silver wind spins wildflowers into the air all around you both as Torrence pulls you tight!' },
            ],
          },
        ],
      },
    ],

    birkz: [
      {
        id: 'birkz_checklist',
        title: '📋 You catch Birkz dropping his 14-Step “How to Impress You” checklist!',
        bg: 'assets/bg_synergy_gym.png',
        fx: 'sparkle',
        location: 'SYNERGY GYM — TOP SECRET LIST',
        intro: [
          { speaker: null, mood: 'surprised', text: 'A glowing index card floats right out of Birkz’s pocket—Step 1: Bring warm dimpleberry muffins. Step 7: Do NOT accidentally float her backpack. Step 14: Work up the nerve to hold her hand!' },
          { speaker: 'birkz', mood: 'embarrassed', text: 'NOOO!! MY GRAVITY BETRAYED ME!! {caller}, pretend you didn’t see Step 1 through 14!!' },
          { speaker: null, mood: 'happy', text: 'Birkz is frantically trying to snatch the floating card out of midair while blushing bright crimson!' },
        ],
        choices: [
          {
            label: '🎭 Grab a pen and write “Step 15: Mission Accomplished ✓” right on his card!',
            mood: 'in_love',
            endLines: [
              { speaker: 'birkz', mood: 'in_love', text: 'WAIT A SECOND—DID YOU JUST CHECK OFF MY LIST?! Best day in the history of Linnet!!' },
              { speaker: null, mood: 'in_love', text: 'Birkz beams so brightly that three gym mats float half an inch off the floor!' },
            ],
          },
          {
            label: '🔥 Tease him: “Wait—what were Steps 8 through 13? Spill!”',
            mood: 'happy',
            endLines: [
              { speaker: 'birkz', mood: 'embarrassed', text: 'Uh… mostly practicing smiling in the mirror and trying not to trip when you walk by! Don’t judge me!!' },
            ],
          },
          {
            label: '♥ Skip straight to Step 15 and kiss him right there!',
            mood: 'in_love',
            isKiss: true,
            endLines: [
              { speaker: null, mood: 'in_love', text: 'Birkz drops the card completely—it floats lazily into the air as he kisses you back with pure joy!' },
            ],
          },
        ],
      },
      {
        id: 'birkz_zerog',
        title: 'Birkz accidentally floats you both off the ground and catches you!',
        bg: 'assets/bg_bloom_plaza.png',
        fx: 'sparkle',
        location: 'LINNET COURTYARD — ZERO GRAVITY',
        intro: [
          { speaker: 'birkz', mood: 'embarrassed', text: 'Hey {caller}, I just wanted to tell you that when you smiled at me earlier—WHOA!!' },
          { speaker: null, mood: 'surprised', text: 'Birkz blushes so hard his Gravity flickers—and suddenly BOTH of you float two feet off the grass, spinning gently in midair!' },
          { speaker: null, mood: 'in_love', text: 'As Gravity settles, Birkz catches you cleanly in his arms, holding you close while purple blossoms drift down around your shoulders.' },
          { speaker: 'birkz', mood: 'in_love', text: 'Gotcha! …Uh, sorry! Every time you look at me like that, my Gravity completely forgets how to work.' },
        ],
        choices: [
          {
            label: '♥ Wrap your arms around his neck: Don’t put me down yet!',
            mood: 'in_love',
            love: { birkz: 13 },
            boyLove: { birkz: 14 },
            setRel: { birkz: 'big_crush' },
            endLines: [
              { speaker: 'birkz', mood: 'in_love', text: 'Haha, deal! Honestly, holding you right here feels lighter than air anyway.' },
              { speaker: null, mood: 'in_love', text: 'Birkz spins you once with the brightest, happiest grin in all of Linnet.' },
            ],
          },
          {
            label: '♥ Kiss Birkz while you’re still in his arms!',
            mood: 'in_love',
            isKiss: true,
            love: { birkz: 16 },
            boyLove: { birkz: 16 },
            setRel: { birkz: 'big_crush' },
            setBoyRel: { birkz: 'big_crush' },
            endLines: [
              { speaker: null, mood: 'in_love', text: 'Every flower petal in the courtyard lifts into a swirling halo around you both as Birkz kisses you back with pure joy!' },
              { speaker: 'birkz', mood: 'in_love', text: 'Whoa… {caller}… I think I’m actually floating for real now!' },
            ],
          },
        ],
      },
      {
        id: 'birkz_flour',
        title: 'Dimpleberry muffin baking disaster & flour fight with Birkz!',
        bg: 'assets/bg_bloom_tea.png',
        fx: 'sparkle',
        location: 'WARM KITCHEN — MUFFIN CHAOS',
        intro: [
          { speaker: null, mood: 'happy', text: 'POOF! The flour bag tips over—and Birkz accidentally floats a giant white cloud of flour straight onto both of your noses!' },
          { speaker: 'birkz', mood: 'happy', text: 'Okay, okay, I swear I’m normally a great baker—wait, hold still, you’ve got flour right here.' },
          { speaker: null, mood: 'in_love', text: 'Birkz reaches out and gently brushes your cheek with his thumb. His laughter softens, and suddenly he’s staring at you like you’re the only person in the world.' },
        ],
        choices: [
          {
            label: '♥ Boop his nose with flour, then lean in and kiss him sweetly',
            mood: 'in_love',
            isKiss: true,
            love: { birkz: 16 },
            boyLove: { birkz: 16 },
            setRel: { birkz: 'big_crush' },
            setBoyRel: { birkz: 'big_crush' },
            endLines: [
              { speaker: null, mood: 'in_love', text: 'Birkz laughs softly against your lips, flour dusting both of your cheeks as he pulls you close!' },
              { speaker: 'birkz', mood: 'in_love', text: 'Best kitchen disaster ever… can we bake together every weekend, {caller}?' },
            ],
          },
          {
            label: '♥ Rest your forehead against his and laugh softly',
            mood: 'in_love',
            love: { birkz: 12 },
            boyLove: { birkz: 12 },
            setRel: { birkz: 'big_crush' },
            endLines: [
              { speaker: 'birkz', mood: 'in_love', text: 'You make even burning muffins feel like magic, {caller}.' },
            ],
          },
        ],
      },
      {
        id: 'birkz_starhill',
        title: 'Birkz’s secret starry hilltop above Bloom',
        bg: 'assets/bg_woods_spot.png',
        fx: 'sparkle',
        location: 'STARRY HILLTOP — TWILIGHT',
        intro: [
          { speaker: null, mood: 'in_love', text: 'Birkz leads you up a quiet grassy ridge overlooking the glowing lanterns of Bloom. With a soft flick of Gravity, dozens of glowing purple petals rise slowly toward the stars like reverse shooting stars.' },
          { speaker: 'birkz', mood: 'in_love', text: 'I’ve never brought anyone else up here, {caller}. I wanted it to be just our spot.' },
        ],
        choices: [
          {
            label: '♥ Lean your head on his shoulder and hold his hand tight',
            mood: 'in_love',
            love: { birkz: 13 },
            boyLove: { birkz: 13 },
            setRel: { birkz: 'big_crush' },
            endLines: [
              { speaker: null, mood: 'in_love', text: 'Birkz gently rests his cheek against the top of your head, smiling softly as the floating petals shimmer all around you.' },
            ],
          },
          {
            label: '♥ Whisper “Thank you, Birkz” and share a breathless kiss under the stars',
            mood: 'in_love',
            isKiss: true,
            love: { birkz: 16 },
            boyLove: { birkz: 16 },
            setRel: { birkz: 'big_crush' },
            setBoyRel: { birkz: 'big_crush' },
            endLines: [
              { speaker: null, mood: 'in_love', text: 'Under a sky full of stars and floating purple petals, Birkz cradles your face gently and kisses you like time just stopped.' },
            ],
          },
        ],
      },
      {
        id: 'birkz_charm',
        title: 'Birkz nervously gifts you a handcrafted opal-and-petal charm',
        bg: 'assets/bg_linnet_hallway.png',
        fx: 'sparkle',
        location: 'QUIET ALCOVE — AFTER CLASS',
        intro: [
          { speaker: 'birkz', mood: 'embarrassed', text: 'Wait—{caller}! Before you go… I made this for you. Don’t laugh, okay?' },
          { speaker: null, mood: 'in_love', text: 'He opens his palm to reveal a tiny braided bracelet with a shimmering opal bead and a pressed purple petal. His fingers tremble slightly as he clasps it onto your wrist.' },
          { speaker: 'birkz', mood: 'in_love', text: 'Every time you look at it, I hope you remember how much I like you.' },
        ],
        choices: [
          {
            label: '♥ Throw your arms around him in the tightest hug',
            mood: 'in_love',
            love: { birkz: 13 },
            boyLove: { birkz: 14 },
            setRel: { birkz: 'big_crush' },
            endLines: [
              { speaker: 'birkz', mood: 'in_love', text: 'I’m so glad you love it!! I stayed up half the night making it perfect for you.' },
            ],
          },
          {
            label: '♥ Kiss his cheek—then turn his face gently and kiss his lips',
            mood: 'in_love',
            isKiss: true,
            love: { birkz: 16 },
            boyLove: { birkz: 16 },
            setRel: { birkz: 'big_crush' },
            setBoyRel: { birkz: 'big_crush' },
            endLines: [
              { speaker: null, mood: 'in_love', text: 'Birkz melts completely, beaming so brightly you’d swear the whole hallway lit up!' },
            ],
          },
        ],
      },
    ],

    weliem: [
      {
        id: 'weliem_secret_admirer',
        title: '💌 Mystery opal-ink note in your locker—did Weliem actually write it?!',
        bg: 'assets/bg_linnet_hallway.png',
        fx: 'sparkle',
        location: 'LINNET LOCKERS — SECRET ADMIRER MYSTERY',
        intro: [
          { speaker: null, mood: 'surprised', text: 'An unsigned folded note drops out of your locker: “Meet me by the quiet archway after class. Don’t tell anyone. —Someone who notices everything about you.”' },
          { speaker: null, mood: 'surprised', text: 'You follow the clue around the corner—and freeze when you spot Weliem leaning against the wall, pretending he’s totally not waiting for you!' },
          { speaker: 'weliem', mood: 'embarrassed', text: '…What? Don’t look at me like that. Maybe I just happened to be standing here.' },
        ],
        choices: [
          {
            label: '🎭 Hold up the note with a sly grin: “Caught red-handed, Secret Admirer.”',
            mood: 'happy',
            endLines: [
              { speaker: 'weliem', mood: 'embarrassed', text: 'Tch—fine! You’re way too observant, {caller}. Just… don’t make me regret leaving that note, okay?' },
              { speaker: null, mood: 'in_love', text: 'A tiny, rare smirk pulls at the corner of his mouth as he steps right beside you.' },
            ],
          },
          {
            label: '⚡ Challenge him: “If you’re brave enough to leave a note, say it to my face.”',
            mood: 'in_love',
            endLines: [
              { speaker: 'weliem', mood: 'in_love', text: '…Fine. You’re the only person at this whole school I actually want to be around, {caller}. There. Said it.' },
            ],
          },
          {
            label: '♥ Step straight up and answer his note with a daring kiss!',
            mood: 'in_love',
            isKiss: true,
            endLines: [
              { speaker: null, mood: 'in_love', text: 'Weliem’s tough act vanishes in half a second—he catches your hand and pulls you close!' },
            ],
          },
        ],
      },
      {
        id: 'weliem_waiting',
        title: 'Weliem secretly waits outside your classroom to check on you',
        bg: 'assets/bg_linnet_hallway.png',
        fx: 'sparkle',
        location: 'LINNET HALLWAY — AFTER CLASS',
        intro: [
          { speaker: null, mood: 'surprised', text: 'Everyone else has already rushed out of the hallway—except Weliem, leaning quietly against the lockers with his hands in his pockets.' },
          { speaker: 'weliem', mood: 'embarrassed', text: 'Don’t look at me like that. I was just… passing through. You looked stressed earlier. Are you okay, {caller}?' },
          { speaker: null, mood: 'in_love', text: 'He pulls a warm dimpleberry roll out of his bag and holds it out without quite meeting your eyes, his ears faintly pink.' },
        ],
        choices: [
          {
            label: '♥ Smile softly: You waited for me, Weliem. That’s the sweetest thing ever.',
            mood: 'in_love',
            love: { weliem: 13 },
            boyLove: { weliem: 14 },
            setRel: { weliem: 'big_crush' },
            endLines: [
              { speaker: 'weliem', mood: 'in_love', text: '…Keep your voice down. Nobody else gets to see this side of me—just you.' },
              { speaker: null, mood: 'in_love', text: 'A rare, breathtaking smile curves his lips as he falls into step right beside you.' },
            ],
          },
          {
            label: '♥ Step straight into his space and surprise him with a quick kiss!',
            mood: 'in_love',
            isKiss: true,
            love: { weliem: 16 },
            boyLove: { weliem: 16 },
            setRel: { weliem: 'big_crush' },
            setBoyRel: { weliem: 'big_crush' },
            endLines: [
              { speaker: null, mood: 'in_love', text: 'Weliem freezes in total shock—then his walls melt completely as he catches your hand and pulls you close for a heartbeat!' },
              { speaker: 'weliem', mood: 'in_love', text: 'Okay… warning next time, {caller}. My heart isn’t built for that.' },
            ],
          },
        ],
      },
      {
        id: 'weliem_rooftop',
        title: 'Midnight rooftop rainstorm where Weliem finally drops his guard',
        bg: 'assets/bg_bloom_plaza.png',
        fx: 'rain',
        location: 'LINNET ROOFTOP — EVENING RAIN',
        intro: [
          { speaker: null, mood: 'in_love', text: 'Soft rain drums against the rooftop overhang as you sit beside Weliem watching the glowing lights of Bloom below.' },
          { speaker: 'weliem', mood: 'sad', text: 'People at Linnet think I don’t care about anyone. Honestly, it’s just easier than getting hurt.' },
          { speaker: 'weliem', mood: 'in_love', text: 'Then you showed up, {caller}… and somehow you walked right through every wall I ever built.' },
        ],
        choices: [
          {
            label: '♥ Take his hand in both of yours: I’m not going anywhere, Weliem.',
            mood: 'in_love',
            love: { weliem: 14 },
            boyLove: { weliem: 15 },
            setRel: { weliem: 'big_crush' },
            endLines: [
              { speaker: null, mood: 'in_love', text: 'Weliem’s fingers tighten around yours as he rests his forehead gently against yours.' },
              { speaker: 'weliem', mood: 'in_love', text: 'Good. Because I really, really don’t want to lose you.' },
            ],
          },
          {
            label: '♥ Cup his face gently and kiss him under the rain',
            mood: 'in_love',
            isKiss: true,
            love: { weliem: 17 },
            boyLove: { weliem: 17 },
            setRel: { weliem: 'big_crush' },
            setBoyRel: { weliem: 'big_crush' },
            endLines: [
              { speaker: null, mood: 'in_love', text: 'Weliem breathes out softly and kisses you back with surprising, heart-melting tenderness—every guarded wall completely gone.' },
            ],
          },
        ],
      },
      {
        id: 'weliem_sprint',
        title: 'Woods sprint race that ends with Weliem catching you in his arms',
        bg: 'assets/bg_purple_woods.png',
        fx: 'wind',
        location: 'EMERALD WOODS — TRAIL',
        intro: [
          { speaker: 'weliem', mood: 'happy', text: 'Bet you can’t beat me to the mossy bridge, {caller}—go!' },
          { speaker: null, mood: 'surprised', text: 'You’re neck-and-neck laughing at full speed when your boot catches a root—and in a flash, Weliem lunges back and catches you cleanly around the waist!' },
          { speaker: null, mood: 'in_love', text: 'Both of you are breathless, inches apart, and Weliem doesn’t let go.' },
          { speaker: 'weliem', mood: 'in_love', text: 'Careful… though honestly, catching you is way better than winning.' },
        ],
        choices: [
          {
            label: '♥ Grin breathlessly: Guess that means I win the prize—and kiss him!',
            mood: 'in_love',
            isKiss: true,
            love: { weliem: 16 },
            boyLove: { weliem: 16 },
            setRel: { weliem: 'big_crush' },
            setBoyRel: { weliem: 'big_crush' },
            endLines: [
              { speaker: null, mood: 'in_love', text: 'Weliem laughs softly against your lips and holds you tight in the emerald sunlight!' },
            ],
          },
          {
            label: '♥ Lean against his chest and catch your breath with a huge smile',
            mood: 'in_love',
            love: { weliem: 12 },
            boyLove: { weliem: 13 },
            setRel: { weliem: 'big_crush' },
            endLines: [
              { speaker: 'weliem', mood: 'in_love', text: 'Anytime you want a rematch, {caller}, I’m right here.' },
            ],
          },
        ],
      },
      {
        id: 'weliem_defend',
        title: 'Weliem steps up to defend you in front of the whole courtyard',
        bg: 'assets/bg_bloom_plaza.png',
        fx: 'sparkle',
        location: 'LINNET COURTYARD',
        intro: [
          { speaker: null, mood: 'angry', text: 'An older student bumps your shoulder and mutters something snide—before you can even reply, Weliem steps right between you with an ice-cold glare.' },
          { speaker: 'weliem', mood: 'angry', text: 'Watch where you’re walking. Talk to {caller} like that again and you’re dealing with me.' },
          { speaker: null, mood: 'in_love', text: 'The student hurries away immediately. Weliem turns back to you, his sharp expression melting into instant gentleness.' },
          { speaker: 'weliem', mood: 'in_love', text: 'Hey—you okay? Nobody messes with you while I’m around.' },
        ],
        choices: [
          {
            label: '♥ Grab his hand and kiss him right in front of the staring courtyard!',
            mood: 'in_love',
            isKiss: true,
            love: { weliem: 16 },
            boyLove: { weliem: 16 },
            setRel: { weliem: 'big_crush' },
            setBoyRel: { weliem: 'big_crush' },
            endLines: [
              { speaker: null, mood: 'in_love', text: 'Gasps ripple across the courtyard as Weliem’s ears turn crimson—and a proud, unmistakable smirk lights up his face!' },
            ],
          },
          {
            label: '♥ Squeeze his hand warmly: Thank you, Weliem. You’re amazing.',
            mood: 'in_love',
            love: { weliem: 12 },
            boyLove: { weliem: 13 },
            setRel: { weliem: 'big_crush' },
            endLines: [
              { speaker: 'weliem', mood: 'in_love', text: 'Always got your back, {caller}. Always.' },
            ],
          },
        ],
      },
    ],

    lea: [
      {
        id: 'lea_rosegold',
        title: 'Quiet study session where Lea’s hair glows bright rose-pink around you',
        bg: 'assets/bg_linnet_hallway.png',
        fx: 'sparkle',
        location: 'LIBRARY NOOK — AFTER SCHOOL',
        intro: [
          { speaker: null, mood: 'in_love', text: 'Your fingers brush Lea’s as you both reach for the same Synergy textbook—and instantly, her opalescent hair shimmers bright rose-pink!' },
          { speaker: 'lea', mood: 'embarrassed', text: 'Agh!! Stop looking at my hair, {caller}! It literally gives away every single feeling I have!' },
          { speaker: null, mood: 'in_love', text: 'She hides her blushing face, peeking up at you with sparkling green eyes.' },
        ],
        choices: [
          {
            label: '♥ Gently lower her hands: Good—because I really like seeing it turn pink for me.',
            mood: 'in_love',
            love: { lea: 14 },
            boyLove: { lea: 14 },
            setRel: { lea: 'big_crush' },
            endLines: [
              { speaker: 'lea', mood: 'in_love', text: 'Oh great—now it’s glowing like a neon sign!! …You’re really sweet, {caller}.' },
            ],
          },
          {
            label: '♥ Lean across the table and kiss Lea softly',
            mood: 'in_love',
            isKiss: true,
            love: { lea: 16 },
            boyLove: { lea: 16 },
            setRel: { lea: 'big_crush' },
            setBoyRel: { lea: 'big_crush' },
            endLines: [
              { speaker: null, mood: 'in_love', text: 'Lea’s hair bursts into glowing rose-gold starlight as she smiles brightly against your lips!' },
            ],
          },
        ],
      },
      {
        id: 'lea_mooncall',
        title: 'Late-night Crystal Bird talk with Lea under the opal moon',
        bg: 'assets/bg_lea_bedroom.png',
        fx: 'sparkle',
        location: 'BEDROOM WINDOW — MIDNIGHT',
        intro: [
          { speaker: 'lea', mood: 'in_love', text: 'Hey {caller}… are you still awake? Look out your window—we’re looking at the exact same opal moon right now.' },
          { speaker: 'lea', mood: 'embarrassed', text: 'I know I act brave at school, but… talking to you like this is my favorite part of the whole day.' },
        ],
        choices: [
          {
            label: '♥ Whisper: Tomorrow at Linnet, I’m holding your hand all day.',
            mood: 'in_love',
            love: { lea: 14 },
            boyLove: { lea: 15 },
            setRel: { lea: 'big_crush' },
            endLines: [
              { speaker: 'lea', mood: 'in_love', text: 'Promise?! Okay, now I’m never going to fall asleep because I’m smiling too hard!' },
            ],
          },
        ],
      },
    ],

    ylera: [
      {
        id: 'ylera_caught',
        title: 'Turn Ylera’s own matchmaking teasing right back on her!',
        bg: 'assets/bg_bloom_plaza.png',
        fx: 'sparkle',
        location: 'LINNET COURTYARD',
        intro: [
          { speaker: 'ylera', mood: 'happy', text: 'Okay {caller}, spill! Who at Linnet has you blushing today? I’m the official matchmaker—tell me everything!' },
          { speaker: null, mood: 'in_love', text: 'She leans in grinning—until you look straight into her eyes and smile back, making her Mist puff bright strawberry-pink!' },
          { speaker: 'ylera', mood: 'embarrassed', text: 'W-wait a second!! Why are you looking at ME like that?!' },
        ],
        choices: [
          {
            label: '♥ Tell her straight: You’re the one who has me blushing, Ylera.',
            mood: 'in_love',
            love: { ylera: 14 },
            boyLove: { ylera: 14 },
            setRel: { ylera: 'big_crush' },
            endLines: [
              { speaker: 'ylera', mood: 'in_love', text: 'OH MY GOSH!! Okay, my heart just exploded into glittery pink Mist—I like you SO much, {caller}!!' },
            ],
          },
          {
            label: '♥ Pull Ylera close and kiss her before she can Mist away!',
            mood: 'in_love',
            isKiss: true,
            love: { ylera: 16 },
            boyLove: { ylera: 16 },
            setRel: { ylera: 'big_crush' },
            setBoyRel: { ylera: 'big_crush' },
            endLines: [
              { speaker: null, mood: 'in_love', text: 'A swirl of pastel-pink Mist wraps around you both like cotton candy as Ylera beams ear-to-ear!' },
            ],
          },
        ],
      },
      {
        id: 'ylera_bakery',
        title: 'Secret after-hours dimpleberry raid with Ylera!',
        bg: 'assets/bg_bloom_tea.png',
        fx: 'sparkle',
        location: 'BLOOM BAKERY — CLOSING TIME',
        intro: [
          { speaker: 'ylera', mood: 'happy', text: 'Shhh! Two warm frosted dimpleberry muffins left—grab one and sit by the window with me!' },
          { speaker: null, mood: 'in_love', text: 'You’re both laughing with frosting on your fingers when Ylera suddenly leans in close, grinning warmly.' },
        ],
        choices: [
          {
            label: '♥ Wipe a speck of frosting off her cheek and kiss her softly',
            mood: 'in_love',
            isKiss: true,
            love: { ylera: 16 },
            boyLove: { ylera: 16 },
            setRel: { ylera: 'big_crush' },
            setBoyRel: { ylera: 'big_crush' },
            endLines: [
              { speaker: 'ylera', mood: 'in_love', text: 'Okay, officially sweeter than dimpleberry frosting!! Best secret raid ever!' },
            ],
          },
        ],
      },
    ],

    iezen: [
      {
        id: 'iezen_umbrella',
        title: 'Share Iezen’s umbrella in a sudden downpour',
        bg: 'assets/bg_bloom_plaza.png',
        fx: 'rain',
        location: 'LINNET WALKWAY — DOWNPOUR',
        intro: [
          { speaker: null, mood: 'surprised', text: 'A sudden cloudburst drenches the walkway—and before you’re soaked, Iezen steps right beside you and tilts her umbrella over your head.' },
          { speaker: 'iezen', mood: 'embarrassed', text: 'Don’t get the wrong idea, {caller}. I just didn’t want you catching a cold before Synergy Lab.' },
          { speaker: null, mood: 'in_love', text: 'Yet she steps even closer so your shoulders touch, and a tiny shimmering rainbow pops out right under the umbrella.' },
        ],
        choices: [
          {
            label: '♥ Smile softly: Your rainbow magic gives you away, Iezen.',
            mood: 'in_love',
            love: { iezen: 13 },
            boyLove: { iezen: 14 },
            setRel: { iezen: 'big_crush' },
            endLines: [
              { speaker: 'iezen', mood: 'in_love', text: 'Hmph… fine. Maybe I actually like walking with you, {caller}.' },
            ],
          },
          {
            label: '♥ Tilt her chin gently and kiss her under the umbrella',
            mood: 'in_love',
            isKiss: true,
            love: { iezen: 16 },
            boyLove: { iezen: 16 },
            setRel: { iezen: 'big_crush' },
            setBoyRel: { iezen: 'big_crush' },
            endLines: [
              { speaker: null, mood: 'in_love', text: 'The rain slows to a sparkling mist around you both as Iezen’s fierce smirk melts into a bright, breathless smile!' },
            ],
          },
        ],
      },
      {
        id: 'iezen_truce',
        title: 'Iezen challenges you to one last bet—with a romantic prize',
        bg: 'assets/bg_linnet_hallway.png',
        fx: 'sparkle',
        location: 'SYNERGY GYM — AFTER DRILLS',
        intro: [
          { speaker: 'iezen', mood: 'happy', text: 'Not bad today, {caller}. Tell you what—one last bet. If I win, you owe me a walk to the bakery. If you win…' },
          { speaker: 'iezen', mood: 'in_love', text: '…you can ask me for whatever you want.' },
        ],
        choices: [
          {
            label: '♥ Smile boldly: Either way, I get to spend time with you—deal!',
            mood: 'in_love',
            love: { iezen: 14 },
            boyLove: { iezen: 14 },
            setRel: { iezen: 'big_crush' },
            endLines: [
              { speaker: 'iezen', mood: 'in_love', text: 'Whoa—okay, smooth! You’re definitely keeping me on my toes, {caller}.' },
            ],
          },
          {
            label: '♥ Claim your prize early with a daring kiss!',
            mood: 'in_love',
            isKiss: true,
            love: { iezen: 16 },
            boyLove: { iezen: 16 },
            setRel: { iezen: 'big_crush' },
            setBoyRel: { iezen: 'big_crush' },
            endLines: [
              { speaker: null, mood: 'in_love', text: 'Iezen gasps in surprise, then laughs softly and catches your hand: Hey—cheater! …Do it again.' },
            ],
          },
        ],
      },
    ],
  };

  function fill(str, vars) {
    return String(str || '').replace(/\{(\w+)\}/g, (_, k) => (vars[k] !== undefined ? vars[k] : ''));
  }

  function getNextUnplayedScene(targetId, playedMap) {
    const list = SCENES[targetId];
    if (!list || !list.length) return null;
    const seen = playedMap || {};
    return list.find((s) => !seen[s.id]) || null;
  }

  function launchRomanceScene(targetId, sceneId) {
    if (!window.NatureGame || !window.STORY_CH1) return false;
    const list = SCENES[targetId] || [];
    const sc = list.find((s) => s.id === sceneId) || list[0];
    if (!sc) return false;

    const povId = window.NatureGame.getActivePovId ? window.NatureGame.getActivePovId() : 'lea';
    const povChar = window.CHARACTERS[povId] || window.CHARACTERS.lea;
    const targetChar = window.CHARACTERS[targetId];
    if (!targetChar) return false;

    const caller = povChar ? povChar.name.split(' ')[0] : 'Lea';
    const name = targetChar.name.split(' ')[0];
    const vars = { caller, name };

    // Save return node cleanly (never overwrite with another temporary scene!)
    const curId = window.NatureGame.getCurrentNodeId ? window.NatureGame.getCurrentNodeId() : 'start';
    if (curId && !curId.startsWith('crush_date_') && !curId.startsWith('rom_scene_')) {
      if (window.NatureGame.saveDateReturnNode) window.NatureGame.saveDateReturnNode(curId);
    }

    const stage = [
      { id: povId, x: 34, y: 2, scale: 0.94, pose: 'stand', z: 8 },
      { id: targetId, x: 67, y: 2, scale: 0.95, pose: 'stand', z: 7 },
    ];

    const pair = window.NatureGame.getPairInfo ? window.NatureGame.getPairInfo(povId, targetId) : null;
    const otherRel = (pair && pair.bToA && pair.bToA.rel) || 'acquaintance';
    const otherPts = (pair && pair.bToA && pair.bToA.score) || 0;
    const isDatingNow = window.NatureGame.isDatingTarget ? window.NatureGame.isDatingTarget(povId, targetId) : false;
    const likesBack = isDatingNow || otherRel === 'crush' || otherRel === 'big_crush' || otherRel === 'dating' || otherPts >= 32;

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

    const startId = `rom_scene_${sc.id}_start`;
    const choices = sc.choices.map((ch, idx) => {
      const endId = `rom_scene_${sc.id}_end_${idx}`;
      const kissRejected = Boolean(ch.isKiss && !likesBack);
      const kissCg = (!kissRejected && ch.isKiss) ? getPairKissScene(povId, targetId) : null;
      const endLines = kissRejected
        ? [
            { speaker: null, mood: 'embarrassed', text: `${name} freezes and gently steps back, totally caught off guard!` },
            { speaker: targetId, mood: 'embarrassed', text: `Whoa—${caller}, wait! I really like hanging out with you, I’m just… not ready for a kiss yet!` },
          ]
        : ch.endLines.map((l) => ({ ...l, text: fill(l.text, vars) }));
      window.STORY_CH1[endId] = {
        chapter: 6,
        pov: povId,
        noKissChoice: true,
        markKissTarget: (!kissRejected && ch.isKiss) ? targetId : undefined,
        bg: sc.bg,
        locationLabel: kissRejected ? `😅 AWKWARD MOMENT — ${sc.location}` : `♥ ${sc.location}`,
        fx: sc.fx,
        mood: kissRejected ? 'embarrassed' : (ch.mood || 'in_love'),
        sfx: kissRejected ? 'click' : (ch.isKiss ? 'fanfare' : 'chime'),
        stage,
        lines: endLines,
        choices: [
          { label: '▶ Back to Story', action: 'return_from_date' },
          { label: '♥ Open Relationships', action: 'open_love' },
        ],
      };
      // Scale points realistically — NEVER auto-jump straight to Big Crush!
      const gentleLove = kissRejected ? { [targetId]: -2 } : { [targetId]: ch.isKiss ? 9 : 6 };
      const gentleBoyLove = kissRejected ? { [targetId]: -4 } : { [targetId]: ch.isKiss ? 9 : 6 };
      return {
        label: fill(ch.label, vars),
        mood: kissRejected ? 'embarrassed' : (ch.mood || 'in_love'),
        minRomance: ch.minRomance,
        love: gentleLove,
        boyLove: gentleBoyLove,
        isKiss: Boolean(ch.isKiss && !kissRejected),
        markKissTarget: (ch.isKiss && !kissRejected) ? targetId : undefined,
        next: endId,
      };
    });

    // Always include a non-romantic friendly exit so Story Scenes never force romance!
    const friendEndId = `rom_scene_${sc.id}_end_friend`;
    window.STORY_CH1[friendEndId] = {
      chapter: 6,
      pov: povId,
      noKissChoice: true,
      bg: sc.bg,
      locationLabel: `${sc.location} — JUST FRIENDS`,
      fx: sc.fx,
      mood: 'happy',
      sfx: 'click',
      stage,
      lines: [
        { speaker: null, mood: 'happy', text: `You laugh it off and keep things light and friendly with ${name} before heading back together.` },
      ],
      choices: [
        { label: '▶ Back to Story', action: 'return_from_date' },
      ],
    };
    choices.push({
      label: `Keep it casual and friendly — laugh it off with ${name}`,
      mood: 'happy',
      love: { [targetId]: 2 },
      boyLove: { [targetId]: 2 },
      next: friendEndId,
    });

    window.STORY_CH1[startId] = {
      chapter: 6,
      pov: povId,
      noKissChoice: true,
      bg: sc.bg,
      locationLabel: `♥ SPECIAL MOMENT — ${sc.location}`,
      fx: sc.fx,
      mood: 'in_love',
      sfx: 'chime',
      stage,
      lines: sc.intro.map((l) => ({ ...l, text: fill(l.text, vars) })),
      choices,
    };

    window.NatureGame.goToNode(startId);
    return true;
  }

  window.RomanceScenes = {
    getNextUnplayedScene,
    launchRomanceScene,
  };
})();
