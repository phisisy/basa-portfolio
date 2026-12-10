// Window manager state. Pure (no React, no DOM) so os.check.ts can run it in Node.

export const APP_IDS = [
  "about",
  "projects",
  "skills",
  "experience",
  "certifications",
  "contact",
  "terminal",
] as const
export type AppId = (typeof APP_IDS)[number]

export const isAppId = (s: string): s is AppId => (APP_IDS as readonly string[]).includes(s)

export type Win = {
  id: AppId
  x: number
  y: number
  z: number
  minimized: boolean
  maximized: boolean
}

export type WinAction =
  | { type: "open"; id: AppId }
  | { type: "close"; id: AppId }
  | { type: "focus"; id: AppId }
  | { type: "minimize"; id: AppId }
  | { type: "toggleMax"; id: AppId }
  | { type: "move"; id: AppId; x: number; y: number; bounds: { w: number; h: number }; size: { w: number; h: number } }

const topZ = (s: Win[]) => s.reduce((m, w) => Math.max(m, w.z), 0)

export function windowsReducer(state: Win[], a: WinAction): Win[] {
  const existing = state.find((w) => w.id === a.id)
  switch (a.type) {
    case "open": {
      // One app at a time: opening an app closes every other window. Reopening the
      // current app just restores it (keeping its position and size).
      if (existing) return [{ ...existing, minimized: false, z: topZ(state) + 1 }]
      return [{ id: a.id, x: 30, y: 94, z: topZ(state) + 1, minimized: false, maximized: false }]
    }
    case "close":
      return state.filter((w) => w.id !== a.id)
    case "focus":
      if (!existing) return state
      return state.map((w) => (w.id === a.id ? { ...w, minimized: false, z: topZ(state) + 1 } : w))
    case "minimize":
      return state.map((w) => (w.id === a.id ? { ...w, minimized: true } : w))
    case "toggleMax":
      return state.map((w) => (w.id === a.id ? { ...w, maximized: !w.maximized, minimized: false, z: topZ(state) + 1 } : w))
    case "move": {
      const x = Math.max(0, Math.min(a.x, a.bounds.w - a.size.w))
      const y = Math.max(0, Math.min(a.y, a.bounds.h - a.size.h))
      return state.map((w) => (w.id === a.id ? { ...w, x, y } : w))
    }
  }
}

/** The visible window with the highest z, i.e. the one keyboard shortcuts act on. */
export const focusedId = (s: Win[]): AppId | undefined =>
  s.filter((w) => !w.minimized).sort((a, b) => b.z - a.z)[0]?.id
