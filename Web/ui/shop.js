// Writer Ascension — Shop Tab View, Live Character Preview Stage & Cosmetic Actions
window.WA_UI_SHOP = (() => {
  const DATA = window.TTT_DATA;
  const SPRITES = window.TTT_SPRITES;
  const E = window.WA_ENGINE;

  const emptyPreview = () => ({ hat: null, scenery: null, prop: null, fx: null, variant: null, form: null, label: '' });
  let preview = emptyPreview();

  function clearPreview() {
    preview = emptyPreview();
  }

  function setPreview(type, id, label) {
    preview = emptyPreview();
    preview[type] = id;
    preview.label = label || id;
  }

  function drawPreviewCanvas() {
    const cv = document.getElementById('shop-preview-canvas');
    if (!cv) return;
    const state = E.state;
    const ctx = cv.getContext('2d');
    const activeScenery = preview.scenery || state.equippedScenery;
    const isNothingness = activeScenery === 'empty';
    const previewProps = preview.prop
      ? (state.equippedProps.includes(preview.prop) ? state.equippedProps : [...state.equippedProps, preview.prop])
      : state.equippedProps;
    SPRITES.drawHabitatScene(ctx, {
      sceneryId: activeScenery,
      moodId: isNothingness ? 'clear' : state.ambientMood,
      creatureId: preview.form || E.getDisplayedCreatureId(),
      hatId: preview.hat !== null ? preview.hat : state.equippedHat,
      visitorId: null,
      equippedProps: isNothingness ? [] : previewProps,
      frame: state.reducedMotion ? 0 : state.animFrame,
      state: 'idle',
      stealth: state.stealthMode,
      darkBg: state.macosTheme === 'dark',
      pastLifeHalo: state.pastLifeHalo && state.pastLives.length > 0,
      potionOops: Date.now() < state.potionOopsUntil,
      colorVariant: preview.variant || state.equippedColorVariant,
      expressionFx: preview.fx !== null ? preview.fx : state.equippedExpressionFx,
      characterName: state.characterName
    });
  }

  function render(body, toastMarkup) {
    const state = E.state;
    const categories = [
      { id: 'hats', label: 'Hats' },
      { id: 'scenery', label: 'Scenery' },
      { id: 'props', label: 'Props' },
      { id: 'palettes', label: 'Palettes' },
      { id: 'aura', label: 'Aura' },
      { id: 'forms', label: 'Forms' }
    ];

    let listHtml = '';
    if (state.shopCategory === 'hats') {
      listHtml = DATA.HATS.map(hat => {
        const owned = state.ownedHats.includes(hat.id);
        const equipped = state.equippedHat === hat.id;
        const previewing = preview.hat === hat.id;
        return `
          <div class="shop-item-row ${equipped ? 'is-equipped' : ''} ${previewing ? 'is-previewing' : ''}" data-preview-type="hat" data-preview-id="${hat.id}" data-preview-label="${E.escapeHtml(hat.name)}">
            <div class="shop-thumb">
              ${hat.id === 'none'
                ? '<span style="font-size:11px;color:var(--ink-muted);font-weight:700;">None</span>'
                : `<canvas class="pixel-art" data-shop-hat="${hat.id}" width="40" height="40"></canvas>`}
            </div>
            <div class="od-fill od-field" style="--od-gap: 2px;">
              <span style="font-size:12.5px;font-weight:700;">${E.escapeHtml(hat.name)}</span>
              <span style="font-size:10.5px;color:var(--ink-muted);">${E.escapeHtml(hat.note)}</span>
            </div>
            <div class="od-fixed">
              ${equipped
                ? `<span class="tier-pill">Equipped</span>`
                : owned
                  ? `<button type="button" class="btn btn-sm" data-action="equip-hat" data-id="${hat.id}">Equip</button>`
                  : `<button type="button" class="btn btn-sm btn-primary" data-action="buy-hat" data-id="${hat.id}" ${state.inkDrops < hat.price ? 'disabled' : ''}>${E.inkIconSvg(12)} ${hat.price}</button>`}
            </div>
          </div>
        `;
      }).join('');
    } else if (state.shopCategory === 'scenery') {
      listHtml = DATA.SCENERIES.map(sc => {
        const owned = state.ownedSceneries.includes(sc.id);
        const equipped = state.equippedScenery === sc.id;
        const previewing = preview.scenery === sc.id;
        const displayName = sc.id === 'empty' ? 'Nothingness' : sc.name;
        const displayTag = sc.id === 'empty' ? 'Void' : sc.tag;
        return `
          <div class="shop-item-row ${equipped ? 'is-equipped' : ''} ${previewing ? 'is-previewing' : ''}" data-preview-type="scenery" data-preview-id="${sc.id}" data-preview-label="${E.escapeHtml(displayName)}">
            <div class="od-fill od-field" style="--od-gap: 2px;">
              <span style="font-size:12.5px;font-weight:700;">${E.escapeHtml(displayName)} <span style="font-size:10.5px;font-weight:600;color:var(--ink-muted);">· ${E.escapeHtml(displayTag)}</span></span>
              <span style="font-size:10.5px;color:var(--ink-muted);">${E.escapeHtml(sc.desc)}</span>
            </div>
            <div class="od-fixed">
              ${equipped
                ? `<span class="tier-pill">Active</span>`
                : owned
                  ? `<button type="button" class="btn btn-sm" data-action="equip-scenery" data-id="${sc.id}">Use</button>`
                  : `<button type="button" class="btn btn-sm btn-primary" data-action="buy-scenery" data-id="${sc.id}" ${state.inkDrops < sc.price ? 'disabled' : ''}>${E.inkIconSvg(12)} ${sc.price}</button>`}
            </div>
          </div>
        `;
      }).join('');
    } else if (state.shopCategory === 'props') {
      listHtml = DATA.PROPS.map(pr => {
        const owned = state.ownedProps.includes(pr.id);
        const equipped = state.equippedProps.includes(pr.id);
        const previewing = preview.prop === pr.id;
        return `
          <div class="shop-item-row ${equipped ? 'is-equipped' : ''} ${previewing ? 'is-previewing' : ''}" data-preview-type="prop" data-preview-id="${pr.id}" data-preview-label="${E.escapeHtml(pr.name)}">
            <div class="shop-thumb">
              <canvas class="pixel-art" data-shop-prop="${pr.id}" width="36" height="36"></canvas>
            </div>
            <div class="od-fill od-field" style="--od-gap: 2px;">
              <span style="font-size:12.5px;font-weight:700;">${E.escapeHtml(pr.name)}</span>
              <span style="font-size:10.5px;color:var(--ink-muted);">${E.escapeHtml(pr.desc)}</span>
            </div>
            <div class="od-fixed">
              ${owned
                ? `<button type="button" class="btn btn-sm ${equipped ? 'btn-primary' : ''}" data-action="toggle-prop" data-id="${pr.id}">${equipped ? 'Placed' : 'Place'}</button>`
                : `<button type="button" class="btn btn-sm btn-primary" data-action="buy-prop" data-id="${pr.id}" ${state.inkDrops < pr.price ? 'disabled' : ''}>${E.inkIconSvg(12)} ${pr.price}</button>`}
            </div>
          </div>
        `;
      }).join('');
    } else if (state.shopCategory === 'palettes') {
      listHtml = DATA.PALETTES.map(pal => {
        const owned = state.ownedPalettes.includes(pal.id);
        const equipped = state.equippedPalette === pal.id;
        return `
          <div class="shop-item-row ${equipped ? 'is-equipped' : ''}">
            <div class="shop-thumb">
              <span class="swatch-dot" style="background:${pal.bar};"></span>
            </div>
            <div class="od-fill od-field" style="--od-gap: 2px;">
              <span style="font-size:12.5px;font-weight:700;">${E.escapeHtml(pal.name)}</span>
              <span style="font-size:10.5px;color:var(--ink-muted);">${E.escapeHtml(pal.desc)}</span>
            </div>
            <div class="od-fixed">
              ${equipped
                ? `<span class="tier-pill">Active</span>`
                : owned
                  ? `<button type="button" class="btn btn-sm" data-action="equip-palette" data-id="${pal.id}">Apply</button>`
                  : `<button type="button" class="btn btn-sm btn-primary" data-action="buy-palette" data-id="${pal.id}" ${state.inkDrops < pal.price ? 'disabled' : ''}>${E.inkIconSvg(12)} ${pal.price}</button>`}
            </div>
          </div>
        `;
      }).join('');
    } else if (state.shopCategory === 'aura') {
      const ownedAuras = state.ownedAuras || ['none'];
      const fxHtml = DATA.EXPRESSION_FX.map(fx => {
        const owned = ownedAuras.includes(fx.id) || (fx.price || 0) === 0;
        const active = state.equippedExpressionFx === fx.id;
        const previewing = preview.fx === fx.id;
        return `
          <div class="shop-item-row ${active ? 'is-equipped' : ''} ${previewing ? 'is-previewing' : ''}" data-preview-type="fx" data-preview-id="${fx.id}" data-preview-label="${E.escapeHtml(fx.name)}">
            <div class="shop-thumb">
              ${fx.id === 'none'
                ? '<span style="font-size:10px;color:var(--ink-muted);font-weight:700;">Off</span>'
                : `<canvas class="pixel-art" data-shop-fx="${fx.id}" width="36" height="36"></canvas>`}
            </div>
            <div class="od-fill od-field" style="--od-gap: 2px;">
              <span style="font-size:12.5px;font-weight:700;">${E.escapeHtml(fx.name)}</span>
              <span style="font-size:10.5px;color:var(--ink-muted);">${E.escapeHtml(fx.desc)}</span>
            </div>
            <div class="od-fixed">
              ${active
                ? `<span class="tier-pill">Active</span>`
                : owned
                  ? `<button type="button" class="btn btn-sm" data-action="equip-fx" data-id="${fx.id}">Use</button>`
                  : `<button type="button" class="btn btn-sm btn-primary" data-action="buy-fx" data-id="${fx.id}" ${state.inkDrops < fx.price ? 'disabled' : ''}>${E.inkIconSvg(12)} ${fx.price}</button>`}
            </div>
          </div>
        `;
      }).join('');

      const ownedVariants = state.ownedColorVariants || ['classic'];
      const variantHtml = DATA.COLOR_VARIANTS.map(v => {
        const owned = ownedVariants.includes(v.id) || (v.price || 0) === 0;
        const active = state.equippedColorVariant === v.id;
        const previewing = preview.variant === v.id;
        const displayName = v.id === 'classic' ? 'None' : v.name;
        const displayDesc = v.id === 'classic' ? 'Original pixel palette with no shader.' : v.desc;
        return `
          <div class="shop-item-row ${active ? 'is-equipped' : ''} ${previewing ? 'is-previewing' : ''}" data-preview-type="variant" data-preview-id="${v.id}" data-preview-label="${E.escapeHtml(displayName)}">
            <div class="shop-thumb">
              ${v.id === 'classic'
                ? '<span style="font-size:10px;color:var(--ink-muted);font-weight:700;">Off</span>'
                : `<span class="swatch-dot" style="background:${v.swatch};"></span>`}
            </div>
            <div class="od-fill od-field" style="--od-gap: 2px;">
              <span style="font-size:12.5px;font-weight:700;">${E.escapeHtml(displayName)}</span>
              <span style="font-size:10.5px;color:var(--ink-muted);">${E.escapeHtml(displayDesc)}</span>
            </div>
            <div class="od-fixed">
              ${active
                ? `<span class="tier-pill">Active</span>`
                : owned
                  ? `<button type="button" class="btn btn-sm" data-action="equip-variant" data-id="${v.id}">Apply</button>`
                  : `<button type="button" class="btn btn-sm btn-primary" data-action="buy-variant" data-id="${v.id}" ${state.inkDrops < v.price ? 'disabled' : ''}>${E.inkIconSvg(12)} ${v.price}</button>`}
            </div>
          </div>
        `;
      }).join('');

      listHtml = `
        <strong style="font-size:11px;color:var(--ink-secondary);margin-top:2px;">Auras (Menu Bar + Habitat)</strong>
        ${fxHtml}
        <strong style="font-size:11px;color:var(--ink-secondary);margin-top:6px;">Chroma Shaders</strong>
        ${variantHtml}
      `;
    } else {
      const curLvl = E.getCurrentLevelCreature();
      const maxLv = Math.max(state.maxUnlockedLevel || 1, curLvl.level);
      const unlockedForms = DATA.CREATURES.filter(c => c.level >= 1 && c.level <= maxLv);
      const autoActive = !state.equippedFormId;

      const autoRow = `
        <div class="shop-item-row ${autoActive ? 'is-equipped' : ''}" data-preview-type="form" data-preview-id="${curLvl.id}" data-preview-label="Auto (${E.escapeHtml(curLvl.name)})">
          <div class="shop-thumb">
            <canvas class="pixel-art" data-shop-form="${curLvl.id}" width="36" height="36"></canvas>
          </div>
          <div class="od-fill od-field" style="--od-gap: 2px;">
            <span style="font-size:12.5px;font-weight:700;">Auto (Latest · Lv. ${curLvl.level})</span>
            <span style="font-size:10.5px;color:var(--ink-muted);">Always displays your newest evolution.</span>
          </div>
          <div class="od-fixed">
            ${autoActive
              ? `<span class="tier-pill">Active</span>`
              : `<button type="button" class="btn btn-sm" data-action="equip-form" data-id="">Use</button>`}
          </div>
        </div>
      `;

      const formRows = unlockedForms.slice().reverse().map(c => {
        const active = state.equippedFormId === c.id;
        const previewing = preview.form === c.id;
        return `
          <div class="shop-item-row ${active ? 'is-equipped' : ''} ${previewing ? 'is-previewing' : ''}" data-preview-type="form" data-preview-id="${c.id}" data-preview-label="${E.escapeHtml(c.name)}">
            <div class="shop-thumb">
              <canvas class="pixel-art" data-shop-form="${c.id}" width="36" height="36"></canvas>
            </div>
            <div class="od-fill od-field" style="--od-gap: 2px;">
              <span style="font-size:12.5px;font-weight:700;">${E.escapeHtml(c.name)}</span>
              <span style="font-size:10.5px;color:var(--ink-muted);">Lv. ${c.level} · ${E.escapeHtml(c.subtitle || '')}</span>
            </div>
            <div class="od-fixed">
              ${active
                ? `<span class="tier-pill">Active</span>`
                : `<button type="button" class="btn btn-sm" data-action="equip-form" data-id="${c.id}">Use</button>`}
            </div>
          </div>
        `;
      }).join('');

      listHtml = `
        <strong style="font-size:11px;color:var(--ink-secondary);margin-top:2px;">Unlocked Forms (${unlockedForms.length}/25)</strong>
        ${autoRow}
        ${formRows}
      `;
    }

    const hasPreview = !!(preview.hat !== null || preview.scenery || preview.prop || preview.fx !== null || preview.variant || preview.form);

    body.innerHTML = `
      <div class="od-stack" style="--od-gap: 8px;">
        ${toastMarkup}
        <div class="shop-preview-card">
          <canvas id="shop-preview-canvas" class="pixel-art shop-preview-canvas" width="320" height="176"></canvas>
          <div class="habitat-overlay-top">
            <span class="scene-tag">${hasPreview ? `Preview: ${E.escapeHtml(preview.label)}` : 'Tap item to preview'}</span>
          </div>
          ${hasPreview ? `
            <div class="habitat-overlay-right">
              <button type="button" class="scene-tag scene-tag-btn" data-action="clear-shop-preview">Reset</button>
            </div>
          ` : ''}
        </div>
        <div class="od-row" style="justify-content: space-between;">
          <strong style="font-size: 13px;">Shop</strong>
          <span class="pill-metric mono" style="padding:3px 8px;font-size:11.5px;">${E.inkIconSvg(12)} ${state.inkDrops}</span>
        </div>
        <div class="seg-control seg-grid-3" role="group" aria-label="Shop category">
          ${categories.map(c => `<button type="button" class="seg-btn" data-action="shop-cat" data-id="${c.id}" aria-pressed="${state.shopCategory === c.id ? 'true' : 'false'}">${c.label}</button>`).join('')}
        </div>
        <div class="od-stack" style="--od-gap: 6px;">${listHtml}</div>
      </div>
    `;

    drawPreviewCanvas();
    const isDarkMac = state.macosTheme === 'dark';
    body.querySelectorAll('[data-shop-hat]').forEach(cv => {
      SPRITES.drawHatStandalone(cv.getContext('2d'), cv.dataset.shopHat, 3, state.stealthMode, isDarkMac);
    });
    body.querySelectorAll('[data-shop-prop]').forEach(cv => {
      const ctx = cv.getContext('2d');
      ctx.clearRect(0, 0, cv.width, cv.height);
      SPRITES.drawProp(ctx, cv.dataset.shopProp, 0, 0, 3, state.animFrame, state.stealthMode, isDarkMac);
    });
    body.querySelectorAll('[data-shop-fx]').forEach(cv => {
      const ctx = cv.getContext('2d');
      ctx.imageSmoothingEnabled = false;
      ctx.clearRect(0, 0, cv.width, cv.height);
      SPRITES.drawCreature(ctx, {
        creatureId: E.getDisplayedCreatureId(),
        scale: 1.6,
        ox: 2,
        oy: 2,
        frame: state.animFrame,
        state: 'idle',
        stealth: state.stealthMode,
        darkBg: isDarkMac,
        expressionFx: cv.dataset.shopFx
      });
    });
    body.querySelectorAll('[data-shop-form]').forEach(cv => {
      const ctx = cv.getContext('2d');
      ctx.imageSmoothingEnabled = false;
      ctx.clearRect(0, 0, cv.width, cv.height);
      SPRITES.drawCreature(ctx, {
        creatureId: cv.dataset.shopForm,
        scale: 1.6,
        ox: 2,
        oy: 2,
        frame: 0,
        state: 'idle',
        stealth: state.stealthMode,
        darkBg: isDarkMac
      });
    });
  }

  function handleAction(action, id) {
    const state = E.state;
    if (action === 'buy-hat') {
      const item = DATA.HATS.find(x => x.id === id);
      if (item && state.inkDrops >= item.price) {
        state.inkDrops -= item.price;
        if (!state.ownedHats.includes(id)) state.ownedHats.push(id);
        state.equippedHat = id;
        clearPreview();
        E.setToast(`Bought & equipped ${item.name}!`);
      }
      return true;
    }
    if (action === 'equip-hat') {
      state.equippedHat = id;
      clearPreview();
      return true;
    }
    if (action === 'buy-scenery') {
      const item = DATA.SCENERIES.find(x => x.id === id);
      if (item && state.inkDrops >= item.price) {
        state.inkDrops -= item.price;
        if (!state.ownedSceneries.includes(id)) state.ownedSceneries.push(id);
        state.equippedScenery = id;
        clearPreview();
        E.setToast(`Unlocked ${item.name}!`);
      }
      return true;
    }
    if (action === 'equip-scenery') {
      state.equippedScenery = id;
      clearPreview();
      return true;
    }
    if (action === 'buy-prop') {
      const item = DATA.PROPS.find(x => x.id === id);
      if (item && state.inkDrops >= item.price) {
        state.inkDrops -= item.price;
        if (!state.ownedProps.includes(id)) state.ownedProps.push(id);
        if (!state.equippedProps.includes(id)) state.equippedProps.push(id);
        clearPreview();
        E.setToast(`Placed ${item.name} in your Habitat!`);
      }
      return true;
    }
    if (action === 'toggle-prop') {
      if (state.equippedProps.includes(id)) {
        state.equippedProps = state.equippedProps.filter(p => p !== id);
      } else {
        state.equippedProps.push(id);
      }
      clearPreview();
      return true;
    }
    if (action === 'buy-palette') {
      const item = DATA.PALETTES.find(x => x.id === id);
      if (item && state.inkDrops >= item.price) {
        state.inkDrops -= item.price;
        if (!state.ownedPalettes.includes(id)) state.ownedPalettes.push(id);
        state.equippedPalette = id;
        state.stealthMode = false;
        E.setToast(`Applied ${item.name} palette!`);
      }
      return true;
    }
    if (action === 'equip-palette') {
      state.equippedPalette = id;
      state.stealthMode = false;
      return true;
    }
    if (action === 'buy-fx') {
      const item = DATA.EXPRESSION_FX.find(x => x.id === id);
      if (item && state.inkDrops >= (item.price || 0)) {
        state.inkDrops -= (item.price || 0);
        if (!Array.isArray(state.ownedAuras)) state.ownedAuras = ['none'];
        if (!state.ownedAuras.includes(id)) state.ownedAuras.push(id);
        state.equippedExpressionFx = id;
        clearPreview();
        E.setToast(`Unlocked & equipped ${item.name} aura!`);
      }
      return true;
    }
    if (action === 'equip-fx') {
      state.equippedExpressionFx = id;
      clearPreview();
      return true;
    }
    if (action === 'buy-variant') {
      const item = DATA.COLOR_VARIANTS.find(x => x.id === id);
      if (item && state.inkDrops >= (item.price || 0)) {
        state.inkDrops -= (item.price || 0);
        if (!Array.isArray(state.ownedColorVariants)) state.ownedColorVariants = ['classic'];
        if (!state.ownedColorVariants.includes(id)) state.ownedColorVariants.push(id);
        state.equippedColorVariant = id;
        state.stealthMode = false;
        clearPreview();
        E.setToast(`Unlocked & applied ${item.name} shader!`);
      }
      return true;
    }
    if (action === 'equip-variant') {
      state.equippedColorVariant = id;
      state.stealthMode = false;
      clearPreview();
      return true;
    }
    if (action === 'equip-form') {
      state.equippedFormId = id || null;
      clearPreview();
      return true;
    }
    return false;
  }

  return { render, drawPreviewCanvas, setPreview, clearPreview, handleAction };
})();
