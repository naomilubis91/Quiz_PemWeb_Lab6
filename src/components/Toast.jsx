import { useEffect } from "react";
import { useTodos } from "../context/TodoContext.jsx";

// Notifikasi kecil di pojok kanan bawah setelah tambah/update/hapus
export default function Toast() {
  const { toast, hideToast } = useTodos();

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(hideToast, 2500);
    return () => clearTimeout(timer);
  }, [toast, hideToast]);

  if (!toast) return null;

  return (
    <div key={toast.key} className={`toast toast-${toast.type}`} role="status">
      {toast.message}
    </div>
  );
}
