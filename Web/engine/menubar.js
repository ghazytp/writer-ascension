// Writer Ascension — Offscreen 2x Retina macOS Menu Bar Sprite & Visitor Bridge
window.WA_MENUBAR = (() => {
  const DATA = window.TTT_DATA;
  const SPRITES = window.TTT_SPRITES;
  const EVENTS = window.WA_EVENTS;
  const ENGINE = window.WA_ENGINE;

  const mbCanvas = document.createElement('canvas');
  mbCanvas.width = 40;
  mbCanvas.height = 40;
  const mbCtx = mbCanvas.getContext('2d');

  const mbVisitorCanvas = document.createElement('canvas');
  mbVisitorCanvas.width = 40;
  mbVisitorCanvas.height = 40;
  const mbVisitorCtx = mbVisitorCanvas.getContext('2d');

  let lastMenuBarPush = 0;

  function pushUpdate(force = false) {
    const now = Date.now();
    if (!force && now - lastMenuBarPush < 180) return;
    lastMenuBarPush = now;

    const state = ENGINE.state;
    const frame = state.reducedMotion ? 0 : state.animFrame;
    const visState = ENGINE.getCreatureVisualState();
    const dispId = ENGINE.getDisplayedCreatureId();
    const lvlCreature = ENGINE.getCurrentLevelCreature();
    const evo = ENGINE.getNextEvolutionInfo();
    const pal = DATA.PALETTES.find(p => p.id === state.equippedPalette) || DATA.PALETTES[0];
    // Use real macOS Menu Bar Light/Dark appearance so monochrome & colors always have crisp contrast
    const isDarkBar = !!ENGINE.runtime.isDarkMenuBar;

    mbCtx.imageSmoothingEnabled = false;
    mbCtx.clearRect(0, 0, mbCanvas.width, mbCanvas.height);
    SPRITES.drawCreature(mbCtx, {
      creatureId: dispId,
      hatId: state.equippedHat,
      scale: 2,
      ox: 0,
      oy: 0,
      frame,
      state: visState,
      stealth: state.stealthMode,
      darkBg: isDarkBar,
      pastLifeHalo: state.pastLifeHalo && state.pastLives.length > 0,
      potionOops: now < state.potionOopsUntil,
      colorVariant: state.equippedColorVariant,
      expressionFx: state.equippedExpressionFx
    });

    const barColorHex = state.mode === 'hell'
      ? '#BF493B'
      : (visState === 'flow' ? '#D4A034' : (isDarkBar ? (pal.darkBar || pal.bar) : pal.bar));

    let visitorSpriteDataUrl = '';
    if (state.pendingVisitor && SPRITES.drawVisitor) {
      mbVisitorCtx.imageSmoothingEnabled = false;
      mbVisitorCtx.clearRect(0, 0, mbVisitorCanvas.width, mbVisitorCanvas.height);
      SPRITES.drawVisitor(mbVisitorCtx, {
        visitorId: EVENTS.getVisitorSpriteId(state.pendingVisitor),
        scale: 2,
        frame,
        stealth: state.stealthMode,
        darkBg: isDarkBar
      });
      visitorSpriteDataUrl = mbVisitorCanvas.toDataURL('image/png');
    }

    ENGINE.postNative('menuBarUpdate', {
      spriteDataUrl: mbCanvas.toDataURL('image/png'),
      visitorSpriteDataUrl,
      progress: evo.pct / 100.0,
      todayWords: state.todayWords,
      level: state.isPebble ? 0 : lvlCreature.level,
      preset: state.menuBarPreset,
      stealth: state.stealthMode,
      barColorHex,
      hasDot: !!(state.pendingVisitor || state.pendingRelic),
      isHellWarn: state.mode === 'hell' && state.todayWords < state.hellDailyQuota,
      encounterTag: state.activeEncounter ? (EVENTS.findEncounter(state.activeEncounter.id)?.name.split(' ')[0] || '') : ''
    });
  }

  return { pushUpdate };
})();
