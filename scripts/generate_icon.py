#!/usr/bin/env python3
"""
Generates a crisp macOS AppIcon.icns for Writer Ascension using our pixel-art
Elder Dragon / Ascended emblem on a warm dark-slate squircle, with zero external deps.
Uses macOS `iconutil` to pack all Retina sizes cleanly.
"""

import os
import struct
import subprocess
import zlib

# 16x16 pixel-art Ascended Dragon / Crowned Ink Spirit emblem
PAL = {
    ".": None,
    "k": (26, 29, 36, 255),     # crisp ink outline
    "g": (104, 184, 132, 255),  # matcha sage
    "d": (56, 128, 84, 255),    # deep sage
    "l": (168, 224, 184, 255),  # highlight green
    "y": (245, 206, 86, 255),   # warm gold crown & glow
    "h": (255, 240, 178, 255),  # gold shine
    "w": (248, 249, 251, 255),  # warm white
    "p": (235, 134, 126, 255),  # rosy blush
}

# Cute crowned pixel companion (instantly readable at 16px AND 512px!)
SPRITE = [
    "....y..yy..y....",
    "....yhyhhyhy....",
    "....yyyyyyyy....",
    ".....kkkkkk.....",
    "...kkllllllkk...",
    "..klgggggggglk..",
    ".kggggggggggggk.",
    ".kggwkg..gkwggk.",
    ".kggkkg..gkkggk.",
    ".kgpggggggggpgk.",
    ".kgggggddgggggk.",
    "..kggddddddggk..",
    "...kddddddddk...",
    "....kk....kk....",
    "................",
    "................",
]


def make_png_bytes(width, height, rgba_bytes):
    def chunk(tag, data):
        return struct.pack(">I", len(data)) + tag + data + struct.pack(">I", zlib.crc32(tag + data) & 0xFFFFFFFF)

    raw = bytearray()
    stride = width * 4
    for y in range(height):
        raw.append(0)
        raw.extend(rgba_bytes[y * stride : (y + 1) * stride])

    ihdr = struct.pack(">IIBBBBB", width, height, 8, 6, 0, 0, 0)
    return b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", ihdr) + chunk(b"IDAT", zlib.compress(bytes(raw), 9)) + chunk(b"IEND", b"")


def render_icon(size):
    buf = bytearray(size * size * 4)
    # macOS icon safe margin (~9.5% padding) and rounded squircle radius (~22%)
    pad = size * 0.095
    x0, y0 = pad, pad
    x1, y1 = size - pad, size - pad
    radius = (x1 - x0) * 0.225

    def inside_rounded_rect(px, py):
        if px < x0 or px > x1 or py < y0 or py > y1:
            return False
        cx = max(x0 + radius, min(px, x1 - radius))
        cy = max(y0 + radius, min(py, y1 - radius))
        dx = px - cx
        dy = py - cy
        return (dx * dx + dy * dy) <= (radius * radius)

    # 1. Background gradient rounded square (cozy midnight studio slate + subtle top highlight)
    for y in range(size):
        t = y / max(1, size - 1)
        br = int(34 * (1 - t) + 22 * t)
        bg = int(42 * (1 - t) + 26 * t)
        bb = int(52 * (1 - t) + 34 * t)
        for x in range(size):
            if inside_rounded_rect(x + 0.5, y + 0.5):
                idx = (y * size + x) * 4
                # Subtle golden radial glow in center
                dx = (x - size * 0.5) / (size * 0.42)
                dy = (y - size * 0.48) / (size * 0.42)
                dist = max(0.0, 1.0 - (dx * dx + dy * dy))
                glow = dist * dist * 0.26
                r = min(255, int(br + 76 * glow))
                g = min(255, int(bg + 130 * glow))
                b = min(255, int(bb + 96 * glow))
                buf[idx : idx + 4] = bytes((r, g, b, 255))

    # 2. Draw crisp centered 16x16 pixel sprite scaled cleanly
    sprite_area = int(size * 0.64)
    cell = max(1, sprite_area // 16)
    draw_w = cell * 16
    ox = (size - draw_w) // 2
    oy = (size - draw_w) // 2 + int(size * 0.02)

    for sy, row in enumerate(SPRITE):
        for sx, ch in enumerate(row):
            col = PAL.get(ch)
            if not col:
                continue
            r, g, b, a = col
            px0 = ox + sx * cell
            py0 = oy + sy * cell
            for dy in range(cell):
                py = py0 + dy
                if not (0 <= py < size):
                    continue
                row_off = py * size * 4
                for dx in range(cell):
                    px = px0 + dx
                    if 0 <= px < size:
                        idx = row_off + px * 4
                        buf[idx : idx + 4] = bytes((r, g, b, a))

    return buf


def main():
    os.makedirs("Resources", exist_ok=True)

    # Standard macOS PNG-backed ICNS chunks (16, 32, 64, 128, 256, 512, 1024)
    specs = [
        (b"icp4", 16),
        (b"icp5", 32),
        (b"icp6", 64),
        (b"ic07", 128),
        (b"ic08", 256),
        (b"ic09", 512),
        (b"ic10", 1024),
    ]

    body = bytearray()
    for tag, px in specs:
        buf = render_icon(px)
        png = make_png_bytes(px, px, buf)
        body.extend(tag)
        body.extend(struct.pack(">I", 8 + len(png)))
        body.extend(png)

    out_icns = "Resources/AppIcon.icns"
    with open(out_icns, "wb") as f:
        f.write(b"icns")
        f.write(struct.pack(">I", 8 + len(body)))
        f.write(body)

    print(f"Generated {out_icns} ({os.path.getsize(out_icns) // 1024} KB)")


if __name__ == "__main__":
    main()
