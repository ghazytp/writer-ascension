<div align="center">

# Writer Ascension

**Turn your word count into a tiny RPG in your macOS Menu Bar.**<br />
*Evolve a pixel-art companion from a zero-brain-cell **Bacteria** all the way to **God** — just by writing.*

`macOS 13+ (Apple Silicon)` · `100% Local & Private` · `~550 KB Native Swift` · `Zero Electron`

<br />

```bash
brew install --cask ghazytp/tap/writer-ascension
```

</div>

> **Your drafts stay strictly yours.** Writer Ascension only listens for typing rhythm (word breaks) locally on your Mac. It **never** reads, logs, stores, or transmits a single character you write — zero cloud, zero accounts, zero telemetry.

---

## Peek Inside

<table>
  <tr>
    <td align="center" width="25%">
      <img src="docs/screenshots/habitat.png" alt="Habitat and Live Writing Sprint" width="220" /><br />
      <sub><b>Habitat &amp; Live Sprints</b><br />Level up in real time while you draft</sub>
    </td>
    <td align="center" width="25%">
      <img src="docs/screenshots/shop.png" alt="Cosmetic Shop with Live Preview" width="220" /><br />
      <sub><b>Cosmetic Shop</b><br />Try on hats, sceneries, props &amp; auras live</sub>
    </td>
    <td align="center" width="25%">
      <img src="docs/screenshots/events.png" alt="Random Events and Popover Visitors" width="220" /><br />
      <sub><b>Events &amp; Visitors</b><br />Shady alchemists, muses &amp; typing quests</sub>
    </td>
    <td align="center" width="25%">
      <img src="docs/screenshots/lobby-dark.png" alt="Multi-Project Lobby in Dark Mode" width="220" /><br />
      <sub><b>Multi-Project Lobby</b><br />RPG save slots &amp; native Dark Mode</sub>
    </td>
  </tr>
</table>

---

## Why Writers (and Nerds) Love It

- **Lives in Your Menu Bar, Stays Out of Your Way** — An animated 16×16 pixel buddy + minimal progress pill (`Compact`, `Standard`, or `Detailed`) that auto-adapts to **Light**, **Dark**, and **Monochrome** setups. Pure `LSUIElement` accessory app — zero Dock clutter.
- **25-Level Pixel Ascension Ladder (5 Tiers)** — Grind XP with actual words across *Basic → Sub-Human → Human → Fantasy → Divine*. Unlock **3 Hidden Gifts** along the journey to break the final seal from *Lv. 24 Demigod* to *Lv. 25 God*.
- **Two Ways to Play: Mindful or Hell Mode**
  - **Mindful:** Cozy, zero-penalty drafting — your companion simply curls up for a nap whenever you take a break.
  - **Hell:** Lock in a daily quota (`300w / 500w / 1000w`). Miss a day and lose a level — all the way down to *Lv. 0 Pebble* (mineral status!) until you write 150 words to revive.
- **RPG Save Slots for Every Draft** — Run your novel, short story, and weekly newsletter as separate save worlds. Each project keeps its own companion, mode, and word scale (`5k` / `15k` / `50k`) while parked Hell projects freeze safely in stasis. Your **Ink Drops, Shop loot, and Hall of Past Lives** carry across every slot.
- **Auto-Scaled Sprints, Live WPM & 20 Wild Events** — Trigger writing sprints tuned to your project size (`200w / 10m`, `350w / 15m`, or `500w / 20m`), watch your real-time WPM speed rank climb, clear zero-click live typing encounters, haggle with wandering NPCs (*Shady Alchemist*, *Wandering Bard*, *Deadline Reaper*, *Ancient Shrine*), and catch real-world clock buffs (*Dawn*, *Golden Hour*, *Witching Hour*, *Weekend*).
- **Spoil Your Pixel Buddy** — Spend hard-earned Ink Drops in the **Cosmetic Shop** with live previews: **Hats**, **Habitat Sceneries**, **Animated Props**, **Menu Bar Palettes**, **Pixel Auras**, **Chroma Shaders**, and free transmog across all **Unlocked Forms**.
- **New Game+ for Finished Drafts** — Finish a draft at Lv. 24–25 to enshrine it in your **Hall of Past Lives** and stack a permanent `+10%` Ink Drop bonus (up to `+50%`) on future lifetimes.

---

## Install in 10 Seconds

