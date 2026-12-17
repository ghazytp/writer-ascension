# Writer Ascension

A tiny, privacy-first **macOS Menu Bar writing companion** that evolves alongside your writing — from a single-celled **Bacteria** all the way to **God** across 25 pixel-art forms.

> **100% Private & Local:** Writer Ascension only counts typing rhythm (word breaks) on your Mac. It **never** reads, logs, stores, or transmits anything you type.

---

## Screenshots

<table>
  <tr>
    <td align="center" width="25%">
      <img src="docs/screenshots/habitat.png" alt="Habitat and Live Writing Sprint" width="220" /><br />
      <sub><b>Habitat &amp; Live Sprint</b><br />Companion, scenery, props &amp; WPM</sub>
    </td>
    <td align="center" width="25%">
      <img src="docs/screenshots/shop.png" alt="Cosmetic Shop with Live Preview" width="220" /><br />
      <sub><b>Cosmetic Shop</b><br />Hats, sceneries, props &amp; auras</sub>
    </td>
    <td align="center" width="25%">
      <img src="docs/screenshots/events.png" alt="Random Events and Popover Visitors" width="220" /><br />
      <sub><b>Events &amp; Visitors</b><br />Live encounters &amp; wandering NPCs</sub>
    </td>
    <td align="center" width="25%">
      <img src="docs/screenshots/lobby-dark.png" alt="Multi-Project Lobby in Dark Mode" width="220" /><br />
      <sub><b>Multi-Project Lobby</b><br />Save worlds &amp; native Dark Mode</sub>
    </td>
  </tr>
</table>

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

> **Note (Homebrew 7+):** On first install from a third-party tap, Homebrew may prompt you to trust the tap once:
> ```bash
> brew trust ghazytp/tap
> brew install --cask ghazytp/tap/writer-ascension
> ```

#### What happens during `brew install`

1. **Checks requirements:** Verifies Apple Silicon (`arm64`) and macOS 13 (Ventura) or newer.
2. **Downloads & verifies:** Fetches `Writer-Ascension-1.0.0-arm64.zip` from [GitHub Releases](https://github.com/ghazytp/writer-ascension/releases) and verifies its SHA-256 checksum.
3. **Installs app:** Copies **Writer Ascension.app** into `/Applications/Writer Ascension.app`.
4. **Clears macOS quarantine automatically:** Runs `xattr -dr com.apple.quarantine "/Applications/Writer Ascension.app"` in a post-install step so Gatekeeper won't block launching the ad-hoc signed indie build.
5. **Ready to launch:** Homebrew does not auto-launch GUI apps — open it once from Spotlight, `/Applications`, or Terminal (`open -a "Writer Ascension"`).

### Manual Download

1. Download `Writer-Ascension-1.0.0-arm64.zip` from [GitHub Releases](https://github.com/ghazytp/writer-ascension/releases).
2. Unzip and drag **Writer Ascension.app** into `/Applications`.
3. Because this indie release is ad-hoc signed (not Apple-notarized), clear macOS quarantine on first launch:
   ```bash
   xattr -rd com.apple.quarantine "/Applications/Writer Ascension.app"
   ```
   *(Or open **System Settings → Privacy & Security** and click **Open Anyway**.)*

---

## What Happens After Install (First Launch)

Open **Writer Ascension** via **Spotlight** (`⌘ + Space` → `Writer Ascension`), `/Applications`, or `open -a "Writer Ascension"`:

1. **Menu Bar only (no Dock icon):** Writer Ascension runs as a lightweight macOS menu bar accessory (`LSUIElement`), so no Dock icon appears — your companion lives directly in the **macOS Menu Bar**.
2. **Grant Typing Access:** Click the Menu Bar icon and press **Grant** on the **Typing Access** banner to enable macOS Accessibility permission.
   - Used solely to detect word breaks locally — no keystrokes or text are ever read, logged, or sent anywhere.
   - The app checks for permission automatically every 2 seconds, so it starts counting right away with **no restart required**.
3. **Create your first project:** Name your companion, choose **Mindful** or **Hell** mode, pick a scale (`5k` / `15k` / `50k`), and start writing in any app!
4. **Optional Launch at Login:** Open **Landing Screen → Settings** to toggle **Launch at Login** (available automatically once the app is installed in `/Applications`).

---

## Upgrading & Uninstalling

### Upgrade via Homebrew

```bash
brew upgrade --cask writer-ascension
```

### Uninstall via Homebrew

Remove the app while **keeping** your local save data:

```bash
brew uninstall --cask writer-ascension
```

Remove the app **and** wipe all local save data (`~/Library/Application Support/WriterAscension`):

```bash
brew uninstall --cask --zap writer-ascension
```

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
docs/                      # Game design specification & README screenshots
```

---

## Data & Privacy

- All progress is saved locally to `~/Library/Application Support/WriterAscension/state.json`.
- Zero network calls, zero telemetry, zero keystroke logging.
- You can wipe all local data anytime from **Landing Screen → Settings → Danger Zone → Erase All Data**.
