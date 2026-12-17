// Writer Ascension — 16x16 Pixel Art Grids & Palette
window.WA_SPRITE_GRIDS = (() => {
  // Soft, warm, muted pixel-art color palette (never neon; high readability at 16px)
  const PAL = {
    '.': null,
    'K': '#262930', // crisp ink outline
    'W': '#FAF9F5', // soft ivory highlight
    'C': '#EFECE4', // warm parchment cream
    'S': '#C7CBD4', // cool stone light
    'M': '#8C93A1', // stone mid
    'D': '#535A68', // charcoal slate
    'G': '#68A377', // soft sage green
    'g': '#9BC9A4', // pale sprout green
    'L': '#447855', // deep moss green
    'B': '#6E8FB8', // muted slate blue
    'b': '#A7C3E0', // sky mist blue
    'N': '#3E5B80', // deep ink blue
    'P': '#9C82B5', // dusty lavender
    'p': '#C9B7DB', // soft lilac
    'V': '#644C7D', // deep plum
    'R': '#C9665B', // muted terracotta red
    'r': '#E69A8D', // soft coral blush
    'O': '#D48C4E', // warm ochre orange
    'o': '#EDB87E', // soft apricot
    'Y': '#DFB953', // muted gold
    'y': '#F5DE8C', // pale halo gold
    'T': '#9C7252', // warm wood brown
    't': '#C9A483', // soft tan / skin
    'E': '#634330', // espresso dark brown
    'A': '#D97B8C', // muted rose
    'H': '#4EA39A', // muted teal
    'h': '#8FD1C9', // seafoam
    'F': '#E26A44', // ember flame
    'X': '#373B47'  // dark shadow
  };

  // 32 Hand-authored 16×16 pixel-art creature grids (Lv. 0 Pebble, Lv. 1–25 Classic, 6 Secret Mutations)
  // Every string is 16 chars wide × 16 rows tall so silhouettes align cleanly on the baseline (y = 14).
  const CREATURE_GRIDS = {
    pebble: [
      '................',
      '................',
      '................',
      '................',
      '................',
      '.....KKKKKK.....',
      '...KKSSSSSSKK...',
      '..KSSSWWSSSSMK..',
      '..KSSSMSSSSSMK..',
      '.KSSKKMSSKKSMMK.',
      '.KSSSMMMMMSSMMK.',
      '.KMSMMMMMMMSMMK.',
      '..KMMMMDDMMMMK..',
      '...KKKKKKKKKK...',
      '................',
      '................'
    ],
    bacteria: [
      '................',
      '................',
      '................',
      '................',
      '.....KKKKK......',
      '...KKgggggKK....',
      '..KggWWgggGGK...',
      '..KgKggKgGGGK...',
      '.KggKggKGGGGGK..',
      '.KggrggrGGGGGK..',
      '.KggggggGGGGK...',
      '..KgggGGGGGKK...',
      '...KKGGGGGKK....',
      '.....KKKKK......',
      '................',
      '................'
    ],
    beetle: [
      '................',
      '................',
      '................',
      '.....K....K.....',
      '......KKKK......',
      '....KKNNNNKK....',
      '...KNWNNNBNNK...',
      '..KNNNKNNKNNNK..',
      '..KNBBBBBBBBK...',
      '.K.KNBBNBBNK.K..',
      '..KKNBBNNBBKK...',
      '.K.KNNNNNNNK.K..',
      '...KNNKNNKNK....',
      '....KK.KK.KK....',
      '................',
      '................'
    ],
    frog: [
      '................',
      '................',
      '................',
      '....KK....KK....',
      '...KWWK..KWWK...',
      '...KWKKggKKWK...',
      '..KggggggggggK..',
      '..KgGggggggGgK..',
      '..KgrgGGGGgrgK..',
      '..KggCCCCCCggK..',
      '..KGGCCCCCCGGK..',
      '.KGGgCCCCCCgGGK.',
      '.KGGKGGGGGGKGGK.',
      '..KK..KKKK..KK..',
      '................',
      '................'
    ],
    crow: [
      '................',
      '................',
      '................',
      '.....KKKKK......',
      '....KDDDDDK.....',
      '...KDDWKKDDK....',
      '..KYYDDDDDDDK...',
      '...KKDDDDDDDK...',
      '....KDDDDDDXKK..',
      '...KDDDMMDDDXXK.',
      '...KDDMMMDDDXK..',
      '....KDDDDDDKK...',
      '.....KDDKDK.....',
      '....KYYK.KYYK...',
      '................',
      '................'
    ],
    alley_cat: [
      '................',
      '................',
      '................',
      '...KK......KK...',
      '..KOOKKKKKKOOK..',
      '..KOOoOOOOoOOK..',
      '..KOOOOOOOOOOK..',
      '..KOKOOKKOKOOK..',
      '..KOrOOKKOOrOK..',
      '...KOOCCCCOOK...',
      '..KOOCCCCCCOOOK.',
      '..KOOCCCCCCOOK.K',
      '..KOOKOOOOOKKK..',
      '...KK..KK..KK...',
      '................',
      '................'
    ],
    slime_kin: [
      '................',
      '................',
      '................',
      '.....KKKKKK.....',
      '....KhhhhhhK....',
      '...KhhWWWhhhK...',
      '...KhKhhhKhhK...',
      '...KhhhhhhhhK...',
      '..KhhHHHHHHhhK..',
      '.KhhHhhhhhhHhhK.',
      '.KHHHhHHHHhHHHK.',
      '..KKHHHHHHHHKK..',
      '...KHHK..KHHK...',
      '...KKK....KKK...',
      '................',
      '................'
    ],
    goblin_scribe: [
      '................',
      '................',
      '................',
      '.....KKKKKK.....',
      '.KK.KggggggK.KK.',
      'KggKKgKggKgKKggK',
      '.KKKggrggrggKKK.',
      '....KggggggK....',
      '...KTTTTTTTTK...',
      '..KTTWWCCTTTTK..',
      '..KTTWWWKTTTTK..',
      '...KTTTTTTKK....',
      '....KGGK.KGGK...',
      '....KKK...KKK...',
      '................',
      '................'
    ],
    orc_editor: [
      '................',
      '................',
      '.....KKKKKK.....',
      '....KGGGGGGK....',
      '...KGGKGGKGGK...',
      '...KGWGGGGWGK...',
      '...KGGKKKKGGK...',
      '..KKTTTTTTTTKK..',
      '.KGGTTTTTTTTGGK.',
      '.KGGTTTRRTTTGGK.',
      '.KKGTTTTTTTTGKK.',
      '..KRKTTTTTTK....',
      '..KRKGGK.KGGK...',
      '...KKK....KKK...',
      '................',
      '................'
    ],
    vampire: [
      '................',
      '................',
      '....KKKKKKKK....',
      '...KXXKXXKXXK...',
      '...KCCCCCCCCK...',
      '...KCRCCCCRCK...',
      '...KCCWCCWCCK...',
      '..KRRKKKKKKRRK..',
      '.KXXKRRRRRRKXXK.',
      '.KXXKRWKKWRKXXK.',
      '.KXXKRRRRRRKXXK.',
      '..KXKKKKKKKKXK..',
      '...KXXK..KXXK...',
      '...KKK....KKK...',
      '................',
      '................'
    ],
    brooding_elf: [
      '................',
      '................',
      '....KKKKKKKK....',
      '...KyyyyyyyyK...',
      '.KKKyytttttyKKK.',
      'KttKytKttKtyKttK',
      '.KKKyttttttyKKK.',
      '...KyyLLLLyyK...',
      '...KLLLLLLLLK...',
      '..KLLLyLLyLLLK..',
      '..KLLLyLLyLLLK..',
      '...KLLLLLLLLK...',
      '....KTTK.KTTK...',
      '....KKK...KKK...',
      '................',
      '................'
    ],
    sleepy_student: [
      '................',
      '....KKKKKKKK....',
      '...KEETEEETEK...',
      '...KEttttttEK...',
      '...KtDKttKDtK...',
      '...KtrttttrtK...',
      '....KKbbbbKK....',
      '..KKBBWBBWBBKK..',
      '.KtKBBWBBWBBKtK.',
      '.KKKBBbbbbBBKKK.',
      '...KDDDDDDDDK...',
      '...KDDK..KDDK...',
      '...KSSK..KSSK...',
      '...KKK....KKK...',
      '................',
      '................'
    ],
    caffeinated_human: [
      '.....KK.KK......',
      '....KEETTEEK....',
      '...KEEEEEEEEK...',
      '...KEttttttEK...',
      '...KtWKttKWtK...',
      '...KtrttttrtK...',
      '....KKWWWWKK.G..',
      '..KKOOOOOOOOKKKK',
      '.KtKOOOOOOOKtWWK',
      '.KKKOOOOOOOKTEEK',
      '...KNNNNNNNNKKKK',
      '...KNNK..KNNK...',
      '...KDDK..KDDK...',
      '...KKK....KKK...',
      '................',
      '................'
    ],
    word_alchemist: [
      '................',
      '....KKKKKKKK....',
      '...KPPpPPpPPK...',
      '...KpttttttpK...',
      '...KtKttttKtK...',
      '...KtrttttrtK...',
      '....KKYYYYKK....',
      '..KKVVVVVVVVKK..',
      '.KtKVVVYYVVVKtK.',
      '.KKKVVYhhYVVKKK.',
      '...KVVYHHYVVK...',
      '...KVVVVVVVVK...',
      '....KDDK.KDDK...',
      '....KKK...KKK...',
      '................',
      '................'
    ],
    ink_wizard: [
      '................',
      '......KKKK......',
      '.....KNNNNK.....',
      '...KKNNNNNNKK...',
      '..KNNNYYYYNNNK..',
      '...KttttttttK...',
      '...KtKttttKtK...',
      '...KttWWWWttK...',
      '..KNNWWWWWNNNK..',
      '.KNNNWWWWWWNNNK.',
      '.KNNNNNNNNNNNNK.',
      '..KNNNNNNNNNNK..',
      '....KNNK.KNNK...',
      '....KKK...KKK...',
      '................',
      '................'
    ],
    archmage_scribe: [
      '................',
      '.....KKKKKK.....',
      '....KYYNNYYK....',
      '...KNNNNNNNNK...',
      '...KttKttKttK...',
      '...KttWWWWttK...',
      '..KVVWWWWWWVVK..',
      '.KVVVVWWWWVVVVK.',
      '.KVVYYVVVVYYVVK.',
      '.KVVVVVVVVVVVVK.',
      '.KVVYVVVVVVYVVK.',
      '..KVVVVVVVVVVK..',
      '....KYYK.KYYK...',
      '....KKK...KKK...',
      '................',
      '................'
    ],
    mimic_chest: [
      '................',
      '................',
      '................',
      '...KKKKKKKKKK...',
      '..KTTYYYYYYTTK..',
      '..KTTTTTTTTTTK..',
      '..KYYKKKKKKYYK..',
      '..KWWKRRRRKWWK..',
      '..KRRWWRRWWRRK..',
      '..KRRKAAAAKRRK..',
      '..KTTYYYYYYTTK..',
      '..KTTTTTTTTTTK..',
      '..KTTKTTTTKTTK..',
      '...KK......KK...',
      '................',
      '................'
    ],
    sky_griffin: [
      '................',
      '................',
      '.....KKKKKK.....',
      '....KWWWWWWK....',
      '.KKKWKWWWWKWKK..',
      'KbbKWWYYYYWWKbbK',
      'KbbKWWWWWWWWKbbK',
      '.KKKOOoOOoOOKKK.',
      '...KOOOOOOOOOK..',
      '..KOOoOOOOoOOOK.',
      '..KOOOOOOOOOOK..',
      '...KOOOKKOOOK...',
      '...KYYK..KYYK...',
      '...KKK....KKK...',
      '................',
      '................'
    ],
    spirit_fox: [
      '................',
      '................',
      '...KK......KK...',
      '..KWWKKKKKKWWK..',
      '..KWRWWWWWWWRK..',
      '..KWWWWWWWWWWK..',
      '..KWKWWKKWWKWK..',
      '.KKWWWWWWWWWWKK.',
      'KWWKWWWRRWWWKWWK',
      'KWRKWWWWWWWWKRWK',
      '.KKKWWWWWWWWKKK.',
      '..KWWWRRRRWWWK..',
      '...KWWK..KWWK...',
      '...KKK....KKK...',
      '................',
      '................'
    ],
    ink_kraken: [
      '................',
      '................',
      '....KKKKKKKK....',
      '...KNNNNNNNNK...',
      '..KNNbNNNNbNNK..',
      '..KNNNNNNNNNNK..',
      '..KNWKNNNNKWNK..',
      '..KNNNNNNNNNNK..',
      '...KNNNNNNNNK...',
      '..KNNKNNNNKNNK..',
      '.KNNK.KNNK.KNNK.',
      '.KNK..KNNK..KNK.',
      '.KK..KNNNK...KK.',
      '.....KK.KK......',
      '................',
      '................'
    ],
    elder_dragon: [
      '................',
      '..KK........KK..',
      '..KYYKKKKKKYYK..',
      '...KGGGGGGGGK...',
      '.KKKGKGGGGKGKKK.',
      'KLLKGGGGGGGGKLLK',
      'KLLKGGYYYYGGKLLK',
      '.KKKGGYYYYGGKKK.',
      '..KGGGYYYYGGGK..',
      '..KGGGYYYYGGGK..',
      '...KGGGGGGGGK...',
      '...KGGK..KGGK...',
      '..KGGGK..KGGGK..',
      '..KKKK....KKKK..',
      '................',
      '................'
    ],
    immortal_phoenix: [
      '................',
      '.....K.KK.K.....',
      '....KYYFFYYK....',
      '...KFFOOOOFFK...',
      '.KKKFOKFFKOFKKK.',
      'KFFKFOYYYYOFKFFK',
      'KOOFFOOOOOOFFOOK',
      '.KKFFOOYYOOFFKK.',
      '..KFFOOYYOOFFK..',
      '...KFFOOOOFFK...',
      '....KFFYYFFK....',
      '...KYYKFFKYYK...',
      '...KFK.KK.KFK...',
      '....K......K....',
      '................',
      '................'
    ],
    fallen_muse: [
      '................',
      '.....KYYYYK.....',
      '....KKKKKKKK....',
      '...KppppppppK...',
      '.KKKptKttKtpKKK.',
      'KWWKpttttttpKWWK',
      'KWWKppWWWWppKWWK',
      '.KKKWWWWWWWWKKK.',
      '..KWWppWWppWWK..',
      '..KWWWWWWWWWWK..',
      '...KWWppppWWK...',
      '...KWWWWWWWWK...',
      '....KWWKKWWK....',
      '....KKK..KKK....',
      '................',
      '................'
    ],
    celestial_sage: [
      '................',
      '......KKKK......',
      '....KKYWWYKK....',
      '...KWWWWWWWWK...',
      '...KWttttttWK...',
      '...KWtKttKtWK...',
      '...KWttWWttWK...',
      '..KbbKWWWWKbbK..',
      '.KbbNKWWWWKNbbK.',
      '.KbbNNYWWYNNbbK.',
      '..KKNNNNNNNNKK..',
      '...KNNbYYbNNK...',
      '...KNNbbbbNNK...',
      '....KKKKKKKK....',
      '................',
      '................'
    ],
    demigod: [
      '................',
      '....K.KKKK.K....',
      '....KYYYYYYK....',
      '...KyttttttyK...',
      '...KytKttKtyK...',
      '.KKKttttttttKKK.',
      'KyyKWWYYYYWWKyyK',
      'KWWKWWYWWYWWKWWK',
      '.KKKWRRRRRRWKKK.',
      '..KWWYYYYYYWWK..',
      '..KWWWWYYWWWWK..',
      '...KWWKYYKWWK...',
      '...KYYK..KYYK...',
      '...KKK....KKK...',
      '................',
      '................'
    ],
    god: [
      '....KyyyyyyK....',
      '....KyWWWWyK....',
      '...KWWYYYYWWK...',
      '...KWttttttWK...',
      '...KWtKttKtWK...',
      '.KKKWWYYYYWWKKK.',
      'KyyKWWNNNNWWKyyK',
      'KWWKWNyWWyNWKWWK',
      'KWWKWNNyyNNWKWWK',
      '.KKKWWNNNNWWKKK.',
      '...KWWYNNYWWK...',
      '....KWNNNNWK....',
      '.....KWyyWK.....',
      '......KKKK......',
      '................',
      '................'
    ],

    // 6 Secret Rare Mutations
    sentient_espresso: [
      '................',
      '.....W....W.....',
      '......W..W......',
      '................',
      '...KKKKKKKKKK...',
      '..KWWEEEEEEWWK..',
      '..KWWWWWWWWWWKK.',
      '..KWWKWWWWKWWKWK',
      '..KWWWrWWrWWWKWK',
      '..KWWWWWWWWWWKK.',
      '...KWWWWWWWWK...',
      '...KSSWWWWSSK...',
      '..KKKKKKKKKKKK..',
      '...KKKKKKKKKK...',
      '................',
      '................'
    ],
    raccoon_3am: [
      '................',
      '................',
      '...KK......KK...',
      '..KSSKKKKKKSSK..',
      '..KSSSSSSSSSSK..',
      '..KDDWDDDDWDDK..',
      '..KDDDDKKDDDDK..',
      '..KSSSWWWWSSSK..',
      '..KSSSSSSSSSSK..',
      '..KSSDDDDDDSSK..',
      '..KSSSWWWWSSSK..',
      '...KSSSSSSSSK...',
      '...KDDK..KDDK...',
      '...KKK....KKK...',
      '................',
      '................'
    ],
    caffeinated_squirrel: [
      '................',
      '..........KKKK..',
      '....KK...KOOOOOK',
      '...KOOKKKOOoOOOK',
      '..KOOOOOOOoOOOK.',
      '..KOKOOKOOOOOK..',
      '..KOOOOOOKOOOK..',
      '..KOOCCCOOOK....',
      '..KOOCCCOOOOK...',
      '..KOOCCCOOOOK...',
      '...KOOOOOOOK....',
      '...KOOK.KOOK....',
      '...KKK...KKK....',
      '................',
      '................',
      '................'
    ],
    golden_frog: [
      '................',
      '................',
      '................',
      '....KK....KK....',
      '...KWWK..KWWK...',
      '...KWKKyyKKWK...',
      '..KyyyyyyyyyyK..',
      '..KyYyyyyyyYyK..',
      '..KyOyYYYYyOyK..',
      '..KyyWWWWWWyyK..',
      '..KYYWWWWWWYYK..',
      '.KYYyWWWWWWyYYK.',
      '.KYYKYYYYYYKYYK.',
      '..KK..KKKK..KK..',
      '................',
      '................'
    ],
    ghost_writer: [
      '................',
      '................',
      '.....KKKKKK.....',
      '....KWWWWWWK....',
      '...KWWWWWWWWK...',
      '...KWWKWWKWWK...',
      '...KWWWWWWWWK...',
      '..KWWWSWWWSWWK..',
      '..KWWWWWWWWWWK..',
      '..KWWWWWWWWWWK..',
      '..KWWWWWWWWWWK..',
      '..KWWKWWWWKWWK..',
      '..KWK.KWWK.KWK..',
      '...K...KK...K...',
      '................',
      '................'
    ],
    rubber_duck: [
      '................',
      '................',
      '.....KKKKK......',
      '....KyyyyyK.....',
      '...KyyKyyyyK....',
      '..KOOyyyyyyK....',
      '...KKyyyyyyK....',
      '....KyyyyyyKK...',
      '...KyyyyyyyyyK..',
      '..KyyYYYYyyyyyK.',
      '..KyyYyyyyyyyyK.',
      '..KyyyyyyyyyyK..',
      '...KYYYYYYYYK...',
      '....KKKKKKKK....',
      '................',
      '................'
    ]
  };

  // 8 Universal Hats (each drawn cleanly around head anchor hx, hy)
  // Offsets dx, dy are relative to the creature's hatAnchor {x, y}.
  const HAT_SPRITES = {
    sprout_leaf: {
      ox: -3, oy: -4,
      grid: [
        '.KK.KK.',
        'KgGKGgK',
        '.KKGKK.',
        '...G...'
      ]
    },
    writers_beret: {
      ox: -5, oy: -3,
      grid: [
        '....KK....',
        '..KRRRRK..',
        '.KRRRRRRK.',
        '..KKKKKK..'
      ]
    },
    sunglasses: {
      ox: -5, oy: 1,
      grid: [
        'KKKKKKKKKK',
        'KDDK..KDDK',
        '.KK....KK.'
      ]
    },
    headphones: {
      ox: -6, oy: -2,
      grid: [
        '..KKKKKKKK..',
        '.KD......DK.',
        'KRD......DRK',
        'KRD......DRK',
        '.KK......KK.'
      ]
    },
    wizard_hat: {
      ox: -5, oy: -5,
      grid: [
        '....KK....',
        '...KNNK...',
        '..KNNYNK..',
        '.KNNNNNNK.',
        'KKYYYYYYKK'
      ]
    },
    tiny_crown: {
      ox: -4, oy: -4,
      grid: [
        'K..KK..K',
        'KYKYYKYK',
        'KYYRYYYK',
        'KKKKKKKK'
      ]
    },
    halo: {
      ox: -4, oy: -5,
      grid: [
        '.KyyyyK.',
        'Ky....yK',
        '.KyyyyK.'
      ]
    },
    devil_horns: {
      ox: -5, oy: -3,
      grid: [
        'KK......KK',
        'KRK....KRK',
        '.KK....KK.'
      ]
    }
  };

  // 6 Habitat Props (12×12 crisp pixel art)
  const PROP_SPRITES = {
    coffee_mug: {
      frames: [
        [
          '....W..W....',
          '...W..W.....',
          '............',
          '..KKKKKKKK..',
          '..KCCCCCCKK.',
          '..KCEEEECKWK',
          '..KCCCCCCKWK',
          '..KCCRRCCKK.',
          '..KCCCCCCK..',
          '...KKKKKK...',
          '............',
          '............'
        ],
        [
          '...W..W.....',
          '....W..W....',
          '............',
          '..KKKKKKKK..',
          '..KCCCCCCKK.',
          '..KCEEEECKWK',
          '..KCCCCCCKWK',
          '..KCCRRCCKK.',
          '..KCCCCCCK..',
          '...KKKKKK...',
          '............',
          '............'
        ]
      ]
    },
    book_stack: {
      frames: [
        [
          '............',
          '............',
          '..KKKKKKKK..',
          '.KRRRRRRRRK.',
          '.KCCCCCCCCK.',
          '.KKKKKKKKKK.',
          '.KBBBBBBBBK.',
          '.KCCCCCCCCK.',
          'KKKKKKKKKKKK',
          'KGGGGGGGGGGK',
          'KCCCCCCCCCCK',
          'KKKKKKKKKKKK'
        ]
      ]
    },
    bonsai_tree: {
      frames: [
        [
          '....KKKK....',
          '..KKgggGKK..',
          '.KgggGGGGGK.',
          '.KGGgGGGGGK.',
          '..KKKTKKKK..',
          '.....TK.....',
          '....KTTK....',
          '..KKKKKKKK..',
          '..KTTTTTTK..',
          '...KTTTTK...',
          '....KKKK....',
          '............'
        ],
        [
          '...KKKK.....',
          '..KgggGGKK..',
          '.KggGGGGGGK.',
          '.KGGgGGGGGK.',
          '..KKKTKKKK..',
          '.....TK.....',
          '....KTTK....',
          '..KKKKKKKK..',
          '..KTTTTTTK..',
          '...KTTTTK...',
          '....KKKK....',
          '............'
        ]
      ]
    },
    rubber_duck_prop: {
      frames: [
        [
          '............',
          '....KKKK....',
          '...KyyyyK...',
          '..KOyKyyK...',
          '...KyyyyKK..',
          '..KyyyyyyyK.',
          '.KyyYYYyyyyK',
          '.KyyyyyyyyK.',
          '..KKKKKKKK..',
          '............',
          '............',
          '............'
        ],
        [
          '....KKKK....',
          '...KyyyyK...',
          '..KOyKyyK...',
          '...KyyyyKK..',
          '..KyyyyyyyK.',
          '.KyyYYYyyyyK',
          '.KyyyyyyyyK.',
          '..KKKKKKKK..',
          '............',
          '............',
          '............',
          '............'
        ]
      ]
    },
    desk_lamp: {
      frames: [
        [
          '...KKKKK....',
          '..KDDDDDK...',
          '.KDDyYDDDK..',
          '.KyyYYyyyK..',
          '..KKKDKy....',
          '.....DK.....',
          '.....DK.....',
          '.....DK.....',
          '...KKKKKK...',
          '..KDDDDDDK..',
          '..KKKKKKKK..',
          '............'
        ],
        [
          '...KKKKK....',
          '..KDDDDDK...',
          '.KDDYYDDDK..',
          '.KyyyyyyyK..',
          '..KKKDK.....',
          '.....DK.....',
          '.....DK.....',
          '.....DK.....',
          '...KKKKKK...',
          '..KDDDDDDK..',
          '..KKKKKKKK..',
          '............'
        ]
      ]
    },
    mini_cat: {
      frames: [
        [
          '............',
          '............',
          '............',
          '............',
          '..KK..KK....',
          '.KSSKKSSKK..',
          '.KSSSSSSSSK.',
          '.KSKSSKSSSK.',
          '.KSSSSSSSSK.',
          '..KKKKKKKK..',
          '............',
          '............'
        ],
        [
          '............',
          '............',
          '.......z....',
          '.....z......',
          '..KK..KK....',
          '.KSSKKSSKK..',
          '.KSSSSSSSSK.',
          '.KSKSSKSSSK.',
          '.KSSSSSSSSK.',
          '..KKKKKKKK..',
          '............',
          '............'
        ]
      ]
    }
  };

  // 4 Live Typing Encounter Icons (12×12 crisp pixel art)
  const ENCOUNTER_SPRITES = {
    brain_fog: [
      '....KKKK....',
      '..KKppppKK..',
      '.KppWWppppK.',
      'KppKppKpppPK',
      'KpppppppppPK',
      'KPPppppPPPK.',
      '.KPPPPPPPK..',
      '..KKKKKKK...',
      '............',
      '............',
      '............',
      '............'
    ],
    wandering_muse: [
      '.....K......',
      '....KyK.....',
      '...KyyyK....',
      '.KKyyWyyKK..',
      'KyyyWWWyyyK.',
      '.KKyyWyyKK..',
      '...KyyyK....',
      '....KyK.....',
      '.....K......',
      '............',
      '............',
      '............'
    ],
    plothole_goblin: [
      '....KKKK....',
      '.K.KggggK.K.',
      'KgKgKggKgKgK',
      '.KKggggggKK.',
      '..KggRRggK..',
      '..KTTTTTTK..',
      '...KTTTTK...',
      '...KGGKGGK..',
      '...KK..KK...',
      '............',
      '............',
      '............'
    ],
    heavenly_tribulation: [
      '.....KKKK...',
      '....KyyyK...',
      '...KyyYK....',
      '..KyyYKK....',
      '.KyyyyyyK...',
      '..KKKyyYK...',
      '....KyyK....',
      '...KyyK.....',
      '..KyYK......',
      '..KKK.......',
      '............',
      '............'
    ]
  };

  // 4 Hand-authored 16×16 pixel-art Popover Visitor characters (same baseline y=14 as creatures)
  const VISITOR_GRIDS = {
    shady_alchemist: [
      '................',
      '.....KKKKK......',
      '...KKVVVVVKK....',
      '..KVVPPPPPVVK...',
      '..KVPPXXXXPVK...',
      '..KVXXYXXYXXK...',
      '..KVXXXXXXXXK...',
      '...KKVVVVVKK....',
      '..KVVPPVVPKKTK..',
      '..KVPPVVVPKKHK..',
      '..KVPVVVVPKHWhK.',
      '.KVVPVVVVPKHHHK.',
      '.KVPPVVVPPKKKKK.',
      '..KVVVVVVVK.....',
      '...KKK.KKK......',
      '................'
    ],
    wandering_bard: [
      '...........KK...',
      '....KKKKKKKRRK..',
      '...KGGGGGGKRYK..',
      '..KggGGGGGGKK...',
      '..KKKKKKKKKK....',
      '...KttWttttK....',
      '...KtKtttKtK....',
      '...KtrtttrtK....',
      '..KKBYYBBBBKK...',
      '.KBBbBBBBBKTK...',
      '.KBbBBBBBBKoTK..',
      '.KBBBBBBBBKoTK..',
      '..KBBbBBBKTTK...',
      '..KBBBBBBKKK....',
      '...KKK..KKK.....',
      '................'
    ],
    deadline_reaper: [
      '.........KKKKKK.',
      '....KKKKKSSWWWK.',
      '...KDDDDDKSSKKK.',
      '..KDDXXXXDKTK...',
      '..KDWWWWWXKTK...',
      '..KDWFWFWXKTK...',
      '..KDXCCXDXKTK...',
      '...KKRRRRKKTK...',
      '..KDDDDDDDKTK...',
      '.KDDXDDDDDKTK...',
      '.KDDXDDDDDKTK...',
      '.KDDXDDDDXKTK...',
      '..KDXXDDXXKTK...',
      '..KDXKDDXK.K....',
      '..KK..KK..K.....',
      '................'
    ],
    ancient_shrine: [
      '.......KK.......',
      '......KYYK......',
      '...KKKKKKKKKK...',
      '..KSSSMMMMGGSK..',
      '.KSSSMMMMMMGGSK.',
      '..KKKKKKKKKKKK..',
      '....KMyyyYMK....',
      '....KyKWKWYK....',
      '....KMyWWYMK....',
      '...KKKKKKKKKK...',
      '....KRRRRRRK....',
      '.....KSSMMK.....',
      '....KSSMMMGK....',
      '...KSSMMMMMGK...',
      '..KKKKKKKKKKKK..',
      '................'
    ]
  };

  return { PAL, CREATURE_GRIDS, HAT_SPRITES, PROP_SPRITES, ENCOUNTER_SPRITES, VISITOR_GRIDS };
})();
