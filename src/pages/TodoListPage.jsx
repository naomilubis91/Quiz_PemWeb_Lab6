import { useState } from "react";
import { useTodos } from "../context/TodoContext.jsx";
import TodoTable from "../components/TodoTable.jsx";
import TodoFormModal from "../components/TodoFormModal.jsx";
import ConfirmDialog from "../components/ConfirmDialog.jsx";

export default function TodoListPage() {
  const { todos, addTodo, deleteTodo } = useTodos();
  const [showAdd, setShowAdd] = useState(false);
  const [todoToDelete, setTodoToDelete] = useState(null);

  const handleAdd = (data) => {
    addTodo(data);
    setShowAdd(false);
  };

  const handleConfirmDelete = () => {
    deleteTodo(todoToDelete.id);
    setTodoToDelete(null);
  };

  return (
    <main className="container">
      <header className="page-header">
        <h1>Todo List</h1>
        <button className="btn btn-blue" onClick={() => setShowAdd(true)}>
          Tambah Todo
        </button>
      </header>

      <TodoTable todos={todos} onDelete={setTodoToDelete} />

      {showAdd && (
        <TodoFormModal mode="add" onSubmit={handleAdd} onClose={() => setShowAdd(false)} />
      )}

      {todoToDelete && (
        <ConfirmDialog
          title="Hapus Todo"
          message={`Yakin ingin menghapus "${todoToDelete.title}"? Tindakan ini tidak dapat dibatalkan.`}
          onConfirm={handleConfirmDelete}
          onCancel={() => setTodoToDelete(null)}
        />
      )}
    </main>
  );
}
