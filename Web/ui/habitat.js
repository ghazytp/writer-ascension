// Writer Ascension — Habitat Tab View & Live Canvas Renderer
window.WA_UI_HABITAT = (() => {
  const DATA = window.TTT_DATA;
  const SPRITES = window.TTT_SPRITES;
  const EVENTS = window.WA_EVENTS;
  const E = window.WA_ENGINE;

  function drawCanvas() {
    const cv = document.getElementById('popover-habitat-canvas');
    if (!cv) return;
    const state = E.state;
    const ctx = cv.getContext('2d');
    const isNothingness = state.equippedScenery === 'empty';
    SPRITES.drawHabitatScene(ctx, {
      sceneryId: state.equippedScenery,
      moodId: isNothingness ? 'clear' : state.ambientMood,
      creatureId: E.getDisplayedCreatureId(),
      hatId: state.equippedHat,
      visitorId: EVENTS.getVisitorSpriteId(state.pendingVisitor),
      equippedProps: isNothingness ? [] : state.equippedProps,
      frame: state.reducedMotion ? 0 : state.animFrame,
      state: E.getCreatureVisualState(),
      stealth: state.stealthMode,
      darkBg: state.macosTheme === 'dark',
      pastLifeHalo: state.pastLifeHalo && state.pastLives.length > 0,
      potionOops: Date.now() < state.potionOopsUntil,
      colorVariant: state.equippedColorVariant,
      expressionFx: state.equippedExpressionFx,
      characterName: state.characterName
    });
  }

  function render(body, toastMarkup) {
    const state = E.state;
    const lvlCreature = E.getCurrentLevelCreature();
    const displayMeta = E.getDisplayedCreatureMeta();
    const tierMeta = DATA.TIERS.find(t => t.id === lvlCreature.tier) || DATA.TIERS[1];
    const evo = E.getNextEvolutionInfo();
    const giftsCount = E.getHiddenGiftCount();

    const canReincarnate = !state.isPebble && lvlCreature.level >= 24;
    const moodObj = DATA.AMBIENT_MOODS.find(m => m.id === state.ambientMood) || DATA.AMBIENT_MOODS[0];
    const visualState = E.getCreatureVisualState();
    const liveWpm = E.getLiveWpm();
    const clockWin = E.getActiveClockWindow();
    const stateTagLabel = liveWpm > 0
      ? `${liveWpm} wpm · ${E.getWpmRank(liveWpm)}`
      : visualState === 'flow'
        ? 'Flow Aura'
        : visualState === 'typing'
          ? 'Typing'
          : visualState === 'sleep'
            ? 'Napping'
            : visualState === 'hell'
              ? 'Behind Quota'
              : 'Idle';

    const encBanner = state.activeEncounter ? (() => {
      const enc = EVENTS.findEncounter(state.activeEncounter.id);
      if (!enc) return '';
      const pct = Math.min(100, Math.round((state.activeEncounter.progressWords / enc.wordsRequired) * 100));
      return `
        <div class="notice-box is-gold od-stack" style="--od-gap: 4px;">
          <div class="od-row" style="justify-content: space-between;">
            <strong>${E.escapeHtml(enc.name)}</strong>
            <span class="mono">${state.activeEncounter.progressWords}/${enc.wordsRequired}w</span>
          </div>
          <div class="progress-track"><div class="progress-fill" style="width:${pct}%;"></div></div>
        </div>
      `;
    })() : '';

    body.innerHTML = `
      <div class="od-stack" style="--od-gap: 12px;">
        ${toastMarkup}
        ${encBanner}
        <div class="habitat-stage-card">
          <canvas id="popover-habitat-canvas" class="pixel-art habitat-canvas" width="320" height="176"></canvas>
          <div class="habitat-overlay-top">
            <span class="scene-tag ${state.mode === 'hell' ? 'is-hell' : ''}">${state.mode === 'hell' ? 'Hell Mode' : 'Mindful'}</span>
            <span class="scene-tag ${visualState === 'flow' ? 'is-flow' : ''}">${stateTagLabel}</span>
          </div>
          <div class="habitat-overlay-right">
            <span class="scene-tag">${E.escapeHtml(clockWin ? clockWin.label : moodObj.name)}</span>
          </div>
          <div class="habitat-quote-box">
            <div class="creature-headline">
              <span class="creature-tier-label mono">${state.lifetimeName ? `${E.escapeHtml(state.lifetimeName)} · ` : ''}${state.isPebble ? 'Lv. 0 · Penalty' : `Lv. ${lvlCreature.level} · ${tierMeta.short}`}</span>
              <h2 class="creature-name-px">${E.escapeHtml(displayMeta.name)}</h2>
            </div>
            <p class="creature-flavor">"${E.escapeHtml(displayMeta.flavor)}"</p>
            ${(displayMeta.signatureFx || state.equippedMutationId || state.equippedColorVariant !== 'classic' || state.equippedExpressionFx !== 'none') ? `
              <div class="od-cluster" style="--od-gap: 6px; margin-top: 6px;">
                ${displayMeta.signatureFx ? `<span class="tier-pill is-divine">Divine FX: ${E.escapeHtml(displayMeta.signatureFx.name)}</span>` : ''}
                ${state.equippedColorVariant !== 'classic' ? `<span class="tier-pill">${E.escapeHtml((DATA.COLOR_VARIANTS.find(v => v.id === state.equippedColorVariant) || DATA.COLOR_VARIANTS[0]).name)}</span>` : ''}
                ${state.equippedExpressionFx !== 'none' ? `<span class="tier-pill">Aura: ${E.escapeHtml((DATA.EXPRESSION_FX.find(f => f.id === state.equippedExpressionFx) || DATA.EXPRESSION_FX[0]).short)}</span>` : ''}
                ${(state.equippedColorVariant !== 'classic' || state.equippedExpressionFx !== 'none') ? `<button type="button" class="btn btn-sm btn-ghost" data-action="clear-variant-fx">Reset Aura</button>` : ''}
                ${state.equippedMutationId ? `<button type="button" class="btn btn-sm btn-ghost" data-action="clear-mutation">Return to Lv. ${lvlCreature.level}</button>` : ''}
              </div>
            ` : ''}
          </div>
        </div>

        <div class="progress-panel od-stack" style="--od-gap: 6px;">
          <div class="od-row" style="justify-content: space-between; font-size: 11.5px;">
            <div class="od-row" style="--od-gap: 6px;">
              ${evo.nextCreatureId ? `<span class="next-preview-thumb" title="Next evolution preview"><canvas id="next-creature-canvas" class="pixel-art" width="20" height="20"></canvas></span>` : ''}
              <strong style="color: var(--ink-primary);">${E.escapeHtml(evo.nextName)}</strong>
            </div>
            <span class="mono" style="color: var(--ink-secondary);">${evo.atMax ? 'Max Ascension' : `${evo.remaining.toLocaleString()}w left`}</span>
          </div>
          <div class="progress-track" style="height:5px;" aria-label="Evolution progress">
            <div class="progress-fill ${state.mode === 'hell' ? 'is-hell' : ''}" style="width: ${evo.pct}%;"></div>
          </div>
          <div class="compact-stat-bar">
            <span class="compact-stat-chip mono">${state.todayWords}w <span class="lbl">${state.mode === 'hell' ? `/ ${state.hellDailyQuota}w` : 'today'}</span></span>
            ${liveWpm > 0
              ? `<span class="compact-stat-chip mono" title="Live typing speed">${liveWpm} <span class="lbl">wpm</span></span>`
              : ((state.peakWpm || 0) > 0
                ? `<span class="compact-stat-chip mono" title="Peak typing speed">${state.peakWpm} <span class="lbl">peak</span></span>`
                : '')}
            <span class="compact-stat-chip mono">${E.inkIconSvg(12)} ${state.inkDrops}</span>
            ${giftsCount > 0 ? `<span class="compact-stat-chip mono" title="Hidden Gifts discovered">✦ ${giftsCount}/3</span>` : ''}
          </div>
        </div>

        ${evo.cappedByGifts ? `
          <div class="notice-box is-gold">
            <strong>Demigod Hint:</strong> You reached 20,000w! Discover <strong>${3 - giftsCount} more Hidden Gift(s)</strong> (check Events or Secret Achievements) to ascend into <strong>Lv. 25 God</strong>.
          </div>
        ` : ''}

        ${state.isPebble ? `
          <div class="notice-box is-hell">
            <strong>Hell Mode Shame Form:</strong> Write <strong>${Math.max(0, 150 - state.pebbleReviveWords)} more words</strong> to revive ${state.characterName ? E.escapeHtml(state.characterName) : 'from Pebble'} back to Bacteria.
          </div>
        ` : ''}

        <div class="quick-actions-grid">
          ${(() => {
            const sprintCfg = E.getSprintConfig();
            const activeLabel = `${state.sprint.wordsDone}/${state.sprint.targetWords}w · ${E.formatSprintClock(state.sprint.secondsLeft)}`;
            const idleLabel = `Start ${sprintCfg.targetWords}w Sprint`;
            const tip = state.sprint.active
              ? 'Click to cancel active sprint'
              : `${sprintCfg.targetWords} words in ${sprintCfg.minutes} min (+${sprintCfg.baseInk} Ink & Relic)`;
            return `
              <button type="button" id="btn-sprint-toggle" class="btn ${state.sprint.active ? 'btn-primary' : ''}" data-action="toggle-sprint" title="${tip}">
                ${state.sprint.active ? activeLabel : idleLabel}
              </button>
            `;
          })()}
          <button type="button" class="btn" data-action="cycle-mood">
            Mood: ${E.escapeHtml(moodObj.name.split(' ')[0])}
          </button>
          <button type="button" class="btn" data-action="jump-pop-tab" data-target="shop">
            Open Shop
          </button>
          <button type="button" class="btn ${canReincarnate ? 'btn-primary' : ''}" data-action="open-reincarnate" ${canReincarnate ? '' : 'disabled'}>
            Reincarnate
          </button>
        </div>
      </div>
    `;

    drawCanvas();

    if (evo.nextCreatureId) {
      const nextCv = document.getElementById('next-creature-canvas');
      if (nextCv) {
        const nctx = nextCv.getContext('2d');
        nctx.imageSmoothingEnabled = false;
        nctx.clearRect(0, 0, nextCv.width, nextCv.height);
        SPRITES.drawCreature(nctx, {
          creatureId: evo.nextCreatureId,
          scale: 1,
          ox: 0,
          oy: 0,
          frame: 0,
          state: 'idle',
          darkBg: state.macosTheme === 'dark'
        });
      }
    }
  }

  return { render, drawCanvas };
})();
