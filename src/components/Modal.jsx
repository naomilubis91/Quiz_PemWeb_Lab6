import { useEffect } from "react";

// Pembungkus modal: latar gelap + kotak putih di tengah.
// Bisa ditutup dengan tombol Esc atau klik di luar kotak.
export default function Modal({ children, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="overlay" onMouseDown={onClose}>
      <div className="modal" role="dialog" aria-modal="true"
        onMouseDown={(e) => e.stopPropagation()}>
        {children}
      </div>
    </div>
  );
}
