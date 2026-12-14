import { useEffect, useRef } from 'react'

interface ConfirmDialogProps {
  bookTitle: string
  isConfirming?: boolean
  onConfirm: () => void | Promise<void>
  onCancel: () => void
}

export function ConfirmDialog({ bookTitle, isConfirming = false, onConfirm, onCancel }: ConfirmDialogProps) {
  const dialogRef = useRef<HTMLElement>(null)
  const cancelButtonRef = useRef<HTMLButtonElement>(null)
  const onCancelRef = useRef(onCancel)
  const isConfirmingRef = useRef(isConfirming)

  useEffect(() => {
    onCancelRef.current = onCancel
  }, [onCancel])

  useEffect(() => {
    isConfirmingRef.current = isConfirming
  }, [isConfirming])

  useEffect(() => {
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null
    cancelButtonRef.current?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !isConfirmingRef.current) {
        event.preventDefault()
        onCancelRef.current()
        return
      }
      if (event.key !== 'Tab') return

      const dialog = dialogRef.current
      if (!dialog) return
      const focusableElements = Array.from(dialog.querySelectorAll<HTMLElement>('button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'))
      if (focusableElements.length === 0) {
        event.preventDefault()
        dialog.focus()
        return
      }

      const firstElement = focusableElements[0]
      const lastElement = focusableElements[focusableElements.length - 1]
      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault()
        lastElement?.focus()
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault()
        firstElement?.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      if (previouslyFocused?.isConnected) previouslyFocused.focus()
    }
  }, [])

  useEffect(() => {
    if (isConfirming) dialogRef.current?.focus()
  }, [isConfirming])

  return <div className="modal-backdrop" onMouseDown={(event) => { if (!isConfirming && event.target === event.currentTarget) onCancel() }}><section ref={dialogRef} className="modal modal--confirm" role="alertdialog" aria-modal="true" aria-labelledby="confirm-title" aria-describedby="confirm-description" aria-busy={isConfirming} tabIndex={-1}><div className="confirm-content"><h2 id="confirm-title">Удалить книгу?</h2><p id="confirm-description" className="confirm-copy"><strong>«{bookTitle}»</strong> исчезнет с вашей полки. Это действие нельзя отменить.</p><div className="modal__actions"><button ref={cancelButtonRef} className="secondary-button" type="button" onClick={onCancel} disabled={isConfirming}>Оставить</button><button className="danger-button" type="button" onClick={onConfirm} disabled={isConfirming}>{isConfirming ? 'Удаляем…' : 'Удалить'}</button></div></div></section></div>
}
