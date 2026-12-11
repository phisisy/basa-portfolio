// End-to-end check of the desktop portfolio. Needs the dev server running (pnpm dev).
// Run: node scripts/e2e-check.mjs   (BASE_URL=http://host:port to point elsewhere)
import assert from "node:assert/strict"
import { chromium } from "playwright"

const BASE = process.env.BASE_URL ?? "http://localhost:8443"
const results = []
const errors = []

async function step(name, fn) {
  try {
    await fn()
    results.push(["PASS", name])
  } catch (e) {
    results.push(["FAIL", name, e.message.split("\n")[0]])
  }
}

const browser = await chromium.launch()

async function newPage(viewport, extra = {}) {
  const page = await browser.newPage({ viewport, permissions: ["clipboard-read", "clipboard-write"], ...extra })
  page.on("pageerror", (e) => errors.push(`${viewport.width}px pageerror: ${e.message}`))
  page.on("console", (m) => m.type() === "error" && errors.push(`${viewport.width}px console: ${m.text()}`))
  return page
}

// ---------------- boot splash ----------------
{
  const boot = await newPage({ width: 1280, height: 800 })
  const splash = boot.locator("#boot")

  await boot.goto(BASE + "/", { waitUntil: "commit" })
  await step("boot: splash is visible as the page starts loading", () => splash.waitFor({ state: "visible", timeout: 2000 }))

  await step("boot: real content is in the DOM while the splash shows (SEO)", async () => {
    await boot.getByRole("heading", { level: 1, name: /Bhill Gerard Baynosa Basa/ }).waitFor({ state: "attached", timeout: 3000 })
    assert.ok(await splash.isVisible(), "splash finished before content check; can't tell")
    assert.equal(await splash.getAttribute("aria-hidden"), "true", "splash must be hidden from screen readers")
  })

  await step("boot: splash goes away within 4s and desktop animations resume", async () => {
    await splash.waitFor({ state: "detached", timeout: 4000 })
    assert.equal(await boot.evaluate(() => document.documentElement.classList.contains("booting")), false)
  })

  await step("boot: splash plays again on reload", async () => {
    await boot.reload({ waitUntil: "commit" })
    await splash.waitFor({ state: "visible", timeout: 2000 })
    await splash.waitFor({ state: "detached", timeout: 4000 })
  })
  await boot.close()

  const calm = await newPage({ width: 1280, height: 800 }, { reducedMotion: "reduce" })
  await calm.goto(BASE + "/", { waitUntil: "commit" })
  await step("boot: with reduced motion the logo stays still but the dots pulse, then it goes away", async () => {
    const splash = calm.locator("#boot")
    await splash.waitFor({ state: "visible", timeout: 2000 })
    const running = await splash.evaluate((el) => el.getAnimations({ subtree: true })
      .filter((a) => a.playState === "running").map((a) => a.animationName))
    assert.ok(running.includes("boot-dot"), `dots should pulse, running: ${JSON.stringify(running)}`)
    assert.ok(!running.includes("boot-logo"), "logo should not scale in with reduced motion")
    await splash.waitFor({ state: "detached", timeout: 4000 })
  })
  await calm.close()
}

// ---------------- desktop ----------------
const page = await newPage({ width: 1280, height: 800 })
const dialog = (name) => page.getByRole("dialog", { name, exact: true })
const dock = (name) => page.getByRole("navigation", { name: "Dock" }).getByRole("button", { name, exact: true })
const shown = (loc) => loc.waitFor({ state: "visible", timeout: 5000 })
const gone = (loc) => loc.waitFor({ state: "hidden", timeout: 5000 })
// Windows must stay inside this area (between the system bar, the dock and the screen edges).
const workspaceBox = () => page.locator(".window-workspace").boundingBox()
// The lamp animation running on a window, as "normal" (pouring out) or "reverse" (pouring in).
// Looked up by attribute: a minimizing window is already hidden from the accessibility tree.
const lampDirections = (name) => page.locator(`.window-workspace [role="dialog"][aria-label="${name}"]`).evaluate((el) => el.getAnimations()
  .filter((a) => a.playState !== "idle" && a.effect.getKeyframes().some((k) => k.clipPath))
  .map((a) => a.effect.getTiming().direction))

