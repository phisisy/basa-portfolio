import { useEffect } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { CloseIcon } from "./Icons"

// A minimal image lightbox: click to open, ESC/backdrop/close-button to
// close, focus trapped by locking body scroll while open. Used for the
// certification image so it can be inspected at full size without making
// it huge inline on the page.
export const Lightbox = ({
  src,
  alt,
  open,
  onClose,
}: {
  src: string
  alt: string
  open: boolean
  onClose: () => void
}) => {
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose()
    document.addEventListener("keydown", onKey)
    document.body.style.overflow = "hidden"
    return () => {
      document.removeEventListener("keydown", onKey)
      document.body.style.overflow = ""
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-label={alt}
          className="fixed inset-0 z-[80] flex items-center justify-center p-6"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-foreground/80 backdrop-blur-sm"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close image"
            className="absolute top-6 right-6 z-10 flex items-center justify-center w-10 h-10 rounded-full bg-white shadow-md border border-border hover:bg-gray-50"
          >
            <CloseIcon />
          </button>
          <motion.img
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.33, 1, 0.68, 1] }}
            src={src}
            alt={alt}
            className="relative z-10 max-w-full max-h-[85vh] rounded-xl border border-white/10 shadow-2xl object-contain"
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
