import Modal from "./Modal.jsx";

// Dialog konfirmasi sebelum menghapus todo (umpan balik ke pengguna)
export default function ConfirmDialog({ title, message, confirmText = "Hapus", onConfirm, onCancel }) {
  return (
    <Modal onClose={onCancel}>
      <h2 className="modal-title">{title}</h2>
      <p className="confirm-msg">{message}</p>
      <div className="modal-actions">
        <button type="button" className="btn btn-gray" onClick={onCancel}>Batal</button>
        <button type="button" className="btn btn-red" onClick={onConfirm} autoFocus>
          {confirmText}
        </button>
      </div>
    </Modal>
  );
}
