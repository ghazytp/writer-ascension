# Writer Ascension

A tiny, privacy-first **macOS Menu Bar writing companion** that evolves alongside your writing — from a single-celled **Bacteria** all the way to **God** across 25 pixel-art forms.

> **100% Private & Local:** Writer Ascension only counts typing rhythm (word breaks) on your Mac. It **never** reads, logs, stores, or transmits anything you type.

---

## Features

- **Lives in Your Menu Bar:** Always-visible animated pixel companion + compact progress pill (`Compact`, `Standard`, or `Detailed` modes), with automatic **Light / Dark / Monochrome** adaptation.
- **25-Level Ascension Ladder (5 Tiers):** Evolve through *Basic → Sub-Human → Human → Fantasy → Divine* as your word count grows, with **3 Hidden Gifts** required to ascend from Lv. 24 Demigod to Lv. 25 God.
- **Multi-Project Lobby:** Manage multiple drafts/books like save worlds. Each project has its own character, mode, scale, and progress (parked Hell projects pause safely in stasis), while your **Ink Drops, Shop cosmetics, and Hall of Past Lives** are shared.
- **Mindful & Hell Modes:**
  - **Mindful:** Zero penalties — your companion naps peacefully on breaks.
  - **Hell:** Pick a daily word quota (`300w / 500w / 1000w`). Miss a day and decay 1 level (down to a *Pebble* shame form until you write 150 words to revive).
- **Auto-Scaled Writing Sprints & Live WPM:** Built-in sprints scale with your project size (`200w / 10m` for 5k, `350w / 15m` for 15k, `500w / 20m` for 50k) with a live ticking countdown and real-time WPM speed ranks.
- **20 Random Events & Real-World Clock Windows:** Meet wandering visitors (Shady Alchemist, Wandering Bard, Deadline Reaper, Ancient Shrine), clear zero-click live typing encounters, and earn time-of-day bonuses (*Dawn*, *Midday Sprint*, *Golden Hour*, *Witching Hour*, *Weekend*).
- **Cosmetic Shop with Live Preview:** Spend Ink Drops on **Hats**, **Habitat Sceneries**, **Animated Props**, **Menu Bar Palettes**, **Pixel Auras**, **Chroma Shaders**, and switch freely between **Unlocked Forms**.
- **Hall of Past Lives & Reincarnation:** Complete a draft at Lv. 24–25 to immortalize it in your Hall of Past Lives and stack a permanent `+10%` Ink Drop bonus (up to `+50%`).

---

## Requirements

- macOS 13 (Ventura) or newer
- Apple Silicon (`arm64`)

---

## Installation

### Via Homebrew (Recommended)

```bash
brew install --cask ghazytp/tap/writer-ascension
```

To upgrade later:

```bash
brew upgrade --cask writer-ascension
```

### Manual Download

1. Download `Writer-Ascension-1.0.0-arm64.zip` from [GitHub Releases](https://github.com/ghazytp/writer-ascension/releases).
2. Unzip and drag **Writer Ascension.app** into `/Applications`.
3. Because this indie release is ad-hoc signed (not Apple-notarized), clear macOS quarantine on first launch:
   ```bash
   xattr -rd com.apple.quarantine "/Applications/Writer Ascension.app"
   ```
   *(Or open **System Settings → Privacy & Security** and click **Open Anyway**.)*

---

## First Launch Setup

1. Launch **Writer Ascension** — your companion appears in the macOS Menu Bar.
2. Click the Menu Bar icon and press **Grant** on the **Typing Access** banner to allow macOS Accessibility permission (used solely to detect word breaks locally; no keystrokes or text are ever recorded).
3. Create your first project (name your companion, pick **Mindful** or **Hell**, and choose your **5k / 15k / 50k** scale) and start writing in any app!

---

## Building From Source

Writer Ascension is built with native Swift (AppKit + WebKit) and vanilla HTML/CSS/JS — zero external dependencies, ~550 KB total app size.

```bash
./scripts/bundle_app.sh
open "Writer Ascension.app"
```

### Project Structure

```text
Sources/WriterAscension/   # Native macOS Menu Bar shell, Accessibility monitor & renderer
Web/                       # Modular pixel sprite engine, game state & Popover UI
  data/                    # Creature ladder, cosmetics catalog & 20 random events
  sprites/                 # 16×16 pixel grids, Chroma Shaders, Auras & Habitat renderer
  engine/                  # Multi-project state, WPM tracker & Menu Bar bridge
  ui/                      # Habitat, Shop, Events, Hall, Landing Screen & Settings views
scripts/                   # AppIcon .icns generator & release bundler
docs/                      # Game design specification
```

---

## Data & Privacy

- All progress is saved locally to `~/Library/Application Support/WriterAscension/state.json`.
- Zero network calls, zero telemetry, zero keystroke logging.
- You can wipe all local data anytime from **Landing Screen → Settings → Danger Zone → Erase All Data**.
