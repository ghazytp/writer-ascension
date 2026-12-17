import AppKit
import ApplicationServices

/// Privacy-first global typing monitor using NSEvent global monitor + Accessibility ONLY.
/// Never reads or logs actual characters—only counts keystroke rhythm & word boundaries locally.
@MainActor
final class KeystrokeMonitor {
    private var globalMonitor: Any?
    private var charsSinceLastWord: Int = 0

    var onWordTyped: ((_ isBackspace: Bool) -> Void)?
    var onKeystrokePulse: (() -> Void)?

    static func hasAccessibilityPermission() -> Bool {
        AXIsProcessTrusted()
    }

    static func requestAccessibilityPermission() {
        let key = "AXTrustedCheckOptionPrompt" as CFString
        let options = [key: true] as CFDictionary
        AXIsProcessTrustedWithOptions(options)
    }

    static func openPrivacySettings() {
        if let url = URL(string: "x-apple.systempreferences:com.apple.preference.security?Privacy_Accessibility") {
            NSWorkspace.shared.open(url)
        }
    }

    func start() {
        stop()
        globalMonitor = NSEvent.addGlobalMonitorForEvents(matching: .keyDown) { [weak self] event in
            let keyCode = event.keyCode
            let isRepeat = event.isARepeat
            let modifiers = event.modifierFlags.intersection([.command, .control, .option])
            Task { @MainActor in
                self?.handleKeyDown(keyCode: keyCode, isRepeat: isRepeat, hasModifier: !modifiers.isEmpty)
            }
        }
    }

    func stop() {
        if let monitor = globalMonitor {
            NSEvent.removeMonitor(monitor)
            globalMonitor = nil
        }
    }

    private func handleKeyDown(keyCode: UInt16, isRepeat: Bool, hasModifier: Bool) {
        // Ignore held-down keys and shortcut combos (Cmd+C, etc.)
        if isRepeat || hasModifier { return }

        onKeystrokePulse?()

        // Backspace (keyCode 51)
        if keyCode == 51 {
            if charsSinceLastWord > 0 { charsSinceLastWord -= 1 }
            onWordTyped?(true)
            return
        }

        // Space (49) or Return (36) marks a word boundary if at least 2 chars were typed
        if keyCode == 49 || keyCode == 36 {
            if charsSinceLastWord >= 2 {
                charsSinceLastWord = 0
                onWordTyped?(false)
            }
            return
        }

        // Ignore non-typing navigation/function keys (arrows, escape, tab, F-keys)
        let ignoredKeys: Set<UInt16> = [53, 48, 123, 124, 125, 126, 122, 120, 99, 118, 96, 97, 98, 100, 101, 109, 103, 111]
        if ignoredKeys.contains(keyCode) { return }

        charsSinceLastWord += 1
        // Fallback: every 5 continuous strokes counts as a word (supports non-space languages & long words)
        if charsSinceLastWord >= 5 {
            charsSinceLastWord = 0
            onWordTyped?(false)
        }
    }
}
