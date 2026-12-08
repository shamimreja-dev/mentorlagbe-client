export default function ConfirmModal({ open, title, text, confirmText = "Confirm", busy, onConfirm, onClose }) {
  return (
    <dialog className={`modal ${open ? "modal-open" : ""}`}>
      <div className="modal-box">
        <h3 className="text-lg font-bold">{title}</h3>
        <p className="py-3 text-sm opacity-75">{text}</p>
        <div className="modal-action">
          <button onClick={onClose} className="btn btn-ghost rounded-full">Cancel</button>
          <button onClick={onConfirm} disabled={busy} className="btn btn-error rounded-full">
            {busy ? <span className="loading loading-spinner loading-sm" /> : confirmText}
          </button>
        </div>
      </div>
      <div className="modal-backdrop" onClick={onClose} />
    </dialog>
  );
}