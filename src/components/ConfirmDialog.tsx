interface ConfirmDialogProps { bookTitle: string; onConfirm: () => void; onCancel: () => void }

export function ConfirmDialog({ bookTitle, onConfirm, onCancel }: ConfirmDialogProps) {
  return <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onCancel() }}><section className="modal modal--confirm" role="alertdialog" aria-modal="true" aria-labelledby="confirm-title"><div className="confirm-content"><h2 id="confirm-title">Удалить книгу?</h2><p className="confirm-copy"><strong>«{bookTitle}»</strong> исчезнет с вашей полки. Это действие нельзя отменить.</p><div className="modal__actions"><button className="secondary-button" type="button" onClick={onCancel} autoFocus>Оставить</button><button className="danger-button" type="button" onClick={onConfirm}>Удалить</button></div></div></section></div>
}
