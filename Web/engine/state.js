// Writer Ascension — Core State, Persistence, WPM, Clock Windows & Evolution Engine
window.WA_ENGINE = (() => {
  const DATA = window.TTT_DATA;
  const EVENTS = window.WA_EVENTS;

  function todayString() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function postNative(type, payload = {}) {
    try {
      window.webkit?.messageHandlers?.nativeApp?.postMessage({ type, ...payload });
    } catch (_) {}
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function inkIconSvg(size = 13) {
    return `<svg class="ink-icon" style="width:${size}px;height:${size}px;" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5C12 2.5 5.5 10.2 5.5 14.8a6.5 6.5 0 0 0 13 0C18.5 10.2 12 2.5 12 2.5Zm-2.2 12.6a.9.9 0 0 1-1.2-.3 3.7 3.7 0 0 1-.4-1.6c0-.9.4-1.9.9-2.8a.9.9 0 1 1 1.6.9c-.4.7-.7 1.4-.7 1.9 0 .3.1.6.2.8a.9.9 0 0 1-.4 1.1Z"/></svg>`;
  }

  const PROJECT_KEYS = [
    'characterName', 'lifetimeName', 'mode', 'scalePreset', 'hellDailyQuota', 'hellDemotedOnce',
    'karma', 'lifetimeCount', 'isPebble', 'pebbleReviveWords', 'equippedFormId', 'equippedMutationId',
    'sessionWords', 'todayWords', 'peakWpm', 'lastActiveDate', 'backspaces',
    'flowWordsStreak', 'inFlow', 'museBuffUntil', 'potionOopsUntil', 'sprint',
    'equippedHat', 'equippedColorVariant', 'equippedExpressionFx',
    'equippedScenery', 'equippedProps', 'equippedPalette', 'ambientMood',
    'activeEncounter', 'pendingVisitor', 'pendingRelic'
  ];

  const defaultState = {
    hasStarted: false,
    activeProjectId: null,
    projects: [],

    characterName: '',
    lifetimeName: 'Draft 1',

    popoverTab: 'habitat',
    shopCategory: 'hats',

    karma: 0,
    maxUnlockedLevel: 1,
    equippedFormId: null,
    isPebble: false,
    pebbleReviveWords: 0,
    equippedMutationId: null,
    unlockedMutations: [],

    inkDrops: 40,
    lifetimeCount: 1,
    mode: 'mindful',
    scalePreset: 'standard',
    hellDailyQuota: 500,
    hellActiveDays: 'Mon–Fri',
    hellDemotedOnce: false,

    writingMode: 'draft',
    whitelistEnabled: false,
    whitelistedApps: {
      scrivener: true,
      obsidian: true,
      ia_writer: true,
      slack: false,
      discord: false
    },
    sessionWords: 0,
    todayWords: 0,
    peakWpm: 0,
    lastActiveDate: todayString(),
    backspaces: 0,
    lastKeyTime: 0,
    flowWordsStreak: 0,
    inFlow: false,
    museBuffUntil: 0,
    potionOopsUntil: 0,

    sprint: {
      active: false,
      targetWords: 350,
      wordsDone: 0,
      secondsLeft: 15 * 60,
      baseInk: 55
    },

    macosTheme: window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light',
    menuBarPreset: 'standard',
    stealthMode: false,
    pastLifeHalo: false,
    equippedHat: 'none',
    ownedHats: ['none'],
    equippedColorVariant: 'classic',
    ownedColorVariants: ['classic'],
    equippedExpressionFx: 'none',
    ownedAuras: ['none'],
    equippedScenery: 'petri_dish',
    ownedSceneries: ['empty', 'petri_dish'],
    equippedProps: [],
    ownedProps: [],
    equippedPalette: 'matcha',
    ownedPalettes: ['matcha'],
    ambientMood: 'clear',

    activeEncounter: null,
    pendingVisitor: null,
    pendingRelic: false,
    relicsClaimed: 0,
    unlockedAchievements: [],
    pastLives: [],
    lastToast: '',

    animFrame: 0,
    reducedMotion: window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  };

  const state = Object.assign({}, defaultState);
  const runtime = {
    hasAccessibilityPermission: true,
    launchAtLoginEnabled: false,
    isDarkMenuBar: window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches,
    confirmResetPending: false,
    screen: 'project', // 'project' | 'lobby' | 'create'
    lobbyTab: 'projects', // 'projects' | 'shop'
    startScreenCanCancel: false,
    popoverVisible: false,
    onSyncUI: null
  };

  let wordTimestamps = [];
  let toastTimer = null;

  // --- Live WPM & Real-World Clock Windows ---

  function getLiveWpm() {
    const now = Date.now();
    if (now - state.lastKeyTime > 8000) {
      wordTimestamps = [];
      return 0;
    }
    const cutoff = now - 15000;
    while (wordTimestamps.length > 0 && wordTimestamps[0] < cutoff) {
      wordTimestamps.shift();
    }
    if (wordTimestamps.length < 2) return 0;
    const spanMs = Math.max(4000, now - wordTimestamps[0]);
    return Math.min(240, Math.round((wordTimestamps.length / spanMs) * 60000));
  }

  function getWpmRank(wpm) {
    if (wpm >= 105) return 'On Fire!';
    if (wpm >= 80) return 'Turbo!';
    if (wpm >= 55) return 'Cruising';
    if (wpm >= 30) return 'Cozy Flow';
    return 'Warming Up';
  }

  function getActiveClockWindow() {
    const now = new Date();
    const hour = now.getHours();
    const day = now.getDay();
    if (hour >= 5 && hour < 8) {
      return { id: 'dawn', label: 'Dawn +20% Ink', inkMult: 1.2, karmaMult: 1.0, sprintMult: 1.0 };
    }
    if (hour >= 12 && hour < 14) {
      return { id: 'midday', label: 'Midday Sprint', inkMult: 1.0, karmaMult: 1.0, sprintMult: 1.25 };
    }
    if (hour >= 16 && hour < 19) {
      return { id: 'golden', label: 'Golden +15%', inkMult: 1.0, karmaMult: 1.15, sprintMult: 1.0 };
    }
    if (hour >= 0 && hour < 4) {
      return { id: 'witching', label: 'Witching +20%', inkMult: 1.0, karmaMult: 1.2, sprintMult: 1.0 };
    }
    if (day === 0 || day === 6) {
      return { id: 'weekend', label: 'Weekend 1.25×', inkMult: 1.25, karmaMult: 1.0, sprintMult: 1.0 };
    }
    return null;
  }

  // --- Progression & Creature Lookups ---

  function getScaleMultiplier() {
    const preset = DATA.SCALE_PRESETS.find(p => p.id === state.scalePreset) || DATA.SCALE_PRESETS[1];
    return preset.multiplier;
  }

  function getSprintConfig(scalePreset) {
    const preset = scalePreset !== undefined ? scalePreset : state.scalePreset;
    if (preset === 'short') return { targetWords: 200, minutes: 10, baseInk: 35 };
    if (preset === 'novel') return { targetWords: 500, minutes: 20, baseInk: 80 };
    return { targetWords: 350, minutes: 15, baseInk: 55 };
  }

  function formatSprintClock(totalSec) {
    const clamped = Math.max(0, Math.floor(totalSec || 0));
    const mins = Math.floor(clamped / 60);
    const secs = clamped % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  }

  function getHiddenGiftCount() {
    return state.unlockedAchievements.length + state.relicsClaimed;
  }

  function getInkMultiplier() {
    const pastBonus = Math.min(0.5, state.pastLives.length * 0.1);
    const clock = getActiveClockWindow();
    return (1 + pastBonus) * (clock ? clock.inkMult : 1.0);
  }

  function getCurrentLevelCreature() {
    if (state.isPebble) return DATA.CREATURES[0];
    const mult = getScaleMultiplier();
    const ladder = DATA.CREATURES.slice(1);
    let current = ladder[0];
    for (let i = 0; i < ladder.length; i++) {
      const c = ladder[i];
      const reqKarma = Math.round(c.karma * mult);
      if (state.karma >= reqKarma) {
        if (c.level === 25 && getHiddenGiftCount() < 3) continue;
        current = c;
      }
    }
    return current;
  }

  function getDisplayedCreatureId() {
    if (state.isPebble) return 'pebble';
    if (state.equippedFormId) return state.equippedFormId;
    if (state.equippedMutationId) return state.equippedMutationId;
    return getCurrentLevelCreature().id;
  }

  function getDisplayedCreatureMeta() {
    if (state.isPebble) return DATA.CREATURES[0];
    if (state.equippedFormId) {
      const c = DATA.CREATURES.find(x => x.id === state.equippedFormId) || DATA.MUTATIONS.find(m => m.id === state.equippedFormId);
      if (c) return c;
    }
    if (state.equippedMutationId) {
      const mut = DATA.MUTATIONS.find(m => m.id === state.equippedMutationId);
      if (mut) return mut;
    }
    return getCurrentLevelCreature();
  }

  function getNextEvolutionInfo() {
    if (state.isPebble) {
      const req = 150;
      return {
        nextName: 'Revive to Bacteria',
        nextCreatureId: 'bacteria',
        currentInStep: Math.min(req, state.pebbleReviveWords),
        stepTotal: req,
        remaining: Math.max(0, req - state.pebbleReviveWords),
        pct: Math.min(100, Math.round((state.pebbleReviveWords / req) * 100)),
        cappedByGifts: false,
        atMax: false
      };
    }

    const cur = getCurrentLevelCreature();
    const mult = getScaleMultiplier();
    if (cur.level >= 25) {
      return {
        nextName: 'Ready to Reincarnate',
        nextCreatureId: null,
        currentInStep: 1,
        stepTotal: 1,
        remaining: 0,
        pct: 100,
        cappedByGifts: false,
        atMax: true
      };
    }

    const next = DATA.CREATURES.find(c => c.level === cur.level + 1);
    const curKarma = Math.round(cur.karma * mult);
    const nextKarma = Math.round(next.karma * mult);
    const span = Math.max(1, nextKarma - curKarma);
    const progress = Math.max(0, state.karma - curKarma);
    const remaining = Math.max(0, nextKarma - state.karma);
    const pct = Math.min(100, Math.round((progress / span) * 100));
    const cappedByGifts = (cur.level === 24 && remaining === 0 && getHiddenGiftCount() < 3);

    return {
      nextName: `Lv. ${next.level} ${next.name}`,
      nextCreatureId: next.id,
      currentInStep: Math.min(span, progress),
      stepTotal: span,
      remaining,
      pct,
      cappedByGifts,
      atMax: false
    };
  }

  function getCreatureVisualState() {
    const now = Date.now();
    const recentlyTyped = (now - state.lastKeyTime) < 3500;
    const idleSleep = state.lastKeyTime === 0 || (now - state.lastKeyTime) > 10000;
    if (state.mode === 'hell' && state.todayWords < state.hellDailyQuota && !recentlyTyped) {
      return 'hell';
    }
    if (state.inFlow && recentlyTyped) return 'flow';
    if (recentlyTyped) return 'typing';
    if (idleSleep) return 'sleep';
    return 'idle';
  }

  // --- Theme, Toasts & Persistence ---

  function applyPaletteTokens() {
    const pal = DATA.PALETTES.find(p => p.id === state.equippedPalette) || DATA.PALETTES[0];
    const root = document.documentElement;
    root.style.setProperty('--bar-accent', pal.bar);
    root.style.setProperty('--bar-soft', pal.barSoft);
    root.style.setProperty('--bar-strong', pal.accent);
    root.style.setProperty('--bar-ink', pal.ink);
    root.style.setProperty('--bar-accent-dark', pal.darkBar || pal.bar);
    root.style.setProperty('--bar-soft-dark', pal.darkSoft || '#28303D');
    root.style.setProperty('--bar-strong-dark', pal.darkAccent || pal.accent);
    root.style.setProperty('--bar-ink-dark', pal.darkInk || '#F1F3F7');
  }

  function applyMacosTheme() {
    const stage = document.getElementById('macos-stage');
    const dialog = document.getElementById('reincarnate-dialog');
    if (stage) stage.setAttribute('data-macos-theme', state.macosTheme);
    if (dialog) dialog.setAttribute('data-macos-theme', state.macosTheme);
  }

  function renderFloatingToast() {
    const el = document.getElementById('floating-toast');
    if (!el) return;
    if (state.lastToast) {
      el.textContent = state.lastToast;
      el.hidden = false;
    } else {
      el.hidden = true;
      el.textContent = '';
    }
  }

  function setToast(msg) {
    state.lastToast = msg;
    renderFloatingToast();
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      state.lastToast = '';
      renderFloatingToast();
    }, 3500);
  }

  function snapshotActiveProject() {
    if (!state.activeProjectId) return;
    const snap = { id: state.activeProjectId, updatedAt: Date.now() };
    for (const k of PROJECT_KEYS) {
      const val = state[k];
      snap[k] = (val && typeof val === 'object') ? JSON.parse(JSON.stringify(val)) : val;
    }
    const idx = state.projects.findIndex(p => p.id === state.activeProjectId);
    if (idx >= 0) {
      state.projects[idx] = snap;
    } else {
      state.projects.unshift(snap);
    }
  }

  function applyProjectToState(proj) {
    state.activeProjectId = proj.id;
    for (const k of PROJECT_KEYS) {
      if (proj[k] !== undefined) {
        const val = proj[k];
        state[k] = (val && typeof val === 'object') ? JSON.parse(JSON.stringify(val)) : val;
      } else {
        const defVal = defaultState[k];
        state[k] = (defVal && typeof defVal === 'object') ? JSON.parse(JSON.stringify(defVal)) : defVal;
      }
    }
    // Parked projects stay in stasis: never punish Hell quota for days spent parked
    state.lastActiveDate = todayString();
    state.lastKeyTime = 0;
    wordTimestamps = [];
  }

  function ensureProjectsMigrated() {
    if (!Array.isArray(state.ownedColorVariants)) state.ownedColorVariants = ['classic'];
    if (!state.ownedColorVariants.includes('classic')) state.ownedColorVariants.unshift('classic');
    if (!Array.isArray(state.ownedAuras)) state.ownedAuras = ['none'];
    if (!state.ownedAuras.includes('none')) state.ownedAuras.unshift('none');

    const validAuraIds = new Set(DATA.EXPRESSION_FX.map(x => x.id));
    const validVariantIds = new Set(DATA.COLOR_VARIANTS.map(x => x.id));
    if (!validAuraIds.has(state.equippedExpressionFx)) {
      state.equippedExpressionFx = 'none';
    } else if (!state.ownedAuras.includes(state.equippedExpressionFx)) {
      state.ownedAuras.push(state.equippedExpressionFx);
    }
    if (!validVariantIds.has(state.equippedColorVariant)) {
      state.equippedColorVariant = 'classic';
    } else if (!state.ownedColorVariants.includes(state.equippedColorVariant)) {
      state.ownedColorVariants.push(state.equippedColorVariant);
    }

    if (!Array.isArray(state.projects)) state.projects = [];
    state.projects.forEach(p => {
      if (p.equippedExpressionFx && !validAuraIds.has(p.equippedExpressionFx)) {
        p.equippedExpressionFx = 'none';
      } else if (p.equippedExpressionFx && !state.ownedAuras.includes(p.equippedExpressionFx)) {
        state.ownedAuras.push(p.equippedExpressionFx);
      }
      if (p.equippedColorVariant && !validVariantIds.has(p.equippedColorVariant)) {
        p.equippedColorVariant = 'classic';
      } else if (p.equippedColorVariant && !state.ownedColorVariants.includes(p.equippedColorVariant)) {
        state.ownedColorVariants.push(p.equippedColorVariant);
      }
    });

    if (state.hasStarted && state.projects.length === 0) {
      state.activeProjectId = 'proj-initial';
      snapshotActiveProject();
    } else if (state.projects.length > 0 && !state.projects.some(p => p.id === state.activeProjectId)) {
      applyProjectToState(state.projects[0]);
      state.hasStarted = true;
    }
  }

  function saveState() {
    if (state.hasStarted && state.activeProjectId) {
      snapshotActiveProject();
    }
    const copy = Object.assign({}, state);
    delete copy.lastToast;
    delete copy.animFrame;
    delete copy.reducedMotion;
    postNative('saveState', { json: JSON.stringify(copy) });
  }

  function resetState() {
    Object.assign(state, JSON.parse(JSON.stringify(defaultState)));
    wordTimestamps = [];
    runtime.screen = 'create';
    runtime.startScreenCanCancel = false;
    setToast('All data erased. Welcome back!');
  }

  function createProject({ characterName, lifetimeName, mode, scalePreset, hellDailyQuota }) {
    // Preserve current active project in its own slot before creating the new one
    if (state.hasStarted && state.activeProjectId) {
      snapshotActiveProject();
    }

    const nextNum = state.projects.length + 1;
    const quota = [300, 500, 1000].includes(Number(hellDailyQuota)) ? Number(hellDailyQuota) : 500;
    const resolvedScale = ['short', 'standard', 'novel'].includes(scalePreset) ? scalePreset : 'standard';
    const sprintCfg = getSprintConfig(resolvedScale);
    const newProj = {
      id: 'proj-' + Date.now(),
      updatedAt: Date.now(),
      characterName: (characterName || '').trim(),
      lifetimeName: (lifetimeName || '').trim() || `Draft ${nextNum}`,
      mode: mode === 'hell' ? 'hell' : 'mindful',
      scalePreset: resolvedScale,
      hellDailyQuota: quota,
      hellDemotedOnce: false,
      karma: 0,
      lifetimeCount: 1,
      isPebble: false,
      pebbleReviveWords: 0,
      equippedFormId: null,
      equippedMutationId: null,
      sessionWords: 0,
      todayWords: 0,
      peakWpm: 0,
      lastActiveDate: todayString(),
      backspaces: 0,
      flowWordsStreak: 0,
      inFlow: false,
      museBuffUntil: 0,
      potionOopsUntil: 0,
      sprint: {
        active: false,
        targetWords: sprintCfg.targetWords,
        wordsDone: 0,
        secondsLeft: sprintCfg.minutes * 60,
        baseInk: sprintCfg.baseInk
      },
      equippedHat: 'none',
      equippedColorVariant: 'classic',
      equippedExpressionFx: 'none',
      equippedScenery: 'petri_dish',
      equippedProps: [],
      equippedPalette: 'matcha',
      ambientMood: 'clear',
      activeEncounter: null,
      pendingVisitor: null,
      pendingRelic: false
    };

    state.projects.unshift(newProj);
    applyProjectToState(newProj);
    state.hasStarted = true;
    runtime.screen = 'project';
    runtime.startScreenCanCancel = false;
    state.popoverTab = 'habitat';

    const greetName = state.characterName ? `${state.characterName} begins` : 'Created';
    setToast(`${greetName} "${state.lifetimeName}"!`);
    saveState();
  }

  function switchProject(projectId) {
    const target = state.projects.find(p => p.id === projectId);
    if (!target) return;
    if (state.hasStarted && state.activeProjectId) {
      snapshotActiveProject();
    }
    const freshTarget = state.projects.find(p => p.id === projectId) || target;
    applyProjectToState(freshTarget);
    state.hasStarted = true;
    runtime.screen = 'project';
    state.popoverTab = 'habitat';
    setToast(`Switched to "${state.lifetimeName}".`);
    saveState();
  }

  function deleteProject(projectId) {
    const target = state.projects.find(p => p.id === projectId);
    if (!target) return;
    const removedName = target.lifetimeName || 'Project';
    state.projects = state.projects.filter(p => p.id !== projectId);

    if (state.activeProjectId === projectId) {
      if (state.projects.length > 0) {
        applyProjectToState(state.projects[0]);
      } else {
        state.activeProjectId = null;
        state.hasStarted = false;
        runtime.screen = 'create';
        runtime.startScreenCanCancel = false;
      }
    }
    setToast(`Closed "${removedName}". Shared items & Ink kept.`);
    saveState();
  }

  function getCreatureForProject(proj) {
    if (proj.isPebble) return DATA.CREATURES[0];
    const preset = DATA.SCALE_PRESETS.find(p => p.id === proj.scalePreset) || DATA.SCALE_PRESETS[1];
    const mult = preset.multiplier;
    const ladder = DATA.CREATURES.slice(1);
    let current = ladder[0];
    for (let i = 0; i < ladder.length; i++) {
      const c = ladder[i];
      if ((proj.karma || 0) >= Math.round(c.karma * mult)) {
        if (c.level === 25 && getHiddenGiftCount() < 3) continue;
        current = c;
      }
    }
    return current;
  }

  function checkDayRollover() {
    const today = todayString();
    if (state.lastActiveDate === today) return;

    if (state.hasStarted && state.mode === 'hell' && state.todayWords < state.hellDailyQuota) {
      const who = state.characterName ? `${state.characterName} missed` : 'Missed';
      applyHellDemotion(`Hell Mode: ${who} yesterday's quota!`);
    }

    state.todayWords = 0;
    state.lastActiveDate = today;
    saveState();
  }

  function applyHellDemotion(prefix = '') {
    const cur = getCurrentLevelCreature();
    const who = state.characterName ? state.characterName : 'Your creature';
    const lead = prefix || (state.characterName ? `${state.characterName} missed the Hell quota!` : 'Missed Hell quota!');
    state.hellDemotedOnce = true;
    if (cur.level <= 1 || state.isPebble) {
      state.isPebble = true;
      state.pebbleReviveWords = 0;
      setToast(`${lead} ${who} dropped to Lv. 0 Pebble.`);
    } else {
      const prev = DATA.CREATURES.find(c => c.level === cur.level - 1);
      state.karma = Math.round(prev.karma * getScaleMultiplier());
      setToast(`${lead} ${who} decayed to Lv. ${prev.level} ${prev.name}.`);
    }
  }

  // --- Core Word & Karma Progression ---

  function awardWords(wordCount, source = 'typing') {
    if (wordCount <= 0) return;
    checkDayRollover();

    const prevLevel = getCurrentLevelCreature().level;
    const now = Date.now();
    if (now - state.lastKeyTime > 10000) {
      state.flowWordsStreak = 0;
      state.inFlow = false;
    }
    state.lastKeyTime = now;
    state.sessionWords += wordCount;
    state.todayWords += wordCount;

    if (source === 'typing') {
      for (let i = 0; i < wordCount; i++) wordTimestamps.push(now);
      const liveWpm = getLiveWpm();
      if (liveWpm > (state.peakWpm || 0)) {
        state.peakWpm = liveWpm;
      }
      if (liveWpm >= 80 && wordTimestamps.length >= 15 && !state.unlockedAchievements.includes('speed_demon')) {
        state.unlockedAchievements.push('speed_demon');
        setToast('Hidden Gift Unlocked: Turbo Keycap (80+ WPM)! 🔥');
      }
    }

    const hour = new Date().getHours();
    if (hour >= 0 && hour < 4 && state.sessionWords >= 300 && !state.unlockedAchievements.includes('night_owl')) {
      state.unlockedAchievements.push('night_owl');
      setToast('Hidden Gift Unlocked: Night Owl Beanie!');
    }

    state.flowWordsStreak += wordCount;
    if (state.flowWordsStreak >= 18) {
      state.inFlow = true;
      if (!state.unlockedAchievements.includes('flow_shades')) {
        state.unlockedAchievements.push('flow_shades');
        setToast('Hidden Gift Unlocked: Flow Shades!');
      }
    }

    const clockWin = getActiveClockWindow();
    let karmaMult = clockWin ? clockWin.karmaMult : 1;
    if (state.inFlow) karmaMult *= 1.25;
    if (state.writingMode === 'draft') karmaMult *= 1.08;
    if (now < state.museBuffUntil) karmaMult *= 2;
    if (state.ambientMood === 'blood_moon' && getCurrentLevelCreature().id === 'vampire') {
      karmaMult *= 1.15;
    }

    if (state.isPebble) {
      state.pebbleReviveWords += wordCount;
      if (state.pebbleReviveWords >= 150) {
        state.isPebble = false;
        state.pebbleReviveWords = 0;
        if (!state.unlockedAchievements.includes('cockroach')) {
          state.unlockedAchievements.push('cockroach');
          setToast('Revived from Pebble! Unlocked Hidden Gift: Cockroach Badge.');
        } else {
          setToast('Revived from Pebble back to Lv. 1 Bacteria!');
        }
      }
    } else {
      const gainedKarma = Math.max(1, Math.round(wordCount * karmaMult));
      state.karma += gainedKarma;
    }

    const newCreature = getCurrentLevelCreature();
    if (!state.isPebble && newCreature.level > (state.maxUnlockedLevel || 1)) {
      state.maxUnlockedLevel = newCreature.level;
    }
    if (!state.isPebble && newCreature.level > prevLevel) {
      let inkGain = 0;
      for (let lv = prevLevel + 1; lv <= newCreature.level; lv++) {
        const entry = DATA.CREATURES.find(c => c.level === lv);
        if (entry) inkGain += entry.inkReward;
      }
      const totalInk = Math.round(inkGain * getInkMultiplier());
      state.inkDrops += totalInk;
      setToast(`Evolved into Lv. ${newCreature.level} ${newCreature.name}! +${totalInk} Ink Drops.`);

      if (!state.activeEncounter && [6, 11, 16, 21].includes(newCreature.level)) {
        state.activeEncounter = { id: 'heavenly_tribulation', progressWords: 0 };
      }
    }

    if (state.sprint.active) {
      state.sprint.wordsDone += wordCount;
      if (state.sprint.wordsDone >= state.sprint.targetWords) {
        state.sprint.active = false;
        const sprintBoost = clockWin ? clockWin.sprintMult : 1.0;
        const baseInk = state.sprint.baseInk || getSprintConfig(state.scalePreset).baseInk;
        const reward = Math.round(baseInk * getInkMultiplier() * sprintBoost);
        state.inkDrops += reward;
        state.pendingRelic = true;
        setToast(`Writing Sprint complete! +${reward} Ink Drops & a Past Life Relic appeared.`);
      }
    }

    if (state.activeEncounter) {
      const enc = EVENTS.findEncounter(state.activeEncounter.id);
      if (enc) {
        state.activeEncounter.progressWords += wordCount;
        if (state.activeEncounter.progressWords >= enc.wordsRequired) {
          const reward = Math.round(enc.inkReward * getInkMultiplier());
          state.inkDrops += reward;
          if (enc.karmaMultiplier >= 2) {
            state.museBuffUntil = Date.now() + 120000;
          }
          state.activeEncounter = null;
          setToast(`Cleared ${enc.name}! +${reward} Ink Drops.`);
        }
      }
    } else if (source === 'typing' && state.sessionWords > 0 && state.sessionWords % 120 === 0) {
      const pick = EVENTS.pickRandomEncounter();
      state.activeEncounter = { id: pick.id, progressWords: 0 };
    }

    if (!state.pendingRelic && state.sessionWords >= 250 && state.sessionWords % 250 < wordCount) {
      state.pendingRelic = true;
    }

    if (!state.pendingVisitor && state.sessionWords >= 180 && state.sessionWords % 180 < wordCount) {
      state.pendingVisitor = EVENTS.pickRandomVisitor(state.mode);
    }

    saveState();
    if (runtime.onSyncUI) runtime.onSyncUI();
  }

  return {
    state,
    defaultState,
    runtime,
    postNative,
    escapeHtml,
    inkIconSvg,
    getLiveWpm,
    getWpmRank,
    getActiveClockWindow,
    getScaleMultiplier,
    getSprintConfig,
    formatSprintClock,
    getHiddenGiftCount,
    getInkMultiplier,
    getCurrentLevelCreature,
    getDisplayedCreatureId,
    getDisplayedCreatureMeta,
    getNextEvolutionInfo,
    getCreatureVisualState,
    applyPaletteTokens,
    applyMacosTheme,
    setToast,
    saveState,
    resetState,
    snapshotActiveProject,
    ensureProjectsMigrated,
    createProject,
    switchProject,
    deleteProject,
    getCreatureForProject,
    checkDayRollover,
    applyHellDemotion,
    awardWords
  };
})();
