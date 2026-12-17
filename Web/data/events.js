// Writer Ascension — Expanded Popover Visitors (12) & Live Typing Encounters (8)
window.WA_EVENTS = (() => {
  const DATA = window.TTT_DATA;

  const EXTRA_VISITORS = [
    {
      id: 'alchemist_espresso', spriteId: 'shady_alchemist', name: 'Shady Alchemist', tag: 'Alchemist Brew',
      prompt: '"Freshly distilled 3 AM espresso. Legal in at least two realms."',
      choices: [
        { id: 'drink', label: 'Drink it (-20 Ink · 2× Karma)', cost: 20, outcome: 'long_muse' },
        { id: 'sniff', label: 'Smell it politely (+15 Karma)', cost: 0, outcome: 'small_karma' }
      ]
    },
    {
      id: 'alchemist_transmute', spriteId: 'shady_alchemist', name: 'Shady Alchemist', tag: 'Transmutation',
      prompt: '"Slip me 40 Karma of rough draft and I will transmute it into shiny Ink."',
      choices: [
        { id: 'transmute', label: 'Trade 40 Karma → +45 Ink', cost: 0, outcome: 'karma_to_ink' },
        { id: 'keep', label: 'Keep my words', cost: 0, outcome: 'skip' }
      ]
    },
    {
      id: 'bard_ballad', spriteId: 'wandering_bard', name: 'Wandering Soul / Bard', tag: 'Inspiration',
      prompt: '"Care for a cozy ballad while you draft? Tips fuel the lute."',
      choices: [
        { id: 'tip', label: 'Tip 20 Ink (+60 Karma)', cost: 20, outcome: 'bard_boost' },
        { id: 'hum', label: 'Hum along (+20 Karma)', cost: 0, outcome: 'med_karma' }
      ]
    },
    {
      id: 'bard_shortcut', spriteId: 'wandering_bard', name: 'Wandering Soul / Bard', tag: 'Quick Sprint',
      prompt: '"I know a shortcut past Act II sag—up for a quick 200w dash?"',
      choices: [
        { id: 'dash', label: 'Start 200w Sprint (+40 Ink)', cost: 0, outcome: 'mini_sprint' },
        { id: 'pass', label: 'I prefer suffering (+15 Karma)', cost: 0, outcome: 'small_karma' }
      ]
    },
    {
      id: 'shrine_offering', spriteId: 'ancient_shrine', name: 'Ancient Shrine', tag: 'Sacred Bowl',
      prompt: 'A faint glow hums beneath the mossy stone. Leave a small offering?',
      choices: [
        { id: 'offer', label: 'Offer 25 Ink (Relic or +90 Karma)', cost: 25, outcome: 'shrine_blessing' },
        { id: 'meditate', label: 'Meditate quietly (+20 Karma)', cost: 0, outcome: 'med_karma' }
      ]
    },
    {
      id: 'shrine_unfinished', spriteId: 'ancient_shrine', name: 'Ancient Shrine', tag: 'Confession',
      prompt: 'Whisper the title of an abandoned draft to appease the ink spirits.',
      choices: [
        { id: 'confess', label: 'Confess (+35 Karma)', cost: 0, outcome: 'fortune' },
        { id: 'deny', label: 'Pretend it never existed (+15 Ink)', cost: 0, outcome: 'tiny_ink' }
      ]
    },
    {
      id: 'reaper_bargain', spriteId: 'deadline_reaper', name: 'The Deadline Reaper', tag: 'Sprint Dare',
      prompt: '"Type 100 words right now and I will spare your draft—and drop 45 Ink."',
      choices: [
        { id: 'bargain', label: 'Accept 100w Trial', cost: 0, outcome: 'spawn_trial' },
        { id: 'nope', label: 'Not today, Reaper', cost: 0, outcome: 'skip' }
      ]
    },
    {
      id: 'reaper_tax', spriteId: 'deadline_reaper', name: 'The Deadline Reaper', tag: 'Adverb Tax',
      prompt: '"Your adverbs are overdue. Settle the tab or outrun me?"',
      choices: [
        { id: 'pay', label: 'Pay 15 Ink (+75 Karma)', cost: 15, outcome: 'big_karma' },
        { id: 'outrun', label: 'Outrun him (50w Encounter)', cost: 0, outcome: 'spawn_chase' }
      ]
    }
  ];

  const EXTRA_ENCOUNTERS = [
    {
      id: 'adverb_gremlin', spriteId: 'plothole_goblin', name: 'Adverb Gremlin', cue: 'Stealing your -ly words',
      wordsRequired: 35, inkReward: 18, karmaMultiplier: 1, durationSec: 0,
      color: '#578754', desc: 'Type 35 words to chase the Adverb Gremlin out of your paragraph.'
    },
    {
      id: 'midnight_twist', spriteId: 'wandering_muse', name: 'Sudden Plot Twist', cue: 'Golden spark of inspiration',
      wordsRequired: 50, inkReward: 25, karmaMultiplier: 2, durationSec: 120,
      color: '#B8892E', desc: 'Capture 50 words before the plot twist fades (+25 Ink & 2× Karma!).'
    },
    {
      id: 'perfection_cloud', spriteId: 'brain_fog', name: 'Perfectionism Cloud', cue: 'Stop rereading paragraph 1',
      wordsRequired: 55, inkReward: 25, karmaMultiplier: 1, durationSec: 0,
      color: '#7E6BA8', desc: 'Push forward 55 words without looking back (+25 Ink Drops).'
    },
    {
      id: 'chapter_boss', spriteId: 'heavenly_tribulation', name: 'Chapter Boss Trial', cue: 'A mini-boss blocks the chapter end',
      wordsRequired: 120, inkReward: 60, karmaMultiplier: 1.5, durationSec: 0,
      color: '#4674A8', desc: 'Break through 120 words to defeat the Chapter Boss (+60 Ink Drops).'
    }
  ];

  const ALL_VISITORS = DATA.VISITORS.map(v => Object.assign({ spriteId: v.id }, v)).concat(EXTRA_VISITORS);
  const ALL_ENCOUNTERS = DATA.ENCOUNTERS.map(e => Object.assign({ spriteId: e.id }, e)).concat(EXTRA_ENCOUNTERS);

  function pickRandomVisitor(mode) {
    const pool = mode === 'hell'
      ? ALL_VISITORS
      : ALL_VISITORS.filter(v => v.id !== 'deadline_reaper');
    return pool[Math.floor(Math.random() * pool.length)];
  }

  function pickRandomEncounter() {
    const pool = ALL_ENCOUNTERS.filter(e => e.id !== 'heavenly_tribulation');
    return pool[Math.floor(Math.random() * pool.length)];
  }

  function getVisitorSpriteId(visitor) {
    if (!visitor) return null;
    return visitor.spriteId || visitor.id;
  }

  function findEncounter(id) {
    return ALL_ENCOUNTERS.find(e => e.id === id) || DATA.ENCOUNTERS[0];
  }

  return {
    ALL_VISITORS,
    ALL_ENCOUNTERS,
    pickRandomVisitor,
    pickRandomEncounter,
    getVisitorSpriteId,
    findEncounter
  };
})();
