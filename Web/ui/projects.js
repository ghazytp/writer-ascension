// Writer Ascension — Minecraft-Style Landing Screen (Title + Projects / Shop / Settings)
window.WA_UI_PROJECTS = (() => {
  const SPRITES = window.TTT_SPRITES;
  const E = window.WA_ENGINE;
  const SHOP = window.WA_UI_SHOP;
  const SETTINGS = window.WA_UI_SETTINGS;

  let confirmDeleteId = null;

  function openLobby(tab = 'projects') {
    E.snapshotActiveProject();
    confirmDeleteId = null;
    E.runtime.screen = 'lobby';
    E.runtime.lobbyTab = tab;
  }

  function drawBrandSprite() {
    const cv = document.getElementById('lobby-brand-canvas');
    if (!cv) return;
    const ctx = cv.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, cv.width, cv.height);
    SPRITES.drawCreature(ctx, {
      creatureId: 'bacteria',
      hatId: 'tiny_crown',
      scale: 1,
      ox: 0,
      oy: 0,
      frame: 0,
      state: 'idle',
      darkBg: E.state.macosTheme === 'dark'
    });
  }

  function render(body, toastMarkup) {
    const state = E.state;
    const rt = E.runtime;
    const tab = rt.lobbyTab || 'projects';

    const brandHeader = `
      <div class="lobby-brand-header">
        <div class="lobby-brand-left">
          <div class="lobby-brand-badge">
            <canvas id="lobby-brand-canvas" class="pixel-art" width="20" height="20"></canvas>
          </div>
          <h1 class="lobby-brand-title">WRITER ASCENSION</h1>
        </div>
        <span class="pill-metric mono" style="padding:2px 7px;font-size:11px;">${E.inkIconSvg(11)} ${state.inkDrops}</span>
      </div>
    `;

    const lobbyNav = `
      <div class="seg-control lobby-nav-tabs" role="tablist" aria-label="Landing sections">
        <button type="button" class="seg-btn" data-action="lobby-tab" data-id="projects" aria-pressed="${tab === 'projects' ? 'true' : 'false'}">Projects</button>
        <button type="button" class="seg-btn" data-action="lobby-tab" data-id="shop" aria-pressed="${tab === 'shop' ? 'true' : 'false'}">Shop</button>
        <button type="button" class="seg-btn" data-action="lobby-tab" data-id="settings" aria-pressed="${tab === 'settings' ? 'true' : 'false'}">Settings</button>
      </div>
    `;

    const permBanner = !rt.hasAccessibilityPermission ? `
      <div class="settings-perm-bar">
        <div class="settings-perm-copy">
          <strong>Typing Access</strong>
          <span>Counts word rhythm locally. Nothing you type is ever stored.</span>
        </div>
        <button type="button" class="btn btn-sm btn-primary" data-action="request-accessibility">Grant</button>
      </div>
    ` : '';

    if (tab === 'shop') {
      body.innerHTML = `
        <div class="od-stack" style="--od-gap: 8px;">
          ${brandHeader}
          ${lobbyNav}
          ${permBanner}
          <div id="lobby-sub-host"></div>
        </div>
      `;
      drawBrandSprite();
      const host = document.getElementById('lobby-sub-host');
      if (host) SHOP.render(host, toastMarkup);
      return;
    }

    if (tab === 'settings') {
      body.innerHTML = `
        <div class="od-stack" style="--od-gap: 8px;">
          ${brandHeader}
          ${lobbyNav}
          ${permBanner}
          <div id="lobby-sub-host"></div>
        </div>
      `;
      drawBrandSprite();
      const host = document.getElementById('lobby-sub-host');
      if (host) SETTINGS.render(host, toastMarkup);
      return;
    }

    // Projects list tab
    E.snapshotActiveProject();
    const projects = state.projects || [];

    const cardsHtml = projects.length === 0
      ? `
        <div class="notice-box od-stack" style="--od-gap: 8px;">
          <strong>No projects yet</strong>
          <span style="font-size:11px;color:var(--ink-muted);">Create your first character and project to start tracking words.</span>
          <div>
            <button type="button" class="btn btn-sm btn-primary" data-action="lobby-new-project">+ New Project</button>
          </div>
        </div>
      `
      : projects.map(proj => {
        const isActive = proj.id === state.activeProjectId;
        const creature = E.getCreatureForProject(proj);
        const dispId = proj.isPebble ? 'pebble' : (proj.equippedFormId || proj.equippedMutationId || creature.id);
        const scaleLabel = proj.scalePreset === 'short' ? '5k' : (proj.scalePreset === 'novel' ? '50k' : '15k');
        const modeLabel = proj.mode === 'hell' ? 'Hell' : 'Mindful';
        const lifeSuffix = (proj.lifetimeCount || 1) > 1 ? ` · Life #${proj.lifetimeCount}` : '';
        const confirmingDel = confirmDeleteId === proj.id;

        return `
          <div class="shop-item-row project-world-card ${isActive ? 'is-equipped' : ''}" data-project-card="${proj.id}">
            <div class="project-world-top">
              <div class="shop-thumb">
                <canvas class="pixel-art" data-project-sprite="${dispId}" data-project-hat="${proj.equippedHat || 'none'}" width="36" height="36"></canvas>
              </div>
              <div class="od-fill od-field" style="--od-gap: 2px;">
                <span style="font-size:12.5px;font-weight:700;line-height:1.25;">${E.escapeHtml(proj.lifetimeName || 'Untitled Draft')}</span>
                <span style="font-size:10px;color:var(--ink-muted);">${proj.characterName ? `${E.escapeHtml(proj.characterName)} · ` : ''}Lv.${proj.isPebble ? 0 : creature.level} ${E.escapeHtml(creature.name)} · ${(proj.karma || 0).toLocaleString()}w</span>
                <span style="font-size:9.5px;color:var(--ink-muted);">${scaleLabel} · ${modeLabel}${lifeSuffix}</span>
              </div>
            </div>
            <div class="project-world-actions">
              ${isActive
                ? `<button type="button" class="btn btn-sm btn-primary od-fill" data-action="lobby-play-project" data-id="${proj.id}">Resume</button>`
                : `<button type="button" class="btn btn-sm od-fill" data-action="lobby-play-project" data-id="${proj.id}">Play</button>`}
              <button type="button" class="btn btn-sm ${confirmingDel ? 'btn-hell' : 'btn-danger-outline'}" data-action="lobby-delete-project" data-id="${proj.id}" title="Close & delete project">${confirmingDel ? 'Confirm?' : 'Delete'}</button>
            </div>
          </div>
        `;
      }).join('');

    body.innerHTML = `
      <div class="od-stack" style="--od-gap: 8px;">
        ${brandHeader}
        ${lobbyNav}
        ${permBanner}
        ${toastMarkup}
        <div class="od-row" style="justify-content: space-between; padding-top: 2px;">
          <strong style="font-size: 12.5px;">Your Projects (${projects.length})</strong>
          <button type="button" class="btn btn-sm btn-primary" data-action="lobby-new-project">+ New</button>
        </div>
        <div class="od-stack" style="--od-gap: 6px;">
          ${cardsHtml}
        </div>
      </div>
    `;

    drawBrandSprite();

    const isDarkMac = state.macosTheme === 'dark';
    body.querySelectorAll('[data-project-sprite]').forEach(cv => {
      const ctx = cv.getContext('2d');
      ctx.imageSmoothingEnabled = false;
      ctx.clearRect(0, 0, cv.width, cv.height);
      SPRITES.drawCreature(ctx, {
        creatureId: cv.dataset.projectSprite,
        hatId: cv.dataset.projectHat || 'none',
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
    if (action === 'lobby-tab') {
      confirmDeleteId = null;
      E.runtime.lobbyTab = ['projects', 'shop', 'settings'].includes(id) ? id : 'projects';
      if (E.runtime.lobbyTab !== 'shop') SHOP.clearPreview();
      return 'rerender';
    }
    if (action === 'lobby-new-project') {
      confirmDeleteId = null;
      window.WA_UI_START.prepare({ canCancel: E.state.projects.length > 0 });
      return 'rerender';
    }
    if (action === 'lobby-play-project') {
      confirmDeleteId = null;
      if (id === E.state.activeProjectId) {
        E.runtime.screen = 'project';
        E.state.popoverTab = 'habitat';
        return 'sync';
      }
      E.switchProject(id);
      return 'sync';
    }
    if (action === 'lobby-delete-project') {
      if (confirmDeleteId !== id) {
        confirmDeleteId = id;
        window.setTimeout(() => {
          if (confirmDeleteId === id) {
            confirmDeleteId = null;
            if (E.runtime.popoverVisible && E.runtime.screen === 'lobby') {
              E.runtime.onRenderPopover && E.runtime.onRenderPopover();
            }
          }
        }, 4000);
        return 'rerender';
      }
      confirmDeleteId = null;
      E.deleteProject(id);
      if (E.state.projects.length === 0) {
        window.WA_UI_START.prepare({ canCancel: false });
      }
      return 'sync';
    }
    return false;
  }

  return { openLobby, render, handleAction };
})();
