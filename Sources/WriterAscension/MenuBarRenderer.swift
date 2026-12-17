import AppKit

/// Draws the live macOS Menu Bar status item image:
/// Exact 16x16 pixel creature + equipped hat (from TTT_SPRITES Retina PNG)
/// paired with a sleek side-by-side pill progress bar + optional word count / level + visitor dot.
enum MenuBarRenderer {
    static func colorFromHex(_ hex: String) -> NSColor {
        let cleaned = hex.trimmingCharacters(in: CharacterSet.alphanumerics.inverted)
        var rgb: UInt64 = 0
        Scanner(string: cleaned).scanHexInt64(&rgb)
        let r = CGFloat((rgb >> 16) & 0xFF) / 255.0
        let g = CGFloat((rgb >> 8) & 0xFF) / 255.0
        let b = CGFloat(rgb & 0xFF) / 255.0
        return NSColor(srgbRed: r, green: g, blue: b, alpha: 0.95)
    }

    static func decodeDataURL(_ dataUrl: String) -> NSImage? {
        guard let comma = dataUrl.firstIndex(of: ",") else { return nil }
        let b64 = String(dataUrl[dataUrl.index(after: comma)...])
        guard let data = Data(base64Encoded: b64) else { return nil }
        let img = NSImage(data: data)
        img?.size = NSSize(width: 20, height: 20)
        return img
    }

    static func formatWords(_ words: Int) -> String {
        if words >= 1_000_000 {
            return String(format: "%.1fM", Double(words) / 1_000_000.0)
        } else if words >= 100_000 {
            return "\(words / 1000)k"
        } else {
            return "\(words)w"
        }
    }

    static func render(
        spriteImage: NSImage?,
        visitorImage: NSImage?,
        progress: Double,
        todayWords: Int,
        level: Int,
        preset: String,
        stealth: Bool,
        barColorHex: String,
        hasDot: Bool,
        isHellWarn: Bool,
        isDarkMenuBar: Bool
    ) -> NSImage {
        let barHeight: CGFloat = 22
        let clampedProgress = max(0.0, min(1.0, progress))
        let fgColor = isDarkMenuBar ? NSColor.white.withAlphaComponent(0.92) : NSColor.black.withAlphaComponent(0.88)
        let trackColor = isDarkMenuBar ? NSColor.white.withAlphaComponent(0.22) : NSColor.black.withAlphaComponent(0.18)

        let font = NSFont.monospacedDigitSystemFont(ofSize: 11, weight: .medium)
        let textAttrs: [NSAttributedString.Key: Any] = [
            .font: font,
            .foregroundColor: fgColor
        ]

        let prefixText: String
        let suffixText: String
        let progressBarWidth: CGFloat

        switch preset {
        case "compact":
            prefixText = ""
            suffixText = ""
            progressBarWidth = 24
        case "detailed":
            prefixText = "Lv\(level)"
            suffixText = "\(Int(round(clampedProgress * 100)))%"
            progressBarWidth = 34
        default: // standard
            prefixText = ""
            suffixText = formatWords(todayWords)
            progressBarWidth = 30
        }

        let prefixSize = prefixText.isEmpty ? .zero : (prefixText as NSString).size(withAttributes: textAttrs)
        let suffixSize = suffixText.isEmpty ? .zero : (suffixText as NSString).size(withAttributes: textAttrs)

        let paddingX: CGFloat = 3
        let gap: CGFloat = 4
        let spriteW: CGFloat = 20

        var totalWidth = paddingX + spriteW
        if visitorImage != nil {
            totalWidth += 2 + spriteW
        }
        if !prefixText.isEmpty {
            totalWidth += gap + prefixSize.width
        }
        totalWidth += gap + progressBarWidth
        if !suffixText.isEmpty {
            totalWidth += gap + suffixSize.width
        }
        totalWidth += paddingX + (hasDot ? 3 : 0)

        let canvas = NSImage(size: NSSize(width: ceil(totalWidth), height: barHeight))
        canvas.lockFocus()
        defer { canvas.unlockFocus() }

        NSGraphicsContext.current?.imageInterpolation = .none

        var cursorX = paddingX

        // 1a. Optional Visitor sprite standing on the left of your companion
        if let visitor = visitorImage {
            let spriteY = (barHeight - spriteW) / 2.0
            visitor.draw(in: NSRect(x: cursorX, y: spriteY, width: spriteW, height: spriteW))
            cursorX += spriteW + 2
        }

        // 1b. Draw crisp 20x20 creature sprite (with hat & FX) vertically centered
        if let sprite = spriteImage {
            let spriteY = (barHeight - spriteW) / 2.0
            sprite.draw(in: NSRect(x: cursorX, y: spriteY, width: spriteW, height: spriteW))
        }
        cursorX += spriteW

        // 2. Optional prefix text ("Lv5" in Detailed mode)
        if !prefixText.isEmpty {
            cursorX += gap
            let textY = (barHeight - prefixSize.height) / 2.0
            (prefixText as NSString).draw(at: NSPoint(x: cursorX, y: textY), withAttributes: textAttrs)
            cursorX += prefixSize.width
        }

        // 3. Sleek side-by-side horizontal pill progress bar
        cursorX += gap
        let pillHeight: CGFloat = 5.0
        let pillY = (barHeight - pillHeight) / 2.0
        let trackRect = NSRect(x: cursorX, y: pillY, width: progressBarWidth, height: pillHeight)
        let trackPath = NSBezierPath(roundedRect: trackRect, xRadius: pillHeight / 2, yRadius: pillHeight / 2)
        trackColor.setFill()
        trackPath.fill()

        if clampedProgress > 0.01 {
            let fillW = max(pillHeight, trackRect.width * CGFloat(clampedProgress))
            let fillRect = NSRect(x: trackRect.minX, y: trackRect.minY, width: fillW, height: trackRect.height)
            let fillPath = NSBezierPath(roundedRect: fillRect, xRadius: pillHeight / 2, yRadius: pillHeight / 2)
            let fillColor = stealth ? fgColor : colorFromHex(barColorHex)
            fillColor.setFill()
            fillPath.fill()
        }
        cursorX += progressBarWidth

        // 4. Optional suffix text (word count or %)
        if !suffixText.isEmpty {
            cursorX += gap
            let textY = (barHeight - suffixSize.height) / 2.0
            (suffixText as NSString).draw(at: NSPoint(x: cursorX, y: textY), withAttributes: textAttrs)
        }

        // 5. Subtle Popover Visitor / Past Life Relic notification dot
        if hasDot {
            let dotSize: CGFloat = 5.0
            let dotRect = NSRect(x: ceil(totalWidth) - dotSize - 1.5, y: barHeight - dotSize - 2.0, width: dotSize, height: dotSize)
            let dotPath = NSBezierPath(ovalIn: dotRect)
            let dotColor: NSColor
            if stealth {
                dotColor = fgColor
            } else {
                dotColor = isHellWarn ? NSColor(srgbRed: 0.85, green: 0.30, blue: 0.25, alpha: 1.0) : colorFromHex(barColorHex)
            }
            dotColor.setFill()
            dotPath.fill()
        }

        // Keep isTemplate = false so multi-tone monochrome pixel sprites stay crisp (never crushed into solid blobs)
        canvas.isTemplate = false
        return canvas
    }
}
