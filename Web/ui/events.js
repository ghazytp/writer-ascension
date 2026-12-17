// Writer Ascension — Events Tab View, Visitor Portrait & Choice Resolver
window.WA_UI_EVENTS = (() => {
  const DATA = window.TTT_DATA;
  const SPRITES = window.TTT_SPRITES;
  const EVENTS = window.WA_EVENTS;
  const E = window.WA_ENGINE;

  function drawVisitorCanvas() {
    const cv = document.getElementById('popover-visitor-canvas');
    const state = E.state;
    if (!cv || !state.pendingVisitor || !SPRITES.drawVisitor) return;
    const ctx = cv.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, cv.width, cv.height);
    SPRITES.drawVisitor(ctx, {
      visitorId: EVENTS.getVisitorSpriteId(state.pendingVisitor),
      scale: 3,
      frame: state.reducedMotion ? 0 : state.animFrame,
      stealth: state.stealthMode,
      darkBg: state.macosTheme === 'dark'
    });
  }

  function renderBadge() {
    const badge = document.getElementById('pop-events-badge');
    const state = E.state;
    if (badge) {
      const count = (state.pendingVisitor ? 1 : 0) + (state.pendingRelic ? 1 : 0) + (state.activeEncounter ? 1 : 0);
      badge.textContent = count > 0 ? String(count) : '';
      badge.hidden = count === 0;
    }
  }

  function render(body, toastMarkup) {
    const state = E.state;
    const visitor = state.pendingVisitor;
    const activeEnc = state.activeEncounter ? EVENTS.findEncounter(state.activeEncounter.id) : null;
    const hasAnyEvent = !!(state.pendingRelic || visitor || activeEnc);

    body.innerHTML = `
      <div class="od-stack" style="--od-gap: 10px;">
        ${toastMarkup}

        ${activeEnc ? `
          <div class="notice-box is-gold od-stack" style="--od-gap: 6px;">
            <div class="od-row" style="justify-content: space-between;">
              <strong>${E.escapeHtml(activeEnc.name)}</strong>
              <span class="mono">${state.activeEncounter.progressWords}/${activeEnc.wordsRequired}w</span>
            </div>
            <p style="margin: 0; font-size: 11px;">${E.escapeHtml(activeEnc.desc)}</p>
            <div class="progress-track" style="height:5px;">
              <div class="progress-fill" style="width:${Math.min(100, Math.round((state.activeEncounter.progressWords / activeEnc.wordsRequired) * 100))}%;"></div>
            </div>
          </div>
        ` : ''}

        ${state.pendingRelic ? `
          <div class="notice-box is-gold od-stack" style="--od-gap: 8px;">
            <div class="od-row" style="justify-content: space-between;">
              <strong>Past Life Relic Waiting</strong>
              <span class="tier-pill">Hidden Gift</span>
            </div>
            <p style="margin: 0; font-size: 11px;">A glowing relic box drifted quietly into your Popover during flow.</p>
            <div>
              <button type="button" class="btn btn-sm btn-primary" data-action="claim-relic">Open Relic Box</button>
            </div>
          </div>
        ` : ''}

        ${visitor ? `
          <div class="visitor-card od-stack" style="--od-gap: 8px;">
            <div class="visitor-card-head">
              <div class="visitor-portrait">
                <canvas id="popover-visitor-canvas" class="pixel-art" width="60" height="60"></canvas>
              </div>
              <div class="od-fill od-field" style="--od-gap: 4px;">
                <span class="tier-pill">${E.escapeHtml(visitor.tag)}</span>
                <strong style="font-size: 13px; line-height: 1.2;">${E.escapeHtml(visitor.name)}</strong>
                <p style="margin: 0; font-size: 11px; line-height: 1.4; color: var(--ink-secondary);">${E.escapeHtml(visitor.prompt)}</p>
              </div>
            </div>
            <div class="od-stack" style="--od-gap: 5px;">
              ${visitor.choices.map(ch => `
                <button type="button" class="btn btn-sm ${ch.cost > 0 ? 'btn-primary' : ''}" data-action="visitor-choice" data-choice="${ch.id}" ${ch.cost > state.inkDrops ? 'disabled' : ''}>
                  ${E.escapeHtml(ch.label)}
                </button>
              `).join('')}
            </div>
          </div>
        ` : ''}

        ${!hasAnyEvent ? `
          <div class="notice-box od-stack" style="--od-gap: 6px;">
            <strong>All quiet in the margins</strong>
            <span style="font-size:11px;color:var(--ink-muted);">Keep writing in any app—Visitors, Live Encounters, and Past Life Relics arrive naturally as your words grow.</span>
          </div>
        ` : ''}
      </div>
    `;
    drawVisitorCanvas();
  }

  function resolveVisitorChoice(choiceId) {
    const state = E.state;
    const visitor = state.pendingVisitor;
    if (!visitor) return;
    const choice = visitor.choices.find(c => c.id === choiceId);
    if (!choice || choice.cost > state.inkDrops) return;

    state.inkDrops -= choice.cost;
    state.pendingVisitor = null;

    switch (choice.outcome) {
      case 'potion': {
        const roll = Math.random();
        if (roll < 0.4) {
          state.museBuffUntil = Date.now() + 120000;
          E.setToast('Mystery Potion: 2× Karma surge for 2 minutes!');
        } else if (roll < 0.75) {
          state.potionOopsUntil = Date.now() + 25000;
          state.inkDrops += 20;
          E.setToast('Mystery Potion: Temporary neon-mint "oops" tint! (+20 Ink refund)');
        } else {
          if (!state.ownedHats.includes('wizard_hat')) state.ownedHats.push('wizard_hat');
          state.equippedHat = 'wizard_hat';
          E.setToast('Mystery Potion: Conjured a free Wizard Hat!');
        }
        break;
      }
      case 'relic_chance':
        state.pendingRelic = true;
        E.setToast('The Wandering Bard left a glowing Past Life Relic!');
        break;
      case 'double_quota':
        state.mode = 'hell';
        state.hellDailyQuota = Math.min(2000, state.hellDailyQuota * 2);
        state.inkDrops += 60;
        E.setToast(`Deadline Reaper dare accepted! Quota doubled to ${state.hellDailyQuota}w (+60 Ink).`);
        break;
      case 'fortune': {
        const fortune = DATA.FORTUNES[Math.floor(Math.random() * DATA.FORTUNES.length)];
        state.karma += 35;
        E.setToast(`Shrine Fortune (+35 Karma): "${fortune}"`);
        break;
      }
      case 'small_karma':
        state.karma += 15;
        E.setToast('Warm nod exchanged. +15 Karma.');
        break;
      case 'med_karma':
        state.karma += 20;
        E.setToast('Peaceful boost! +20 Karma.');
        break;
      case 'big_karma':
        state.karma += 75;
        E.setToast('Adverb tax settled! +75 Karma.');
        break;
      case 'tiny_ink':
        state.inkDrops += 15;
        E.setToast('The spirits chuckle. +15 Ink Drops.');
        break;
      case 'long_muse':
        state.museBuffUntil = Date.now() + 180000;
        E.setToast('Alchemist Brew: 2× Karma surge for 3 minutes!');
        break;
      case 'karma_to_ink':
        state.karma = Math.max(0, state.karma - 40);
        state.inkDrops += 45;
        E.setToast('Transmuted 40 Karma into +45 Ink Drops!');
        break;
      case 'bard_boost':
        state.karma += 60;
        state.ambientMood = 'golden_hour';
        E.setToast('The Bard plays a golden tune! +60 Karma.');
        break;
      case 'mini_sprint':
        state.sprint = { active: true, targetWords: 200, wordsDone: 0, secondsLeft: 8 * 60, baseInk: 40 };
        E.setToast('Quick 200w Sprint started! Finish for bonus Ink & Relic.');
        break;
      case 'shrine_blessing':
        if (Math.random() < 0.5) {
          state.pendingRelic = true;
          E.setToast('The Shrine shimmered and revealed a Past Life Relic!');
        } else {
          state.karma += 90;
          E.setToast('Ancient blessing received! +90 Karma.');
        }
        break;
      case 'spawn_trial':
        state.activeEncounter = { id: 'chapter_boss', progressWords: 0 };
        E.setToast('Reaper Trial active! Type 120 words to claim +60 Ink.');
        break;
      case 'spawn_chase':
        state.activeEncounter = { id: 'midnight_twist', progressWords: 0 };
        E.setToast('Outrunning the Reaper! Type 50 words for +25 Ink & 2× Karma.');
        break;
      default:
        E.setToast('Visitor wandered quietly back into the margins.');
    }
  }

  return { render, renderBadge, drawVisitorCanvas, resolveVisitorChoice };
})();
