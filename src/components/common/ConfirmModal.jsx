export default function ConfirmModal({
  show,
  title,
  message,
  onClose,
  onConfirm,
  confirmText = "Confirmer",
  cancelText = "Annuler",
}) {
  if (!show) return null;

  return (
    <div className="custom-modal-backdrop">
      <div className="custom-modal-box">
        <h5 className="mb-3">{title}</h5>
        <p className="text-muted">{message}</p>

        <div className="d-flex justify-content-end gap-2 mt-4">
          <button className="btn btn-secondary" onClick={onClose}>
            {cancelText}
          </button>
          <button className="btn btn-danger" onClick={onConfirm}>
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}