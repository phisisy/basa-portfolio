import { useEffect, useLayoutEffect, useRef } from "react"
import { motion, useIsPresent, useReducedMotion } from "framer-motion"
import { TbCopy, TbMinus, TbSquare, TbX } from "react-icons/tb"
import type { AppDef, AppProps } from "./apps"
import type { Win, WinAction } from "./windows"
import { LAMP_TIMING, lampKeyframes } from "./magicLamp"

type Props = {
  win: Win
  app: AppDef
  focused: boolean
  dispatch: (action: WinAction) => void
  onClose: () => void
  onMinimize: () => void
  open: AppProps["open"]
  workspace: React.RefObject<HTMLDivElement | null>
  /** Screen rect of the icon that launched this window; it streams out of that spot. */
  launchRect?: DOMRect
}

// Opening from an icon, closing, minimizing and restoring use the Magic Lamp effect (see
// magicLamp.ts). These variants cover the rest: opening with no icon (e.g. a shared link),
// and closing or minimizing when motion is reduced.
const windowMotion = {
  entering: { opacity: 0, scale: 0.3, rotateX: -24, y: 0, transformPerspective: 1100, visibility: "visible" as const },
  visible: { opacity: 1, scale: 1, rotateX: 0, y: 0, transformPerspective: 1100, visibility: "visible" as const },
  closing: {
    opacity: 0, scale: 0.9, rotateX: 18, y: 12, transformPerspective: 1100,
    transition: { duration: 0.22, ease: [0.4, 0, 1, 1] as const },
  },
  minimized: { opacity: 0, scale: 0.92, y: 18, transitionEnd: { visibility: "hidden" as const } },
  // The lamp animation does the visible part; just hide the window once it has poured away.
  // Same for closing: stay mounted while the lamp pours the window away, then let it be removed.
  lampClosing: {
    opacity: 0,
    transition: { duration: 0, delay: (LAMP_TIMING.duration as number) / 1000 },
  },
  lampMinimized: {
    opacity: 0,
    transition: { duration: 0, delay: (LAMP_TIMING.duration as number) / 1000 },
    transitionEnd: { visibility: "hidden" as const },
  },
}

/** Centre of an icon, in coordinates relative to the window's resting top-left (transforms ignored). */
function iconPoint(node: HTMLElement, area: HTMLElement, icon: DOMRect) {
  const box = area.getBoundingClientRect()
  return { x: icon.left + icon.width / 2 - (box.left + node.offsetLeft), y: icon.top + icon.height / 2 - (box.top + node.offsetTop) }
}

