// Writer Ascension — Pixel Sprite, Chroma Shader & Habitat Renderer
window.TTT_SPRITES = (() => {
  const { PAL, CREATURE_GRIDS, HAT_SPRITES, PROP_SPRITES, ENCOUNTER_SPRITES, VISITOR_GRIDS } = window.WA_SPRITE_GRIDS;

  function hexToRgb(hex) {
    return {
      r: parseInt(hex.slice(1, 3), 16),
      g: parseInt(hex.slice(3, 5), 16),
      b: parseInt(hex.slice(5, 7), 16)
    };
  }

  function hslToRgbCss(h, s, l) {
    const hn = ((h % 360) + 360) % 360;
    const c = (1 - Math.abs(2 * l - 1)) * s;
    const x = c * (1 - Math.abs(((hn / 60) % 2) - 1));
    const m = l - c / 2;
    let r = 0;
    let g = 0;
    let b = 0;
    if (hn < 60) { r = c; g = x; }
    else if (hn < 120) { r = x; g = c; }
    else if (hn < 180) { g = c; b = x; }
    else if (hn < 240) { g = x; b = c; }
    else if (hn < 300) { r = x; b = c; }
    else { r = c; b = x; }
    return `rgb(${Math.round((r + m) * 255)},${Math.round((g + m) * 255)},${Math.round((b + m) * 255)})`;
  }

  function toMonochrome(hex, darkBg = false) {
    if (!hex) return null;
    const { r, g, b } = hexToRgb(hex);
    const lum = 0.299 * r + 0.587 * g + 0.114 * b;
    if (darkBg) {
      if (lum < 75) return '#E8ECF2';
      if (lum < 150) return '#AEB5C2';
      return '#757D8C';
    }
    if (lum < 75) return '#1B1E24';
    if (lum < 155) return '#565D6B';
    return '#9CA3B0';
  }

  function applyTint(hex, tintMode) {
    if (!hex) return null;
    if (tintMode === 'stealth') return toMonochrome(hex, false);
    if (tintMode === 'stealth-dark') return toMonochrome(hex, true);
    if (tintMode === 'potion-oops') {
      // Temporary cheeky mint-green tint from Shady Alchemist
      const { r, g, b } = hexToRgb(hex);
      const nr = Math.round(r * 0.65 + 40);
      const ng = Math.min(255, Math.round(g * 0.85 + 65));
      const nb = Math.round(b * 0.65 + 35);
      return `rgb(${nr},${ng},${nb})`;
    }
    return hex;
  }

  function applyColorVariant(ch, hex, x, y, frame, colorVariant) {
    if (!colorVariant || colorVariant === 'classic') return hex;
    const { r, g, b } = hexToRgb(hex);
    const lum = 0.299 * r + 0.587 * g + 0.114 * b;

    if (colorVariant === 'shiny') {
      if (ch === 'K') return '#3A2812';
      if (ch === 'W') return '#FFFCE6';
      // Animated diagonal metallic sheen band
      const band = (((x + y) - (frame * 2)) % 18 + 18) % 18;
      if (band === 0 || band === 1) {
        return lum > 130 ? '#FFFDF0' : '#F8E396';
      }
      if (lum < 85) return '#7F591E';
      if (lum < 130) return '#B8872C';
      if (lum < 175) return '#DFB346';
      if (lum < 218) return '#F5D97E';
      return '#FFF6CC';
    }

    if (colorVariant === 'glow') {
      if (ch === 'K') return '#1B2846';
      if (ch === 'W') return '#EEFFFF';
      const pulse = (frame % 4 === 0 || frame % 4 === 1) ? 14 : 0;
      const eff = Math.min(255, lum + pulse);
      if (eff < 85) return '#314D80';
      if (eff < 130) return '#467BB8';
      if (eff < 175) return '#58BDCB';
      if (eff < 218) return '#95EFE6';
      return '#E4FFFD';
    }

    if (colorVariant === 'rose_quartz') {
      if (ch === 'K') return '#3C1B2A';
      if (ch === 'W') return '#FFF5F8';
      const band = (((x + y) - (frame * 2)) % 18 + 18) % 18;
      if (band === 0) return lum > 130 ? '#FFF7FA' : '#FBC4D6';
      if (lum < 85) return '#7E3552';
      if (lum < 130) return '#B85A7B';
      if (lum < 175) return '#E58AA8';
      if (lum < 218) return '#F7BBD0';
      return '#FFEAF1';
    }

    if (colorVariant === 'void_ink') {
      if (ch === 'K') return '#120C22';
      if (ch === 'W') return '#E8D6FF';
      const pulse = (frame % 4 === 0 || frame % 4 === 1) ? 14 : 0;
      const eff = Math.min(255, lum + pulse);
      if (eff < 85) return '#251842';
      if (eff < 130) return '#432B78';
      if (eff < 175) return '#6D48B5';
      if (eff < 218) return '#A67EE8';
      return '#E4CFFF';
    }

    if (colorVariant === 'rainbow') {
      if (ch === 'K') return '#232430';
      if (ch === 'W') return '#FFFDF8';
      const hue = (x * 16 + y * 14 + frame * 26) % 360;
      const lightness = Math.max(0.38, Math.min(0.82, 0.34 + (lum / 255) * 0.48));
      const sat = lum > 215 ? 0.62 : 0.78;
      return hslToRgbCss(hue, sat, lightness);
    }

    return hex;
  }

  function drawGrid(ctx, grid, ox, oy, scale, tintMode, colorVariant = 'classic', frame = 0) {
    for (let y = 0; y < grid.length; y++) {
      const row = grid[y];
      for (let x = 0; x < row.length; x++) {
        const ch = row[x];
        if (ch === '.' || ch === ' ') continue;
        let color = PAL[ch];
        if (!color) {
          if (ch === 'z') color = '#6E778A';
          else continue;
        }
        let finalColor = applyTint(color, tintMode);
        if (!tintMode && colorVariant && colorVariant !== 'classic') {
          finalColor = applyColorVariant(ch, finalColor, x, y, frame, colorVariant);
        }
        ctx.fillStyle = finalColor;
        ctx.fillRect(Math.round(ox + x * scale), Math.round(oy + y * scale), scale, scale);
      }
    }
  }

  function drawVariantAura(ctx, colorVariant, baseX, baseY, scale, frame, darkBg, grid) {
    if (!colorVariant || colorVariant === 'classic' || !grid) return;
    const pulse = frame % 2 === 0;
    const h = grid.length;
    const w = h > 0 ? grid[0].length : 0;
    const occupied = new Set();
    for (let y = 0; y < h; y++) {
      const row = grid[y];
      for (let x = 0; x < row.length; x++) {
        if (row[x] !== '.') occupied.add(y * 32 + x);
      }
    }
    const outline = new Map();
    const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1], [-1, -1], [1, -1], [-1, 1], [1, 1]];
    for (let y = 0; y < h; y++) {
      const row = grid[y];
      for (let x = 0; x < row.length; x++) {
        if (row[x] === '.') continue;
        for (let d = 0; d < dirs.length; d++) {
          const nx = x + dirs[d][0];
          const ny = y + dirs[d][1];
          const key = ny * 32 + nx;
          if (!occupied.has(key)) {
            const isCardinal = d < 4;
            const prev = outline.get(key);
            if (!prev || (isCardinal && !prev.cardinal)) {
              outline.set(key, { x: nx, y: ny, cardinal: isCardinal });
            }
          }
        }
      }
    }
    const s = Math.max(1, Math.round(scale));
    outline.forEach(pt => {
      if (!pt.cardinal && !pulse) return;
      let fill = '';
      if (colorVariant === 'shiny') {
        fill = pt.cardinal
          ? (pulse ? 'rgba(245, 214, 108, 0.52)' : 'rgba(245, 214, 108, 0.36)')
          : 'rgba(255, 243, 184, 0.24)';
      } else if (colorVariant === 'glow') {
        fill = pt.cardinal
          ? (darkBg ? (pulse ? 'rgba(130, 242, 236, 0.52)' : 'rgba(92, 214, 214, 0.34)') : (pulse ? 'rgba(72, 188, 210, 0.48)' : 'rgba(72, 188, 210, 0.30)'))
          : (darkBg ? 'rgba(155, 245, 240, 0.22)' : 'rgba(96, 212, 224, 0.20)');
      } else if (colorVariant === 'rose_quartz') {
        fill = pt.cardinal
          ? (pulse ? 'rgba(242, 148, 178, 0.52)' : 'rgba(232, 128, 162, 0.34)')
          : 'rgba(255, 214, 228, 0.24)';
      } else if (colorVariant === 'void_ink') {
        fill = pt.cardinal
          ? (darkBg ? (pulse ? 'rgba(176, 130, 255, 0.56)' : 'rgba(136, 92, 224, 0.36)') : (pulse ? 'rgba(118, 72, 204, 0.50)' : 'rgba(102, 62, 184, 0.32)'))
          : 'rgba(196, 160, 255, 0.22)';
      } else if (colorVariant === 'rainbow') {
        const hue = (frame * 24 + (pt.x + pt.y) * 18) % 360;
        ctx.globalAlpha = pt.cardinal ? (pulse ? 0.50 : 0.36) : 0.22;
        fill = hslToRgbCss(hue, 0.85, 0.65);
      }
      ctx.fillStyle = fill;
      ctx.fillRect(Math.round(baseX + pt.x * scale), Math.round(baseY + pt.y * scale), s, s);
      ctx.globalAlpha = 1;
    });
  }

  function drawVariantForegroundGlints(ctx, colorVariant, ox, oy, scale, frame) {
    if (!colorVariant || colorVariant === 'classic') return;
    const p = (x, y, fill) => {
      ctx.fillStyle = fill;
      ctx.fillRect(Math.round(ox + x * scale), Math.round(oy + y * scale), scale, scale);
    };

    if (colorVariant === 'shiny') {
      const alt = frame % 2 === 0;
      const sx = alt ? 16 : 3;
      const sy = alt ? 4 : 6;
      // 4-point pixel star glint
      p(sx, sy, '#FFFDF0');
      p(sx - 1, sy, '#F5D46B');
      p(sx + 1, sy, '#F5D46B');
      p(sx, sy - 1, '#F5D46B');
      p(sx, sy + 1, '#F5D46B');
      // Secondary micro glint
      p(alt ? 4 : 15, alt ? 13 : 12, '#FFF7CC');
    } else if (colorVariant === 'glow') {
      const rise = frame % 4;
      p(3, 13 - rise * 2, '#9FF8F0');
      p(16, 11 - ((rise + 2) % 4) * 2, '#D8FFFF');
      if (frame % 2 === 0) {
        p(14, 3, '#72CFE0');
      }
    } else if (colorVariant === 'rose_quartz') {
      const alt = frame % 2 === 0;
      const sx = alt ? 16 : 3;
      const sy = alt ? 5 : 4;
      p(sx, sy, '#FFF7FA');
      p(sx - 1, sy, '#F29BB8');
      p(sx + 1, sy, '#F29BB8');
      p(sx, sy - 1, '#F29BB8');
      p(sx, sy + 1, '#F29BB8');
      p(alt ? 3 : 16, alt ? 13 : 12, '#FFDCE8');
    } else if (colorVariant === 'void_ink') {
      const rise = frame % 4;
      p(2, 13 - rise * 2, '#B68AFF');
      p(17, 11 - ((rise + 2) % 4) * 2, '#E8D6FF');
      if (frame % 2 === 0) {
        p(15, 3, '#7F52D6');
      }
    } else if (colorVariant === 'rainbow') {
      const h1 = (frame * 36) % 360;
      const h2 = (h1 + 140) % 360;
      const step = frame % 2 === 0 ? 0 : 1;
      p(2 + step, 5, hslToRgbCss(h1, 0.85, 0.65));
      p(17 - step, 6, hslToRgbCss(h2, 0.85, 0.65));
      p(15, 3 + step, '#FFFDF8');
    }
  }

  // Built-in, character-exclusive Divine Tier (Lv. 21–25) signature aura & foreground FX
  function drawDivineSignatureAura(ctx, creatureId, baseX, baseY, scale, frame, stealth, darkBg) {
    if (stealth) return;
    const pulse = frame % 2 === 0;
    const px = (gx, gy, gw, gh, fill) => {
      ctx.fillStyle = fill;
      ctx.fillRect(
        Math.round(baseX + gx * scale),
        Math.round(baseY + gy * scale),
        Math.round(gw * scale),
        Math.round(gh * scale)
      );
    };

    if (creatureId === 'immortal_phoenix') {
      px(1, 2, 14, 12, pulse ? 'rgba(226, 106, 68, 0.22)' : 'rgba(226, 106, 68, 0.32)');
      px(3, 1, 10, 14, pulse ? 'rgba(245, 200, 92, 0.18)' : 'rgba(245, 200, 92, 0.28)');
    } else if (creatureId === 'fallen_muse') {
      px(1, 1, 14, 13, pulse ? 'rgba(201, 183, 219, 0.22)' : 'rgba(201, 183, 219, 0.34)');
      px(3, 0, 10, 14, pulse ? 'rgba(245, 222, 140, 0.16)' : 'rgba(245, 222, 140, 0.26)');
    } else if (creatureId === 'celestial_sage') {
      px(1, 1, 14, 13, darkBg
        ? (pulse ? 'rgba(130, 178, 226, 0.22)' : 'rgba(167, 208, 245, 0.34)')
        : (pulse ? 'rgba(110, 143, 184, 0.20)' : 'rgba(135, 175, 220, 0.30)'));
      px(3, 2, 10, 11, pulse ? 'rgba(245, 222, 140, 0.14)' : 'rgba(245, 222, 140, 0.22)');
    } else if (creatureId === 'demigod') {
      px(1, 1, 14, 13, pulse ? 'rgba(223, 185, 83, 0.22)' : 'rgba(223, 185, 83, 0.34)');
      px(2, 3, 12, 9, pulse ? 'rgba(143, 209, 201, 0.16)' : 'rgba(143, 209, 201, 0.26)');
    } else if (creatureId === 'god') {
      // Majestic rotating sunburst mandala behind God
      px(1, 1, 14, 13, pulse ? 'rgba(245, 214, 108, 0.26)' : 'rgba(245, 214, 108, 0.38)');
      px(3, -1, 10, 16, pulse ? 'rgba(255, 248, 214, 0.22)' : 'rgba(255, 248, 214, 0.32)');
      const rayCol = darkBg ? 'rgba(255, 246, 198, 0.52)' : 'rgba(232, 188, 66, 0.44)';
      if (pulse) {
        // Cardinal rays (N / S / E / W)
        px(7, -3, 2, 3, rayCol);
        px(7, 14, 2, 2, rayCol);
        px(-2, 6, 3, 2, rayCol);
        px(15, 6, 3, 2, rayCol);
      } else {
        // Diagonal rays
        px(-1, 0, 2, 2, rayCol);
        px(15, 0, 2, 2, rayCol);
        px(-1, 12, 2, 2, rayCol);
        px(15, 12, 2, 2, rayCol);
      }
    }
  }

  function drawDivineSignatureFx(ctx, creatureId, ox, oy, scale, frame, stealth, darkBg) {
    const monoMain = darkBg ? '#E8ECF2' : '#262930';
    const monoSoft = darkBg ? '#AEB5C2' : '#636B7A';
    const p = (x, y, w, h, color) => {
      ctx.fillStyle = stealth
        ? ((color === '#FFFDF0' || color === '#FFFCE6' || color === '#E8FFFF') ? monoSoft : monoMain)
        : color;
      ctx.fillRect(
        Math.round(ox + x * scale),
        Math.round(oy + y * scale),
        Math.round(w * scale),
        Math.round(h * scale)
      );
    };

    const alt = frame % 2 === 0;
    const bob = alt ? 0 : -1;
    const drift = frame % 4;

    if (creatureId === 'immortal_phoenix') {
      // Exclusive Phoenix Fire Effect: flickering wing-flank flames + rising embers
      // Left flame plume
      p(0, 13, 2, 4, '#D95032');
      p(1, 11 + (alt ? 0 : 1), 1, 4, '#E87A3A');
      p(1, 14, 1, 2, '#F7D268');
      // Right flame plume
      p(18, 12, 2, 5, '#D95032');
      p(18, 10 + (alt ? 1 : 0), 1, 4, '#E87A3A');
      p(18, 14, 1, 2, '#F7D268');
      // Rising glowing embers
      p(2, 9 - drift, 1, 1, '#F5C451');
      p(17, 8 - ((drift + 2) % 4), 1, 1, '#E26A44');
      p(alt ? 4 : 15, 3 + (alt ? 0 : 1), 1, 1, '#F7D268');
    } else if (creatureId === 'fallen_muse') {
      // Exclusive Fallen Muse Glowing Sparkling Stars
      const rx = 16;
      const ry = 4 + bob;
      p(rx, ry, 1, 1, '#FFFCE6');
      p(rx - 1, ry, 1, 1, '#F2C94C');
      p(rx + 1, ry, 1, 1, '#F2C94C');
      p(rx, ry - 1, 1, 1, '#F2C94C');
      p(rx, ry + 1, 1, 1, '#F2C94C');

      // Secondary lilac-gold pulsing star on upper-left
      const lx = 3;
      const ly = 5 - bob;
      p(lx, ly, 1, 1, '#FFFCE6');
      if (!alt) {
        p(lx - 1, ly, 1, 1, '#DFCFF2');
        p(lx + 1, ly, 1, 1, '#DFCFF2');
        p(lx, ly - 1, 1, 1, '#DFCFF2');
        p(lx, ly + 1, 1, 1, '#DFCFF2');
      } else {
        p(lx - 1, ly - 1, 1, 1, '#F5DE8C');
      }
      // Twinkling wing stardust
      p(2, 13 + (alt ? 0 : -1), 1, 1, '#F5DE8C');
      p(17, 12 + (alt ? -1 : 0), 1, 1, '#DFCFF2');
    } else if (creatureId === 'celestial_sage') {
      // Exclusive Celestial Sage Astral Orbits: tiny crescent moon + orbiting star beads
      const my = 4 + bob;
      p(2, my, 2, 1, '#F5DE8C');
      p(1, my + 1, 1, 2, '#FFFCE6');
      p(2, my + 3, 2, 1, '#DFB953');

      // 8-point smooth astral orbit ring around the sage
      const orbit = [
        [17, 5], [18, 9], [17, 13], [14, 16],
        [5, 16], [2, 13], [1, 9], [4, 3]
      ];
      const i1 = frame % orbit.length;
      const i2 = (frame + 3) % orbit.length;
      const i3 = (frame + 6) % orbit.length;
      p(orbit[i1][0], orbit[i1][1], 1, 1, '#FFFCE6');
      p(orbit[i2][0], orbit[i2][1], 1, 1, '#A7C3E0');
      p(orbit[i3][0], orbit[i3][1], 1, 1, '#DFB953');
      // Subtle constellation twinkle on right
      if (alt) {
        p(16, 3, 1, 1, '#A7C3E0');
      }
    } else if (creatureId === 'demigod') {
      // Exclusive Demigod Ascension Lightning: crackling golden-cyan bolts alternating flanks
      const phase = frame % 4;
      if (phase === 0 || phase === 1) {
        // Right crackling bolt
        const sx = 17;
        const sy = 4 + (phase === 1 ? 1 : 0);
        p(sx, sy, 1, 2, '#F5DE8C');
        p(sx - 1, sy + 2, 2, 1, '#E8FFFF');
        p(sx, sy + 3, 1, 2, '#DFB953');
        p(sx + 1, sy + 5, 1, 1, '#8FD1C9');
        // Counter-spark left
        p(2, 13, 1, 1, '#F5DE8C');
      } else {
        // Left crackling bolt
        const sx = 2;
        const sy = 5 + (phase === 3 ? 1 : 0);
        p(sx, sy, 1, 2, '#F5DE8C');
        p(sx, sy + 2, 2, 1, '#E8FFFF');
        p(sx + 1, sy + 3, 1, 2, '#DFB953');
        p(sx, sy + 5, 1, 1, '#8FD1C9');
        // Counter-spark right
        p(17, 13, 1, 1, '#F5DE8C');
      }
      // Rising divine charge mote
      p(alt ? 3 : 16, 3, 1, 1, '#E8FFFF');
    } else if (creatureId === 'god') {
      // Exclusive God Cosmic Radiance: twin crown starbursts + orbiting cosmic stardust
      const gx = alt ? 16 : 3;
      const gy = 3;
      p(gx, gy, 1, 1, '#FFFDF0');
      p(gx - 1, gy, 1, 1, '#F5DE8C');
      p(gx + 1, gy, 1, 1, '#F5DE8C');
      p(gx, gy - 1, 1, 1, '#F5DE8C');
      p(gx, gy + 1, 1, 1, '#F5DE8C');
      // Opposite side micro-glint
      p(alt ? 3 : 16, 4, 1, 1, '#FFFDF0');

      // Four orbiting cosmic starlight motes
      const ring = [
        [1, 8], [2, 13], [6, 17], [13, 17],
        [17, 13], [18, 8], [16, 4], [3, 4]
      ];
      const cols = ['#FFFDF0', '#F5DE8C', '#A7C3E0', '#DFCFF2'];
      for (let k = 0; k < 4; k++) {
        const pt = ring[(frame + k * 2) % ring.length];
        p(pt[0], pt[1], 1, 1, cols[k]);
      }
    }
  }

  function drawExpressionFx(ctx, fxId, ox, oy, scale, frame, stealth, darkBg) {
    if (!fxId || fxId === 'none') return;
    const monoMain = darkBg ? '#E8ECF2' : '#262930';
    const monoSoft = darkBg ? '#AEB5C2' : '#636B7A';
    const p = (x, y, w, h, color) => {
      ctx.fillStyle = stealth ? (color === '#FFFDF8' || color === '#FFFCE6' ? monoSoft : monoMain) : color;
      ctx.fillRect(Math.round(ox + x * scale), Math.round(oy + y * scale), Math.round(w * scale), Math.round(h * scale));
    };

    const bob = frame % 2 === 0 ? 0 : -1;
    const drift = frame % 4;

    if (fxId === 'sparkle') {
      // Top-right 4-point star
      const rx = 16;
      const ry = 4 + bob;
      p(rx, ry, 1, 1, '#FFFCE6');
      p(rx - 1, ry, 1, 1, '#E8B93C');
      p(rx + 1, ry, 1, 1, '#E8B93C');
      p(rx, ry - 1, 1, 1, '#E8B93C');
      p(rx, ry + 1, 1, 1, '#E8B93C');
      // Left-upper alternating star
      const lx = 3;
      const ly = 5 - bob;
      p(lx, ly, 1, 1, '#FFFCE6');
      if (frame % 2 === 1) {
        p(lx - 1, ly, 1, 1, '#F2C94C');
        p(lx + 1, ly, 1, 1, '#F2C94C');
        p(lx, ly - 1, 1, 1, '#F2C94C');
        p(lx, ly + 1, 1, 1, '#F2C94C');
      } else {
        p(lx + 1, ly - 2, 1, 1, '#F2C94C');
      }
      // Subtle lower-left twinkle
      p(2, 12 + (bob === 0 ? 0 : 1), 1, 1, '#F5DE8C');
    } else if (fxId === 'hearts') {
      // 5×4 pixel heart rising at upper-right
      const hx = 14;
      const hy = 3 - (drift % 2);
      p(hx, hy, 1, 1, '#E05A72');
      p(hx + 2, hy, 1, 1, '#E05A72');
      p(hx - 1, hy + 1, 5, 1, '#E05A72');
      p(hx, hy + 1, 1, 1, '#F9C4CF');
      p(hx, hy + 2, 3, 1, '#E05A72');
      p(hx + 1, hy + 3, 1, 1, '#C9445C');
      // Tiny secondary heart at left
      const lx = 2;
      const ly = 6 + (drift % 2);
      p(lx, ly, 1, 1, '#E67A8E');
      p(lx + 2, ly, 1, 1, '#E67A8E');
      p(lx, ly + 1, 3, 1, '#E67A8E');
      p(lx + 1, ly + 2, 1, 1, '#E67A8E');
    } else if (fxId === 'music') {
      // Bouncing eighth-note on upper-right
      const noteCol = darkBg ? '#8DB4F7' : '#4C73C4';
      const noteHi = darkBg ? '#CFE0FF' : '#7CA2ED';
      const nx = 15;
      const ny = 2 + bob;
      p(nx + 1, ny, 2, 1, noteCol);
      p(nx + 1, ny + 1, 1, 3, noteCol);
      p(nx, ny + 3, 2, 2, noteCol);
      p(nx, ny + 3, 1, 1, noteHi);
      // Secondary note on left
      const lx = 2;
      const ly = 6 - bob;
      p(lx + 1, ly, 2, 1, noteHi);
      p(lx + 1, ly + 1, 1, 2, noteHi);
      p(lx, ly + 2, 2, 1, noteHi);
    } else if (fxId === 'sweat') {
      // Classic bouncing blue sweatdrop at right temple
      const sx = 16;
      const sy = 5 + (drift % 3 === 2 ? 1 : 0);
      p(sx, sy - 1, 1, 1, '#262930');
      p(sx - 1, sy, 3, 3, '#4B9BE0');
      p(sx, sy, 1, 1, '#DFF2FF');
      p(sx, sy + 3, 1, 1, '#3176B5');
      // Shock ticks top-left
      const tickCol = darkBg ? '#D6DFEE' : '#4F5A6E';
      p(2, 3, 1, 2, tickCol);
      p(4, 2, 1, 1, tickCol);
      if (frame % 2 === 0) {
        p(1, 6, 1, 1, tickCol);
      }
    } else if (fxId === 'fire') {
      // Rising pixel hearth flames flanking left & right (pure ambient flame aura)
      const f1 = frame % 2 === 0;
      // Left flame
      p(1, 12, 2, 3, '#D95032');
      p(2, 10 + (f1 ? 0 : 1), 1, 3, '#E87A3A');
      p(2, 13, 1, 2, '#F7D268');
      // Right flame
      p(17, 11, 2, 4, '#D95032');
      p(17, 9 + (f1 ? 1 : 0), 1, 3, '#E87A3A');
      p(17, 13, 1, 2, '#F7D268');
      // Rising golden ember sparks
      p(3, 8 - drift, 1, 1, '#F5C451');
      p(16, 7 - ((drift + 2) % 4), 1, 1, '#E26A44');
      p(f1 ? 4 : 15, 3 + (f1 ? 0 : 1), 1, 1, '#FFF1B8');
    } else if (fxId === 'sakura') {
      // Drifting cherry-blossom petals gliding diagonally
      const p1x = 16 - (drift % 4);
      const p1y = 3 + drift;
      p(p1x, p1y, 2, 1, '#F4A6BE');
      p(p1x + 1, p1y + 1, 1, 1, '#FFE2EC');
      const p2x = 2 + ((drift + 1) % 3);
      const p2y = 6 + ((drift + 2) % 4);
      p(p2x, p2y, 2, 1, '#E883A4');
      p(p2x, p2y + 1, 1, 1, '#F9C4D6');
      const p3x = 15 + (bob === 0 ? 1 : 0);
      const p3y = 12 + (drift % 3);
      p(p3x, p3y, 1, 2, '#F4A6BE');
      p(3, 14 - (drift % 2), 1, 1, '#FFE2EC');
    } else if (fxId === 'frost') {
      // Shimmering icy diamond snowflakes & cool frost motes
      const rx = 16;
      const ry = 4 + bob;
      p(rx, ry, 1, 1, '#FFFFFF');
      p(rx - 1, ry, 1, 1, '#9EE8F7');
      p(rx + 1, ry, 1, 1, '#9EE8F7');
      p(rx, ry - 1, 1, 1, '#9EE8F7');
      p(rx, ry + 1, 1, 1, '#9EE8F7');
      // Secondary ice diamond left
      const lx = 3;
      const ly = 7 - bob;
      p(lx, ly, 1, 1, '#E6FCFF');
      if (frame % 2 === 0) {
        p(lx - 1, ly, 1, 1, '#6AC6E8');
        p(lx + 1, ly, 1, 1, '#6AC6E8');
        p(lx, ly - 1, 1, 1, '#6AC6E8');
        p(lx, ly + 1, 1, 1, '#6AC6E8');
      }
      // Drifting frost motes
      p(2, 13 - (drift % 3), 1, 1, '#B8F0FC');
      p(17, 12 + (drift % 2), 1, 1, '#E6FCFF');
    } else if (fxId === 'lightning') {
      // Crackling cyan-gold storm arcs snapping on alternating flanks
      const phase = frame % 4;
      if (phase === 0 || phase === 1) {
        const sx = 17;
        const sy = 4 + (phase === 1 ? 1 : 0);
        p(sx, sy, 1, 2, '#F5DE8C');
        p(sx - 1, sy + 2, 2, 1, '#E8FFFF');
        p(sx, sy + 3, 1, 2, '#6CE2F0');
        p(sx + 1, sy + 5, 1, 1, '#F5DE8C');
        p(2, 12, 1, 1, '#6CE2F0');
      } else {
        const sx = 2;
        const sy = 5 + (phase === 3 ? 1 : 0);
        p(sx, sy, 1, 2, '#F5DE8C');
        p(sx, sy + 2, 2, 1, '#E8FFFF');
        p(sx + 1, sy + 3, 1, 2, '#6CE2F0');
        p(sx, sy + 5, 1, 1, '#F5DE8C');
        p(17, 12, 1, 1, '#6CE2F0');
      }
      p(bob === 0 ? 3 : 16, 3, 1, 1, '#E8FFFF');
    } else if (fxId === 'celestial') {
      // Tiny crescent moon + 3 orbiting cosmic starlight beads
      const my = 3 + bob;
      p(2, my, 2, 1, '#F5DE8C');
      p(1, my + 1, 1, 2, '#FFFCE6');
      p(2, my + 3, 2, 1, '#DFB953');
      const orbit = [
        [17, 5], [18, 9], [17, 13], [14, 16],
        [5, 16], [2, 13], [1, 9], [4, 3]
      ];
      const i1 = frame % orbit.length;
      const i2 = (frame + 3) % orbit.length;
      const i3 = (frame + 6) % orbit.length;
      p(orbit[i1][0], orbit[i1][1], 1, 1, '#FFFCE6');
      p(orbit[i2][0], orbit[i2][1], 1, 1, '#A7C3E0');
      p(orbit[i3][0], orbit[i3][1], 1, 1, '#DFB953');
    } else if (fxId === 'void_wisps') {
      // Orbiting indigo shadow flames with pale phantom cores
      const orbit = [
        [16, 5], [17, 10], [15, 14], [10, 16],
        [4, 14], [2, 10], [3, 5], [10, 2]
      ];
      const a = orbit[frame % orbit.length];
      const b = orbit[(frame + 4) % orbit.length];
      // Wisp A
      p(a[0], a[1] - 1, 1, 1, '#6D44B8');
      p(a[0] - 1, a[1], 3, 1, '#8F64DF');
      p(a[0], a[1], 1, 1, '#EFE2FF');
      // Wisp B
      p(b[0], b[1] - 1, 1, 1, '#523094');
      p(b[0] - 1, b[1], 3, 1, '#794EC9');
      p(b[0], b[1], 1, 1, '#DFC4FF');
    } else if (fxId === 'eureka') {
      // Glowing pixel lightbulb at upper-right
      const bx = 15;
      const by = 2 + bob;
      // Idea rays (pulse every other frame)
      if (frame % 2 === 0) {
        p(bx + 1, by - 2, 1, 1, '#F5DE8C');
        p(bx - 2, by + 1, 1, 1, '#F5DE8C');
        p(bx + 4, by + 1, 1, 1, '#F5DE8C');
      }
      // Bulb body
      p(bx, by, 3, 3, '#F2C94C');
      p(bx + 1, by + 1, 1, 1, '#FFFCE6');
      // Screw base
      p(bx + 1, by + 3, 1, 1, '#8C93A1');
      p(bx + 1, by + 4, 1, 1, '#535A68');
    } else if (fxId === 'confused') {
      // Floating pixel "?" mark at upper-right
      const qCol = darkBg ? '#C8B3F2' : '#7358A8';
      const qx = 15;
      const qy = 2 + bob;
      p(qx, qy, 3, 1, qCol);
      p(qx + 2, qy + 1, 1, 1, qCol);
      p(qx + 1, qy + 2, 1, 1, qCol);
      p(qx + 1, qy + 4, 1, 1, qCol);
      // Small puzzled dot on left
      p(3, 5 - bob, 1, 1, qCol);
    }
  }

  function getCreatureMeta(creatureId) {
    const data = window.TTT_DATA;
    return data.CREATURES.find(c => c.id === creatureId)
      || data.MUTATIONS.find(m => m.id === creatureId)
      || data.CREATURES[1];
  }

  /**
   * Renders a creature (+ optional universal hat + live visual state overlays) onto a canvas.
   * Canvas logical coordinate space is 22×22 grid units (leaving 4px headroom above the 16×16 creature for hats/halos).
   */
  function drawCreature(ctx, opts) {
    const {
      creatureId = 'bacteria',
      hatId = 'none',
      scale = 2,
      ox = 0,
      oy = 0,
      frame = 0,
      state = 'idle', // 'idle' | 'typing' | 'flow' | 'sleep' | 'hell'
      stealth = false,
      darkBg = false,
      pastLifeHalo = false,
      potionOops = false,
      colorVariant = 'classic', // 'classic' | 'shiny' | 'glow' | 'rainbow'
      expressionFx = 'none', // 'none' | 'sparkle' | 'hearts' | 'music' | 'sweat' | 'fire' | 'eureka' | 'confused'
      showAnchor = false
    } = opts;

    const grid = CREATURE_GRIDS[creatureId] || CREATURE_GRIDS.bacteria;
    const meta = getCreatureMeta(creatureId);
    const anchor = meta.hatAnchor || { x: 8, y: 3 };
    const tintMode = stealth
      ? (darkBg ? 'stealth-dark' : 'stealth')
      : (potionOops ? 'potion-oops' : null);

    // Subtle pixel animation offsets
    let bounceY = 0;
    let shiftX = 0;
    if (state === 'typing') {
      bounceY = frame % 2 === 0 ? 0 : -1;
      shiftX = frame % 4 === 1 ? 1 : (frame % 4 === 3 ? -1 : 0);
    } else if (state === 'flow') {
      bounceY = frame % 2 === 0 ? -1 : 0;
    } else if (state === 'idle') {
      bounceY = frame % 4 === 0 ? -1 : 0;
    } else if (state === 'hell') {
      shiftX = frame % 2 === 0 ? 0 : 1;
    }

    // Creature sits with 3px headroom inside a 20×20 box (padding x=2, y=4)
    const baseX = ox + (2 + shiftX) * scale;
    const baseY = oy + (4 + bounceY) * scale;

    // Optional Color Variant Glow / Aura behind creature
    if (!tintMode && colorVariant && colorVariant !== 'classic') {
      drawVariantAura(ctx, colorVariant, baseX, baseY, scale, frame, darkBg, grid);
    }

    // Built-in exclusive Divine Tier aura behind Divine characters (Lv. 21–25)
    drawDivineSignatureAura(ctx, creatureId, baseX, baseY, scale, frame, stealth, darkBg);

    // Optional Past Life Halo aura behind the creature
    if (pastLifeHalo && !stealth) {
      ctx.fillStyle = frame % 2 === 0 ? 'rgba(223, 185, 83, 0.28)' : 'rgba(223, 185, 83, 0.42)';
      ctx.fillRect(baseX + 3 * scale, baseY + 2 * scale, 10 * scale, 10 * scale);
    }

    // Soft ground shadow
    ctx.fillStyle = darkBg
      ? (stealth ? 'rgba(232,236,242,0.16)' : 'rgba(0,0,0,0.28)')
      : (stealth ? 'rgba(27,30,36,0.16)' : 'rgba(38,41,48,0.14)');
    ctx.fillRect(ox + 5 * scale, oy + 18 * scale, 10 * scale, 1 * scale);

    // Main 16×16 creature sprite (with optional Shiny / Astral Glow / Rainbow palette pass)
    drawGrid(ctx, grid, baseX, baseY, scale, tintMode, colorVariant, frame);

    // Universal Hat anchored on creature's headAnchor
    if (hatId && hatId !== 'none' && HAT_SPRITES[hatId]) {
      const hat = HAT_SPRITES[hatId];
      const hx = baseX + (anchor.x + hat.ox) * scale;
      const hy = baseY + (anchor.y + hat.oy) * scale;
      drawGrid(ctx, hat.grid, hx, hy, scale, tintMode);
    }

    // Variant foreground sparkles & motes
    if (!tintMode && colorVariant && colorVariant !== 'classic') {
      drawVariantForegroundGlints(ctx, colorVariant, ox, oy, scale, frame);
    }

    // Built-in exclusive Divine Tier signature FX (Phoenix fire, Muse stars, Sage astral, Demigod lightning, God radiance)
    drawDivineSignatureFx(ctx, creatureId, ox, oy, scale, frame, stealth, darkBg);

    // State cues
    if (state === 'flow') {
      const sparkleColor = stealth ? (darkBg ? '#E8ECF2' : '#262930') : '#DFB953';
      ctx.fillStyle = sparkleColor;
      const sp1 = frame % 2 === 0 ? 0 : 1;
      ctx.fillRect(ox + (2 + sp1) * scale, oy + 3 * scale, scale, scale);
      ctx.fillRect(ox + (17 - sp1) * scale, oy + 5 * scale, scale, scale);
      if (frame % 2 === 0) {
        ctx.fillRect(ox + 16 * scale, oy + 2 * scale, scale, scale);
      }
    } else if (state === 'sleep') {
      ctx.fillStyle = stealth
        ? (darkBg ? '#AEB5C2' : '#565D6B')
        : (darkBg ? '#A9B5C9' : '#6D7A91');
      const zy = frame % 2 === 0 ? 2 : 1;
      // tiny pixel "z"
      ctx.fillRect(ox + 15 * scale, oy + zy * scale, 3 * scale, scale);
      ctx.fillRect(ox + 16 * scale, oy + (zy + 1) * scale, scale, scale);
      ctx.fillRect(ox + 15 * scale, oy + (zy + 2) * scale, 3 * scale, scale);
    } else if (state === 'hell') {
      const flame = stealth ? (darkBg ? '#E8ECF2' : '#262930') : (frame % 2 === 0 ? '#E26A44' : '#DFB953');
      ctx.fillStyle = flame;
      ctx.fillRect(ox + 16 * scale, oy + 4 * scale, scale, 2 * scale);
      ctx.fillRect(ox + 17 * scale, oy + 5 * scale, scale, scale);
    }

    // Additional Expression FX overlay (sparkles, hearts, music, sweat, fire, eureka, confused)
    if (expressionFx && expressionFx !== 'none') {
      drawExpressionFx(ctx, expressionFx, ox, oy, scale, frame, stealth, darkBg);
    }

    // Optional Head Anchor crosshair for the Character Atlas spec view
    if (showAnchor) {
      const ax = baseX + anchor.x * scale;
      const ay = baseY + anchor.y * scale;
      ctx.fillStyle = '#C9665B';
      ctx.fillRect(ax - scale, ay, scale * 3, Math.max(1, Math.floor(scale / 2)));
      ctx.fillRect(ax, ay - scale, Math.max(1, Math.floor(scale / 2)), scale * 3);
    }
  }

  function drawHatStandalone(ctx, hatId, scale = 4, stealth = false, darkBg = false) {
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    const hat = HAT_SPRITES[hatId];
    if (!hat) return;
    const cols = hat.grid[0].length;
    const rows = hat.grid.length;
    const ox = Math.floor((ctx.canvas.width - cols * scale) / 2);
    const oy = Math.floor((ctx.canvas.height - rows * scale) / 2);
    drawGrid(ctx, hat.grid, ox, oy, scale, stealth ? (darkBg ? 'stealth-dark' : 'stealth') : null);
  }

  function drawProp(ctx, propId, ox, oy, scale = 2, frame = 0, stealth = false, darkBg = false) {
    const prop = PROP_SPRITES[propId];
    if (!prop) return;
    const grid = prop.frames[frame % prop.frames.length];
    drawGrid(ctx, grid, ox, oy, scale, stealth ? (darkBg ? 'stealth-dark' : 'stealth') : null);
  }

  function drawEncounterIcon(ctx, encounterId, scale = 3) {
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    const grid = ENCOUNTER_SPRITES[encounterId];
    if (!grid) return;
    const ox = Math.floor((ctx.canvas.width - 12 * scale) / 2);
    const oy = Math.floor((ctx.canvas.height - 12 * scale) / 2);
    drawGrid(ctx, grid, ox, oy, scale, null);
  }

  /**
   * Renders one of the 4 Popover Visitor characters inside the same 20×20 logical box as drawCreature
   * so visitors align cleanly shoulder-to-shoulder with our companion in both Menu Bar and Popover Habitat.
   */
  function drawVisitor(ctx, opts) {
    const {
      visitorId = 'wandering_bard',
      scale = 2,
      ox = 0,
      oy = 0,
      frame = 0,
      stealth = false,
      darkBg = false
    } = opts;

    const grid = VISITOR_GRIDS[visitorId] || VISITOR_GRIDS.wandering_bard;
    const tintMode = stealth ? (darkBg ? 'stealth-dark' : 'stealth') : null;
    // Gentle idle bob slightly out of phase with the companion for lively side-by-side rhythm
    const bobY = (visitorId === 'deadline_reaper')
      ? (frame % 2 === 0 ? -1 : 0)
      : (frame % 4 === 2 ? -1 : 0);

    const baseX = ox + 2 * scale;
    const baseY = oy + (4 + bobY) * scale;

    // Soft warm glow behind Ancient Shrine lantern
    if (visitorId === 'ancient_shrine' && !stealth) {
      ctx.fillStyle = frame % 2 === 0 ? 'rgba(245, 222, 140, 0.24)' : 'rgba(245, 222, 140, 0.36)';
      ctx.fillRect(baseX + 3 * scale, baseY + 5 * scale, 10 * scale, 6 * scale);
    }

    // Matching ground shadow
    ctx.fillStyle = darkBg
      ? (stealth ? 'rgba(232,236,242,0.16)' : 'rgba(0,0,0,0.28)')
      : (stealth ? 'rgba(27,30,36,0.16)' : 'rgba(38,41,48,0.14)');
    ctx.fillRect(ox + 5 * scale, oy + 18 * scale, 10 * scale, 1 * scale);

    // Main 16×16 visitor sprite
    drawGrid(ctx, grid, baseX, baseY, scale, tintMode);

    // Subtle animated signature pixel accent per visitor
    const monoInk = darkBg ? '#E8ECF2' : '#262930';
    const px = (gx, gy, color) => {
      ctx.fillStyle = stealth ? monoInk : color;
      ctx.fillRect(Math.round(ox + gx * scale), Math.round(oy + gy * scale), scale, scale);
    };

    if (visitorId === 'shady_alchemist') {
      // Rising teal potion bubble above the vial
      const rise = frame % 3;
      px(14, 10 - rise, rise === 0 ? '#8FD1C9' : '#FAF9F5');
    } else if (visitorId === 'wandering_bard') {
      // Soft floating golden sparkle near feathered hat
      const tw = frame % 2 === 0 ? 0 : 1;
      px(15 + tw, 4 - tw, '#DFB953');
      if (tw === 0) px(17, 6, '#F5DE8C');
    } else if (visitorId === 'deadline_reaper') {
      // Flickering crimson ember by the scythe
      px(16, 4 + (frame % 2), frame % 2 === 0 ? '#E26A44' : '#DFB953');
    } else if (visitorId === 'ancient_shrine') {
      // Drifting warm spirit mote above the shrine roof
      const drift = frame % 4;
      px(5 + (drift % 2), 4 - Math.floor(drift / 2), '#F5DE8C');
    }
  }

  /**
   * Renders one of the 9 pixel-art Habitat Sceneries + Ambient Mood + Props + Creature
   * onto a 320×176 canvas (160×88 logical pixel grid at 2× crisp scale).
   */
  function drawHabitatScene(ctx, opts) {
    const {
      sceneryId = 'petri_dish',
      moodId = 'clear',
      creatureId = 'bacteria',
      hatId = 'none',
      visitorId = null,
      equippedProps = [],
      frame = 0,
      state = 'idle',
      stealth = false,
      darkBg = false,
      pastLifeHalo = false,
      potionOops = false,
      colorVariant = 'classic',
      expressionFx = 'none',
      characterName = ''
    } = opts;

    const W = ctx.canvas.width;
    const H = ctx.canvas.height;
    const px = 2; // 2px per logical pixel
    const lw = Math.floor(W / px);
    const lh = Math.floor(H / px);

    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, W, H);

    const rect = (x, y, w, h, color) => {
      ctx.fillStyle = stealth ? toMonochrome(color, false) : color;
      ctx.fillRect(Math.round(x * px), Math.round(y * px), Math.round(w * px), Math.round(h * px));
    };

    const isEmptyDark = sceneryId === 'empty' && darkBg;

    // 1. Scenery Backdrop
    if (sceneryId === 'empty') {
      // Plain minimal background with zero scenery elements
      ctx.fillStyle = darkBg
        ? (stealth ? '#1E222B' : '#20242E')
        : (stealth ? '#F0F2F5' : '#F3F5F8');
      ctx.fillRect(0, 0, W, H);
    } else if (sceneryId === 'petri_dish') {
      rect(0, 0, lw, lh, '#EBF0F2');
      rect(0, 62, lw, lh - 62, '#DCE4E8');
      // Subtle microscope grid lines
      for (let gx = 16; gx < lw; gx += 20) rect(gx, 0, 1, 62, '#E1E8EC');
      for (let gy = 14; gy < 62; gy += 16) rect(0, gy, lw, 1, '#E1E8EC');
      // Glass petri dish rim
      rect(20, 56, 120, 18, '#CBE0D8');
      rect(24, 58, 112, 14, '#DDF0E7');
      rect(20, 55, 120, 2, '#9FB5BC');
      rect(20, 73, 120, 2, '#9FB5BC');
      // Specular glass ticks
      rect(28, 60, 12, 2, '#F7FCFA');
      rect(118, 60, 8, 2, '#F7FCFA');
    } else if (sceneryId === 'mossy_pond') {
      rect(0, 0, lw, 46, '#D6E6DF');
      rect(0, 32, lw, 16, '#C4DBD2');
      // Distant reeds
      rect(16, 22, 2, 26, '#6B9978');
      rect(22, 26, 2, 22, '#578564');
      rect(136, 20, 2, 28, '#6B9978');
      rect(142, 25, 2, 23, '#578564');
      // Pond water
      rect(0, 46, lw, lh - 46, '#7EA9B8');
      rect(0, 46, lw, 3, '#9BC2CF');
      // Animated water shimmer
      const sh = (frame % 4) * 2;
      rect(24 + sh, 54, 14, 1, '#B7D7E0');
      rect(110 - sh, 60, 18, 1, '#B7D7E0');
      // Large center lily pad
      rect(44, 58, 72, 16, '#4F8A61');
      rect(48, 60, 64, 12, '#68A377');
      rect(104, 64, 12, 3, '#7EA9B8'); // lily notch
      // Side mossy stones
      rect(10, 62, 26, 12, '#7D8A82');
      rect(12, 60, 20, 4, '#68A377');
      rect(126, 62, 24, 12, '#7D8A82');
      rect(128, 60, 18, 4, '#68A377');
    } else if (sceneryId === 'rainy_cafe') {
      // Evening street outside window
      rect(0, 0, lw, 56, '#39465C');
      rect(10, 16, 22, 40, '#2D374A');
      rect(36, 24, 20, 32, '#313C50');
      rect(104, 18, 24, 38, '#2B3547');
      rect(132, 26, 18, 30, '#303B4E');
      // Warm distant streetlamp glow
      rect(76, 30, 6, 6, '#DFB953');
      rect(78, 36, 2, 20, '#262D3B');
      rect(16, 26, 4, 5, '#E3B963');
      rect(112, 28, 4, 5, '#E3B963');
      // Window mullions
      rect(0, 0, lw, 4, '#5A4435');
      rect(0, 0, 5, 58, '#5A4435');
      rect(lw - 5, 0, 5, 58, '#5A4435');
      rect(78, 0, 4, 58, '#5A4435');
      // Animated windowpane droplets
      const dropY = (frame * 5) % 44;
      rect(26, 8 + dropY, 1, 4, '#9AB2CC');
      rect(58, 12 + ((dropY + 18) % 40), 1, 4, '#9AB2CC');
      rect(120, 8 + ((dropY + 28) % 40), 1, 4, '#9AB2CC');
      // Warm oak cafe counter
      rect(0, 56, lw, lh - 56, '#876247');
      rect(0, 56, lw, 3, '#A67E5E');
      rect(0, 74, lw, 2, '#6B4C36');
    } else if (sceneryId === 'midnight_library') {
      rect(0, 0, lw, 58, '#2B3042');
      // Tall bookshelves left & right
      rect(4, 6, 42, 52, '#4E392C');
      rect(114, 6, 42, 52, '#4E392C');
      // Colored book spines
      const bookCols = ['#B55B52', '#527863', '#567299', '#B89548', '#856594'];
      for (let row = 0; row < 3; row++) {
        const by = 10 + row * 15;
        rect(6, by + 11, 38, 2, '#3A281E');
        rect(116, by + 11, 38, 2, '#3A281E');
        for (let i = 0; i < 6; i++) {
          rect(8 + i * 6, by + (i % 2), 4, 11 - (i % 2), bookCols[(i + row) % bookCols.length]);
          rect(118 + i * 6, by + ((i + 1) % 2), 4, 11 - ((i + 1) % 2), bookCols[(i + row + 2) % bookCols.length]);
        }
      }
      // Center arched starlit window
      rect(56, 8, 48, 48, '#20283D');
      rect(60, 12, 40, 42, '#2B3754');
      // Twinkling stars
      rect(68, 18, 2, 2, frame % 2 === 0 ? '#F5DE8C' : '#A7C3E0');
      rect(88, 22, 1, 1, '#FAF9F5');
      rect(76, 30, 1, 1, '#FAF9F5');
      // Moon
      rect(86, 14, 7, 7, '#EFECE4');
      rect(89, 14, 4, 5, '#2B3754');
      // Study desk
      rect(0, 56, lw, lh - 56, '#6E513D');
      rect(0, 56, lw, 3, '#8C6B53');
    } else if (sceneryId === 'bodhi_tree') {
      // Nirvana Nap Tree (Sacred Bodhi canopy + dappled light + falling leaves)
      rect(0, 0, lw, 30, '#DCECD7');
      rect(0, 28, lw, 22, '#CBE2C7');
      rect(0, 48, lw, 12, '#BBD6BC');
      // Soft diagonal dawn sunbeams
      rect(22, 0, 14, 58, '#E7F2E1');
      rect(118, 0, 16, 58, '#E7F2E1');
      // Distant soft meadow hills
      rect(0, 46, 56, 14, '#8CB388');
      rect(104, 48, 56, 12, '#8CB388');
      // Majestic gnarled Bodhi trunk & spreading roots (behind creature)
      rect(68, 22, 24, 38, '#7A5940');
      rect(71, 22, 6, 36, '#967255');
      rect(85, 24, 7, 34, '#5B402D');
      // Spreading boughs into canopy
      rect(44, 18, 28, 7, '#6E4F38');
      rect(88, 16, 30, 7, '#6E4F38');
      // Buttress roots flaring onto ground
      rect(56, 54, 14, 6, '#7A5940');
      rect(90, 54, 16, 6, '#6B4D37');
      // Hanging aerial root wisps
      rect(34, 24, 1, 16, '#8B6D54');
      rect(126, 22, 1, 18, '#8B6D54');
      // Wide layered Bodhi leaf canopy overhead
      rect(0, 0, lw, 16, '#437554');
      rect(4, 12, 46, 12, '#4E865F');
      rect(108, 10, 50, 14, '#4E865F');
      rect(26, 4, 108, 18, '#5E996E');
      rect(12, 4, 34, 10, '#78B385');
      rect(60, 2, 42, 11, '#78B385');
      rect(116, 4, 34, 9, '#78B385');
      // Sunlit leaf pixel clusters
      rect(18, 6, 12, 4, '#9FD0A8');
      rect(72, 4, 18, 4, '#9FD0A8');
      rect(126, 6, 14, 4, '#9FD0A8');
      // Gently drifting falling Bodhi leaves
      const lf1 = (frame * 3) % 34;
      const lf2 = ((frame * 3) + 17) % 34;
      const sway1 = frame % 2 === 0 ? 0 : 2;
      const sway2 = frame % 2 === 0 ? 2 : 0;
      rect(28 + sway1, 22 + lf1, 3, 2, '#9FD0A8');
      rect(130 - sway2, 20 + lf2, 3, 2, '#E5CA6E');
      rect(52 + sway2, 24 + ((lf1 + 11) % 30), 2, 2, '#78B385');
      // Mossy meditation meadow floor + sandstone resting plinth
      rect(0, 58, lw, lh - 58, '#5C8760');
      rect(0, 58, lw, 3, '#76A378');
      rect(42, 62, 76, 14, '#C9C2B2');
      rect(46, 60, 68, 4, '#DFD9CA');
      rect(42, 74, 76, 3, '#9E9787');
      // Fallen golden leaves on the grass
      rect(18, 66, 3, 2, '#E5CA6E');
      rect(136, 68, 3, 2, '#9FD0A8');
      rect(26, 72, 2, 2, '#9FD0A8');
    } else if (sceneryId === 'cloud_shrine') {
      // Pure dreamy sky of layered drifting clouds (no shrine structure)
      rect(0, 0, lw, 24, '#B5CFE6');
      rect(0, 22, lw, 20, '#C9DFF0');
      rect(0, 40, lw, 20, '#DDEBF6');
      // Soft high-altitude wispy streaks
      const driftSlow = (frame % 12);
      const driftMid = (frame % 16);
      rect(8 + driftSlow, 8, 28, 3, '#ECF4FB');
      rect(112 - driftSlow, 11, 32, 3, '#ECF4FB');
      // Upper drifting cumulus clouds
      rect(14 + driftMid, 16, 34, 8, '#FAFBFD');
      rect(20 + driftMid, 12, 20, 6, '#FFFFFF');
      rect(12 + driftMid, 22, 38, 4, '#D3E3F0');

      rect(104 - driftMid, 20, 38, 9, '#FAFBFD');
      rect(112 - driftMid, 15, 22, 7, '#FFFFFF');
      rect(102 - driftMid, 27, 42, 4, '#D3E3F0');

      // Mid-horizon soft cloud ridge
      rect(0, 38, 44, 12, '#EEF5FB');
      rect(10, 34, 24, 6, '#FAFBFD');
      rect(52, 36, 56, 14, '#F4F9FD');
      rect(64, 31, 32, 8, '#FFFFFF');
      rect(114, 38, 46, 12, '#EEF5FB');
      rect(124, 33, 24, 7, '#FAFBFD');

      // Plush foreground cloud floor bank
      rect(0, 52, lw, lh - 52, '#E6F0F8');
      rect(0, 48, 38, 12, '#FAFBFD');
      rect(10, 45, 20, 6, '#FFFFFF');
      rect(34, 50, 92, 14, '#FFFFFF');
      rect(46, 47, 68, 6, '#FFFFFF');
      rect(122, 48, 38, 12, '#FAFBFD');
      rect(130, 45, 22, 6, '#FFFFFF');
      // Soft cloud pillow contour shadows along bottom
      rect(0, 66, lw, 4, '#D6E4F0');
      rect(14, 72, 52, 5, '#C7D9E9');
      rect(92, 74, 54, 5, '#C7D9E9');
    } else if (sceneryId === 'dragon_lair') {
      // Torchlit cavern with stone arches, glittering gold hoard & scrolls
      rect(0, 0, lw, 60, '#211C28');
      rect(16, 12, lw - 32, 48, '#2B2434');
      // Deep inner cavern recess
      rect(40, 20, 80, 38, '#1B1622');
      // Jagged ceiling rock & stalactites
      rect(0, 0, lw, 10, '#18141F');
      rect(10, 10, 12, 10, '#18141F');
      rect(13, 20, 6, 7, '#18141F');
      rect(46, 10, 10, 8, '#18141F');
      rect(49, 18, 4, 5, '#18141F');
      rect(104, 10, 12, 9, '#18141F');
      rect(108, 19, 4, 6, '#18141F');
      rect(138, 10, 14, 11, '#18141F');
      rect(142, 21, 6, 6, '#18141F');
      // Flanking carved cavern stone pillars
      rect(0, 8, 22, 52, '#352E40');
      rect(18, 14, 6, 46, '#463D54');
      rect(138, 8, 22, 52, '#352E40');
      rect(136, 14, 6, 46, '#463D54');
      // Flickering wall torches on both pillars
      const flk = frame % 2 === 0;
      // Warm torchlight glow halo on stone
      rect(22, 22, 14, 16, flk ? '#3E2D2F' : '#36272B');
      rect(124, 22, 14, 16, flk ? '#36272B' : '#3E2D2F');
      // Left torch bracket + animated flame
      rect(26, 32, 4, 8, '#5C4F63');
      rect(26, 26 + (flk ? 0 : 1), 4, 6, '#D95032');
      rect(27, 24 + (flk ? 1 : 0), 2, 5, '#E88B3A');
      rect(27, 28, 2, 3, '#F5DE8C');
      // Right torch bracket + animated flame
      rect(130, 32, 4, 8, '#5C4F63');
      rect(130, 26 + (flk ? 1 : 0), 4, 6, '#D95032');
      rect(131, 24 + (flk ? 0 : 1), 2, 5, '#E88B3A');
      rect(131, 28, 2, 3, '#F5DE8C');
      // Glittering gold-coin treasure mounds (left & right behind floor)
      rect(18, 46, 38, 14, '#9E7222');
      rect(24, 42, 26, 16, '#C99832');
      rect(30, 44, 14, 8, '#DFB953');
      rect(104, 46, 38, 14, '#9E7222');
      rect(110, 42, 26, 16, '#C99832');
      rect(116, 44, 14, 8, '#DFB953');
      // Scattered manuscripts/scrolls tucked into the dragon's hoard
      rect(44, 52, 10, 4, '#EFECE4');
      rect(48, 52, 2, 4, '#B55448');
      rect(106, 52, 10, 4, '#EFECE4');
      rect(110, 52, 2, 4, '#B55448');
      // Twinkling treasure glints & gemstones
      rect(28, 46, 2, 2, flk ? '#FFFCE6' : '#DFB953');
      rect(38, 50, 2, 2, '#C9665B'); // ruby
      rect(120, 46, 2, 2, flk ? '#DFB953' : '#FFFCE6');
      rect(128, 50, 2, 2, '#68A377'); // emerald
      rect(114, 48, 2, 2, '#6E8FB8'); // sapphire
      // Chiseled cavern stone floor
      rect(0, 58, lw, lh - 58, '#342E3D');
      rect(0, 58, lw, 3, '#4E455C');
      rect(14, 68, 34, 2, '#282330');
      rect(110, 72, 38, 2, '#282330');
    } else if (sceneryId === 'jade_emperor_castle') {
      // Celestial emerald-tiled palace above drifting cloud mist & lanterns
      rect(0, 0, lw, 26, '#2E4959');
      rect(0, 24, lw, 20, '#416575');
      rect(0, 42, lw, 18, '#5E8794');
      // Twinkling celestial stars
      const tw = frame % 2 === 0;
      rect(14, 8, 2, 2, tw ? '#F5DE8C' : '#A7C3E0');
      rect(34, 14, 1, 1, '#FAF9F5');
      rect(126, 10, 1, 1, '#FAF9F5');
      rect(142, 7, 2, 2, tw ? '#A7C3E0' : '#F5DE8C');
      // Upper imperial spire pavilion (centered)
      rect(79, 4, 2, 5, '#DFB953'); // golden finial
      rect(64, 9, 32, 3, '#3A8270');
      rect(60, 12, 40, 3, '#2D695B');
      rect(58, 11, 4, 2, '#DFB953'); // upturned gold eaves
      rect(98, 11, 4, 2, '#DFB953');
      rect(66, 15, 28, 9, '#E6EFEA');
      rect(68, 15, 3, 9, '#AD4D43');
      rect(89, 15, 3, 9, '#AD4D43');
      rect(76, 17, 8, 5, tw ? '#F5DE8C' : '#DFB953'); // glowing celestial hall window
      // Lower grand jade palace hall
      rect(46, 24, 68, 4, '#3E8C78');
      rect(40, 28, 80, 4, '#2D695B');
      rect(37, 26, 5, 3, '#DFB953'); // sweeping jade eaves
      rect(118, 26, 5, 3, '#DFB953');
      rect(44, 24, 72, 1, '#8FD1C9'); // jade tile sheen
      rect(50, 32, 60, 16, '#E1ECE7');
      // Vermilion imperial columns & glowing doors
      rect(52, 32, 4, 16, '#AD4D43');
      rect(66, 32, 4, 16, '#AD4D43');
      rect(90, 32, 4, 16, '#AD4D43');
      rect(104, 32, 4, 16, '#AD4D43');
      rect(74, 35, 12, 13, '#8C3B33');
      rect(76, 37, 8, 9, tw ? '#F5DE8C' : '#E8C563');
      // Flanking cloud mist cradling the floating castle
      const mist = (frame % 8);
      rect(0, 44, 48 + mist, 14, '#D6E7E1');
      rect(8, 41, 30 + mist, 6, '#ECF5F2');
      rect(112 - mist, 44, 48 + mist, 14, '#D6E7E1');
      rect(122 - mist, 41, 30, 6, '#ECF5F2');
      // Gently bobbing floating palace lanterns
      const lb = frame % 2 === 0 ? 0 : 1;
      rect(22, 24 + lb, 6, 8, '#C95A49');
      rect(24, 26 + lb, 2, 4, '#F5DE8C');
      rect(24, 22 + lb, 2, 2, '#DFB953');
      rect(132, 25 - lb, 6, 8, '#C95A49');
      rect(134, 27 - lb, 2, 4, '#F5DE8C');
      rect(134, 23 - lb, 2, 2, '#DFB953');
      // Carved white-jade & celadon celestial terrace floor
      rect(0, 56, lw, lh - 56, '#C2DBD3');
      rect(0, 54, lw, 4, '#E4F0EC');
      // Jade balustrade rail & gold accent medallions
      rect(0, 52, lw, 2, '#8CB3A6');
      for (let gx = 10; gx < lw; gx += 24) {
        rect(gx, 52, 4, 6, '#9BC2B5');
        rect(gx + 1, 55, 2, 2, '#DFB953');
      }
      rect(0, 72, lw, 2, '#9EC0B5');
    }

    // 2. Ambient World Mood Overlay
    if (!stealth) {
      if (moodId === 'rainy_night') {
        ctx.fillStyle = 'rgba(28, 42, 68, 0.24)';
        ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = 'rgba(182, 208, 235, 0.55)';
        for (let i = 0; i < 14; i++) {
          const rx = ((i * 23 + frame * 7) % (lw + 10)) - 5;
          const ry = ((i * 17 + frame * 11) % lh);
          ctx.fillRect(rx * px, ry * px, px, 4 * px);
        }
      } else if (moodId === 'golden_hour') {
        ctx.fillStyle = 'rgba(232, 173, 95, 0.18)';
        ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = 'rgba(247, 220, 152, 0.22)';
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(110, 0);
        ctx.lineTo(40, H);
        ctx.lineTo(0, H);
        ctx.closePath();
        ctx.fill();
      } else if (moodId === 'blood_moon') {
        ctx.fillStyle = 'rgba(110, 26, 38, 0.24)';
        ctx.fillRect(0, 0, W, H);
        // Crimson moon disc
        rect(126, 8, 12, 12, '#C74B4B');
        rect(128, 10, 8, 8, '#DF736B');
      }
    }

    // 3. Equipped Habitat Props (up to 2 left, 2 right nicely anchored on the desk/pond)
    const leftProps = equippedProps.filter(id => {
      const p = window.TTT_DATA.PROPS.find(item => item.id === id);
      return p && p.slot === 'left';
    });
    const rightProps = equippedProps.filter(id => {
      const p = window.TTT_DATA.PROPS.find(item => item.id === id);
      return p && p.slot === 'right';
    });

    const leftCoords = visitorId
      ? [{ x: 14, y: 90 }, { x: 48, y: 84 }]
      : [{ x: 18, y: 88 }, { x: 64, y: 94 }];
    leftProps.slice(0, 2).forEach((pid, idx) => {
      const pos = leftCoords[idx];
      drawProp(ctx, pid, pos.x, pos.y, 3, frame, stealth, isEmptyDark);
    });

    const rightCoords = visitorId
      ? [{ x: 266, y: 90 }, { x: 234, y: 84 }]
      : [{ x: 256, y: 88 }, { x: 214, y: 94 }];
    rightProps.slice(0, 2).forEach((pid, idx) => {
      const pos = rightCoords[idx];
      drawProp(ctx, pid, pos.x, pos.y, 3, frame, stealth, isEmptyDark);
    });

    // 4. Visitor (when present, placed beside our creature on the left) + Center Creature + Universal Hat (4× crisp scale)
    const cScale = 4;
    const cy = Math.floor(H - 20 * cScale - 24);
    const cx = visitorId
      ? Math.floor(W / 2 + 2)
      : Math.floor((W - 20 * cScale) / 2);

    if (visitorId) {
      const vx = cx - 20 * cScale + 4;
      drawVisitor(ctx, {
        visitorId,
        scale: cScale,
        ox: vx,
        oy: cy,
        frame,
        stealth,
        darkBg: isEmptyDark
      });
    }

    drawCreature(ctx, {
      creatureId,
      hatId,
      scale: cScale,
      ox: cx,
      oy: cy,
      frame,
      state,
      stealth,
      darkBg: isEmptyDark,
      pastLifeHalo,
      potionOops,
      colorVariant,
      expressionFx
    });

    // 5. Among Us–style outlined floating text centered directly beneath the character's feet (no box)
    const cleanName = (characterName || '').trim();
    if (cleanName) {
      const centerX = Math.max(12, Math.min(W - 12, Math.round(cx + 10 * cScale)));
      const labelY = Math.min(H - 10, cy + 19 * cScale + 12);
      ctx.save();
      ctx.font = '700 12px "SF Mono", ui-monospace, Menlo, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.lineJoin = 'round';
      ctx.lineWidth = 3.5;
      ctx.strokeStyle = '#181B22';
      ctx.strokeText(cleanName, centerX, labelY);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillText(cleanName, centerX, labelY);
      ctx.restore();
    }
  }

  return {
    CREATURE_GRIDS,
    VISITOR_GRIDS,
    HAT_SPRITES,
    PROP_SPRITES,
    ENCOUNTER_SPRITES,
    drawCreature,
    drawVisitor,
    drawHatStandalone,
    drawProp,
    drawEncounterIcon,
    drawHabitatScene
  };
})();
