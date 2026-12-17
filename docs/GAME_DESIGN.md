# Writer Ascension — Game Design Document (Draft v2)

> **Title:** Writer Ascension  
> **Platform:** macOS (Native Menu Bar App — Swift / AppKit + Pixel Canvas Popover)  
> **Genre:** Ultra-lightweight Productivity & Reincarnation Idle Companion  
> **Target Audience:** Novelists, writers, students, and daily typists on Mac  
> **Tone:** Fun, cheeky, lightly sarcastic, cozy (never annoying)

---

## 1. Core Concept

### One-Line Pitch
A lightweight **macOS Menu Bar** writing companion where every word you type anywhere on your Mac earns **Karma**, evolving a tiny pixel creature from a humble **Bacteria → Ascended Mythical Being** across lifetimes—with **Mindful** (cozy) and **Hell** (hardcore) modes.

### Design Pillars
1. **Invisible until you glance:** Lives in the macOS Menu Bar (~2–5 MB app, near-0% idle CPU). Never blocks Scrivener, Obsidian, Google Docs, Word, or fullscreen writing apps.
2. **Soft, colorful pixel art:** Warm, muted colors in the Menu Bar (alive and charming, never neon or distracting), with an optional Monochrome/Stealth mode.
3. **100% Privacy-First:** Only counts keystrokes and word-rhythm locally. Never records, stores, or transmits what you type.
4. **Writer-Smart Tracking:**
   - **Writing App Whitelist (optional):** Only count typing in chosen writing apps so chatting on Slack/Discord doesn't farm Karma.
   - **Word Estimation + Anti-Spam:** Estimates words via natural typing cadence (~5 chars / word boundaries) and ignores holding keys down.
   - **Draft vs. Edit Mode:** *Draft Mode* gives a small Flow bonus for moving forward without over-backspacing; *Edit Mode* rewards revision fairly.

---

## 2. Game Modes (Chosen per Lifetime)

| Feature | Mindful Mode (Zen / Cozy) | Hell Mode (Hardcore / Samsara) |
| :--- | :--- | :--- |
| **Daily Quota** | Optional soft goal | Required daily word quota (e.g., 300 / 500 / 1,000w) |
| **Active Days** | Any | Configurable (e.g., Mon–Fri or 7 days/week) |
| **Missing a Day** | Zero penalty — creature naps/meditates | Karma decays → **reincarnates downward** 1 level |
| **Bottom Floor** | Stays at current level | Drops to **Lv. 0 Shame Form** (*Pebble* / *Moldy Bread*) until you write 150w to revive |
| **Exclusive Rewards** | Standard & Cozy unlocks | **Hell-exclusive forms** (*Phoenix*, *Oni*, *Flaming Skull*), Hellfire scenery, 🔥 Hall badge |

---

## 3. Level Management & Evolution Ladder

### Lifetime Scale Presets
Writers can choose how long one **Lifetime** lasts to match their real project:
- **Short Story:** 5,000 words *(~0.33× thresholds)*
- **Standard (Default):** 15,000 words *(table below)*
- **Novel / NaNoWriMo:** 50,000 words *(~3.3× thresholds)*

### Standard Evolution Ladder (25 Levels — 5 Tiers × 5 Levels)

Combines **Basic Creatures → Sub-Human → Human & Mages → Fantasy Beasts → Divine Ascension** (Standard 15,000-word Lifetime; scales smoothly for 5k Short Story & 50k Novel):

