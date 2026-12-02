// Modular Romance Data: Boys' Thoughts of Lea & Ask-Out Dialogue
// Easy to customize whenever you want to plug in your own ask-out scenes!

window.ROMANCE_DATA = {
  // Starting affection strength (0-100) — realistic slow-burn when first meeting!
  startingBoyLove: {
    torrence: 3,
    birkz: 5,
  },

  // Starting relationship TYPE — everyone starts at 'acquaintance' (Just Met) realistically!
  startingLeaRel: {
    torrence: 'acquaintance',
    birkz: 'acquaintance',
  },
  startingBoyRel: {
    torrence: 'acquaintance',
    birkz: 'acquaintance',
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

  // Placeholder Ask-Out & Breakup dialogue (ready to be replaced with your custom dialogue later!)
  askOut: {
    torrence: {
      accept: 'Torrence’s eyes widen, and a huge grin spreads across his face as he rubs the back of his neck. “Are you serious? Yes! I’ve been wanting to ask you the exact same thing, Lea.”',
      thinkAboutIt: 'Torrence blinks, blushing faintly as a small smile tugs at his lips. “Whoa—you caught me off guard, Lea. Can I… think about it for a little bit? I don’t want to rush an answer.”',
      decline: 'Torrence looks flustered and gives a gentle, apologetic smile. “I really like hanging out with you, Lea… maybe let’s get to know each other a little better first?”',
      boyAsksLea: 'Torrence catches up to you in the hallway, looking unusually nervous for a superstar Wind Tidal. “Hey, Lea… I know this is sudden, but I really like you. Would you maybe want to go out with me?”',
      breakup: 'Torrence looks down, his wind energy going completely still. “Oh… I understand, Lea. Thanks for being honest with me.”',
    },
    birkz: {
      accept: 'Birkz actually floats two inches off the ground by accident, grinning from ear to ear. “YES! I mean—ahem—yes, Lea, I would love to go out with you!”',
      thinkAboutIt: 'Birkz scratches the back of his head, grinning shyly. “Whoa… give me a little time to think about it, okay, Lea? You totally surprised me—in a good way!”',
      decline: 'Birkz gives a shy, warm smile. “Whoa—you’re awesome, Lea, really. Can we get to know each other a little longer first?”',
      boyAsksLea: 'Birkz fidgets with a flower stem and looks up at you with sweet, hopeful eyes. “Hey, Lea… I’ve tried not to make it obvious, but I really like you. Will you go out with me?”',
      breakup: 'Birkz’s smile fades, though he tries to stay gentle. “That hurts a bit, Lea… I just hope we can still talk someday.”',
    },
    _default: {
      accept: 'He smiles warmly, looking thrilled. “Yes! I’d really love to go out with you, Lea.”',
      thinkAboutIt: 'He smiles warmly, looking a little surprised. “Can I think about it for a bit, Lea? I want to give you a real answer.”',
      decline: 'He gives a gentle, honest smile. “Let’s get to know each other a bit better first, okay?”',
      boyAsksLea: 'He stops beside you with a nervous smile. “Hey, Lea… I really like spending time with you. Would you want to go out with me?”',
      breakup: 'He nods quietly, looking disappointed. “I understand, Lea. Take care of yourself.”',
    },
  },
};