await page.goto(BASE + "/")

await step("desktop starts with no windows open", async () => {
  await page.locator("#boot").waitFor({ state: "detached", timeout: 4000 })
  await dock("Projects").waitFor({ state: "visible" })
  assert.equal(await page.locator(".window-workspace").getByRole("dialog").count(), 0)
})

await step("neofetch card shows the summary and its buttons open apps", async () => {
  const card = page.getByRole("region", { name: /in brief/ })
  await shown(card.getByText("Bhill Gerard Baynosa Basa"))
  await card.getByRole("button", { name: "Copy email" }).click()
  await shown(card.getByRole("button", { name: "Copied!" }))
  await card.getByRole("button", { name: /^TESDA/ }).click()
  await shown(dialog("Certifications"))
  await gone(card) // fades away while a window is open
  await dialog("Certifications").getByRole("button", { name: "Close Certifications" }).click()
  await gone(dialog("Certifications"))
  await card.getByRole("button", { name: "View projects" }).click()
  await shown(dialog("Projects"))
  await dialog("Projects").getByRole("button", { name: "Close Projects" }).click()
  await gone(dialog("Projects"))
})

await step("About Me desktop icon opens About", async () => {
  await page.getByRole("navigation", { name: "Desktop shortcuts" }).getByRole("button", { name: "About Me" }).click()
  await shown(dialog("About Me"))
})

await step("opening Projects closes About (one app at a time)", async () => {
  await dock("About Me").click()
  await shown(dialog("About Me"))
  await dock("Projects").click()
  await shown(dialog("Projects"))
  await gone(dialog("About Me"))
  await dock("Projects").click()
  await page.waitForTimeout(300)
  assert.equal(await dialog("Projects").count(), 1, "reopening made a duplicate")
})

await step("window streams out of its dock icon (Magic Lamp)", async () => {
  const icon = await dock("Skills").boundingBox()
  await dock("Skills").click()
  await shown(dialog("Skills"))
  const { origin, left, top, lamps, startClip } = await dialog("Skills").evaluate((el) => {
    const ws = el.parentElement.getBoundingClientRect()
    const running = el.getAnimations().filter((a) => a.playState !== "idle" && a.effect.getKeyframes().some((k) => k.clipPath))
    return {
      origin: el.style.transformOrigin, left: ws.left + el.offsetLeft, top: ws.top + el.offsetTop,
      lamps: running.length, startClip: running[0]?.effect.getKeyframes()[0].clipPath,
    }
  })
  assert.equal(lamps, 1, `expected exactly one lamp animation, got ${lamps}`)
  assert.match(startClip, /^polygon\(0px [\d.]+px, /, "lamp should start pinched on the left (dock) side")
  const [ox, oy] = origin.split(" ").map(parseFloat)
  assert.ok(Math.abs(left + ox - (icon.x + icon.width / 2)) < 2 && Math.abs(top + oy - (icon.y + icon.height / 2)) < 2,
    `origin ${origin} doesn't point at the Skills dock icon`)
})

await step("Terminal runs ls, unknown command, and open", async () => {
  await dock("Terminal").click()
  const input = page.getByRole("textbox", { name: "Terminal command" })
  await input.fill("ls projects")
  await input.press("Enter")
  await shown(dialog("Terminal").getByText("campuscare", { exact: false }).last())
  await input.fill("sudo rm -rf /")
  await input.press("Enter")
  await shown(dialog("Terminal").getByText("sudo: command not found", { exact: false }))
  await input.fill("open skills")
  await input.press("Enter")
  await shown(dialog("Skills"))
  await gone(dialog("Terminal"))
})

await step("project card opens case study and updates URL", async () => {
  await dock("Projects").click()
  await dialog("Projects").getByRole("button", { name: /CampusCare/ }).click()
  await page.waitForURL("**/projects/campuscare")
  await shown(dialog("Projects").getByRole("heading", { name: "CampusCare" }))
})

await step("Esc closes the focused Projects window and returns URL to /", async () => {
  await dialog("Projects").getByRole("heading", { name: "CampusCare" }).click()
  await page.keyboard.press("Escape")
  assert.deepEqual(await lampDirections("Projects"), ["reverse"], "Esc should pour the window into its dock icon")
  await gone(dialog("Projects"))
  assert.equal(new URL(page.url()).pathname, "/")
})

await step("close button pours the window into its dock icon, then removes it", async () => {
  await dock("Skills").click()
  await shown(dialog("Skills"))
  await page.waitForTimeout(700)
  await dialog("Skills").getByRole("button", { name: "Close Skills" }).click()
  assert.deepEqual(await lampDirections("Skills"), ["reverse"])
  await page.locator('.window-workspace [aria-label="Skills"]').waitFor({ state: "detached", timeout: 3000 })
})

await step("dragging a window far away keeps it inside the workspace", async () => {
  await dock("About Me").click()
  const win = dialog("About Me")
  await shown(win)
  await page.waitForTimeout(700) // let the unfold animation settle; its spring briefly overshoots full size
  const bar = win.getByText("About Me", { exact: true }).first()
  const b = await bar.boundingBox()
  await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2)
  await page.mouse.down()
  await page.mouse.move(5000, 5000, { steps: 8 })
  await page.mouse.up()
  await page.waitForTimeout(300)
  const w = await win.boundingBox()
  const ws = await workspaceBox()
  const inside = w.x >= ws.x - 1 && w.y >= ws.y - 1 && w.x + w.width <= ws.x + ws.width + 1 && w.y + w.height <= ws.y + ws.height + 1
  assert.ok(inside, `window ${JSON.stringify(w)} outside workspace ${JSON.stringify(ws)}`)
})

