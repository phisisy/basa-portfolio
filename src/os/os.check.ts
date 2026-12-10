// Self-check for the pure desktop logic. Run: node src/os/os.check.ts
import assert from "node:assert/strict"
import { windowsReducer, focusedId, type Win } from "./windows.ts"
import { runCommand, type TerminalContext } from "./terminal.ts"
import { facingSide, lampKeyframes, pinchedOutline } from "./magicLamp.ts"

// --- window manager ---
let s: Win[] = []
s = windowsReducer(s, { type: "open", id: "about" })
s = windowsReducer(s, { type: "open", id: "projects" })
assert.deepEqual(s.map((w) => w.id), ["projects"], "opening an app closes the others")
s = windowsReducer(s, { type: "open", id: "projects" })
assert.equal(s.length, 1, "re-opening must not duplicate")
s = windowsReducer(s, { type: "minimize", id: "projects" })
assert.equal(focusedId(s), undefined, "minimized window loses focus")
s = windowsReducer(s, { type: "open", id: "projects" })
assert.equal(s[0].minimized, false, "open restores minimized")
s = windowsReducer(s, { type: "move", id: "projects", x: -500, y: 9999, bounds: { w: 1000, h: 700 }, size: { w: 120, h: 40 } })
s = windowsReducer(s, { type: "open", id: "projects" })
assert.deepEqual([s[0].x, s[0].y], [0, 660], "drag is clamped on screen, and reopening keeps the position")
s = windowsReducer(s, { type: "move", id: "projects", x: 900, y: 500, bounds: { w: 1000, h: 700 }, size: { w: 760, h: 560 } })
assert.deepEqual([s[0].x, s[0].y], [240, 140], "drag keeps the entire window on screen when its dimensions are known")
s = windowsReducer(s, { type: "minimize", id: "projects" })
s = windowsReducer(s, { type: "open", id: "skills" })
assert.deepEqual(s.map((w) => w.id), ["skills"], "minimized windows are closed too")
s = windowsReducer(s, { type: "close", id: "skills" })
assert.deepEqual(s, [])
assert.equal(windowsReducer(s, { type: "focus", id: "skills" }), s, "focus on closed app is a no-op")

// --- magic lamp ---
assert.equal(facingSide(800, 600, -60, 300), "left", "dock on the left")
assert.equal(facingSide(800, 600, 900, 100), "right", "desktop icons on the right")
assert.equal(facingSide(800, 600, 700, 680), "bottom", "terminal hint below")
assert.equal(facingSide(800, 600, 400, 300), "none", "overview icon over the window")
assert.deepEqual(pinchedOutline(800, 600, -60, 5, "left")[0], [0, 0], "neck is clamped inside the window edge")
const kf = lampKeyframes(800, 600, -60, 300)
assert.equal(kf[0].clipPath, "polygon(0px 278px, 800px 0px, 800px 600px, 0px 322px)", "starts pinched to the icon")
assert.equal(kf.at(-1)!.clipPath, "polygon(0px 0px, 800px 0px, 800px 600px, 0px 600px)", "ends as the full window")
assert.equal(kf.at(-1)!.transform, "scale(1, 1)")

// --- terminal ---
const ctx: TerminalContext = {
  name: "Test User",
  title: "Dev",
  bio: "bio",
  projects: [{ slug: "alpha", title: "Alpha", summary: "An app", tech: ["React"] }],
  skills: [{ label: "FRONTEND", items: ["React"] }],
  email: "a@b.c",
  github: "",
}
assert.deepEqual(runCommand("   ", ctx), { lines: [] })
assert.match(runCommand("nope", ctx).lines[0], /command not found/)
assert.equal(runCommand("open projects", ctx).open, "projects")
assert.equal(runCommand("OPEN Projects", ctx).open, "projects", "case-insensitive")
assert.equal(runCommand("open bogus", ctx).open, undefined)
assert.match(runCommand("cat missing.txt", ctx).lines[0], /No such file/)
assert.match(runCommand("cat", ctx).lines[0], /missing file operand/)
assert.equal(runCommand("cat projects/alpha", ctx).lines[0], "Alpha")
assert.deepEqual(runCommand("ls projects/", ctx).lines, ["alpha"])
assert.equal(runCommand("clear", ctx).clear, true)
assert.match(runCommand("contact", ctx).lines[1], /not set/)

console.log("os.check: all assertions passed")
