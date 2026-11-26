import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useTodos } from "../context/TodoContext.jsx";
import TodoFormModal from "../components/TodoFormModal.jsx";

export default function TodoDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getTodoById, updateTodo } = useTodos();
  const [showUpdate, setShowUpdate] = useState(false);

  const todo = getTodoById(id);

  if (!todo) {
    return (
      <main className="center-page">
        <div className="card">
          <p>Todo dengan id <b>{id}</b> tidak ditemukan.</p>
          <button className="btn btn-red" onClick={() => navigate("/")}>Kembali</button>
        </div>
      </main>
    );
  }

  const handleUpdate = (data) => {
    updateTodo(todo.id, data);
    setShowUpdate(false);
  };

  return (
    <main className="center-page">
      <div className="card detail-card">
        <div className="detail-left">
          <h3>Judul</h3>
          <p>{todo.title}</p>
          <h3>Deskripsi</h3>
          <div className="desc-box">{todo.description || "-"}</div>
        </div>

        <div className="detail-right">
          <h3>Status</h3>
          <p>{todo.status}</p>
          <h3>Prioritas</h3>
          <p>{todo.priority}</p>
          <h3>Deadline</h3>
          <p>{todo.deadline}</p>
          <div className="detail-actions">
            <button className="btn btn-red" onClick={() => navigate("/")}>Kembali</button>
            <button className="btn btn-blue" onClick={() => setShowUpdate(true)}>Update</button>
          </div>
        </div>
      </div>

      {showUpdate && (
        <TodoFormModal
          mode="update"
          initialData={todo}
          onSubmit={handleUpdate}
          onClose={() => setShowUpdate(false)}
        />
      )}
    </main>
  );
}
