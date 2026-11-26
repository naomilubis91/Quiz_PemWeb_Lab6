import { Routes, Route } from "react-router-dom";
import TodoListPage from "./pages/TodoListPage.jsx";
import TodoDetailPage from "./pages/TodoDetailPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
import Toast from "./components/Toast.jsx";

export default function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<TodoListPage />} />
        <Route path="/todo/:id" element={<TodoDetailPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <Toast />
    </>
  );
}