| Tier | Level | Form | Total Words (Karma) | Words to Next | Ink Drop Reward | Cheeky Flavor Text |
| :--- | :---: | :--- | :---: | :---: | :---: | :--- |
| *Penalty* | **0** | **Pebble** *(Hell Mode)* | — | 150w to revive | 0 | *"Congratulations. You achieved mineral status."* |
| **1. Basic Creature** | **1** | **Bacteria (Amoeba)** | 0 | 100w | — | *"Zero brain cells. Just vibes and a blinking cursor."* |
| **1. Basic Creature** | **2** | **Beetle** | 100 | 150w | +12 | *"Pushing words uphill like a tiny dung ball."* |
| **1. Basic Creature** | **3** | **Frog** | 250 | 200w | +18 | *"Finally has legs. Still refuses to outline."* |
| **1. Basic Creature** | **4** | **Sassy Crow** | 450 | 250w | +25 | *"Collects shiny plot holes and refuses to fix them."* |
| **1. Basic Creature** | **5** | **Alley Cat** | 700 | 350w | +35 | *"Knocks your writer's block right off the table."* |
| **2. Sub-Human** | **6** | **Slime-Kin** | 1,050 | 400w | +45 | *"Wobbly humanoid held together by pure caffeine."* |
| **2. Sub-Human** | **7** | **Goblin Scribe** | 1,450 | 450w | +55 | *"Hoards half-written drafts in a damp cave."* |
| **2. Sub-Human** | **8** | **Orc Editor** | 1,900 | 500w | +65 | *"SMASHES adverbs with a giant red axe."* |
| **2. Sub-Human** | **9** | **Vampire** | 2,400 | 550w | +75 | *"Allergic to sunlight and morning deadlines."* |
| **2. Sub-Human** | **10** | **Brooding Elf** | 2,950 | 650w | +90 | *"Takes 300 years to polish Chapter 1."* |
| **3. Human & Mage** | **11** | **Sleepy Student** | 3,600 | 700w | +100 | *"Essay due at 11:59 PM. Started at 11:12 PM."* |
| **3. Human & Mage** | **12** | **Caffeinated Human** | 4,300 | 750w | +115 | *"Powered by iced coffee and sheer delusion."* |
| **3. Human & Mage** | **13** | **Word Alchemist** | 5,050 | 800w | +130 | *"Transmutes messy rambling into actual prose."* |
| **3. Human & Mage** | **14** | **Ink Wizard** | 5,850 | 850w | +145 | *"Casting 'Delete Paragraph' for the fourth time."* |
| **3. Human & Mage** | **15** | **Archmage Scribe** | 6,700 | 950w | +165 | *"Commands syntax, pacing, and forbidden semicolons."* |
| **4. Fantasy Beast** | **16** | **Mimic Chest** | 7,650 | 1,000w | +185 | *"Looks like a cozy notebook. Bites procrastinators."* |
| **4. Fantasy Beast** | **17** | **Sky Griffin** | 8,650 | 1,050w | +205 | *"Soars effortlessly over Act II sag."* |
| **4. Fantasy Beast** | **18** | **Spirit Fox (Kitsune)** | 9,700 | 1,100w | +230 | *"Nine tails, nine open tabs, somehow still writing."* |
| **4. Fantasy Beast** | **19** | **Ink Kraken** | 10,800 | 1,150w | +255 | *"Eight tentacles typing 400 WPM simultaneously."* |
| **4. Fantasy Beast** | **20** | **Elder Dragon** | 11,950 | 1,250w | +285 | *"Hoards finished manuscripts instead of gold."* |
| **5. Divine** | **21** | **Immortal Phoenix** | 13,200 | 1,300w | +320 | *"Burns the bad draft to ashes and rises stronger."* |
| **5. Divine** | **22** | **Fallen Muse** | 14,500 | 1,400w | +360 | *"Sent from above solely to remind you to hit Save."* |
| **5. Divine** | **23** | **Celestial Sage** | 15,900 | 1,600w | +410 | *"Sees the ending before writing Chapter 1."* |
| **5. Divine** | **24** | **Demigod** | 17,500 | 2,500w + **3 Hidden Gifts** | +500 | *"Half mortal, half deadline. Almost divine."* |
| **5. Divine** | **25** | **God** *(True Ascension)* | 20,000 + **3 Hidden Gifts** | Ready to Reincarnate | +800 | *"Creator of worlds. Literally—you wrote one."* |

