import AppKit
import WebKit
import ServiceManagement

@MainActor
final class AppDelegate: NSObject, NSApplicationDelegate, NSPopoverDelegate, WKScriptMessageHandler {
    private var statusItem: NSStatusItem!
    private var popover: NSPopover!
    private var webView: WKWebView!
    private let monitor = KeystrokeMonitor()
    private var permTimer: Timer?
    private var lastKnownPerm: Bool = KeystrokeMonitor.hasAccessibilityPermission()
    private var webReady: Bool = false

    private static var saveURL: URL {
        let fm = FileManager.default
        let appSupport = fm.urls(for: .applicationSupportDirectory, in: .userDomainMask).first!
        let dir = appSupport.appendingPathComponent("WriterAscension", isDirectory: true)
        try? fm.createDirectory(at: dir, withIntermediateDirectories: true)
        return dir.appendingPathComponent("state.json")
    }

    func applicationDidFinishLaunching(_ notification: Notification) {
        // Pure lightweight Menu Bar app (no Dock icon)
        NSApp.setActivationPolicy(.accessory)

        statusItem = NSStatusBar.system.statusItem(withLength: NSStatusItem.variableLength)
        if let button = statusItem.button {
            button.action = #selector(togglePopover(_:))
            button.target = self
            button.title = "…"
        }

        setupWebViewAndPopover()
        setupKeystrokeMonitor()
        startPermissionWatcher()
    }

    private func setupWebViewAndPopover() {
        let config = WKWebViewConfiguration()
        config.userContentController.add(self, name: "nativeApp")

        webView = WKWebView(frame: NSRect(x: 0, y: 0, width: 320, height: 495), configuration: config)
        webView.setValue(false, forKey: "drawsBackground")

        let vc = NSViewController()
        vc.view = webView

        popover = NSPopover()
        popover.contentSize = NSSize(width: 320, height: 495)
        popover.behavior = .transient
        popover.delegate = self
        popover.contentViewController = vc

        if let htmlURL = Bundle.main.url(forResource: "popover", withExtension: "html") {
            webView.loadFileURL(htmlURL, allowingReadAccessTo: htmlURL.deletingLastPathComponent())
        }
    }

    private func setupKeystrokeMonitor() {
        monitor.onKeystrokePulse = { [weak self] in
            guard let self else { return }
            if !self.lastKnownPerm {
                self.lastKnownPerm = true
                if self.webReady {
                    self.webView.evaluateJavaScript("window.TTT_NATIVE && window.TTT_NATIVE.setPermission(true);", completionHandler: nil)
                }
            }
        }
        monitor.onWordTyped = { [weak self] isBackspace in
            guard let self, self.webReady else { return }
            let js = "window.TTT_NATIVE && window.TTT_NATIVE.onWords(1, \(isBackspace ? "true" : "false"));"
            self.webView.evaluateJavaScript(js, completionHandler: nil)
        }
        monitor.start()
    }

    private func isDarkMenuBar() -> Bool {
        let appearance = statusItem?.button?.effectiveAppearance ?? NSApp.effectiveAppearance
        return appearance.bestMatch(from: [.darkAqua, .aqua]) == .darkAqua
    }

    private func startPermissionWatcher() {
        permTimer = Timer.scheduledTimer(withTimeInterval: 2.0, repeats: true) { [weak self] _ in
            Task { @MainActor in
                guard let self else { return }
                let perm = KeystrokeMonitor.hasAccessibilityPermission()
                if perm != self.lastKnownPerm {
                    self.lastKnownPerm = perm
                    if perm { self.monitor.start() }
                    if self.webReady {
                        _ = try? await self.webView.evaluateJavaScript("window.TTT_NATIVE && window.TTT_NATIVE.setPermission(\(perm ? "true" : "false"));")
                    }
                }
            }
        }
    }

    private func isLaunchAtLoginEnabled() -> Bool {
        SMAppService.mainApp.status == .enabled
    }

    private func setLaunchAtLogin(_ enabled: Bool) {
        do {
            if enabled {
                try SMAppService.mainApp.register()
            } else {
                try SMAppService.mainApp.unregister()
            }
        } catch {
            // Silently ignore if app is not in /Applications or user declined
        }
        let current = isLaunchAtLoginEnabled()
        webView.evaluateJavaScript("window.TTT_NATIVE && window.TTT_NATIVE.setLaunchAtLogin(\(current ? "true" : "false"));", completionHandler: nil)
    }

    // MARK: - WKScriptMessageHandler

