// Writer Ascension — Thin Popover App Coordinator, Action Router, Timers & Native Bridge
(() => {
  const DATA = window.TTT_DATA;
  const E = window.WA_ENGINE;
  const MENUBAR = window.WA_MENUBAR;
  const START = window.WA_UI_START;
  const PROJECTS = window.WA_UI_PROJECTS;
  const HABITAT = window.WA_UI_HABITAT;
  const SHOP = window.WA_UI_SHOP;
  const EVENTS_UI = window.WA_UI_EVENTS;
  const HALL = window.WA_UI_HALL;

  const APP_VERSION = 'v1.0.0';

  function renderExitBadge() {
    const badge = document.getElementById('pop-exit-badge');
    if (badge) {
      badge.hidden = E.runtime.hasAccessibilityPermission;
    }
  }

  function renderFooterButton() {
    const btn = document.getElementById('btn-footer-left');
    if (!btn) return;
    const state = E.state;
    const activeTitle = state.lifetimeName || 'Projects';
    if (E.runtime.screen === 'create') {
      if (state.projects && state.projects.length > 0) {
        btn.textContent = '← Back to Projects';
        btn.disabled = false;
      } else {
        btn.textContent = APP_VERSION;
        btn.disabled = true;
      }
    } else if (E.runtime.screen === 'lobby') {
      if (state.hasStarted && state.activeProjectId) {
        btn.textContent = `← Back to ${activeTitle}`;
        btn.disabled = false;
      } else {
        btn.textContent = APP_VERSION;
        btn.disabled = true;
      }
    } else {
      btn.textContent = APP_VERSION;
      btn.disabled = true;
    }
  }

  function renderPopover() {
    const body = document.getElementById('popover-body');
    if (!body) return;

    const state = E.state;
    const tabsBar = document.querySelector('.popover-tabs');
    if (tabsBar) {
      tabsBar.hidden = E.runtime.screen !== 'project';
    }
    renderFooterButton();

    // Toasts now render in the floating overlay (#floating-toast) so content never shifts
    const toastMarkup = '';

    if (E.runtime.screen === 'create') {
      START.render(body, toastMarkup);
      return;
    }

    if (E.runtime.screen === 'lobby') {
      PROJECTS.render(body, toastMarkup);
      return;
    }

    if (!['habitat', 'shop', 'events', 'hall'].includes(state.popoverTab)) {
      state.popoverTab = 'habitat';
    }

    document.querySelectorAll('.pop-tab').forEach(btn => {
      btn.setAttribute('aria-selected', btn.dataset.popTab === state.popoverTab ? 'true' : 'false');
    });

    switch (state.popoverTab) {
      case 'habitat':
        HABITAT.render(body, toastMarkup);
        break;
      case 'shop':
        SHOP.render(body, toastMarkup);
        break;
      case 'events':
        EVENTS_UI.render(body, toastMarkup);
        break;
      case 'hall':
        HALL.render(body, toastMarkup);
        break;
    }
  }

  function syncAllUI() {
    E.applyPaletteTokens();
    E.applyMacosTheme();
    renderExitBadge();
    EVENTS_UI.renderBadge();
    if (E.runtime.popoverVisible) renderPopover();
    MENUBAR.pushUpdate(true);
  }

  E.runtime.onRenderPopover = renderPopover;
  E.runtime.onSyncUI = syncAllUI;

  // --- Top Tabs & Chrome Controls ---
  document.querySelectorAll('.pop-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTab = btn.dataset.popTab;
      if (targetTab === 'exit') {
        SHOP.clearPreview();
        PROJECTS.openLobby('projects');
        renderPopover();
        return;
      }
      E.state.popoverTab = targetTab;
      if (E.state.popoverTab !== 'shop') SHOP.clearPreview();
      renderPopover();
    });
  });

  document.getElementById('btn-footer-left')?.addEventListener('click', () => {
    if (E.runtime.screen === 'lobby') {
      if (E.state.hasStarted && E.state.activeProjectId) {
        SHOP.clearPreview();
        E.runtime.screen = 'project';
        renderPopover();
      }
    } else if (E.runtime.screen === 'create') {
      if (E.state.projects && E.state.projects.length > 0) {
        PROJECTS.openLobby('projects');
        renderPopover();
      }
    }
  });

  document.getElementById('btn-native-quit')?.addEventListener('click', () => {
    E.postNative('quit');
  });

  // --- Delegated Popover Action Router ---
  document.getElementById('popover-body')?.addEventListener('click', e => {
    const state = E.state;
    const btn = e.target.closest('[data-action]');
    if (!btn) {
      const previewRow = e.target.closest('[data-preview-type]');
      if (previewRow) {
        SHOP.setPreview(previewRow.dataset.previewType, previewRow.dataset.previewId, previewRow.dataset.previewLabel);
        renderPopover();
      }
      return;
    }

    const action = btn.dataset.action;
    const id = btn.dataset.id;

    // Start Screen & Lobby actions
    const startResult = START.handleAction(action, id);
    if (startResult === 'rerender') {
      renderPopover();
      return;
    }
    if (startResult === 'sync') {
      syncAllUI();
      return;
    }

    const lobbyResult = PROJECTS.handleAction(action, id);
    if (lobbyResult === 'rerender') {
      renderPopover();
      return;
    }
    if (lobbyResult === 'sync') {
      syncAllUI();
      return;
    }

    if (action === 'clear-shop-preview') {
      SHOP.clearPreview();
      renderPopover();
      return;
    }
    if (action === 'jump-pop-tab') {
      state.popoverTab = btn.dataset.target;
      renderPopover();
      return;
    }
    if (action === 'shop-cat') {
      state.shopCategory = id;
      renderPopover();
      return;
    }
    if (action === 'open-reincarnate') {
      HALL.openReincarnateDialog();
      return;
    }

    // Shop cosmetic actions
    if (SHOP.handleAction(action, id)) {
      E.saveState();
      syncAllUI();
      return;
    }

    switch (action) {
      case 'toggle-sprint':
        if (state.sprint.active) {
          state.sprint.active = false;
          E.setToast('Writing sprint canceled.');
        } else {
          const cfg = E.getSprintConfig();
          state.sprint = {
            active: true,
            targetWords: cfg.targetWords,
            wordsDone: 0,
            secondsLeft: cfg.minutes * 60,
            baseInk: cfg.baseInk
          };
          E.setToast(`Started ${cfg.minutes}m / ${cfg.targetWords}w Sprint!`);
        }
        break;
      case 'cycle-mood': {
        const idx = DATA.AMBIENT_MOODS.findIndex(m => m.id === state.ambientMood);
        state.ambientMood = DATA.AMBIENT_MOODS[(idx + 1) % DATA.AMBIENT_MOODS.length].id;
        break;
      }
      case 'clear-mutation':
        state.equippedMutationId = null;
        break;
      case 'clear-variant-fx':
        state.equippedColorVariant = 'classic';
        state.equippedExpressionFx = 'none';
        break;
      case 'claim-relic': {
        state.pendingRelic = false;
        state.relicsClaimed += 1;
        const bonus = Math.round(35 * E.getInkMultiplier());
        state.inkDrops += bonus;
        E.setToast(`Relic opened! +${bonus} Ink Drops & +1 Hidden Gift (${E.getHiddenGiftCount()}/3 for Godhood).`);
        break;
      }
      case 'visitor-choice':
        EVENTS_UI.resolveVisitorChoice(btn.dataset.choice);
        break;
      case 'set-mode':
        state.mode = id;
        if (id === 'mindful' && state.isPebble) state.isPebble = false;
        break;
      case 'set-macos-theme':
        state.macosTheme = id === 'dark' ? 'dark' : 'light';
        break;
      case 'set-mb-preset':
        state.menuBarPreset = id;
        break;
      case 'request-accessibility':
        E.postNative('requestAccessibility');
        return;
      case 'toggle-stealth':
        state.stealthMode = !state.stealthMode;
        break;
      case 'toggle-launch-login':
        E.runtime.launchAtLoginEnabled = !E.runtime.launchAtLoginEnabled;
        E.postNative('setLaunchAtLogin', { enabled: E.runtime.launchAtLoginEnabled });
        renderPopover();
        return;
      case 'erase-all-data':
        if (!E.runtime.confirmResetPending) {
          E.runtime.confirmResetPending = true;
          renderPopover();
          window.setTimeout(() => {
            if (E.runtime.confirmResetPending) {
              E.runtime.confirmResetPending = false;
              if (E.runtime.popoverVisible && E.runtime.screen === 'lobby' && E.runtime.lobbyTab === 'settings') renderPopover();
            }
          }, 4000);
          return;
        }
        E.runtime.confirmResetPending = false;
        E.resetState();
        START.prepare({ canCancel: false });
        break;
    }

    E.saveState();
    syncAllUI();
  });

  // --- Reincarnation Dialog Controls ---
  const dialog = document.getElementById('reincarnate-dialog');
  document.getElementById('btn-close-reincarnate')?.addEventListener('click', () => dialog?.close());
  document.getElementById('btn-cancel-reincarnate')?.addEventListener('click', () => dialog?.close());
  document.getElementById('btn-confirm-reincarnate')?.addEventListener('click', HALL.confirmReincarnation);

  // --- Adaptive Low-CPU Animation Ticker ---
  let tickCounter = 0;
  window.setInterval(() => {
    const state = E.state;
    const vis = E.getCreatureVisualState();
    const isActive = (vis === 'typing' || vis === 'flow');
    const liveWpm = E.getLiveWpm();
    tickCounter += 1;

    const divider = isActive ? (liveWpm >= 75 ? 1 : 2) : 6;
    if (tickCounter % divider !== 0) return;

    state.animFrame = (state.animFrame + 1) % 64;
    if (E.runtime.popoverVisible) {
      if (E.runtime.screen === 'create') START.drawPreviewCanvas();
      else if (E.runtime.screen === 'lobby' && E.runtime.lobbyTab === 'shop') SHOP.drawPreviewCanvas();
      else if (E.runtime.screen === 'project') {
        if (state.popoverTab === 'habitat') HABITAT.drawCanvas();
        else if (state.popoverTab === 'shop') SHOP.drawPreviewCanvas();
        else if (state.popoverTab === 'events') EVENTS_UI.drawVisitorCanvas();
      }
    }
    MENUBAR.pushUpdate(false);
  }, 130);

  // --- 1-Second Sprint & Idle-Sleep Watcher ---
  window.setInterval(() => {
    const state = E.state;
    if (state.sprint.active && state.sprint.secondsLeft > 0) {
      state.sprint.secondsLeft -= 1;
      if (state.sprint.secondsLeft <= 0) {
        state.sprint.active = false;
        E.setToast('Sprint timer finished!');
        E.saveState();
        if (E.runtime.popoverVisible && E.runtime.screen === 'project' && state.popoverTab === 'habitat') {
          renderPopover();
        }
      } else if (E.runtime.popoverVisible && E.runtime.screen === 'project' && state.popoverTab === 'habitat') {
        const sprintBtn = document.getElementById('btn-sprint-toggle');
        if (sprintBtn) {
          sprintBtn.textContent = `${state.sprint.wordsDone}/${state.sprint.targetWords}w · ${E.formatSprintClock(state.sprint.secondsLeft)}`;
        }
      }
    }
    const elapsed = Date.now() - state.lastKeyTime;
    if (state.lastKeyTime > 0 && elapsed > 10000 && elapsed < 11500) {
      MENUBAR.pushUpdate(true);
    }
  }, 1000);

  // --- Native Swift Bridge API ---
  window.TTT_NATIVE = {
    hydrate(savedJson, hasPerm, launchAtLogin, darkBar) {
      E.runtime.hasAccessibilityPermission = !!hasPerm;
      E.runtime.launchAtLoginEnabled = !!launchAtLogin;
      if (typeof darkBar === 'boolean') E.runtime.isDarkMenuBar = darkBar;
      if (savedJson) {
        try {
          const parsed = JSON.parse(savedJson);
          Object.assign(E.state, E.defaultState, parsed);
          if (parsed.hasStarted === undefined && (E.state.karma > 0 || E.state.todayWords > 0 || E.state.pastLives.length > 0)) {
            E.state.hasStarted = true;
          }
        } catch (_) {}
      }
      E.ensureProjectsMigrated();
      if (!E.state.hasStarted || E.state.projects.length === 0) {
        START.prepare({ canCancel: false });
      } else {
        E.runtime.screen = 'project';
      }
      E.checkDayRollover();
      syncAllUI();
    },
    setPermission(hasPerm) {
      E.runtime.hasAccessibilityPermission = !!hasPerm;
      renderExitBadge();
      if (E.runtime.popoverVisible && E.runtime.screen === 'lobby') renderPopover();
    },
    setLaunchAtLogin(enabled) {
      E.runtime.launchAtLoginEnabled = !!enabled;
      if (E.runtime.popoverVisible && E.runtime.screen === 'lobby' && E.runtime.lobbyTab === 'settings') renderPopover();
    },
    setPopoverVisible(visible) {
      E.runtime.popoverVisible = !!visible;
      if (E.runtime.popoverVisible) {
        E.checkDayRollover();
        renderPopover();
      }
    },
    onWords(count, isBackspace) {
      if (isBackspace) {
        E.state.backspaces += 1;
        E.state.lastKeyTime = Date.now();
        if (E.state.backspaces >= 100 && !E.state.unlockedAchievements.includes('perfectionist')) {
          E.state.unlockedAchievements.push('perfectionist');
          E.setToast("Hidden Gift Unlocked: Perfectionist's Eraser!");
          E.saveState();
          syncAllUI();
        }
        return;
      }
      E.awardWords(count, 'typing');
    }
  };

  syncAllUI();
  E.postNative('ready');
})();
