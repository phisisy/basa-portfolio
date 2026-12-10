import { useEffect, useRef } from "react"
import { TbX } from "react-icons/tb"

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
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!open || !dialog) return

    dialog.showModal()
    return () => dialog.close()
  }, [open])

  return (
    <dialog
      ref={ref}
      aria-label={alt}
      aria-modal="true"
      className="certificate-lightbox"
      onCancel={(event) => { event.preventDefault(); onClose() }}
      onClick={(event) => { if (event.target === event.currentTarget) onClose() }}
    >
      {open && (
        <>
          <img src={src} alt={alt} />
          <button type="button" autoFocus className="lightbox-close" onClick={onClose} aria-label="Close image">
            <TbX aria-hidden />
          </button>
        </>
      )}
    </dialog>
  )
}
