export default function Modal({ open, onClose, children }) {
  if (!open) return null;

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <button className="close" onClick={onClose}>✖</button>
        {children}
      </div>
    </div>
  );
}