> **Unlocking Lv. 25 (Godhood):** Words alone cap out at **Lv. 24 Demigod** (where you can already choose to Reincarnate). To ascend into **Lv. 25 God**, you must hit **20,000 words** *and* have discovered at least **3 Hidden Gifts / Secret Achievements** (e.g., Mystery Relics, Night Owl Beanie, Flow Shades, Perfectionist's Eraser, or a Secret Mutation). If you hit 20,000 words early, your Demigod drops cheeky hints about the missing hidden gifts!

### Flow & Sprint Multipliers (Gentle Productivity Push)
- **Flow State Aura:** Typing steadily for 3+ minutes nonstop activates a subtle sparkle in the Menu Bar and grants **1.25× Karma** (and small bonus Ink Drops).
- **Writing Sprints (Optional):** Start a 15-minute or 500-word sprint in the Popover. Completing it awards bonus **Ink Drops** (+30 to +75) and a chance for a **Mystery Relic**.

---

## 4. Reincarnation & Prestige System

Reaching **Level 24 (Demigod)** or **Level 25 (God)** completes a **Lifetime**. Players can stay at Max Level as long as they want, or click **"Reincarnate"** to start a fresh Lifetime (great when starting a new chapter or book!). Ascending as a **God** awards a permanent golden **Divine Crown** badge in your Hall of Past Lives.

### What Happens When You Reincarnate
1. **Saved to the Hall of Past Lives:** Records your finished creature, lifetime name (e.g., *"Draft 1 — Sci-Fi Novel"*), total words, dates, and mode badge (🌿 Mindful, 🔥 Hell, or ✨ God Ascension).
2. **Permanent Perks:**
   - Unlocks a subtle **Past Life Halo / Aura** toggle for your future creatures.
   - Grants a small permanent **Ink Drop bonus (+10% per past life, capped)**.
3. **New Evolution Branches Unlocked (All Follow Basic → Sub-Human → Human/Fantasy → Divine):**
   - **Lifetime 1 — Classic Ascension Path:**
     *Bacteria → Beetle → Frog → Sassy Crow → Alley Cat → Goblin Scribe → Vampire → Brooding Elf → Caffeinated Human → Ink Wizard → Spirit Fox → Elder Dragon → Demigod → God*
   - **Lifetime 2+ — Ocean / Abyss Path:**
     *Plankton → Hermit Crab → Axolotl → Octopus → Orca → Merfolk → Siren → Sea Witch → Deep-Sea Diver → Storm Mage → Kraken → Cosmic Leviathan → Sea Demigod → God of Tides*
   - **Lifetime 2+ — Chaos / Night Path:**
     *Dust Bunny → Moth → Possum → Trash Panda → Goose with a Knife → Orc → Werewolf → Banshee → Insomnia Human → Necromancer → Mimic Chest → Eldritch Cat → Chaos Demigod → Chaos God*
   - **Hell Mode Exclusive Path (Unlocked in Hell Mode):**
     *Ash Speck → Imp → Bone Rat → Hellhound → Gargoyle → Demon Scribe → Succubus/Incubus → Oni → Cursed Human → Warlock → Lich Author → Immortal Phoenix → Fallen Demigod → Overlord God*

---

## 5. Reward System, Shop & Hidden Gifts

### Currencies
- **Karma (XP):** Earned automatically from words typed → drives **Evolution**.
- **Ink Drops (Coins):** Earned from evolving, daily goals, sprints, and completing Lifetimes → spent in the **Popover Shop**.

### Popover Shop Categories
1. **Universal Hats & Accessories** *(visible in BOTH Menu Bar and Popover!)*
   - Fits on *any* evolution (e.g., Bacteria in a tiny Crown, Frog in Shades, Cat in a Beret).
   - Examples: *Tiny Crown, Wizard Hat, Sunglasses, Writer's Beret, Headphones, Sprout Leaf, Halo, Devil Horns*.
2. **Habitat Scenery** *(Popover card background)*
   - Examples: *Petri Dish (free), Mossy Pond, Rainy Café Window, Midnight Library, Cloud Shrine, Volcano Desk (Hell)*.
3. **Habitat Props** *(small animated items in the Popover)*
   - Examples: *Steaming Coffee Mug, Stack of Books, Bonsai Tree, Rubber Duck, Desk Lamp, Sleeping Mini-Cat*.
4. **Menu Bar Color Palettes** *(soft colors for the mini progress bar)*
   - Examples: *Matcha, Warm Ink, Lavender Dusk, Peach Sunset, Hellfire Ember*.

### Hidden Gifts & Surprises
1. **Random "Past Life Relic" Drops:**
   - Every ~750–1,000 words in flow, a tiny glowing gift box quietly appears in the Popover (subtle dot on the Menu Bar—never interrupts writing).
   - Contains bonus Ink Drops, a random rare hat/prop, or a cheeky fortune.
2. **Secret Habit Achievements (Hidden Unlocks):**
   - **Night Owl Beanie:** Write 300+ words after midnight (*"Sleep is for people without deadlines."*).
   - **Perfectionist's Eraser:** Hit Backspace 100+ times in one session (*"Draft 1 never happened."*).
   - **Flow Shades:** Maintain a 5-minute nonstop Flow Streak.
   - **Cockroach Badge:** Survive Hell Mode after getting demoted and climbing back up.
   - **Weekend Warrior Scarf:** Hit your daily goal on both Saturday and Sunday.
3. **Secret Rare Mutations (Collectible Gag Forms):**
   - Rare chance or hidden trigger to unlock a special gag form (permanently equippable & recorded in the Hall of Past Lives):
     - **Sentient Espresso:** Write 500+ words before 7 AM.
     - **3 AM Raccoon:** Write 500+ words between 2–4 AM.
     - **Caffeinated Squirrel:** Hit a 2,000-word sprint in one day.
     - **Golden Frog:** Rare 1% shiny mutation on evolution.
     - **Ghost Writer:** Write 1,000+ words in Stealth/Monochrome mode.
     - **Rubber Duck:** Write 1,000+ words in a code editor or Markdown app.

---

## 6. Random Events System

> **Golden Rule:** Events **never** pop up over your writing app or steal focus. They either resolve automatically via your typing or wait quietly in the Popover until your break.

### Trigger Cadence (When Events Fire)
| Event Type | Exact Trigger |
| :--- | :--- |
| **Live Typing Encounter** | Automatically every **120 words** in a session (random pick from the pool below) |
| **Heavenly Tribulation** | Automatically whenever you jump into a new Tier (**Lv. 6, 11, 16, 21**) |
| **Popover Visitor** | Automatically every **180 words** in a session (appears on the left of your character in the Menu Bar & Habitat) |
| **Past Life Relic** *(Hidden Gift)* | Automatically every **250 words** in a session, on finishing a **Writing Sprint**, or from Visitor rewards (*Wandering Bard* / *Ancient Shrine*) |

### 1. Live Typing Encounters (8 Total — Zero Clicking)
Triggered subtly while writing; just keep typing in any app to clear them:

| Encounter | Sprite | Words Required | Reward / Effect | Trigger |
| :--- | :--- | :---: | :--- | :--- |
| **Adverb Gremlin** | Goblin | 35w | +18 Ink Drops | Random every 120w |
| **Plot-Hole Goblin** | Goblin | 40w | +15 Ink Drops | Random every 120w |
| **The Wandering Muse** | Muse | 45w | +20 Ink + **2× Karma (2 min)** | Random every 120w |
| **Sudden Plot Twist** | Muse | 50w | +25 Ink + **2× Karma (2 min)** | Random every 120w (or Reaper Chase) |
| **Perfectionism Cloud** | Brain Fog | 55w | +25 Ink Drops | Random every 120w |
| **Brain Fog Slime** | Brain Fog | 60w | +25 Ink Drops | Random every 120w |
| **Heavenly Tribulation** | Lightning | 100w | +45 Ink Drops | Tier Jump (**Lv. 6, 11, 16, 21**) |
| **Chapter Boss Trial** | Lightning | 120w | +60 Ink Drops | Random every 120w (or Reaper Trial) |

### 2. Popover Visitors (12 Scenarios across 4 Characters — Wait Until Your Break)
Triggered every **180 words** in a session; their animated pixel sprite stands beside your companion until you resolve their 2-choice card:

| Character | Scenario | Choices & Outcomes | Mode |
| :--- | :--- | :--- | :--- |
| **Shady Alchemist** | *Mystery Vial* | **Trade 30 Ink** → 2× Karma (2m), free Wizard Hat, or neon-mint tint + 20 Ink · / **Decline** | Any |
| **Shady Alchemist** | *Alchemist Brew* | **Drink (-20 Ink)** → **2× Karma (3 min)** · / **Smell politely (Free)** → +15 Karma | Any |
| **Shady Alchemist** | *Transmutation* | **Trade 40 Karma → +45 Ink Drops** · / **Keep my words** | Any |
| **Wandering Soul / Bard** | *Forgotten Relic* | **Offer snack (-15 Ink)** → drops **Past Life Relic** *(Hidden Gift)* · / **Wish luck (Free)** → +15 Karma | Any |
| **Wandering Soul / Bard** | *Inspiration Ballad* | **Tip 20 Ink** → +60 Karma & *Golden Hour* mood · / **Hum along (Free)** → +20 Karma | Any |
| **Wandering Soul / Bard** | *Quick Sprint* | **Start 200w Sprint** → +40 Ink & Relic on finish · / **Pass (Free)** → +15 Karma | Any |
| **Ancient Shrine** | *Fortune Slip* | **Draw fortune (Free)** → cheeky writing tip + 35 Karma · / **Bow (Free)** → +15 Karma | Any |
| **Ancient Shrine** | *Sacred Bowl* | **Offer 25 Ink** → 50% **Past Life Relic** / 50% +90 Karma · / **Meditate (Free)** → +20 Karma | Any |
| **Ancient Shrine** | *Confession* | **Confess abandoned draft (Free)** → +35 Karma + fortune · / **Pretend it doesn't exist (Free)** → +15 Ink | Any |
| **The Deadline Reaper** | *2× Quota Dare* | **Accept** → doubles today's Hell quota for +60 Ink · / **Politely flee** | Hell only |
| **The Deadline Reaper** | *Sprint Dare* | **Accept 100w Trial** → spawns *Chapter Boss Trial* (+60 Ink) · / **Not today** | Any |
| **The Deadline Reaper** | *Adverb Tax* | **Pay 15 Ink** → +75 Karma · / **Outrun him (Free)** → spawns *Sudden Plot Twist* (50w, +25 Ink & 2× Karma) | Any |

### 3. Ambient World Moods (4 — Pure Atmosphere)
- **Clear Studio** — crisp baseline look *(always forced when **Nothingness** scenery is active)*.
- **Rainy Night** — slanted pixel rain & cool dusk glass.
- **Golden Hour** — warm late-afternoon sunbeams.
- **Blood Moon** — **+15% Karma bonus** for Vampires & midnight writers.

---

## 7. macOS Menu Bar & Popover UX

### Menu Bar Rendering (`NSStatusItem`)
- **Height:** ~18–22 pt safe zone (36–44 px @2x Retina).
- **FPS:** 4–8 FPS while typing; 1–2 FPS or paused when idle (near-0% CPU).
- **3 Width Presets (Notch-friendly):**
  - **Compact (~24 pt):** Animated pixel creature + thin 2px progress bar tucked underneath.
  - **Standard (~65 pt):** Animated creature + word count (`640w`) + thin progress bar.
  - **Detailed (~95 pt):** Animated creature + level + progress bar + `%`.
- **Visual States:**
  - *Typing:* Energetic bounce/walk animation.
  - *Flow State:* Soft warm sparkle.
  - *Idle (>10s):* Gentle sleep/nap (`z` `z`).
  - *Hell Warning:* Sweating / tiny flame flicker when behind daily quota.

### Popover Layout (Click Menu Bar Icon)
1. **Top Habitat Card:** Current creature + equipped hat + scenery + props + cheeky status quote.
2. **Progress Bar & Stats:** Current level, words to next evolution, today's word count, Flow status.
3. **Quick Actions:** Start Writing Sprint | Toggle Draft/Edit | Open Shop | Hall of Past Lives | Settings.

---

## 8. Build Roadmap (What to Do Next)

### Phase 1 — Lightweight Core (MVP Foundation)
- Native macOS Swift / SwiftUI menu bar app (`NSStatusItem` + Popover).
- Privacy-safe global keystroke & word-cadence counter (macOS Input Monitoring permission).
- Active-app detection (`NSWorkspace`) for the optional Writing App Whitelist.
- Local JSON/SwiftData persistence for word counts & state.

### Phase 2 — Evolution & Modes
- Implement the 25-level 5-Tier Ascension Ladder (Basic → Sub-Human → Human & Mage → Fantasy Beast → Divine, including Hidden-Gift-gated **Lv. 25 God**) + Scale Presets (5k / 15k / 50k).
- Build **Mindful Mode** and **Hell Mode** (daily quota check, active days, downward decay, Lv. 0 Pebble).
- Animated pixel sprites in Menu Bar + 3 Notch-friendly width presets.

### Phase 3 — Rewards, Hidden Gifts & Reincarnation
- Add **Ink Drops** currency + Popover Shop (universal hats, scenery, props, palettes).
- Add **Mystery Relic** drops, **Random Events** (Live Encounters + Popover Visitors), and Secret Habit Achievements.
- Add **Reincarnation** flow, Hall of Past Lives, and Lifetime 2+ branches.

### Phase 4 — Polish & Release
- Writing Sprint timer, subtle optional sound effects (soft typewriter/pop), onboarding permission guide.
- Notarize & package as a lightweight `.dmg` / Mac App Store / Gumroad release.