    func userContentController(_ userContentController: WKUserContentController, didReceive message: WKScriptMessage) {
        guard let body = message.body as? [String: Any],
              let type = body["type"] as? String else { return }

        handleMessage(
            type: type,
            jsonStr: body["json"] as? String,
            spriteUrl: body["spriteDataUrl"] as? String,
            visitorSpriteUrl: body["visitorSpriteDataUrl"] as? String,
            progress: body["progress"] as? Double ?? 0.0,
            todayWords: body["todayWords"] as? Int ?? 0,
            level: body["level"] as? Int ?? 1,
            preset: body["preset"] as? String ?? "standard",
            stealth: body["stealth"] as? Bool ?? false,
            barColorHex: body["barColorHex"] as? String ?? "#4C8B64",
            hasDot: body["hasDot"] as? Bool ?? false,
            isHellWarn: body["isHellWarn"] as? Bool ?? false,
            wlEnabled: body["enabled"] as? Bool ?? false
        )
    }

    private func handleMessage(
        type: String,
        jsonStr: String?,
        spriteUrl: String?,
        visitorSpriteUrl: String?,
        progress: Double,
        todayWords: Int,
        level: Int,
        preset: String,
        stealth: Bool,
        barColorHex: String,
        hasDot: Bool,
        isHellWarn: Bool,
        wlEnabled: Bool
    ) {
        switch type {
        case "ready":
            webReady = true
            let saved = (try? String(contentsOf: Self.saveURL, encoding: .utf8)) ?? ""
            let perm = KeystrokeMonitor.hasAccessibilityPermission()
            let launchAtLogin = isLaunchAtLoginEnabled()
            let darkBar = isDarkMenuBar()
            lastKnownPerm = perm
            if perm { monitor.start() }
            webView.callAsyncJavaScript(
                "window.TTT_NATIVE && window.TTT_NATIVE.hydrate(saved, perm, launchAtLogin, darkBar);",
                arguments: ["saved": saved, "perm": perm, "launchAtLogin": launchAtLogin, "darkBar": darkBar],
                in: nil,
                in: .page,
                completionHandler: nil
            )

        case "setLaunchAtLogin":
            setLaunchAtLogin(wlEnabled)

        case "saveState":
            if let json = jsonStr {
                try? json.write(to: Self.saveURL, atomically: true, encoding: .utf8)
            }

        case "menuBarUpdate":
            guard let button = statusItem.button else { return }
            let darkBar = isDarkMenuBar()
            let sprite = spriteUrl.flatMap { MenuBarRenderer.decodeDataURL($0) }
            let visitorSprite = (visitorSpriteUrl?.isEmpty == false) ? visitorSpriteUrl.flatMap { MenuBarRenderer.decodeDataURL($0) } : nil
            let img = MenuBarRenderer.render(
                spriteImage: sprite,
                visitorImage: visitorSprite,
                progress: progress,
                todayWords: todayWords,
                level: level,
                preset: preset,
                stealth: stealth,
                barColorHex: barColorHex,
                hasDot: hasDot,
                isHellWarn: isHellWarn,
                isDarkMenuBar: darkBar
            )
            button.title = ""
            button.image = img
            button.imagePosition = .imageOnly

        case "requestAccessibility":
            KeystrokeMonitor.requestAccessibilityPermission()
            DispatchQueue.main.asyncAfter(deadline: .now() + 0.5) {
                KeystrokeMonitor.openPrivacySettings()
            }

        case "quit":
            NSApplication.shared.terminate(nil)

        default:
            break
        }
    }

    // MARK: - Popover Toggle & Lifecycle

    @objc private func togglePopover(_ sender: Any?) {
        guard let button = statusItem.button else { return }
        if popover.isShown {
            popover.performClose(sender)
        } else {
            popover.show(relativeTo: button.bounds, of: button, preferredEdge: .minY)
            NSApp.activate(ignoringOtherApps: true)
            if webReady {
                let perm = KeystrokeMonitor.hasAccessibilityPermission()
                if perm != lastKnownPerm {
                    lastKnownPerm = perm
                    if perm { monitor.start() }
                }
                let launch = isLaunchAtLoginEnabled()
                webView.evaluateJavaScript("window.TTT_NATIVE && window.TTT_NATIVE.setPermission(\(perm ? "true" : "false")); window.TTT_NATIVE && window.TTT_NATIVE.setLaunchAtLogin(\(launch ? "true" : "false")); window.TTT_NATIVE && window.TTT_NATIVE.setPopoverVisible(true);", completionHandler: nil)
            }
        }
    }

    func popoverDidClose(_ notification: Notification) {
        if webReady {
            webView.evaluateJavaScript("window.TTT_NATIVE && window.TTT_NATIVE.setPopoverVisible(false);", completionHandler: nil)
        }
    }
}