export const Window = ({ win, app, focused, dispatch, onClose, onMinimize, open, workspace, launchRect }: Props) => {
  const ref = useRef<HTMLDivElement>(null)
  const drag = useRef<{ pointer: number; dx: number; dy: number } | null>(null)
  const isPresent = useIsPresent()
  const reducedMotion = useReducedMotion()
  const hidden = win.minimized || !isPresent

  const lamp = Boolean(launchRect) && !reducedMotion

  // Stream the window out of the launching icon. Runs once, before paint. offsetLeft/Top and
  // offsetWidth/Height ignore transforms, so these are the window's real resting position and size.
  useLayoutEffect(() => {
    const node = ref.current
    const area = workspace.current
    if (!node || !area || !launchRect) return
    const { x, y } = iconPoint(node, area, launchRect)
    node.style.transformOrigin = `${x}px ${y}px`
    if (!lamp) return
    const animation = node.animate(lampKeyframes(node.offsetWidth, node.offsetHeight, x, y), LAMP_TIMING)
    return () => animation.cancel() // StrictMode mounts twice in dev; don't leave two lamps fighting
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Pour the window into its dock icon ("in") or back out of it ("out"), Magic Lamp style.
  const dockLamp = (way: "in" | "out") => {
    const node = ref.current
    const area = workspace.current
    const icon = document.querySelector(`nav[aria-label="Dock"] [data-app="${win.id}"]`)
    if (reducedMotion || !node || !area || !icon) return
    const { x, y } = iconPoint(node, area, icon.getBoundingClientRect())
    node.style.transformOrigin = `${x}px ${y}px`
    const keyframes = lampKeyframes(node.offsetWidth, node.offsetHeight, x, y)
    return node.animate(keyframes, way === "in"
      ? { ...LAMP_TIMING, direction: "reverse", fill: "forwards" } // hold the empty frame until hidden/removed
      : LAMP_TIMING)
  }

  // Minimize pours the window into its dock icon; restoring pours it back out.
  const wasMinimized = useRef(win.minimized)
  useLayoutEffect(() => {
    if (wasMinimized.current === win.minimized) return
    wasMinimized.current = win.minimized
    const animation = dockLamp(win.minimized ? "in" : "out")
    return () => animation?.cancel()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [win.minimized])

  // Closing (×, Esc, or switching apps) pours it into its dock icon too, mirroring how it opened.
  // The lampClosing exit variant keeps the window mounted until this finishes.
  // If the app is reopened before that finishes, React reuses this same window: cancel the
  // pour-in (its fill would otherwise leave the window invisible by the dock) and pour it back out.
  const closing = useRef(false)
  useLayoutEffect(() => {
    if (isPresent) {
      if (closing.current) dockLamp("out")
      closing.current = false
      return
    }
    closing.current = true
    const animation = dockLamp("in")
    return () => animation?.cancel()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPresent])

  useEffect(() => {
    if (focused && !ref.current?.contains(document.activeElement)) ref.current?.focus({ preventScroll: true })
  }, [focused, win.z])

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!event.isPrimary || event.button !== 0 || win.maximized ||
      (event.target as Element).closest("button") || !ref.current) return

    drag.current = { pointer: event.pointerId, dx: event.clientX - ref.current.offsetLeft, dy: event.clientY - ref.current.offsetTop }
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const area = workspace.current
    const windowNode = ref.current
    if (!area || !windowNode || drag.current?.pointer !== event.pointerId) return

    dispatch({
      type: "move",
      id: win.id,
      x: event.clientX - drag.current.dx,
      y: event.clientY - drag.current.dy,
      bounds: { w: area.clientWidth, h: area.clientHeight },
      size: { w: windowNode.offsetWidth, h: windowNode.offsetHeight },
    })
  }

  const toggleMaximize = () => dispatch({ type: "toggleMax", id: win.id })
  const width = `min(${app.size.w}px, calc(100% - 12px))`
  const height = `min(${app.size.h}px, calc(100% - 14px))`
  const frame = win.maximized
    ? { left: 0, top: 0, width: "100%", height: "100%" }
    : {
      left: `min(${win.x}px, max(0px, calc(100% - ${width})))`,
      top: `min(${win.y}px, max(0px, calc(100% - ${height})))`,
      width,
      height,
    }

  return (
    <motion.div ref={ref} role="dialog" aria-label={app.title} tabIndex={-1} aria-hidden={hidden} inert={hidden}
      className="desktop-window" data-focused={focused} data-maximized={win.maximized}
      variants={windowMotion} initial={lamp ? "visible" : "entering"} animate={win.minimized ? (reducedMotion ? "minimized" : "lampMinimized") : "visible"}
      exit={reducedMotion ? "closing" : "lampClosing"}
      transition={reducedMotion ? { duration: 0 } : { type: "spring", duration: 0.43, bounce: 0.12 }}
      onPointerDownCapture={() => !focused && dispatch({ type: "focus", id: win.id })}
      onFocusCapture={() => !hidden && !focused && dispatch({ type: "focus", id: win.id })}
      style={{ ...frame, zIndex: win.z, pointerEvents: hidden ? "none" : "auto" }}>
      <div className="window-titlebar" onPointerDown={onPointerDown} onPointerMove={onPointerMove}
        onLostPointerCapture={() => { drag.current = null }}
        onDoubleClick={(event) => { if (!(event.target as Element).closest("button")) toggleMaximize() }}>
        <span className="window-app-name"><img src={app.image} alt="" /> {app.title}</span>
        <div className="window-controls">
          <button type="button" onClick={onMinimize} aria-label={`Minimize ${app.title}`} title="Minimize"><TbMinus aria-hidden /></button>
          <button type="button" onClick={toggleMaximize} aria-label={`${win.maximized ? "Restore" : "Maximize"} ${app.title}`} title={win.maximized ? "Restore" : "Maximize"}>
            {win.maximized ? <TbCopy aria-hidden /> : <TbSquare aria-hidden />}
          </button>
          <button type="button" onClick={onClose} aria-label={`Close ${app.title}`} title="Close" className="window-close"><TbX aria-hidden /></button>
        </div>
      </div>
      <div className="window-body"><app.Component open={open} /></div>
    </motion.div>
  )
}
