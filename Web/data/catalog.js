// Type Type Type — Game Data & Progression Rules
// Mirrors the Game Design Document (25-level 5-Tier Ascension Ladder, Lv. 0 Pebble,
// 6 Secret Rare Mutations, Shop Items, Events, Achievements).

window.TTT_DATA = (() => {
  const TIERS = [
    { id: 0, name: 'Penalty', short: 'Shame Form', color: '#8A8F99', range: 'Lv. 0' },
    { id: 1, name: 'Basic Creature', short: 'Tier 1 · Basic', color: '#4E8A65', range: 'Lv. 1–5' },
    { id: 2, name: 'Sub-Human', short: 'Tier 2 · Sub-Human', color: '#6E799B', range: 'Lv. 6–10' },
    { id: 3, name: 'Human & Mage', short: 'Tier 3 · Human & Mage', color: '#4F77AA', range: 'Lv. 11–15' },
    { id: 4, name: 'Fantasy Beast', short: 'Tier 4 · Fantasy Beast', color: '#A56A3F', range: 'Lv. 16–20' },
    { id: 5, name: 'Divine', short: 'Tier 5 · Divine', color: '#9E7B2C', range: 'Lv. 21–25' }
  ];

  const SCALE_PRESETS = [
    { id: 'short', name: 'Short Story', targetWords: 5000, multiplier: 0.33, note: '~0.33× thresholds' },
    { id: 'standard', name: 'Standard', targetWords: 15000, multiplier: 1.0, note: 'GDD standard curve (17.5k Demigod / 20k God)' },
    { id: 'novel', name: 'Novel / NaNoWriMo', targetWords: 50000, multiplier: 3.3, note: '~3.3× thresholds' }
  ];

  // Classic Ascension Ladder: Lv. 0 Pebble + Lv. 1..25
  const CREATURES = [
    {
      id: 'pebble', level: 0, tier: 0, name: 'Pebble', subtitle: 'Hell Mode Shame Form',
      karma: 0, wordsToNext: 150, inkReward: 0, hellOnly: true,
      flavor: 'Congratulations. You achieved mineral status.',
      hatAnchor: { x: 8, y: 5 }
    },
    {
      id: 'bacteria', level: 1, tier: 1, name: 'Bacteria', subtitle: 'Amoeba',
      karma: 0, wordsToNext: 100, inkReward: 0,
      flavor: 'Zero brain cells. Just vibes and a blinking cursor.',
      hatAnchor: { x: 8, y: 4 }
    },
    {
      id: 'beetle', level: 2, tier: 1, name: 'Beetle', subtitle: 'Humble Roller',
      karma: 100, wordsToNext: 150, inkReward: 12,
      flavor: 'Pushing words uphill like a tiny dung ball.',
      hatAnchor: { x: 8, y: 4 }
    },
    {
      id: 'frog', level: 3, tier: 1, name: 'Frog', subtitle: 'Pond Philosopher',
      karma: 250, wordsToNext: 200, inkReward: 18,
      flavor: 'Finally has legs. Still refuses to outline.',
      hatAnchor: { x: 8, y: 4 }
    },
    {
      id: 'crow', level: 4, tier: 1, name: 'Sassy Crow', subtitle: 'Plot-Hole Collector',
      karma: 450, wordsToNext: 250, inkReward: 25,
      flavor: 'Collects shiny plot holes and refuses to fix them.',
      hatAnchor: { x: 8, y: 3 }
    },
    {
      id: 'alley_cat', level: 5, tier: 1, name: 'Alley Cat', subtitle: 'Desk Prowler',
      karma: 700, wordsToNext: 350, inkReward: 35,
      flavor: "Knocks your writer's block right off the table.",
      hatAnchor: { x: 8, y: 3 }
    },
    {
      id: 'slime_kin', level: 6, tier: 2, name: 'Slime-Kin', subtitle: 'Wobbly Bipedal',
      karma: 1050, wordsToNext: 400, inkReward: 45,
      flavor: 'Wobbly humanoid held together by pure caffeine.',
      hatAnchor: { x: 8, y: 3 }
    },
    {
      id: 'goblin_scribe', level: 7, tier: 2, name: 'Goblin Scribe', subtitle: 'Draft Hoarder',
      karma: 1450, wordsToNext: 450, inkReward: 55,
      flavor: 'Hoards half-written drafts in a damp cave.',
      hatAnchor: { x: 8, y: 3 }
    },
    {
      id: 'orc_editor', level: 8, tier: 2, name: 'Orc Editor', subtitle: 'Red-Axe Reviser',
      karma: 1900, wordsToNext: 500, inkReward: 65,
      flavor: 'SMASHES adverbs with a giant red axe.',
      hatAnchor: { x: 8, y: 2 }
    },
    {
      id: 'vampire', level: 9, tier: 2, name: 'Vampire', subtitle: 'Midnight Novelist',
      karma: 2400, wordsToNext: 550, inkReward: 75,
      flavor: 'Allergic to sunlight and morning deadlines.',
      hatAnchor: { x: 8, y: 2 }
    },
    {
      id: 'brooding_elf', level: 10, tier: 2, name: 'Brooding Elf', subtitle: 'Eternal Polisher',
      karma: 2950, wordsToNext: 650, inkReward: 90,
      flavor: 'Takes 300 years to polish Chapter 1.',
      hatAnchor: { x: 8, y: 2 }
    },
    {
      id: 'sleepy_student', level: 11, tier: 3, name: 'Sleepy Student', subtitle: '11:12 PM Sprinter',
      karma: 3600, wordsToNext: 700, inkReward: 100,
      flavor: 'Essay due at 11:59 PM. Started at 11:12 PM.',
      hatAnchor: { x: 8, y: 2 }
    },
    {
      id: 'caffeinated_human', level: 12, tier: 3, name: 'Caffeinated Human', subtitle: 'Iced-Coffee Engine',
      karma: 4300, wordsToNext: 750, inkReward: 115,
      flavor: 'Powered by iced coffee and sheer delusion.',
      hatAnchor: { x: 8, y: 2 }
    },
    {
      id: 'word_alchemist', level: 13, tier: 3, name: 'Word Alchemist', subtitle: 'Prose Transmuter',
      karma: 5050, wordsToNext: 800, inkReward: 130,
      flavor: 'Transmutes messy rambling into actual prose.',
      hatAnchor: { x: 8, y: 2 }
    },
    {
      id: 'ink_wizard', level: 14, tier: 3, name: 'Ink Wizard', subtitle: 'Arcane Reviser',
      karma: 5850, wordsToNext: 850, inkReward: 145,
      flavor: "Casting 'Delete Paragraph' for the fourth time.",
      hatAnchor: { x: 8, y: 2 }
    },
    {
      id: 'archmage_scribe', level: 15, tier: 3, name: 'Archmage Scribe', subtitle: 'Master of Syntax',
      karma: 6700, wordsToNext: 950, inkReward: 165,
      flavor: 'Commands syntax, pacing, and forbidden semicolons.',
      hatAnchor: { x: 8, y: 2 }
    },
    {
      id: 'mimic_chest', level: 16, tier: 4, name: 'Mimic Chest', subtitle: 'Toothy Notebook',
      karma: 7650, wordsToNext: 1000, inkReward: 185,
      flavor: 'Looks like a cozy notebook. Bites procrastinators.',
      hatAnchor: { x: 8, y: 3 }
    },
    {
      id: 'sky_griffin', level: 17, tier: 4, name: 'Sky Griffin', subtitle: 'Act-II Soarer',
      karma: 8650, wordsToNext: 1050, inkReward: 205,
      flavor: 'Soars effortlessly over Act II sag.',
      hatAnchor: { x: 8, y: 2 }
    },
    {
      id: 'spirit_fox', level: 18, tier: 4, name: 'Spirit Fox', subtitle: 'Kitsune',
      karma: 9700, wordsToNext: 1100, inkReward: 230,
      flavor: 'Nine tails, nine open tabs, somehow still writing.',
      hatAnchor: { x: 8, y: 2 }
    },
    {
      id: 'ink_kraken', level: 19, tier: 4, name: 'Ink Kraken', subtitle: '400-WPM Leviathan',
      karma: 10800, wordsToNext: 1150, inkReward: 255,
      flavor: 'Eight tentacles typing 400 WPM simultaneously.',
      hatAnchor: { x: 8, y: 2 }
    },
    {
      id: 'elder_dragon', level: 20, tier: 4, name: 'Elder Dragon', subtitle: 'Manuscript Hoarder',
      karma: 11950, wordsToNext: 1250, inkReward: 285,
      flavor: 'Hoards finished manuscripts instead of gold.',
      hatAnchor: { x: 8, y: 2 }
    },
    {
      id: 'immortal_phoenix', level: 21, tier: 5, name: 'Immortal Phoenix', subtitle: 'Draft Reborn',
      karma: 13200, wordsToNext: 1300, inkReward: 320,
      flavor: 'Burns the bad draft to ashes and rises stronger.',
      hatAnchor: { x: 8, y: 2 },
      signatureFx: {
        id: 'phoenix_fire',
        name: 'Ember Flames',
        desc: 'Exclusive Divine FX: flickering wing flames, warm fire aura, and rising ember sparks.'
      }
    },
    {
      id: 'fallen_muse', level: 22, tier: 5, name: 'Fallen Muse', subtitle: 'Save-Button Angel',
      karma: 14500, wordsToNext: 1400, inkReward: 360,
      flavor: 'Sent from above solely to remind you to hit Save.',
      hatAnchor: { x: 8, y: 2 },
      signatureFx: {
        id: 'muse_stars',
        name: 'Starlight Sparkles',
        desc: 'Exclusive Divine FX: glowing 4-point twinkling stars and pearlescent celestial shimmer.'
      }
    },
    {
      id: 'celestial_sage', level: 23, tier: 5, name: 'Celestial Sage', subtitle: 'Prophet of Endings',
      karma: 15900, wordsToNext: 1600, inkReward: 410,
      flavor: 'Sees the ending before writing Chapter 1.',
      hatAnchor: { x: 8, y: 2 },
      signatureFx: {
        id: 'sage_astral',
        name: 'Astral Orbits',
        desc: 'Exclusive Divine FX: floating crescent moon and star beads orbiting in a celestial ring.'
      }
    },
    {
      id: 'demigod', level: 24, tier: 5, name: 'Demigod', subtitle: 'Ascension Threshold',
      karma: 17500, wordsToNext: 2500, inkReward: 500, requiresHiddenGifts: 3,
      flavor: 'Half mortal, half deadline. Almost divine.',
      hatAnchor: { x: 8, y: 2 },
      signatureFx: {
        id: 'demigod_lightning',
        name: 'Ascension Lightning',
        desc: 'Exclusive Divine FX: crackling golden-sky lightning arcs and charged divine sparks.'
      }
    },
    {
      id: 'god', level: 25, tier: 5, name: 'God', subtitle: 'True Ascension',
      karma: 20000, wordsToNext: 0, inkReward: 800, requiresHiddenGifts: 3,
      flavor: 'Creator of worlds. Literally—you wrote one.',
      hatAnchor: { x: 8, y: 2 },
      signatureFx: {
        id: 'god_radiance',
        name: 'Cosmic Radiance',
        desc: 'Exclusive Divine FX: rotating divine sunburst rays and orbiting cosmic starlight.'
      }
    }
  ];

  // 6 Secret Rare Mutations (Collectible Gag Forms)
  const MUTATIONS = [
    {
      id: 'sentient_espresso', name: 'Sentient Espresso', badge: 'Dawn Trigger',
      trigger: 'Write 500+ words before 7:00 AM',
      flavor: 'Vibrating at 60 Hz. Refuses decaf.',
      hatAnchor: { x: 8, y: 4 }
    },
    {
      id: 'raccoon_3am', name: '3 AM Raccoon', badge: 'Nocturnal',
      trigger: 'Write 500+ words between 2:00–4:00 AM',
      flavor: 'Rummaging through deleted scenes for shiny metaphors.',
      hatAnchor: { x: 8, y: 3 }
    },
    {
      id: 'caffeinated_squirrel', name: 'Caffeinated Squirrel', badge: '2k Sprint',
      trigger: 'Hit a 2,000-word sprint in one day',
      flavor: 'Typed three chapters before noticing the capslock.',
      hatAnchor: { x: 8, y: 3 }
    },
    {
      id: 'golden_frog', name: 'Golden Frog', badge: '1% Shiny',
      trigger: 'Rare 1% shiny mutation on evolution',
      flavor: 'Ribbits exclusively in published hardcover.',
      hatAnchor: { x: 8, y: 4 }
    },
    {
      id: 'ghost_writer', name: 'Ghost Writer', badge: 'Stealth',
      trigger: 'Write 1,000+ words in Stealth/Monochrome mode',
      flavor: 'Leaves no trace except a suspiciously clean draft.',
      hatAnchor: { x: 8, y: 3 }
    },
    {
      id: 'rubber_duck', name: 'Rubber Duck', badge: 'Markdown',
      trigger: 'Write 1,000+ words in a code editor or Markdown app',
      flavor: 'Listens patiently while you untangle Chapter 9.',
      hatAnchor: { x: 8, y: 3 }
    }
  ];

  // 8 Universal Hats & Accessories (visible in BOTH Menu Bar and Popover)
  const HATS = [
    { id: 'none', name: 'Bare Head', price: 0, rarity: 'Default', note: 'Pure, unadorned silhouette.' },
    { id: 'sprout_leaf', name: 'Sprout Leaf', price: 20, rarity: 'Cozy', note: 'Freshly germinated first-draft energy.' },
    { id: 'writers_beret', name: "Writer's Beret", price: 35, rarity: 'Cozy', note: 'Pairs well with espresso and dramatic sighs.' },
    { id: 'sunglasses', name: 'Sunglasses', price: 45, rarity: 'Flow', note: 'Cool under deadline pressure. Also unlocked via Flow.' },
    { id: 'headphones', name: 'Headphones', price: 50, rarity: 'Studio', note: 'Lo-fi beats to outline slowly to.' },
    { id: 'wizard_hat', name: 'Wizard Hat', price: 65, rarity: 'Arcane', note: '+10% perceived semicolon authority.' },
    { id: 'tiny_crown', name: 'Tiny Crown', price: 85, rarity: 'Royal', note: 'Fits an amoeba or an elder dragon equally well.' },
    { id: 'halo', name: 'Halo', price: 110, rarity: 'Divine', note: 'Floats softly above well-behaved writers.' },
    { id: 'devil_horns', name: 'Devil Horns', price: 95, rarity: 'Hell', note: 'Forged in missed-quota embers.' }
  ];

  // 9 Habitat Sceneries
  const SCENERIES = [
    { id: 'empty', name: 'Empty', price: 0, tag: 'Minimal', desc: 'Nothing at all—just a clean, plain background with zero visual clutter.' },
    { id: 'petri_dish', name: 'Petri Dish', price: 0, tag: 'Starter', desc: 'Clean glass dish with soft agar tint and microscope ticks.' },
    { id: 'mossy_pond', name: 'Mossy Pond', price: 40, tag: 'Cozy', desc: 'Quiet lily pads, warm pebbles, and drifting water ripples.' },
    { id: 'rainy_cafe', name: 'Rainy Café Window', price: 65, tag: 'Cozy', desc: 'Steamy windowpane overlooking dim evening streetlamps.' },
    { id: 'midnight_library', name: 'Midnight Library', price: 90, tag: 'Classic', desc: 'Tall oak shelves, warm desk pool, and starlit arched glass.' },
    { id: 'bodhi_tree', name: 'Nirvana Nap Tree', price: 115, tag: 'Zen', desc: 'Sacred Bodhi canopy where writers sit for enlightenment—or a productive nap.' },
    { id: 'cloud_shrine', name: 'Cloud Shrine', price: 120, tag: 'Divine', desc: 'Billowing sky-high cumulus clouds drifting softly through open blue air.' },
    { id: 'dragon_lair', name: 'Dragon Lair', price: 140, tag: 'Fantasy', desc: 'Torchlit cavern archway piled high with glittering gold coins and scrolls.' },
    { id: 'jade_emperor_castle', name: 'Jade Emperor Castle', price: 165, tag: 'Divine', desc: 'Celestial emerald-tiled palace spires floating above mist and golden lanterns.' }
  ];

  // 6 Animated Habitat Props
  const PROPS = [
    { id: 'coffee_mug', name: 'Steaming Coffee Mug', price: 25, slot: 'left', desc: 'Soft curling pixel steam that never goes cold.' },
    { id: 'book_stack', name: 'Stack of Books', price: 30, slot: 'left', desc: 'Dog-eared reference volumes awaiting citations.' },
    { id: 'bonsai_tree', name: 'Bonsai Tree', price: 45, slot: 'right', desc: 'Pruned with the patience you wish you had for Act III.' },
    { id: 'rubber_duck_prop', name: 'Rubber Duck', price: 35, slot: 'left', desc: 'Bobs slightly when you explain a tangled subplot.' },
    { id: 'desk_lamp', name: 'Desk Lamp', price: 50, slot: 'right', desc: 'Casts a warm amber cone across your creature.' },
    { id: 'mini_cat', name: 'Sleeping Mini-Cat', price: 75, slot: 'right', desc: 'Curled up on the corner, breathing gently.' }
  ];

  // 5 Menu Bar Color Palettes (soft, muted colors — never neon; independently audited for Light & Dark Mode)
  const PALETTES = [
    {
      id: 'matcha', name: 'Matcha', price: 0,
      bar: '#4C8B64', barSoft: '#D7EBDD', accent: '#356B4A', ink: '#1E3A2A',
      darkBar: '#68B884', darkSoft: '#1F3528', darkAccent: '#3D7F57', darkInk: '#B8E6C7',
      desc: 'Calm botanical green for long drafting sessions.'
    },
    {
      id: 'warm_ink', name: 'Warm Ink', price: 20,
      bar: '#4A5568', barSoft: '#DCE2EB', accent: '#333C4D', ink: '#1A202C',
      darkBar: '#8EA0B8', darkSoft: '#28303D', darkAccent: '#4E5D75', darkInk: '#D7E0EE',
      desc: 'Fountain-pen slate with crisp paper contrast.'
    },
    {
      id: 'lavender_dusk', name: 'Lavender Dusk', price: 30,
      bar: '#7568A6', barSoft: '#E3DFF2', accent: '#584B87', ink: '#2B2445',
      darkBar: '#A294D4', darkSoft: '#2D2842', darkAccent: '#635599', darkInk: '#DED8F5',
      desc: 'Muted twilight violet for late-night chapters.'
    },
    {
      id: 'peach_sunset', name: 'Peach Sunset', price: 30,
      bar: '#C87659', barSoft: '#F3DDD5', accent: '#9E543B', ink: '#47251A',
      darkBar: '#E09172', darkSoft: '#3D2720', darkAccent: '#A3563C', darkInk: '#F7D6C8',
      desc: 'Soft terracotta horizon warmth without glare.'
    },
    {
      id: 'hellfire_ember', name: 'Hellfire Ember', price: 50,
      bar: '#BF493B', barSoft: '#F2D6D2', accent: '#943227', ink: '#421611',
      darkBar: '#E06B5D', darkSoft: '#3D211F', darkAccent: '#AD3C2F', darkInk: '#FAD2CD',
      desc: 'Smoldering crimson bar for Hell Mode quotas.'
    }
  ];

  // 4 Live Typing Encounters (Zero Clicking)
  const ENCOUNTERS = [
    {
      id: 'brain_fog', name: 'Brain Fog Slime', cue: 'Purple puff drifts across the Menu Bar',
      wordsRequired: 60, inkReward: 25, karmaMultiplier: 1, durationSec: 0,
      color: '#7E6BA8', desc: 'A tiny purple puff settles in. Type 60 words to clear it for +25 Ink Drops.'
    },
    {
      id: 'wandering_muse', name: 'The Wandering Muse', cue: 'Soft golden sparkle in the Menu Bar',
      wordsRequired: 45, inkReward: 20, karmaMultiplier: 2, durationSec: 120,
      color: '#B8892E', desc: '2× Karma for 2 minutes while typing steadily.'
    },
    {
      id: 'plothole_goblin', name: 'Plot-Hole Goblin', cue: 'Cheeky goblin nibbles the progress bar',
      wordsRequired: 40, inkReward: 15, karmaMultiplier: 1, durationSec: 0,
      color: '#578754', desc: 'Shoo it away from your draft by typing 40 words (+15 Ink Drops).'
    },
    {
      id: 'heavenly_tribulation', name: 'Heavenly Tribulation', cue: 'Tiny pixel lightning crackles overhead',
      wordsRequired: 100, inkReward: 45, karmaMultiplier: 1.5, durationSec: 0,
      color: '#4674A8', desc: 'Tier-up Ascension Trial: type 100 words to pass for bonus Ink Drops.'
    }
  ];

  // 4 Popover Visitors (Wait Until Your Break)
  const VISITORS = [
    {
      id: 'shady_alchemist', name: 'Shady Alchemist', tag: 'Popover Visitor',
      prompt: '"Psst. Thirty Ink Drops for an unlabeled vial. Side effects build character."',
      choices: [
        { id: 'trade', label: 'Trade 30 Ink Drops', cost: 30, outcome: 'potion' },
        { id: 'decline', label: 'Politely close the hood', cost: 0, outcome: 'skip' }
      ]
    },
    {
      id: 'wandering_bard', name: 'Wandering Soul / Bard', tag: 'Hidden Gift Chance',
      prompt: '"A warm snack for a weary storyteller? I travel with forgotten relics."',
      choices: [
        { id: 'snack', label: 'Offer a snack (-15 Ink)', cost: 15, outcome: 'relic_chance' },
        { id: 'luck', label: 'Wish them luck (Free)', cost: 0, outcome: 'small_karma' }
      ]
    },
    {
      id: 'deadline_reaper', name: 'The Deadline Reaper', tag: 'Hell Mode Dare',
      prompt: '"Care to double today\'s word quota? Survive and claim 3× Ink Drops."',
      choices: [
        { id: 'accept', label: 'Accept 2× Quota Dare', cost: 0, outcome: 'double_quota' },
        { id: 'flee', label: 'Politely flee', cost: 0, outcome: 'skip' }
      ]
    },
    {
      id: 'ancient_shrine', name: 'Ancient Shrine', tag: 'Fortune & Karma',
      prompt: 'A weathered lantern hums quietly beside your margin. Ask for a sign?',
      choices: [
        { id: 'ask', label: 'Draw a fortune slip', cost: 0, outcome: 'fortune' },
        { id: 'bow', label: 'Bow quietly (+15 Karma)', cost: 0, outcome: 'small_karma' }
      ]
    }
  ];

  // 5 Secret Habit Achievements (Hidden Gifts toward Lv. 25 God)
  const ACHIEVEMENTS = [
    { id: 'night_owl', name: 'Night Owl Beanie', trigger: 'Write 300+ words after midnight', flavor: 'Sleep is for people without deadlines.', unlockedByDefault: true },
    { id: 'perfectionist', name: "Perfectionist's Eraser", trigger: 'Hit Backspace 100+ times in one session', flavor: 'Draft 1 never happened.', unlockedByDefault: false },
    { id: 'flow_shades', name: 'Flow Shades', trigger: 'Maintain a nonstop Flow Streak', flavor: 'Unbothered. Moisturized. In the paragraph.', unlockedByDefault: true },
    { id: 'cockroach', name: 'Cockroach Badge', trigger: 'Survive Hell Mode demotion and climb back up', flavor: 'Refused to stay a Pebble.', unlockedByDefault: false },
    { id: 'weekend_warrior', name: 'Weekend Warrior Scarf', trigger: 'Hit daily goal on both Saturday and Sunday', flavor: 'Rest days are optional when the plot heats up.', unlockedByDefault: false }
  ];

  const AMBIENT_MOODS = [
    { id: 'clear', name: 'Clear Studio', note: 'Crisp baseline atmosphere' },
    { id: 'rainy_night', name: 'Rainy Night', note: 'Soft slanted rain & cool dusk glass' },
    { id: 'golden_hour', name: 'Golden Hour', note: 'Warm late-afternoon sunbeams' },
    { id: 'blood_moon', name: 'Blood Moon', note: '+15% Karma bonus for Vampires & midnight writers' }
  ];

  // Character Atlas Chroma Shaders (Purchasable with Ink Drops)
  const COLOR_VARIANTS = [
    {
      id: 'classic',
      name: 'None',
      short: 'None',
      price: 0,
      swatch: '#68A377',
      desc: 'Original pixel palette with no shader.'
    },
    {
      id: 'rose_quartz',
      name: 'Sakura Quartz',
      short: 'Quartz',
      price: 50,
      swatch: 'linear-gradient(135deg, #FFE4EC 0%, #E88BA7 55%, #9B4362 100%)',
      desc: 'Warm rose-gold blush finish with soft crystal glints.'
    },
    {
      id: 'shiny',
      name: 'Shiny Gold',
      short: 'Shiny',
      price: 75,
      swatch: 'linear-gradient(135deg, #FFF7CC 0%, #DFB344 55%, #A6751E 100%)',
      desc: 'Gilded metallic finish with diagonal sheen sweep and golden sparkles.'
    },
    {
      id: 'glow',
      name: 'Astral Glow',
      short: 'Glow',
      price: 95,
      swatch: 'linear-gradient(135deg, #B8FFF7 0%, #58B9CE 55%, #3B5998 100%)',
      desc: 'Luminous bioluminescent aura with pulsing pixel light motes.'
    },
    {
      id: 'void_ink',
      name: 'Obsidian Void',
      short: 'Obsidian',
      price: 120,
      swatch: 'linear-gradient(135deg, #D5B3FF 0%, #6D44B8 52%, #1E1633 100%)',
      desc: 'Midnight obsidian finish rimmed with pulsing amethyst energy.'
    },
    {
      id: 'rainbow',
      name: 'Prismatic Rainbow',
      short: 'Rainbow',
      price: 160,
      swatch: 'linear-gradient(135deg, #E87D8A 0%, #F0C464 34%, #6CC497 67%, #888CE8 100%)',
      desc: 'Animated diagonal spectrum cycle preserving crisp dark pixel outlines.'
    }
  ];

  // Cosmetic Character Auras (Purchasable with Ink Drops — distinct from character emotions)
  const EXPRESSION_FX = [
    { id: 'none', name: 'None', short: 'None', price: 0, desc: 'Clean silhouette with no ambient aura.' },
    { id: 'sparkle', name: 'Starlight Glint', short: 'Starlight', price: 35, desc: 'Twinkling 4-point golden stars around your companion.' },
    { id: 'sakura', name: 'Sakura Petals', short: 'Sakura', price: 45, desc: 'Soft cherry-blossom petals drifting across the air.' },
    { id: 'frost', name: 'Frost Crystals', short: 'Frost', price: 55, desc: 'Shimmering icy snowflakes and cool winter motes.' },
    { id: 'fire', name: 'Ember Flame', short: 'Ember', price: 65, desc: 'Flickering hearth wisps and rising golden ember sparks.' },
    { id: 'lightning', name: 'Storm Sparks', short: 'Storm', price: 85, desc: 'Crackling cyan-gold lightning arcs snapping on both flanks.' },
    { id: 'celestial', name: 'Astral Orbit', short: 'Astral', price: 110, desc: 'Tiny crescent moon and orbiting cosmic starlight beads.' },
    { id: 'void_wisps', name: 'Void Wisps', short: 'Void', price: 130, desc: 'Orbiting indigo shadow flames with pale phantom cores.' }
  ];

  const FORTUNES = [
    'Cut the first paragraph. Your real opening is hiding in paragraph two.',
    'An adverb somewhere in Chapter 4 is sweating nervously.',
    'Write the messy version today; your future Orc Editor needs breakfast.',
    'Plot hole detected ahead—give it a charming hat and call it foreshadowing.'
  ];

  const SAMPLE_APPS = [
    { id: 'scrivener', name: 'Scrivener', category: 'Writing', whitelisted: true, docTitle: 'Chapter 04 — The Clockwork Ferry.scriv' },
    { id: 'obsidian', name: 'Obsidian', category: 'Markdown', whitelisted: true, docTitle: 'worldbuilding-notes.md' },
    { id: 'ia_writer', name: 'iA Writer', category: 'Writing', whitelisted: true, docTitle: 'short-story-draft-2.txt' },
    { id: 'slack', name: 'Slack', category: 'Chat', whitelisted: false, docTitle: '#general — Team Chat' },
    { id: 'discord', name: 'Discord', category: 'Chat', whitelisted: false, docTitle: '#writers-lounge' }
  ];

  const INITIAL_PAST_LIVES = [
    {
      id: 'pl-1',
      name: 'Draft 1 — Harbor of Salt',
      creatureId: 'god',
      creatureName: 'God',
      words: 21480,
      mode: 'mindful',
      godAscended: true,
      date: 'Oct 14 – Nov 02'
    },
    {
      id: 'pl-2',
      name: 'NaNo Sprint — Cinder Folio',
      creatureId: 'immortal_phoenix',
      creatureName: 'Immortal Phoenix',
      words: 18240,
      mode: 'hell',
      godAscended: false,
      date: 'Nov 05 – Nov 29'
    }
  ];

  const SAMPLE_DRAFT_SNIPPETS = [
    'The harbor fog arrived ten minutes before the ferry bell, curling through the iron bollards like a cat claiming a warm radiator. Mara tucked her notebook into her coat pocket and counted the lantern reflections along the pier.',
    'Nobody on the night shift bothered asking why the ink bottles rattled whenever the tide turned. They simply topped off the kettles, opened the ledger to a clean page, and kept writing until the gulls remembered it was morning.',
    'Halfway through revising the third chapter, she realized the villain had a far better alibi than the detective. Rather than panic, she crossed out two adverbs, poured another cup of coffee, and promoted the clockmaker to prime suspect.',
    'A quiet click of keys filled the study while rain drew silver commas down the glass. Five hundred words later, the outline still looked suspicious, yet the scene had finally begun to breathe on its own.'
  ];

  return {
    TIERS,
    SCALE_PRESETS,
    CREATURES,
    MUTATIONS,
    HATS,
    SCENERIES,
    PROPS,
    PALETTES,
    ENCOUNTERS,
    VISITORS,
    ACHIEVEMENTS,
    AMBIENT_MOODS,
    COLOR_VARIANTS,
    EXPRESSION_FX,
    FORTUNES,
    SAMPLE_APPS,
    INITIAL_PAST_LIVES,
    SAMPLE_DRAFT_SNIPPETS
  };
})();
