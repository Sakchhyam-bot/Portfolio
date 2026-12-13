import { X } from 'lucide-react'
import { useEffect, useRef } from 'react'

/** Full-screen image viewer built on the native <dialog> (focus trap and Esc for free). */
export default function Lightbox({ image, alt, caption, onClose, children }) {
  const ref = useRef(null)

  useEffect(() => {
    const dialog = ref.current
    dialog.showModal()
    return () => dialog.close()
  }, [])

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(event) => event.target === ref.current && onClose()}
      className="m-auto max-h-[94dvh] w-[min(64rem,94vw)] overflow-auto rounded-lg border border-line bg-surface p-0 text-ink backdrop:bg-black/75"
    >
      <div className="flex items-center justify-between gap-4 border-b border-line py-2 pr-2 pl-4">
        <p className="truncate text-sm font-medium">{caption}</p>
        <button type="button" onClick={onClose} aria-label="Close viewer" className="inline-flex size-11 shrink-0 items-center justify-center rounded-md text-muted hover:text-ink">
          <X size={18} aria-hidden />
        </button>
      </div>
      <img src={image} alt={alt} className="block h-auto w-full bg-white" />
      {children && <div className="flex flex-wrap gap-3 border-t border-line p-4">{children}</div>}
    </dialog>
  )
}
