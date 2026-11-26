import { useNavigate } from "react-router-dom";
import { EyeIcon, TrashIcon } from "./Icons.jsx";

export default function TodoTable({ todos, onDelete }) {
  const navigate = useNavigate();

  if (todos.length === 0) {
    return (
      <p className="empty">
        Belum ada todo. Klik <b>Tambah Todo</b> untuk membuat tugas baru.
      </p>
    );
  }

  return (
    <div className="table-wrap">
      <table className="todo-table">
        <thead>
          <tr>
            <th>Judul</th>
            <th>Status</th>
            <th>Prioritas</th>
            <th>Deadline</th>
            <th className="center">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {todos.map((todo) => (
            <tr key={todo.id}>
              <td className="title-cell" title={todo.title}>{todo.title}</td>
              <td>{todo.status}</td>
              <td>{todo.priority}</td>
              <td>{todo.deadline}</td>
              <td className="center actions">
                <button
                  className="icon-btn btn-blue"
                  title="Lihat detail"
                  aria-label={`Lihat detail ${todo.title}`}
                  onClick={() => navigate(`/todo/${todo.id}`)}
                >
                  <EyeIcon />
                </button>
                <button
                  className="icon-btn btn-red"
                  title="Hapus"
                  aria-label={`Hapus ${todo.title}`}
                  onClick={() => onDelete(todo)}
                >
                  <TrashIcon />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
