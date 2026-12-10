// "Magic Lamp" opening (like the GNOME extension): the window streams out of the icon that
// launched it, pinched to the icon's width on the side facing the icon and flaring to full
// size. Pure geometry, so os.check.ts can run it in Node. Only transform, clip-path and
// opacity change: no layout work, no layout shift.

export type Side = "left" | "right" | "top" | "bottom" | "none"

const PINCH = 22 // half-width of the funnel's neck, about half an icon

/** Which window edge faces the icon. Icon coordinates are relative to the window's top-left. */
export function facingSide(w: number, h: number, x: number, y: number): Side {
  const out = { left: -x, right: x - w, top: -y, bottom: y - h }
  const [side, dist] = Object.entries(out).sort((a, b) => b[1] - a[1])[0] as [Side, number]
  return dist > 0 ? side : "none" // launched from inside the window's area (e.g. the overview)
}

type Pt = [number, number]
const clamp = (v: number, lo: number, hi: number) => Math.min(Math.max(v, lo), Math.max(lo, hi))
const polygon = (pts: Pt[]) => `polygon(${pts.map(([x, y]) => `${round(x)}px ${round(y)}px`).join(", ")})`
const round = (n: number) => Math.round(n * 10) / 10
const mix = (a: Pt[], b: Pt[], t: number): Pt[] => a.map(([x, y], i) => [x + (b[i][0] - x) * t, y + (b[i][1] - y) * t])

/** Window outline with the side facing the icon squeezed down to the icon. Points: TL, TR, BR, BL. */
export function pinchedOutline(w: number, h: number, x: number, y: number, side: Side): Pt[] {
  const cy = clamp(y, PINCH, h - PINCH)
  const cx = clamp(x, PINCH, w - PINCH)
  switch (side) {
    case "left":
      return [[0, cy - PINCH], [w, 0], [w, h], [0, cy + PINCH]]
    case "right":
      return [[0, 0], [w, cy - PINCH], [w, cy + PINCH], [0, h]]
    case "top":
      return [[cx - PINCH, 0], [cx + PINCH, 0], [w, h], [0, h]]
    case "bottom":
      return [[0, 0], [w, 0], [cx + PINCH, h], [cx - PINCH, h]]
    case "none":
      return [[0, 0], [w, 0], [w, h], [0, h]]
  }
}

/** Web Animations keyframes for a w×h window opening from an icon at (x, y). Set transform-origin to (x, y). */
export function lampKeyframes(w: number, h: number, x: number, y: number): Keyframe[] {
  const side = facingSide(w, h, x, y)
  const full: Pt[] = [[0, 0], [w, 0], [w, h], [0, h]]
  const pinched = pinchedOutline(w, h, x, y, side)
  // The window stretches out along the path from the icon first, then fills out across it.
  const along = [0.05, 0.55, 0.93, 1]
  const across = [0.25, 0.62, 0.96, 1]
  const even = [0.2, 0.6, 0.95, 1]
  const sx = side === "left" || side === "right" ? along : side === "none" ? even : across
  const sy = side === "top" || side === "bottom" ? along : side === "none" ? even : across
  return [
    { offset: 0, opacity: 0, transform: `scale(${sx[0]}, ${sy[0]})`, clipPath: polygon(pinched) },
    { offset: 0.08, opacity: 1 },
    { offset: 0.4, transform: `scale(${sx[1]}, ${sy[1]})`, clipPath: polygon(mix(pinched, full, 0.25)) },
    { offset: 0.75, transform: `scale(${sx[2]}, ${sy[2]})`, clipPath: polygon(mix(pinched, full, 0.8)) },
    { offset: 1, opacity: 1, transform: "scale(1, 1)", clipPath: polygon(full) },
  ]
}

// Ease in-out so the pinched, lamp-shaped stage stays on screen long enough to see.
export const LAMP_TIMING: KeyframeAnimationOptions = { duration: 620, easing: "cubic-bezier(.45, .05, .25, 1)" }
