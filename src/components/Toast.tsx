import { useEffect } from 'react'
import { CheckIcon, CloseIcon } from './icons'

interface ToastProps { message: string; onClose: () => void }

export function Toast({ message, onClose }: ToastProps) {
  useEffect(() => { const timer = window.setTimeout(onClose, 3000); return () => window.clearTimeout(timer) }, [message, onClose])
  return <div className="toast" role="status"><CheckIcon /><span>{message}</span><button type="button" onClick={onClose} aria-label="Закрыть уведомление"><CloseIcon /></button></div>
}
