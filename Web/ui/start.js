// Writer Ascension — Start Screen (First Launch, After Reincarnation, or New Lifetime)
window.WA_UI_START = (() => {
  const SPRITES = window.TTT_SPRITES;
  const E = window.WA_ENGINE;

  const RANDOM_NAMES = [
    'Mochi', 'Pip', 'Inkblot', 'Scribble', 'Nib', 'Quill',
    'Noodle', 'Boba', 'Moss', 'Bean', 'Clover', 'Biscuit',
    'Wisp', 'Fizz', 'Fig', 'Marlowe', 'Pebbleton', 'Smudge'
  ];

  let draft = {
    characterName: '',
    lifetimeName: 'Draft 1',
    mode: 'mindful',
    scalePreset: 'standard',
    hellDailyQuota: 500
  };

  function prepare({ canCancel = false } = {}) {
    const state = E.state;
    const nextNum = (state.projects ? state.projects.length : 0) + 1;
    draft = {
      characterName: '',
      lifetimeName: `Draft ${nextNum}`,
      mode: 'mindful',
      scalePreset: 'standard',
      hellDailyQuota: 500
    };
    E.runtime.screen = 'create';
    E.runtime.startScreenCanCancel = canCancel;
  }

  function pickRandomName() {
    const pool = RANDOM_NAMES.filter(n => n !== draft.characterName);
    draft.characterName = pool[Math.floor(Math.random() * pool.length)] || 'Mochi';
  }

  function syncDraftFromDom() {
    const charInput = document.getElementById('start-char-name');
    const lifeInput = document.getElementById('start-life-name');
    if (charInput) draft.characterName = charInput.value;
    if (lifeInput) draft.lifetimeName = lifeInput.value;
  }

  function drawPreviewCanvas() {
    const cv = document.getElementById('start-creature-canvas');
    if (!cv) return;
    const ctx = cv.getContext('2d');
    const state = E.state;
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, cv.width, cv.height);
    SPRITES.drawCreature(ctx, {
      creatureId: 'bacteria',
      hatId: state.equippedHat || 'none',
      scale: 2,
      ox: 4,
      oy: 4,
      frame: state.reducedMotion ? 0 : state.animFrame,
      state: 'idle',
      stealth: state.stealthMode,
      darkBg: state.macosTheme === 'dark',
      pastLifeHalo: state.pastLifeHalo && state.pastLives.length > 0
    });
  }

  function render(body, toastMarkup) {
    const state = E.state;
    const rt = E.runtime;
    const isFreshFirst = (state.projects || []).length === 0 && state.pastLives.length === 0;

    const heading = isFreshFirst ? 'Writer Ascension' : 'New Project';
    const subheading = isFreshFirst
      ? 'Type anywhere on your Mac to evolve from Bacteria to God.'
      : 'Creates a fresh character slot · keeps all other projects, items & Ink.';

    const modeHint = draft.mode === 'hell'
      ? 'Hell: Miss daily quota → decay 1 level down to Pebble.'
      : 'Mindful: Zero demotion. Creature naps peacefully on breaks.';

    const scaleHint = draft.scalePreset === 'short'
      ? '5k Short: Fast pace (~5,000w) — great for essays or short stories.'
      : draft.scalePreset === 'novel'
        ? '50k Novel: Long journey (~50,000w) — ~1 evolution per chapter.'
        : '15k Standard: Balanced pace (~15,000w–20,000w) for multi-week drafts.';

    body.innerHTML = `
      <div class="od-stack" style="--od-gap: 10px;">
        ${toastMarkup}

        <div class="start-hero-card">
          <div class="start-hero-sprite">
            <canvas id="start-creature-canvas" class="pixel-art" width="48" height="48"></canvas>
          </div>
          <div class="od-fill od-field" style="--od-gap: 2px;">
            <strong style="font-size: 13.5px; color: var(--ink-primary);">${E.escapeHtml(heading)}</strong>
            <span style="font-size: 10.5px; color: var(--ink-muted); line-height: 1.35;">${E.escapeHtml(subheading)}</span>
          </div>
        </div>

        <div class="start-form-group">
          <label class="start-label" for="start-char-name">Character Name <span style="opacity:0.6;">(optional)</span></label>
          <div class="od-row" style="--od-gap: 6px;">
            <input type="text" id="start-char-name" class="start-input od-fill" placeholder="e.g. Mochi, Pip, Quill..." maxlength="24" value="${E.escapeHtml(draft.characterName)}">
            <button type="button" class="btn btn-sm" data-action="start-random-name" title="Random cute name">🎲</button>
          </div>
        </div>

        <div class="start-form-group">
          <label class="start-label" for="start-life-name">Lifetime / Project Name</label>
          <input type="text" id="start-life-name" class="start-input" placeholder="Draft 1" maxlength="40" value="${E.escapeHtml(draft.lifetimeName)}">
          <span class="start-hint">One Lifetime tracks a book or draft from Lv. 1 → Lv. 25.</span>
        </div>

        <div class="start-form-group">
          <div class="od-row" style="justify-content: space-between;">
            <span class="start-label">Mode</span>
            <div class="seg-control" style="width: 170px;">
              <button type="button" class="seg-btn" data-action="start-set-mode" data-id="mindful" aria-pressed="${draft.mode === 'mindful' ? 'true' : 'false'}">Mindful</button>
              <button type="button" class="seg-btn" data-action="start-set-mode" data-id="hell" aria-pressed="${draft.mode === 'hell' ? 'true' : 'false'}">Hell</button>
            </div>
          </div>
          <span class="start-hint">${E.escapeHtml(modeHint)}</span>
        </div>

        ${draft.mode === 'hell' ? `
          <div class="start-form-group">
            <div class="od-row" style="justify-content: space-between;">
              <span class="start-label">Daily Quota</span>
              <div class="seg-control" style="width: 170px;">
                <button type="button" class="seg-btn" data-action="start-set-quota" data-id="300" aria-pressed="${draft.hellDailyQuota === 300 ? 'true' : 'false'}">300w</button>
                <button type="button" class="seg-btn" data-action="start-set-quota" data-id="500" aria-pressed="${draft.hellDailyQuota === 500 ? 'true' : 'false'}">500w</button>
                <button type="button" class="seg-btn" data-action="start-set-quota" data-id="1000" aria-pressed="${draft.hellDailyQuota === 1000 ? 'true' : 'false'}">1000w</button>
              </div>
            </div>
          </div>
        ` : ''}

        <div class="start-form-group">
          <div class="od-row" style="justify-content: space-between;">
            <span class="start-label">Lifetime Scale</span>
            <div class="seg-control" style="width: 170px;">
              <button type="button" class="seg-btn" data-action="start-set-scale" data-id="short" aria-pressed="${draft.scalePreset === 'short' ? 'true' : 'false'}">5k</button>
              <button type="button" class="seg-btn" data-action="start-set-scale" data-id="standard" aria-pressed="${draft.scalePreset === 'standard' ? 'true' : 'false'}">15k</button>
              <button type="button" class="seg-btn" data-action="start-set-scale" data-id="novel" aria-pressed="${draft.scalePreset === 'novel' ? 'true' : 'false'}">50k</button>
            </div>
          </div>
          <span class="start-hint">${E.escapeHtml(scaleHint)}</span>
        </div>

        <div class="od-row" style="--od-gap: 6px; padding-top: 2px;">
          ${rt.startScreenCanCancel ? `<button type="button" class="btn" data-action="start-cancel">Cancel</button>` : ''}
          <button type="button" class="btn btn-primary od-fill" data-action="start-confirm">Begin Project</button>
        </div>
      </div>
    `;

    drawPreviewCanvas();
  }

  function handleAction(action, id) {
    if (action === 'start-random-name') {
      syncDraftFromDom();
      pickRandomName();
      return 'rerender';
    }
    if (action === 'start-set-mode') {
      syncDraftFromDom();
      draft.mode = id === 'hell' ? 'hell' : 'mindful';
      return 'rerender';
    }
    if (action === 'start-set-quota') {
      syncDraftFromDom();
      draft.hellDailyQuota = Number(id) || 500;
      return 'rerender';
    }
    if (action === 'start-set-scale') {
      syncDraftFromDom();
      draft.scalePreset = id;
      return 'rerender';
    }
    if (action === 'start-cancel') {
      E.runtime.screen = E.state.projects.length > 0 ? 'lobby' : 'project';
      E.runtime.startScreenCanCancel = false;
      return 'sync';
    }
    if (action === 'start-confirm') {
      syncDraftFromDom();
      E.createProject({
        characterName: draft.characterName,
        lifetimeName: draft.lifetimeName,
        mode: draft.mode,
        scalePreset: draft.scalePreset,
        hellDailyQuota: draft.hellDailyQuota
      });
      return 'sync';
    }
    return false;
  }

  return { prepare, render, drawPreviewCanvas, handleAction };
})();
