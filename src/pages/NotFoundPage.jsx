import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <main className="center-page">
      <div className="card">
        <h2>404 – Halaman tidak ditemukan</h2>
        <Link to="/">Kembali ke Todo List</Link>
      </div>
    </main>
  );
}
