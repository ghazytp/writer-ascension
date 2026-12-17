// Writer Ascension — Compact Settings Tab View
window.WA_UI_SETTINGS = (() => {
  const E = window.WA_ENGINE;

  function render(body, toastMarkup) {
    const state = E.state;
    const rt = E.runtime;

    body.innerHTML = `
      <div class="od-stack" style="--od-gap: 2px;">
        ${toastMarkup}

        <div class="simple-setting-row">
          <span class="simple-setting-label">Menu Bar</span>
          <div class="seg-control">
            <button type="button" class="seg-btn" data-action="set-mb-preset" data-id="compact" aria-pressed="${state.menuBarPreset === 'compact' ? 'true' : 'false'}">Compact</button>
            <button type="button" class="seg-btn" data-action="set-mb-preset" data-id="standard" aria-pressed="${state.menuBarPreset === 'standard' ? 'true' : 'false'}">Standard</button>
            <button type="button" class="seg-btn" data-action="set-mb-preset" data-id="detailed" aria-pressed="${state.menuBarPreset === 'detailed' ? 'true' : 'false'}">Detailed</button>
          </div>
        </div>

        <div class="simple-setting-row">
          <span class="simple-setting-label">Theme</span>
          <div class="seg-control">
            <button type="button" class="seg-btn" data-action="set-macos-theme" data-id="light" aria-pressed="${state.macosTheme === 'light' ? 'true' : 'false'}">Light</button>
            <button type="button" class="seg-btn" data-action="set-macos-theme" data-id="dark" aria-pressed="${state.macosTheme === 'dark' ? 'true' : 'false'}">Dark</button>
          </div>
        </div>

        <div class="simple-check-row">
          <label class="simple-check">
            <input type="checkbox" data-action="toggle-stealth" ${state.stealthMode ? 'checked' : ''}>
            <span>Monochrome</span>
          </label>
          <label class="simple-check">
            <input type="checkbox" data-action="toggle-launch-login" ${rt.launchAtLoginEnabled ? 'checked' : ''}>
            <span>Launch at Login</span>
          </label>
        </div>

        <div class="danger-zone-row">
          <div class="od-field" style="--od-gap: 1px;">
            <span class="danger-zone-label">Danger Zone</span>
            <span class="danger-zone-hint">Wipes all progress &amp; items</span>
          </div>
          <button type="button" class="btn btn-sm ${rt.confirmResetPending ? 'btn-hell' : 'btn-danger-outline'}" data-action="erase-all-data">
            ${rt.confirmResetPending ? 'Confirm Wipe' : 'Erase All Data'}
          </button>
        </div>
      </div>
    `;
  }

  return { render };
})();
