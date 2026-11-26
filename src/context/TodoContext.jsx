import { createContext, useCallback, useContext, useState } from "react";
import { dummyTodos } from "../data/dummyTodos.js";

// Context menyimpan daftar todo di React State (useState) supaya
// halaman daftar dan halaman detail memakai data yang sama.
// Setiap fungsi di bawah sudah sejajar dengan endpoint REST API:
//   getTodoById -> GET    /api/todos/:id
//   addTodo     -> POST   /api/todos
//   updateTodo  -> PUT    /api/todos/:id
//   deleteTodo  -> DELETE /api/todos/:id

const TodoContext = createContext(null);

export function TodoProvider({ children }) {
  const [todos, setTodos] = useState(dummyTodos);
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = "success") => {
    setToast({ message, type, key: Date.now() });
  }, []);

  const hideToast = useCallback(() => setToast(null), []);

  const getTodoById = (id) => todos.find((t) => t.id === Number(id));

  const addTodo = (data) => {
    const newId = todos.length ? Math.max(...todos.map((t) => t.id)) + 1 : 1;
    const newTodo = { id: newId, ...data };
    setTodos((prev) => [...prev, newTodo]);
    showToast("Todo berhasil ditambahkan");
    return newTodo;
  };

  const updateTodo = (id, data) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === Number(id) ? { ...t, ...data, id: t.id } : t))
    );
    showToast("Todo berhasil diperbarui");
  };

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((t) => t.id !== Number(id)));
    showToast("Todo berhasil dihapus");
  };

  return (
    <TodoContext.Provider
      value={{
        todos,
        getTodoById,
        addTodo,
        updateTodo,
        deleteTodo,
        toast,
        hideToast,
      }}
    >
      {children}
    </TodoContext.Provider>
  );
}

export function useTodos() {
  const ctx = useContext(TodoContext);
  if (!ctx) throw new Error("useTodos harus dipakai di dalam <TodoProvider>");
  return ctx;
}