await step("minimize pours the window into its dock icon; the dock pours it back out", async () => {
  await dialog("About Me").getByRole("button", { name: "Minimize About Me" }).click()
  assert.deepEqual(await lampDirections("About Me"), ["reverse"], "minimize should play the lamp in reverse")
  await gone(dialog("About Me"))
  await dock("About Me").click()
  assert.deepEqual(await lampDirections("About Me"), ["normal"], "restore should play the lamp forwards")
  await shown(dialog("About Me"))
  await page.waitForTimeout(700)
  assert.equal(await dialog("About Me").evaluate((el) => getComputedStyle(el).opacity), "1", "restored window is still faded")
})

await step("maximize fills the workspace", async () => {
  await dialog("About Me").getByRole("button", { name: "Maximize About Me" }).click()
  await page.waitForTimeout(400)
  const w = await dialog("About Me").boundingBox()
  const ws = await workspaceBox()
  assert.ok(w.width >= ws.width - 2 && w.height >= ws.height - 2, `window ${w.width}x${w.height}, workspace ${ws.width}x${ws.height}`)
  await dialog("About Me").getByRole("button", { name: "Restore About Me" }).click()
})

await step("Activities overview opens Contact", async () => {
  await page.getByRole("button", { name: "Activities" }).click()
  await page.getByRole("dialog", { name: "Applications" }).getByRole("button", { name: "Contact" }).click()
  await shown(dialog("Contact"))
})

await step("contact: no form; copy email and ready-made emails work in one click", async () => {
  const c = dialog("Contact")
  assert.equal(await c.locator("form, input, textarea").count(), 0, "contact should have no form")
  await c.getByRole("button", { name: "Copy email" }).click()
  await shown(c.getByRole("button", { name: "Copied!" }))
  assert.match(await page.evaluate(() => navigator.clipboard.readText()), /@/)
  const href = await c.getByRole("link", { name: "Interview or job offer" }).getAttribute("href")
  assert.match(href, /^mailto:[^?]+@[^?]+\?subject=Opportunity/)
})

await step("certificate lightbox: Esc closes the image, not the window", async () => {
  await dock("Certifications").click()
  await dialog("Certifications").getByRole("button", { name: /View .* full size/ }).click()
  await shown(page.getByRole("dialog", { name: "Certificate" }))
  await page.keyboard.press("Escape")
  await gone(page.getByRole("dialog", { name: "Certificate" }))
  await page.waitForTimeout(300)
  assert.ok(await dialog("Certifications").isVisible(), "Certifications window was closed too")
})

