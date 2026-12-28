// Loads article pages the way NetNewsWire does (WKWebView, loadHTMLString, its scripts at
// document start, its content rules) and saves a picture plus measurements of each.
import Foundation
import WebKit
#if os(iOS)
import UIKit
#else
import AppKit
#endif

struct Shot: Decodable { let id: String; let html: String; let base: String; let w: Double?; let h: Double?; let dark: Bool?; let js: String?; let wait: Double?; let js2: String?; let wait2: Double? }
struct Spec: Decodable { let shots: [Shot] }

final class Runner: NSObject, WKNavigationDelegate, WKScriptMessageHandler {
	let dir: URL, out: URL
	var shots: [Shot], host: (WKWebView, Shot) -> Void, done: () -> Void
	var web: WKWebView?, shot: Shot!, results: [String: String] = [:], rules: WKContentRuleList?, finished = false
	init(dir: URL, out: URL, host: @escaping (WKWebView, Shot) -> Void, done: @escaping () -> Void) {
		self.dir = dir; self.out = out; self.host = host; self.done = done
		shots = try! JSONDecoder().decode(Spec.self, from: Data(contentsOf: dir.appendingPathComponent("spec.json"))).shots
	}
	func userContentController(_ c: WKUserContentController, didReceive m: WKScriptMessage) {}
	func read(_ f: String) -> String { try! String(contentsOf: dir.appendingPathComponent(f), encoding: .utf8) }
	func start() {
		WKContentRuleListStore.default().compileContentRuleList(forIdentifier: "r", encodedContentRuleList: read("ContentRules.json")) { list, error in
			if let error { print("rules: \(error)") }
			self.rules = list; self.next()
		}
	}
	func next() {
		web?.removeFromSuperview(); web = nil
		guard !shots.isEmpty else {
			try! JSONSerialization.data(withJSONObject: results, options: [.prettyPrinted, .sortedKeys]).write(to: out.appendingPathComponent("results.json"))
			print("ALL DONE \(results.count)"); done(); return
		}
		shot = shots.removeFirst(); finished = false
		let cfg = WKWebViewConfiguration()
		cfg.applicationNameForUserAgent = "NetNewsWire/7.3.1"
		cfg.preferences.minimumFontSize = 12
		#if os(iOS)
		let names = ["main.js", "main_ios.js", "newsfoot.js"]
		cfg.allowsInlineMediaPlayback = true
		cfg.userContentController.addUserScript(WKUserScript(source: "const nnwGetFeedInfoLabel = \"Get Feed Info\";", injectionTime: .atDocumentStart, forMainFrameOnly: true))
		#else
		let names = ["main.js", "main_mac.js", "newsfoot.js"]
		#endif
		for n in names { cfg.userContentController.addUserScript(WKUserScript(source: read(n), injectionTime: .atDocumentStart, forMainFrameOnly: true)) }
		for n in ["imageWasClicked", "imageWasShown", "showFeedInspector", "mediaSourceURLs", "mouseDidEnter", "mouseDidExit", "windowDidScroll"] { cfg.userContentController.add(self, name: n) }
		if let rules { cfg.userContentController.add(rules) }
		let w = WKWebView(frame: CGRect(x: 0, y: 0, width: shot.w ?? 900, height: shot.h ?? 900), configuration: cfg)
		w.navigationDelegate = self
		web = w; host(w, shot)
		w.loadHTMLString(read(shot.html), baseURL: URL(string: shot.base))
		let s = shot.id
		DispatchQueue.main.asyncAfter(deadline: .now() + 25) { if self.shot.id == s && !self.finished { print("timeout \(s)"); self.settle() } }
	}
	func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) { settle() }
	func settle() {
		guard !finished, let web else { return }; finished = true
		let s = shot!
		DispatchQueue.main.asyncAfter(deadline: .now() + (s.wait ?? 0.8)) {
			web.evaluateJavaScript(s.js ?? "''") { v, e in
				self.results[s.id] = e.map { "ERR \($0)" } ?? "\(v ?? "")"
				DispatchQueue.main.asyncAfter(deadline: .now() + 0.5) {
					web.evaluateJavaScript(s.js2 ?? "''") { _, _ in
						DispatchQueue.main.asyncAfter(deadline: .now() + (s.wait2 ?? 0.05)) { self.snap(web, s) }
					}
				}
			}
		}
	}
	func snap(_ web: WKWebView, _ s: Shot) {
		let c = WKSnapshotConfiguration(); c.afterScreenUpdates = true
		web.takeSnapshot(with: c) { img, e in
			if let img {
				#if os(iOS)
				let data = img.pngData()!
				#else
				let data = NSBitmapImageRep(cgImage: img.cgImage(forProposedRect: nil, context: nil, hints: nil)!).representation(using: .png, properties: [:])!
				#endif
				try! data.write(to: self.out.appendingPathComponent("\(s.id).png"))
			} else { print("snap \(s.id) \(String(describing: e))") }
			print("shot \(s.id)"); self.next()
		}
	}
}

#if os(iOS)
final class App: UIResponder, UIApplicationDelegate {
	var window: UIWindow?, runner: Runner!
	func application(_ a: UIApplication, didFinishLaunchingWithOptions o: [UIApplication.LaunchOptionsKey: Any]?) -> Bool {
		let win = UIWindow(frame: UIScreen.main.bounds); window = win
		let vc = UIViewController(); win.rootViewController = vc; win.makeKeyAndVisible()
		let out = FileManager.default.urls(for: .documentDirectory, in: .userDomainMask)[0]
		runner = Runner(dir: Bundle.main.resourceURL!, out: out, host: { web, s in
			win.overrideUserInterfaceStyle = (s.dark ?? false) ? .dark : .light
			web.frame = CGRect(x: 0, y: 0, width: s.w ?? vc.view.bounds.width, height: s.h ?? vc.view.bounds.height)
			web.scrollView.contentInsetAdjustmentBehavior = .never
			vc.view.addSubview(web)
		}, done: { try? "ok".write(to: out.appendingPathComponent("done"), atomically: true, encoding: .utf8) })
		runner.start(); return true
	}
}
UIApplicationMain(CommandLine.argc, CommandLine.unsafeArgv, nil, NSStringFromClass(App.self))
#else
let app = NSApplication.shared
app.setActivationPolicy(.accessory)
let win = NSWindow(contentRect: NSRect(x: 0, y: 0, width: 900, height: 900), styleMask: [.titled], backing: .buffered, defer: false)
let out = URL(fileURLWithPath: CommandLine.arguments[2])
let runner = Runner(dir: URL(fileURLWithPath: CommandLine.arguments[1]), out: out, host: { web, s in
	win.appearance = NSAppearance(named: (s.dark ?? false) ? .darkAqua : .aqua)
	win.setContentSize(web.frame.size); win.contentView!.addSubview(web); win.orderFrontRegardless()
}, done: { exit(0) })
runner.start()
app.run()
#endif
