// Fades out the boot splash from index.html once the desktop is ready, then lets the
// desktop's own entrance animations play (they're paused while html has .booting).

const MIN_SHOW_MS = 1400 // long enough to read as a boot screen
const MAX_WAIT_MS = 3000 // never hold the page back longer than this, even if fonts are slow

let started = false

export function finishBoot() {
  if (started) return // StrictMode and HMR can call twice
  started = true

  const html = document.documentElement
  const splash = document.getElementById("boot")
  if (!splash || !html.classList.contains("booting")) {
    splash?.remove()
    html.classList.remove("booting")
    return
  }

  const bootStarted = performance.getEntriesByName("portfolio-boot", "mark")[0]?.startTime ?? 0
  const timeLeft = Math.max(0, MIN_SHOW_MS - (performance.now() - bootStarted))
  const minTime = new Promise((resolve) => setTimeout(resolve, timeLeft))
  const ready = Promise.all([minTime, document.fonts?.ready])
  const cap = new Promise((r) => setTimeout(r, MAX_WAIT_MS))

  Promise.race([ready, cap]).then(() => {
    splash.classList.add("boot-out")
    html.classList.remove("booting")
    const remove = () => splash.remove()
    splash.addEventListener("transitionend", remove, { once: true })
    setTimeout(remove, 700) // in case transitionend never fires
  })
}
