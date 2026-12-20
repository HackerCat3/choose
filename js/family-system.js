// ============================================================================
// Nature: The Opal's Awakening — Family Hub, Mom & Dad Moments, Partner Dinner,
// Parent Disappointment, Breakup Explanation Talk & Enforceable Punishments!
// ============================================================================
(function () {
  function isTempNodeId(id) {
    return !id || /^(crush_date_|crush_interlude_|rom_scene_|dance_|walkin_|sw_walkin_|mend_|ex_apol_|momdad_|awk_|enemy_mean_|secret_dd_|rival_fight_|spont_boy_|boys_fight_|too_rom_|boy_date_ask_|dress_shop_|locker_snog_|fam_|pers_)/.test(id);
  }

  function saveReturnSafe() {
    if (!window.NatureGame) return;
    const existing = window.NatureGame.getSavedDateReturnNode ? window.NatureGame.getSavedDateReturnNode() : null;
    if (existing && !isTempNodeId(existing)) return;
    const curId = window.NatureGame.getCurrentNodeId ? window.NatureGame.getCurrentNodeId() : null;
    if (curId && !isTempNodeId(curId) && window.NatureGame.saveDateReturnNode) {
      window.NatureGame.saveDateReturnNode(curId);
    }
  }

  function getRomLvl() {
    return (window.NatureGame && window.NatureGame.getRomanceLevel) ? window.NatureGame.getRomanceLevel() : 6;
  }

  function ensureFamilyChar(id, name, img, pitch) {
    window.CHARACTERS = window.CHARACTERS || {};
    if (!window.CHARACTERS[id]) {
      window.CHARACTERS[id] = { id, name, bio: 'Family member.', img, pitch, category: 'family' };
    }
    return window.CHARACTERS[id];
  }

  function getParentsForPov(povId) {
    if (!povId || povId === 'lea') {
      return { momId: 'lezel', dadId: 'colper', momName: 'Lezel', dadName: 'Colper', homeBg: 'assets/bg_mansion_hall.png', homeLabel: 'TERSEN MANSION' };
    }
    if (povId === 'torrence' || povId === 'ylera') {
      ensureFamilyChar('ioe_dad', 'Mr. Ioe (Dad)', 'assets/colper.png', 320);
      return { momId: 'niesea', dadId: 'ioe_dad', momName: 'Niesea', dadName: 'Dad', homeBg: 'assets/bg_mist_snow_house.png', homeLabel: 'IOE MIST-AND-SNOW HOUSE' };
    }
    if (povId.startsWith('custom_')) {
      const mId = `cc_mom_${povId}`;
      const dId = `cc_dad_${povId}`;
      const mC = ensureFamilyChar(mId, 'Sera (Mom)', 'assets/niesea.png', 495);
      const dC = ensureFamilyChar(dId, 'Rowan (Dad)', 'assets/colper.png', 330);
      return {
        momId: mId,
        dadId: dId,
        momName: mC.name.split(' ')[0],
        dadName: dC.name.split(' ')[0],
        homeBg: 'assets/bg_normal_home.png',
        homeLabel: 'HOME KITCHEN',
      };
    }
    const famMap = {
      birkz: { m: 'Mrs. Boston', d: 'Mr. Boston', bg: 'assets/bg_normal_home.png', lbl: 'BOSTON HOUSE' },
      weliem: { m: 'Mrs. Hungha', d: 'Mr. Hungha', bg: 'assets/bg_normal_home.png', lbl: 'HUNGHA HOUSE' },
      iezen: { m: 'Lady Kushinatura', d: 'Lord Kushinatura', bg: 'assets/bg_mansion_hall.png', lbl: 'KUSHINATURA ESTATE' },
    };
    const f = famMap[povId] || { m: 'Mom', d: 'Dad', bg: 'assets/bg_normal_home.png', lbl: 'HOME' };
    const mId = `fam_mom_${povId}`;
    const dId = `fam_dad_${povId}`;
    ensureFamilyChar(mId, f.m, 'assets/niesea.png', 490);
    ensureFamilyChar(dId, f.d, 'assets/colper.png', 325);
    return { momId: mId, dadId: dId, momName: f.m, dadName: f.d, homeBg: f.bg, homeLabel: f.lbl };
  }

  function getActivePartnerOrCrush(povId) {
    const datingId = (window.NatureGame && window.NatureGame.getDatingTarget) ? window.NatureGame.getDatingTarget(povId) : null;
    if (datingId && window.CHARACTERS[datingId]) {
      return { id: datingId, name: window.CHARACTERS[datingId].name.split(' ')[0], isDating: true };
    }
    const eligible = (window.NatureGame && window.NatureGame.getEligibleCrushIds)
      ? window.NatureGame.getEligibleCrushIds(povId)
      : (() => {
          const povChar = window.CHARACTERS && window.CHARACTERS[povId];
          const isBoy = ['torrence', 'birkz', 'weliem', 'kaelen', 'dorian'].includes(povId) || (povChar && povChar.gender === 'boy');
          return (isBoy ? ['lea', 'ylera', 'iezen'] : ['torrence', 'birkz', 'weliem', 'kaelen', 'dorian'])
            .filter((id) => id !== povId && !((povId === 'torrence' && id === 'ylera') || (povId === 'ylera' && id === 'torrence')) && window.CHARACTERS[id]);
        })();
    const pick = eligible[0] || (povId === 'ylera' ? 'birkz' : (povId === 'torrence' ? 'lea' : 'birkz'));
    return { id: pick, name: (window.CHARACTERS[pick] && window.CHARACTERS[pick].name.split(' ')[0]) || 'Birkz', isDating: false };
  }

  function getPartnerPronoun(partnerId) {
    const c = window.CHARACTERS && window.CHARACTERS[partnerId];
    const isGirl = ['lea', 'ylera', 'iezen', 'marza', 'lezel', 'niesea'].includes(partnerId) || (c && c.gender === 'girl');
    return isGirl
      ? { sub: 'she', obj: 'her', pos: 'her', title: 'girlfriend' }
      : { sub: 'he', obj: 'him', pos: 'his', title: 'boyfriend' };
  }

  // ==========================================================================
  // 1) MOM-MOMENTS (Crush Stories, Relationship Advice & Late-Night Tea!)
  // ==========================================================================
  function launchMomMoment(variantKey) {
    if (!window.NatureGame || !window.STORY_CH1) return false;
    const povId = window.NatureGame.getActivePovId ? window.NatureGame.getActivePovId() : 'lea';
    const povChar = window.CHARACTERS[povId] || window.CHARACTERS.lea;
    const caller = povChar ? povChar.name.split(' ')[0] : 'Lea';
    const fam = getParentsForPov(povId);
    const partner = getActivePartnerOrCrush(povId);
    const pr = getPartnerPronoun(partner.id);
    const romLvl = getRomLvl();
    saveReturnSafe();

    const stage = [
      { id: fam.momId, x: 30, y: 2, scale: 0.93, pose: 'stand', z: 7 },
      { id: povId, x: 70, y: 2, scale: 0.93, pose: 'stand', z: 8 },
    ];

    const pick = variantKey || (romLvl > 0 && partner.isDating ? 'crush_story' : (Math.random() < 0.55 ? 'crush_story' : 'late_tea'));

    if (pick === 'crush_story' && romLvl > 0) {
      const statusLine = partner.isDating
        ? `“Okay, ${caller}—pour yourself some dimpleberry tea and tell Mom EVERYTHING! You and ${partner.name} are officially ${pr.title === 'girlfriend' ? 'girlfriends/dating' : 'dating'}?! How did ${pr.sub} ask you out, and does ${pr.sub} treat you right?”`
        : `“Wait a second, ${caller}—I saw that huge grin when your Crystal Bird chimed! Come sit with Mom and tell me EVERYTHING about ${partner.name}! Do you two like each other?”`;

      window.STORY_CH1.fam_mom_crush_end_honest = {
        chapter: 6, pov: povId, noKissChoice: true, bg: fam.homeBg,
        locationLabel: `☕ MOM MOMENT — ${fam.momName.toUpperCase()}’S CRUSH STORY`,
        fx: 'sparkle', mood: 'happy', stage,
        lines: [
          { speaker: fam.momId, mood: 'happy', text: `“Aww, ${caller}… hearing you talk like that makes my heart so full! Just remember to stay true to yourself—and invite ${partner.name} over for dinner soon so your dad and I can meet ${pr.obj} properly!”` },
          { speaker: povId, mood: 'happy', text: `“Thanks, Mom! I promise I’ll tell ${partner.name} to bring ${pr.pos} best manners!”` },
        ],
        choices: [
          { label: `🍽️ Invite ${partner.name} Over for Dinner Right Now!`, major: true, action: 'fam_launch_dinner' },
          { label: '▶ Return to Story', action: 'return_from_date' },
        ],
      };

      window.STORY_CH1.fam_mom_crush_end_lie = {
        chapter: 6, pov: povId, noKissChoice: true, bg: fam.homeBg,
        locationLabel: `⚠️ MOM MOMENT — CAUGHT LYING TO ${fam.momName.toUpperCase()}!`,
        fx: 'rain', mood: 'nervous', stage,
        lines: [
          { speaker: fam.momId, mood: 'sad', text: `“${caller}… stop. Your Crystal Bird screen is literally still glowing with ${partner.name}’s heart message right beside your teacup. Why would you look me in the eye and lie about it?”` },
          { speaker: fam.momId, mood: 'angry', text: `“I’m not mad that you like someone—I’m really disappointed that you lied to me. Hand over your Crystal Bird for a bit so you can think about honesty.”` },
        ],
        choices: [{ label: '▶ Return to Story (📵 Crystal Bird Confiscated!)', action: 'return_from_date' }],
      };

      window.STORY_CH1.fam_mom_crush_end_toobold = {
        chapter: 6, pov: povId, noKissChoice: true, bg: fam.homeBg,
        locationLabel: `😳 MOM MOMENT — WAY TOO BOLD FOR MOM!`,
        fx: 'mist', mood: 'embarrassed', stage,
        lines: [
          { speaker: fam.momId, mood: 'surprised', text: `“EXCUSE ME?! ${caller}, you’re thirteen!! Sneaking off to make out behind the Linnet lockers is WAY too far—I thought I raised you with better judgment!”` },
          { speaker: fam.momId, mood: 'angry', text: `“Your dad and I are setting a strict curfew right now. Don’t push our trust again.”` },
        ],
        choices: [{ label: '▶ Return to Story (⏰ Strict Curfew Enforced!)', action: 'return_from_date' }],
      };

      window.STORY_CH1.fam_mom_crush_start = {
        chapter: 6, pov: povId, noKissChoice: true, bg: fam.homeBg,
        locationLabel: `☕ MOM MOMENT — ${fam.momName.toUpperCase()}’S CRUSH TALK`,
        fx: 'sunlight', sfx: 'chime', mood: 'happy', stage,
        lines: [
          { speaker: null, mood: 'happy', text: `After school, ${fam.momName} sets two steaming mugs of dimpleberry tea on the table and pulls out a chair for you.` },
          { speaker: fam.momId, mood: 'happy', text: statusLine },
          { speaker: fam.momId, mood: 'happy', text: `“You know you can always tell me the truth, sweetheart. So—what’s the real story?”` },
        ],
        choices: [
          {
            label: `Tell Mom the whole sweet story honestly: “${partner.name} is actually really kind—I’d love to invite ${pr.obj} to dinner!”`,
            major: true, mood: 'happy', confidence: 6,
            love: { [fam.momId]: 10, [partner.id]: 5 },
            familyTrust: 12,
            next: 'fam_mom_crush_end_honest',
          },
          {
            label: `Ask Mom for advice: “Honestly, Mom, I’m nervous—how should I act around ${partner.name} when ${pr.sub} comes over?”`,
            mood: 'happy', confidence: 5,
            love: { [fam.momId]: 9 },
            familyTrust: 10,
            next: 'fam_mom_crush_end_honest',
          },
          {
            label: `🤥 Lie straight to Mom: “What?! I don’t even know ${partner.name}, we’re just study partners!”`,
            mood: 'nervous', confidence: -4,
            love: { [fam.momId]: -10 },
            familyTrust: -24,
            enforcePunishment: { type: 'birdConfiscated', turns: 2 },
            next: 'fam_mom_crush_end_lie',
          },
          {
            label: `🔥 Overshare way too boldly: “Relax Mom, we already sneak off to kiss by the lockers between classes!”`,
            minRomance: 6,
            mood: 'embarrassed', confidence: -4,
            love: { [fam.momId]: -12 },
            familyTrust: -22,
            enforcePunishment: { type: 'curfew', turns: 2 },
            next: 'fam_mom_crush_end_toobold',
          },
        ],
      };
      window.NatureGame.goToNode('fam_mom_crush_start');
      return true;
    }

    // Platonic / Late-Night Kitchen Tea with Mom (works at Romance 0 too!)
    window.STORY_CH1.fam_mom_tea_end_warm = {
      chapter: 6, pov: povId, noKissChoice: true, bg: fam.homeBg,
      locationLabel: `☕ MOM MOMENT — ${fam.momName.toUpperCase()}’S ADVICE`,
      fx: 'sparkle', mood: 'happy', stage,
      lines: [
        { speaker: fam.momId, mood: 'happy', text: `“I’m so proud of the person you’re becoming, ${caller}. Whenever Linnet gets overwhelming, this kitchen table is always your safe spot.”` },
      ],
      choices: [{ label: '▶ Return to Story', action: 'return_from_date' }],
    };

    window.STORY_CH1.fam_mom_tea_end_lie = {
      chapter: 6, pov: povId, noKissChoice: true, bg: fam.homeBg,
      locationLabel: `⚠️ MOM MOMENT — ${fam.momName.toUpperCase()} IS DISAPPOINTED`,
      fx: 'rain', mood: 'sad', stage,
      lines: [
        { speaker: fam.momId, mood: 'sad', text: `“${caller}, your boots are literally covered in purple-woods mud from sneaking out past curfew. Lying to me hurts way more than breaking a rule—you’re grounded until you earn my trust back.”` },
      ],
      choices: [{ label: '▶ Return to Story (🏠 Grounded!)', action: 'return_from_date' }],
    };

    window.STORY_CH1.fam_mom_tea_start = {
      chapter: 6, pov: povId, noKissChoice: true, bg: fam.homeBg,
      locationLabel: `☕ MOM MOMENT — LATE-NIGHT TEA WITH ${fam.momName.toUpperCase()}`,
      fx: 'sunlight', sfx: 'chime', mood: 'relaxed', stage,
      lines: [
        { speaker: null, mood: 'relaxed', text: `Late at night, ${fam.momName} finds you in the kitchen and pours you a cup of warm honey-mint tea.` },
        { speaker: fam.momId, mood: 'happy', text: `“Hey, ${caller}—you’ve been running nonstop between classes and your friends all week. Be honest with Mom: have you been sneaking out near the woods border after dark?”` },
      ],
      choices: [
        {
          label: `Be completely honest: “Yes, Mom—my friends and I found clues near the woods, and I promise I won’t go alone.”`,
          major: true, mood: 'happy', confidence: 6,
          love: { [fam.momId]: 10 },
          familyTrust: 14,
          next: 'fam_mom_tea_end_warm',
        },
        {
          label: `🤥 Lie smoothly: “Me? Sneaking out? No way, I’ve been in my room studying the entire time!”`,
          mood: 'nervous', confidence: -5,
          love: { [fam.momId]: -12 },
          familyTrust: -26,
          enforcePunishment: { type: 'grounded', turns: 2 },
          next: 'fam_mom_tea_end_lie',
        },
      ],
    };
    window.NatureGame.goToNode('fam_mom_tea_start');
    return true;
  }

  // ==========================================================================
  // 2) DAD-MOMENTS (Overprotective Talk, Curfew Check & Trust Test!)
  // ==========================================================================
  function launchDadMoment() {
    if (!window.NatureGame || !window.STORY_CH1) return false;
    const povId = window.NatureGame.getActivePovId ? window.NatureGame.getActivePovId() : 'lea';
    const povChar = window.CHARACTERS[povId] || window.CHARACTERS.lea;
    const caller = povChar ? povChar.name.split(' ')[0] : 'Lea';
    const fam = getParentsForPov(povId);
    const partner = getActivePartnerOrCrush(povId);
    const pr = getPartnerPronoun(partner.id);
    const romLvl = getRomLvl();
    saveReturnSafe();

    const stage = [
      { id: fam.dadId, x: 30, y: 2, scale: 0.94, pose: 'stand', z: 7 },
      { id: povId, x: 70, y: 2, scale: 0.93, pose: 'stand', z: 8 },
    ];

    window.STORY_CH1.fam_dad_end_proud = {
      chapter: 6, pov: povId, noKissChoice: true, bg: fam.homeBg,
      locationLabel: `🛡️ DAD MOMENT — ${fam.dadName.toUpperCase()} IS PROUD OF YOU!`,
      fx: 'sparkle', mood: 'happy', stage,
      lines: [
        { speaker: fam.dadId, mood: 'happy', text: `“Haha—alright, alright, you win, kiddo! I love seeing you stand up for yourself with respect. Tell ${partner.name} I’m saving the big slice of pie for ${pr.obj} next time!”` },
      ],
      choices: [{ label: '▶ Return to Story', action: 'return_from_date' }],
    };

    window.STORY_CH1.fam_dad_end_disappointed = {
      chapter: 6, pov: povId, noKissChoice: true, bg: fam.homeBg,
      locationLabel: `⚠️ DAD MOMENT — ${fam.dadName.toUpperCase()} ENFORCES A PUNISHMENT`,
      fx: 'rain', mood: 'sad', stage,
      lines: [
        { speaker: fam.dadId, mood: 'angry', text: `“Don’t lie to your father, ${caller}. I expected way more honesty from you. Until you show me I can trust your word again, you’re grounded AND your Crystal Bird stays on the kitchen counter!”` },
      ],
      choices: [{ label: '▶ Return to Story (🏠 Grounded + 📵 Bird Confiscated)', action: 'return_from_date' }],
    };

    const dadIntro = romLvl > 0
      ? `“Hold on a second, ${caller}. Your mom told me all about ${partner.name}—and I want the straight scoop. Are you two actually following house rules, or are you sneaking off behind our backs?”`
      : `“Hold on a second, ${caller}. You came home thirty minutes past curfew tonight—tell your dad the truth about where you and your friends were.”`;

    window.STORY_CH1.fam_dad_start = {
      chapter: 6, pov: povId, noKissChoice: true, bg: fam.homeBg,
      locationLabel: `🛡️ DAD MOMENT — ${fam.dadName.toUpperCase()}’S TRUST TALK`,
      fx: 'sunlight', sfx: 'chime', mood: 'nervous', stage,
      lines: [
        { speaker: null, mood: 'nervous', text: `${fam.dadName} leans against the hall archway with his classic stern dad-stare, arms crossed.` },
        { speaker: fam.dadId, mood: 'nervous', text: dadIntro },
      ],
      choices: [
        {
          label: `Be completely honest and respectful: “I won’t lie to you, Dad—here’s exactly what happened, and I promise to respect your rules.”`,
          major: true, mood: 'happy', confidence: 7,
          love: { [fam.dadId]: 10 },
          familyTrust: 14,
          next: 'fam_dad_end_proud',
        },
        {
          label: `Hug Dad and lighten the mood: “You’re the best dad in Nature—come on, drop the scary dad-stare!”`,
          mood: 'happy', confidence: 6,
          love: { [fam.dadId]: 9 },
          familyTrust: 10,
          next: 'fam_dad_end_proud',
        },
        {
          label: `🤥 Make up a blatant lie: “I was at the Linnet library studying with Professor Rockus—totally innocent!”`,
          mood: 'nervous', confidence: -6,
          love: { [fam.dadId]: -14 },
          familyTrust: -28,
          enforcePunishment: { type: 'both', turns: 2 },
          next: 'fam_dad_end_disappointed',
        },
      ],
    };
    window.NatureGame.goToNode('fam_dad_start');
    return true;
  }

  // ==========================================================================
  // 3) 🍽️ INVITE BOYFRIEND / GIRLFRIEND OVER FOR DINNER! (Multi-Stage!)
  // ==========================================================================
  function launchPartnerDinner(explicitPartnerId) {
    if (!window.NatureGame || !window.STORY_CH1) return false;
    const povId = window.NatureGame.getActivePovId ? window.NatureGame.getActivePovId() : 'lea';
    const povChar = window.CHARACTERS[povId] || window.CHARACTERS.lea;
    const caller = povChar ? povChar.name.split(' ')[0] : 'Lea';
    const fam = getParentsForPov(povId);
    const partner = (explicitPartnerId && window.CHARACTERS[explicitPartnerId])
      ? { id: explicitPartnerId, name: window.CHARACTERS[explicitPartnerId].name.split(' ')[0], isDating: window.NatureGame.getDatingTarget && window.NatureGame.getDatingTarget(povId) === explicitPartnerId }
      : getActivePartnerOrCrush(povId);
    const pr = getPartnerPronoun(partner.id);
    const romLvl = getRomLvl();
    saveReturnSafe();

    const stagePrep = [
      { id: fam.momId, x: 22, y: 2, scale: 0.91, pose: 'stand', z: 6 },
      { id: povId, x: 50, y: 2, scale: 0.93, pose: 'stand', z: 8 },
      { id: fam.dadId, x: 78, y: 2, scale: 0.92, pose: 'stand', z: 6 },
    ];
    const stageDinner = [
      { id: fam.momId, x: 16, y: 2, scale: 0.89, pose: 'stand', z: 6 },
      { id: povId, x: 40, y: 2, scale: 0.92, pose: 'stand', z: 8 },
      { id: partner.id, x: 62, y: 2, scale: 0.93, pose: 'stand', z: 7 },
      { id: fam.dadId, x: 85, y: 2, scale: 0.90, pose: 'stand', z: 6 },
    ];

    // Outcomes
    window.STORY_CH1.fam_dinner_approved = {
      chapter: 6, pov: povId, noKissChoice: true, bg: fam.homeBg,
      locationLabel: `🍽️ FAMILY DINNER — MOM & DAD LOVE ${partner.name.toUpperCase()}!`,
      fx: 'sparkle', sfx: 'fanfare', mood: 'happy', stage: stageDinner,
      lines: [
        { speaker: fam.momId, mood: 'happy', text: `“Oh, ${partner.name}, you are an absolute sweetheart! Thank you for helping clear the dimpleberry pie plates—you’re welcome at our table anytime!”` },
        { speaker: fam.dadId, mood: 'happy', text: `“Alright, ${partner.name}—you passed the dad test. Good manners, honest answers. Take good care of ${caller}.”` },
        { speaker: partner.id, mood: 'happy', text: `“Haha, phew!! Your parents are awesome, ${caller}—best dinner ever!”` },
      ],
      choices: [{ label: '▶ Return to Story (+15 Parent Trust!)', action: 'return_from_date' }],
    };

    window.STORY_CH1.fam_dinner_disaster = {
      chapter: 6, pov: povId, noKissChoice: true, bg: fam.homeBg,
      locationLabel: `🚨 FAMILY DINNER — PARENTS VERY DISAPPOINTED!`,
      fx: 'rain', sfx: 'rumble', mood: 'sad', stage: stagePrep,
      lines: [
        { speaker: null, mood: 'sad', text: `The second ${partner.name} leaves awkwardly out the front door, the room goes ice-cold. Both ${fam.momName} and ${fam.dadName} look deeply disappointed.` },
        { speaker: fam.dadId, mood: 'angry', text: `“${caller}… what on earth was that?! Between ignoring our house rules and acting completely disrespectful right at the dinner table, you broke our trust tonight.”` },
        { speaker: fam.momId, mood: 'sad', text: partner.isDating
          ? `“Sweetheart, we love you, which is why we have to be firm. You’re grounded—and honestly, we’re asking you to break up with ${partner.name} until you can prove you’re mature enough to be honest with us.”`
          : `“Sweetheart, we’re really disappointed. You’re grounded and your Crystal Bird is confiscated until you apologize and earn our trust back.”` },
      ],
      choices: partner.isDating ? [
        {
          label: `💔 Agree respectfully: “I’m sorry, Mom and Dad… I’ll talk to ${partner.name} and end things the right way.”`,
          major: true, mood: 'sad', familyTrust: 8,
          action: 'fam_start_parent_breakup',
          targetId: partner.id,
        },
        {
          label: `🙏 Beg for one more chance: “Please don’t make me break up with ${partner.name}! Ground me for extra days and take my Bird—I’ll prove I can do better!”`,
          major: true, mood: 'nervous', familyTrust: -4,
          enforcePunishment: { type: 'both', turns: 3 },
          next: 'fam_dinner_probation',
        },
        {
          label: `😠 Defy them angrily: “You can’t tell me who to date!! I’m NOT breaking up with ${partner.name}!”`,
          mood: 'angry', familyTrust: -20,
          enforcePunishment: { type: 'all', turns: 3 },
          next: 'fam_dinner_defied',
        },
      ] : [
        { label: '😔 Accept the punishment and promise to do better', mood: 'sad', familyTrust: 6, action: 'return_from_date' },
      ],
    };

    window.STORY_CH1.fam_dinner_probation = {
      chapter: 6, pov: povId, noKissChoice: true, bg: fam.homeBg,
      locationLabel: '🏠 PARENTS’ VERDICT — STRICT PROBATION',
      fx: 'rain', mood: 'nervous', stage: stagePrep,
      lines: [
        { speaker: fam.momId, mood: 'sad', text: `“Alright… one last chance, ${caller}. You’re grounded from dates AND we’re holding your Crystal Bird until you earn our trust back in the Family Hub.”` },
      ],
      choices: [{ label: '▶ Return to Story (🏠 Grounded + 📵 Bird Confiscated)', action: 'return_from_date' }],
    };

    window.STORY_CH1.fam_dinner_defied = {
      chapter: 6, pov: povId, noKissChoice: true, bg: fam.homeBg,
      locationLabel: '🚨 MAXIMUM PUNISHMENT ENFORCED!',
      fx: 'rain', mood: 'angry', stage: stagePrep,
      lines: [
        { speaker: fam.dadId, mood: 'angry', text: `“That’s it, ${caller}—strict curfew, grounded from ALL hangouts, and hand over your Crystal Bird RIGHT NOW. We’ll talk again when you’re ready to apologize!”` },
      ],
      choices: [{ label: '▶ Return to Story (🚨 All Punishments Active)', action: 'return_from_date' }],
    };

    // Stage 2: Dinner Table ("How to Act")
    window.STORY_CH1.fam_dinner_table = {
      chapter: 6, pov: povId, noKissChoice: true, bg: fam.homeBg,
      locationLabel: `🍽️ DINNER TABLE — HOW DO YOU ACT WITH ${partner.name.toUpperCase()}?`,
      fx: 'sunlight', mood: 'nervous', stage: stageDinner,
      lines: [
        { speaker: null, mood: 'happy', text: `Dinner is served—steaming dimpleberry pie and warm bread! ${partner.name} sits right beside you across from ${fam.momName} and ${fam.dadName}.` },
        { speaker: fam.dadId, mood: 'nervous', text: `“So, ${partner.name}—how are your grades at Linnet? And where exactly were you two yesterday afternoon when ${caller} got home late?”` },
        { speaker: partner.id, mood: 'nervous', text: `*(Whispering sideways to you)* “Uh… ${caller}, how should we handle this?!”` },
      ],
      choices: [
        {
          label: `✨ Act polite, warm & honest: “We lost track of time studying by the fountain, Dad—and ${partner.name} walked me safely to the Mist-gate!”`,
          major: true, mood: 'happy', confidence: 8,
          love: { [fam.momId]: 10, [fam.dadId]: 10, [partner.id]: 10 },
          boyLove: { [partner.id]: 10 },
          familyTrust: 15,
          next: 'fam_dinner_approved',
        },
        {
          label: `😊 Keep it sweet & respectful: Have ${partner.name} compliment Mom’s dimpleberry pie and share funny Synergy Gym stories`,
          mood: 'happy', confidence: 6,
          love: { [fam.momId]: 9, [fam.dadId]: 7, [partner.id]: 8 },
          boyLove: { [partner.id]: 8 },
          familyTrust: 10,
          next: 'fam_dinner_approved',
        },
        {
          label: `🔥 Act WAY too romantic right at the table: Pull ${partner.name} into a bold kiss across the pie and whisper “Let’s ditch dinner and sneak upstairs!”`,
          minRomance: 5,
          major: true, mood: 'embarrassed', confidence: -5,
          love: { [fam.momId]: -15, [fam.dadId]: -18, [partner.id]: 4 },
          familyTrust: -32,
          enforcePunishment: { type: 'grounded', turns: 3 },
          next: 'fam_dinner_disaster',
        },
        {
          label: `🤥 Lie blatantly to Mom & Dad: “Yesterday?! We weren’t even together—I was at Professor Sympor’s extra credit lab!”`,
          major: true, mood: 'nervous', confidence: -6,
          love: { [fam.momId]: -16, [fam.dadId]: -16, [partner.id]: -4 },
          familyTrust: -34,
          enforcePunishment: { type: 'birdConfiscated', turns: 3 },
          next: 'fam_dinner_disaster',
        },
      ],
    };

    // Stage 1: Before Dinner House Rules
    window.STORY_CH1.fam_dinner_start = {
      chapter: 6, pov: povId, noKissChoice: true, bg: fam.homeBg,
      locationLabel: `🍽️ INVITING ${partner.name.toUpperCase()} OVER FOR DINNER!`,
      fx: 'sunlight', sfx: 'chime', mood: 'happy', stage: stagePrep,
      lines: [
        { speaker: null, mood: 'happy', text: `${partner.name} is arriving for dinner in ten minutes! ${fam.momName} is setting out dimpleberry pie while ${fam.dadName} lays down the ground rules.` },
        { speaker: fam.momId, mood: 'happy', text: `“Remember, ${caller}—be polite at the table, answer honestly, and keep things respectful while ${partner.name} is here, okay?”` },
        { speaker: fam.dadId, mood: 'nervous', text: `“No sneaking upstairs, no lying, and no wild romance right over my mashed potatoes. Understood?”` },
      ],
      choices: [
        { label: `“Got it, Mom and Dad! You’re going to love ${partner.name}!”`, mood: 'happy', familyTrust: 5, next: 'fam_dinner_table' },
        { label: `“Relax, Dad—stop acting like it’s a royal interrogation!”`, mood: 'embarrassed', next: 'fam_dinner_table' },
      ],
    };

    window.NatureGame.goToNode('fam_dinner_start');
    return true;
  }

  // ==========================================================================
  // 4) 💔 PARENT-REQUESTED BREAKUP TALK — SAY THE RIGHT THINGS SO THEY UNDERSTAND!
  // ==========================================================================
  function launchParentBreakupTalk(partnerId) {
    if (!window.NatureGame || !window.STORY_CH1 || !window.CHARACTERS[partnerId]) return false;
    const povId = window.NatureGame.getActivePovId ? window.NatureGame.getActivePovId() : 'lea';
    const povChar = window.CHARACTERS[povId] || window.CHARACTERS.lea;
    const caller = povChar ? povChar.name.split(' ')[0] : 'Lea';
    const pName = window.CHARACTERS[partnerId].name.split(' ')[0];
    saveReturnSafe();

    const stage = [
      { id: povId, x: 34, y: 2, scale: 0.93, pose: 'stand', z: 8 },
      { id: partnerId, x: 68, y: 2, scale: 0.94, pose: 'stand', z: 7 },
    ];

    window.STORY_CH1.fam_breakup_understood = {
      chapter: 6, pov: povId, noKissChoice: true, bg: 'assets/bg_bloom_plaza.png',
      locationLabel: `💛 ${pName.toUpperCase()} UNDERSTANDS — RESPECTFUL PAUSE`,
      fx: 'sparkle', sfx: 'chime', mood: 'sad', stage,
      lines: [
        { speaker: partnerId, mood: 'sad', text: `“${caller}… thank you for being completely honest with me instead of making up excuses or blaming me. It hurts, yeah—but I really respect how much you care about your parents’ trust.”` },
        { speaker: partnerId, mood: 'happy', text: `“Go earn their trust back the right way. We’ll stay close friends—and whenever your parents are ready, I’ll still be right here.”` },
      ],
      choices: [{ label: '▶ Return to Story (🤝 Stayed Close Friends +15 Parent Trust!)', action: 'return_from_date' }],
    };

    window.STORY_CH1.fam_breakup_hurt = {
      chapter: 6, pov: povId, noKissChoice: true, bg: 'assets/bg_bloom_plaza.png',
      locationLabel: `💔 ${pName.toUpperCase()} IS HEARTBROKEN & HURT!`,
      fx: 'rain', sfx: 'rumble', mood: 'angry', stage,
      lines: [
        { speaker: partnerId, mood: 'angry', text: `“Wow… you’re really going to throw me under the bus and end things like THAT, ${caller}?! Fine—if I’m such a problem, I’ll stay out of your way!”` },
        { speaker: null, mood: 'sad', text: `${pName} turns and walks away fast into the rain, deeply hurt by how you handled the breakup.` },
      ],
      choices: [{ label: '▶ Return to Story (💔 Partner Hurt — Wary)', action: 'return_from_date' }],
    };

    // Step 2: Explaining Why
    window.STORY_CH1.fam_breakup_step2 = {
      chapter: 6, pov: povId, noKissChoice: true, bg: 'assets/bg_bloom_plaza.png',
      locationLabel: `💔 EXPLAINING TO ${pName.toUpperCase()} — CHOOSE CAREFULLY!`,
      fx: 'rain', mood: 'sad', stage,
      lines: [
        { speaker: partnerId, mood: 'sad', text: `“Wait… so your parents really asked us to stop dating? ${caller}, look at me—do you even still care about me, or are you just done with me?”` },
      ],
      choices: [
        {
          label: `💛 Say the right thing with full honesty: “Of course I still care about you, ${pName}! I’m doing this because I broke my parents’ trust and I want to fix it properly—please understand.”`,
          major: true, mood: 'sad',
          action: 'fam_resolve_parent_breakup',
          targetId: partnerId,
          understood: true,
        },
        {
          label: `😠 Snap defensively: “Stop making me feel guilty, ${pName}! Just accept it and move on!”`,
          mood: 'angry',
          action: 'fam_resolve_parent_breakup',
          targetId: partnerId,
          understood: false,
        },
      ],
    };

    // Step 1: Opening the Breakup Talk
    window.STORY_CH1.fam_breakup_start = {
      chapter: 6, pov: povId, noKissChoice: true, bg: 'assets/bg_bloom_plaza.png',
      locationLabel: `💔 TALKING TO ${pName.toUpperCase()} AFTER DINNER`,
      fx: 'rain', mood: 'sad', stage,
      lines: [
        { speaker: null, mood: 'sad', text: `The next afternoon by Bloom Fountain, you meet ${pName} to explain what your parents asked—you need to say the right things so they truly understand.` },
        { speaker: partnerId, mood: 'nervous', text: `“Hey, ${caller}… you looked super serious on the Crystal Bird. Did your parents say something after dinner?”` },
      ],
      choices: [
        {
          label: `💛 Own up gently: “${pName}, please listen—I messed up with my parents’ trust, and they asked us to pause dating. None of this is your fault.”`,
          major: true, mood: 'sad',
          setFlags: { fam_breakup_gentle_open: true },
          next: 'fam_breakup_step2',
        },
        {
          label: `😠 Blame them: “My parents are furious because of how dinner went—we have to break up!”`,
          mood: 'angry',
          action: 'fam_resolve_parent_breakup',
          targetId: partnerId,
          understood: false,
        },
      ],
    };

    window.NatureGame.goToNode('fam_breakup_start');
    return true;
  }

  // ==========================================================================
  // 5) 🤝 APOLOGIZE & EARN PARENTS’ TRUST BACK (Lifts Punishments!)
  // ==========================================================================
  function launchParentRedemption() {
    if (!window.NatureGame || !window.STORY_CH1) return false;
    const povId = window.NatureGame.getActivePovId ? window.NatureGame.getActivePovId() : 'lea';
    const povChar = window.CHARACTERS[povId] || window.CHARACTERS.lea;
    const caller = povChar ? povChar.name.split(' ')[0] : 'Lea';
    const fam = getParentsForPov(povId);
    saveReturnSafe();

    const stage = [
      { id: fam.momId, x: 22, y: 2, scale: 0.92, pose: 'stand', z: 6 },
      { id: povId, x: 50, y: 2, scale: 0.93, pose: 'stand', z: 8 },
      { id: fam.dadId, x: 78, y: 2, scale: 0.93, pose: 'stand', z: 6 },
    ];

    window.STORY_CH1.fam_redeem_forgiven = {
      chapter: 6, pov: povId, noKissChoice: true, bg: fam.homeBg,
      locationLabel: '🌟 PARENTS FORGIVE YOU — PUNISHMENTS LIFTED!',
      fx: 'sparkle', sfx: 'fanfare', mood: 'happy', stage,
      lines: [
        { speaker: fam.momId, mood: 'happy', text: `“Thank you for owning up without excuses, ${caller}. We see how hard you’re trying—your punishments are lifted, and here’s your Crystal Bird back.”` },
        { speaker: fam.dadId, mood: 'happy', text: `“Bring it in for a family hug, kiddo. Honesty always wins in this house.”` },
      ],
      choices: [{ label: '▶ Return to Story (✅ All Punishments Cleared!)', action: 'return_from_date' }],
    };

    window.STORY_CH1.fam_redeem_worse = {
      chapter: 6, pov: povId, noKissChoice: true, bg: fam.homeBg,
      locationLabel: '⚠️ EXCUSES MADE IT WORSE!',
      fx: 'rain', mood: 'sad', stage,
      lines: [
        { speaker: fam.dadId, mood: 'angry', text: `“Come on, ${caller}—making excuses isn’t an apology. Your punishment stays on until you’re ready to be genuinely honest.”` },
      ],
      choices: [{ label: '▶ Return to Story', action: 'return_from_date' }],
    };

    window.STORY_CH1.fam_redeem_start = {
      chapter: 6, pov: povId, noKissChoice: true, bg: fam.homeBg,
      locationLabel: `🤝 EARNING ${fam.momName.toUpperCase()} & ${fam.dadName.toUpperCase()}’S TRUST BACK`,
      fx: 'sunlight', mood: 'nervous', stage,
      lines: [
        { speaker: null, mood: 'nervous', text: `After finishing your chores around the house, you sit down with ${fam.momName} and ${fam.dadName} to talk things through.` },
        { speaker: fam.momId, mood: 'nervous', text: `“We noticed you cleaned the entire kitchen without being asked, ${caller}. What did you want to say?”` },
      ],
      choices: [
        {
          label: `💛 Give a sincere apology: “I’m truly sorry for breaking your trust and not being honest. I respect you both and I’ll do better.”`,
          major: true, mood: 'happy', confidence: 6,
          familyTrust: 24,
          clearPunishments: true,
          next: 'fam_redeem_forgiven',
        },
        {
          label: `😒 Make excuses: “I mean, you guys kind of overreacted anyway—can I just have my Bird back?”`,
          mood: 'angry', confidence: -4,
          familyTrust: -10,
          next: 'fam_redeem_worse',
        },
      ],
    };

    window.NatureGame.goToNode('fam_redeem_start');
    return true;
  }

  window.FamilySystem = {
    getParentsForPov,
    getActivePartnerOrCrush,
    launchMomMoment,
    launchDadMoment,
    launchPartnerDinner,
    launchParentBreakupTalk,
    launchParentRedemption,
  };
})();
