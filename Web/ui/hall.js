// Writer Ascension — Hall of Past Lives, Discovered Secrets & Reincarnation Modal
window.WA_UI_HALL = (() => {
  const DATA = window.TTT_DATA;
  const SPRITES = window.TTT_SPRITES;
  const E = window.WA_ENGINE;

  const EXTRA_SECRETS = [
    { id: 'speed_demon', name: 'Turbo Keycap', flavor: 'Your keyboard is filing a restraining order.' }
  ];

  function render(body, toastMarkup) {
    const state = E.state;
    const gifts = E.getHiddenGiftCount();
    const allSecrets = DATA.ACHIEVEMENTS.concat(EXTRA_SECRETS);

    body.innerHTML = `
      <div class="od-stack" style="--od-gap: 12px;">
        ${toastMarkup}
        ${gifts > 0 ? `
          <div class="progress-panel od-stack" style="--od-gap: 6px;">
            <div class="od-row" style="justify-content: space-between;">
              <strong style="font-size: 12px;">✦ Hidden Gifts</strong>
              <span class="mono" style="font-size: 11.5px; font-weight: 700;">${gifts} / 3</span>
            </div>
            <div class="progress-track" style="height:5px;">
              <div class="progress-fill" style="width: ${Math.min(100, Math.round((gifts / 3) * 100))}%;"></div>
            </div>
            <span style="font-size: 11px; color: var(--ink-muted);">Prestige Perk: <strong>+${Math.min(50, state.pastLives.length * 10)}% Ink</strong> across lifetimes.</span>
          </div>
        ` : ''}

        <div class="od-stack" style="--od-gap: 8px;">
          <strong style="font-size: 13px;">Hall of Past Lives (${state.pastLives.length})</strong>
          ${state.pastLives.length === 0
            ? `<div class="notice-box" style="font-size:12px;">Complete a lifetime (Lv. 24 Demigod or Lv. 25 God) and Reincarnate to record your first Past Life!</div>`
            : state.pastLives.map(pl => `
              <div class="shop-item-row">
                <div class="shop-thumb">
                  <canvas class="pixel-art" data-hall-creature="${pl.creatureId}" width="40" height="40"></canvas>
                </div>
                <div class="od-fill od-field" style="--od-gap: 2px;">
                  <span style="font-size:13px;font-weight:700;">${E.escapeHtml(pl.name)}</span>
                  <span style="font-size:11px;color:var(--ink-muted);">${pl.characterName ? `${E.escapeHtml(pl.characterName)} · ` : ''}${E.escapeHtml(pl.creatureName)} · ${pl.words.toLocaleString()}w${pl.peakWpm ? ` · ${pl.peakWpm} wpm` : ''} · ${E.escapeHtml(pl.date)}</span>
                </div>
                <span class="tier-pill">${pl.godAscended ? 'Divine Crown' : (pl.mode === 'hell' ? 'Hell' : 'Mindful')}</span>
              </div>
            `).join('')}
        </div>

        ${state.unlockedAchievements.length > 0 ? `
          <div class="od-stack" style="--od-gap: 6px;">
            <strong style="font-size: 12px;">Discovered Secrets</strong>
            ${allSecrets.filter(ach => state.unlockedAchievements.includes(ach.id)).map(ach => `
              <div class="shop-item-row is-equipped">
                <div class="od-fill od-field" style="--od-gap: 2px;">
                  <span style="font-size:12px;font-weight:700;">${E.escapeHtml(ach.name)}</span>
                  <span style="font-size:11px;color:var(--ink-muted);">"${E.escapeHtml(ach.flavor)}"</span>
                </div>
                <span class="tier-pill">Found</span>
              </div>
            `).join('')}
          </div>
        ` : ''}
      </div>
    `;

    const isDarkMac = state.macosTheme === 'dark';
    body.querySelectorAll('[data-hall-creature]').forEach(cv => {
      const ctx = cv.getContext('2d');
      ctx.clearRect(0, 0, cv.width, cv.height);
      SPRITES.drawCreature(ctx, { creatureId: cv.dataset.hallCreature, scale: 2, frame: 0, state: 'idle', darkBg: isDarkMac });
    });
  }

  function openReincarnateDialog() {
    const state = E.state;
    const dialog = document.getElementById('reincarnate-dialog');
    const summary = document.getElementById('reincarnate-summary');
    const input = document.getElementById('lifetime-name-input');
    const cur = E.getCurrentLevelCreature();
    const isGod = cur.level === 25;
    if (summary) {
      summary.textContent = isGod
        ? `You ascended all the way to Lv. 25 God with ${state.karma.toLocaleString()} Karma! Reincarnating records a golden Divine Crown in your Hall of Past Lives and begins Lifetime #${state.lifetimeCount + 1}.`
        : `You reached Lv. 24 Demigod with ${state.karma.toLocaleString()} Karma. Reincarnate now to log this lifetime, or stay and gather 3 Hidden Gifts to ascend into Lv. 25 God.`;
    }
    if (input) {
      input.value = (state.lifetimeName || '').trim() || `Draft ${state.lifetimeCount}`;
    }
    dialog?.showModal();
  }

  function confirmReincarnation() {
    const state = E.state;
    const dialog = document.getElementById('reincarnate-dialog');
    const input = document.getElementById('lifetime-name-input');
    const cur = E.getCurrentLevelCreature();
    const name = (input?.value || '').trim() || `Lifetime #${state.lifetimeCount}`;
    const today = new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit' });

    state.pastLives.unshift({
      id: 'pl-' + Date.now(),
      name,
      characterName: (state.characterName || '').trim(),
      creatureId: cur.id,
      creatureName: cur.name,
      words: state.karma,
      peakWpm: state.peakWpm || 0,
      mode: state.mode,
      godAscended: cur.level === 25,
      date: today
    });

    state.lifetimeCount += 1;
    state.karma = 0;
    state.isPebble = false;
    state.pebbleReviveWords = 0;
    state.equippedMutationId = null;
    state.pastLifeHalo = true;
    state.inkDrops += 100;
    dialog?.close();
    state.popoverTab = 'habitat';
    E.setToast(`Reincarnated! "${state.lifetimeName}" begins Life #${state.lifetimeCount} (+100 Ink).`);
    E.saveState();
    if (E.runtime.onSyncUI) E.runtime.onSyncUI();
  }

  return { render, openReincarnateDialog, confirmReincarnation };
})();