### Requirements
- **macOS 13 (Ventura)** or newer
- **Apple Silicon** (`arm64`)

### Via Homebrew (Recommended)

```bash
brew install --cask ghazytp/tap/writer-ascension
```

> **On Homebrew 7+?** Homebrew asks you to trust third-party taps once before installing:
> ```bash
> brew trust ghazytp/tap
> brew install --cask ghazytp/tap/writer-ascension
> ```

#### What happens during `brew install`
1. **Checks specs** — Confirms Apple Silicon (`arm64`) and macOS 13+.
2. **Downloads & verifies** — Grabs `Writer-Ascension-1.0.0-arm64.zip` straight from [GitHub Releases](https://github.com/ghazytp/writer-ascension/releases) and verifies its SHA-256 checksum.
3. **Installs cleanly** — Drops **Writer Ascension.app** into `/Applications`.
4. **Auto-clears macOS quarantine** — Runs `xattr -dr com.apple.quarantine` in a post-install step so Gatekeeper won't complain about this indie ad-hoc signed build.
5. **Ready to launch** — Homebrew never auto-opens GUI apps, so fire it up from **Spotlight**, `/Applications`, or `open -a "Writer Ascension"`.

### Manual Download

1. Download `Writer-Ascension-1.0.0-arm64.zip` from [GitHub Releases](https://github.com/ghazytp/writer-ascension/releases).
2. Unzip and drag **Writer Ascension.app** into `/Applications`.
3. Clear macOS quarantine once (ad-hoc signed indie release, not Apple-notarized):
   ```bash
   xattr -rd com.apple.quarantine "/Applications/Writer Ascension.app"
   ```
   *(Or open **System Settings → Privacy & Security** and click **Open Anyway**.)*

---

## First Launch — Up and Writing in 30 Seconds

Launch **Writer Ascension** via **Spotlight** (`⌘ + Space` → `Writer Ascension`), `/Applications`, or Terminal (`open -a "Writer Ascension"`):

1. **Check your Menu Bar** — No Dock icon will appear (by design!). Your companion spawns straight into the top macOS Menu Bar.
2. **Press Grant on Typing Access** — Click the Menu Bar icon and tap **Grant** to enable macOS Accessibility permission.
   - Used strictly to sense word breaks locally — zero keystrokes or text are ever recorded.
   - Polls automatically every 2 seconds, so it kicks in immediately with **no restart required**.
3. **Hatch your first companion** — Name your buddy, pick **Mindful** or **Hell**, choose your word scale (`5k` / `15k` / `50k`), and start writing in Scrivener, Obsidian, VS Code, Notion, Google Docs — literally anywhere a cursor blinks.
4. **Optional Launch at Login** — Toggle **Launch at Login** in **Landing Screen → Settings** so your companion boots up with your Mac.

---

## Upgrading & Uninstalling

- **Upgrade to the latest version:**
  ```bash
  brew upgrade --cask writer-ascension
  ```
- **Uninstall app (keeps your save file intact):**
  ```bash
  brew uninstall --cask writer-ascension
  ```
- **Full wipe (uninstalls app + deletes save data):**
  ```bash
  brew uninstall --cask --zap writer-ascension
  ```

---

## Built Light, Built Native

Native Swift (`AppKit` + `WebKit`) + vanilla HTML/CSS/JS — **zero external dependencies**, **zero Electron**, and **~550 KB** total app size (lighter than a single high-res meme).

```bash
./scripts/bundle_app.sh
open "Writer Ascension.app"
```

```text
Sources/WriterAscension/   # Native macOS Menu Bar shell, Accessibility monitor & renderer
Web/                       # Modular pixel sprite engine, game state & Popover UI
  data/                    # 25-level ladder, cosmetics catalog & 20 random events
  sprites/                 # 16×16 pixel grids, Chroma Shaders, Auras & Habitat renderer
  engine/                  # Multi-project state, WPM tracker & Menu Bar bridge
  ui/                      # Habitat, Shop, Events, Hall, Lobby & Settings views
scripts/                   # AppIcon .icns generator & release bundler
docs/                      # Game design specification & README screenshots
```

---

## Privacy First, Always

- **100% offline:** Zero network calls, zero analytics, zero telemetry.
- **Plain local save file:** Everything lives in `~/Library/Application Support/WriterAscension/state.json`.
- **Clean slate anytime:** Reset all local data from **Landing Screen → Settings → Danger Zone → Erase All Data**.