await step("certificate buttons: View certificate, Copy credential ID, Contact me", async () => {
  const c = dialog("Certifications")
  await c.getByRole("button", { name: "View certificate" }).click()
  await shown(page.getByRole("dialog", { name: "Certificate" }))
  await page.keyboard.press("Escape")
  await gone(page.getByRole("dialog", { name: "Certificate" }))
  await c.getByRole("button", { name: "Copy credential ID" }).click()
  await shown(c.getByRole("button", { name: "Copied!" }))
  assert.match(await page.evaluate(() => navigator.clipboard.readText()), /^\d+$/)
  await c.getByRole("button", { name: "Contact me" }).click()
  await shown(dialog("Contact"))
})

const notFound = (p) => p.getByRole("dialog", { name: /File not found/ })

await step("unknown path shows 404 dialog and returns to desktop", async () => {
  await page.goto(BASE + "/nope")
  await shown(notFound(page))
  await page.getByRole("button", { name: "Go to desktop" }).click()
  await page.waitForURL(BASE + "/")
})

await step("unknown project slug shows 404", async () => {
  await page.goto(BASE + "/projects/does-not-exist")
  await shown(notFound(page))
})

await step("SEO: name in title, Person data, per-project titles, 404 noindex, robots + sitemap", async () => {
  await page.goto(BASE + "/")
  assert.match(await page.title(), /^Bhill Gerard Basa/)
  const ld = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent())
  assert.ok(ld.mainEntity.alternateName.includes("Bhill Gerard Basa"), "Person data should list the searched name")
  assert.equal(await page.locator('meta[name="robots"]').count(), 0)
  await page.goto(BASE + "/projects/campuscare")
  await page.waitForFunction(() => document.title.startsWith("CampusCare"))
  assert.equal(await page.locator('link[rel="canonical"]').getAttribute("href"), "https://basa-portfolio.vercel.app/projects/campuscare")
  await page.goto(BASE + "/no-such-page")
  await page.waitForFunction(() => document.querySelector('meta[name="robots"]')?.getAttribute("content") === "noindex")
  assert.match(await (await page.request.get(BASE + "/robots.txt")).text(), /Sitemap: https:\/\/basa-portfolio\.vercel\.app\/sitemap\.xml/)
  assert.match(await (await page.request.get(BASE + "/sitemap.xml")).text(), /\/projects\/drip-coffee</)
})

// ---------------- mobile ----------------
const phone = await newPage({ width: 375, height: 812 }, { isMobile: true, hasTouch: true })
const apps = phone.getByRole("region", { name: "Applications" })

await phone.goto(BASE + "/")
await step("mobile: launcher shows all 7 apps", async () => {
  await shown(apps)
  assert.equal(await apps.getByRole("button").count(), 7)
})

await step("mobile: Projects → case study → Back → list → Back → home", async () => {
  await apps.getByRole("button", { name: "Projects" }).tap()
  const sheet = phone.getByRole("dialog", { name: "Projects" })
  await sheet.getByRole("button", { name: /Drip Coffee/ }).tap()
  await shown(sheet.getByRole("heading", { name: "Drip Coffee" }))
  await phone.getByRole("button", { name: "Back", exact: true }).tap()
  await shown(sheet.getByRole("button", { name: /CampusCare/ }))
  await phone.getByRole("button", { name: "Back", exact: true }).tap()
  await gone(sheet)
})

await step("mobile: shared project link opens that project", async () => {
  await phone.goto(BASE + "/projects/drip-coffee")
  await shown(phone.getByRole("dialog", { name: "Projects" }).getByRole("heading", { name: "Drip Coffee" }))
})

await step("mobile: page does not scroll sideways", async () => {
  const overflow = await phone.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
  assert.ok(overflow <= 0, `${overflow}px horizontal overflow`)
})

await browser.close()

for (const [status, name, why] of results) console.log(`${status}  ${name}${why ? `\n      ${why}` : ""}`)
if (errors.length) console.log("\nPage errors:\n  " + [...new Set(errors)].join("\n  "))
const failed = results.filter((r) => r[0] === "FAIL").length + (errors.length ? 1 : 0)
console.log(`\n${results.length - results.filter((r) => r[0] === "FAIL").length}/${results.length} passed, ${errors.length} page errors`)
process.exit(failed ? 1 : 0)
