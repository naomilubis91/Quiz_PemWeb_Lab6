import { useState } from "react";
import Modal from "./Modal.jsx";
import { PRIORITY_OPTIONS, STATUS_OPTIONS } from "../data/dummyTodos.js";

const EMPTY_FORM = {
  title: "",
  description: "",
  status: "to-do",
  priority: "low",
  deadline: "",
};

// Satu komponen form untuk dua mode:
//  - mode "add"    -> judul "Tambah Todo", tombol "Tambah"
//  - mode "update" -> judul "Update Todo", tombol "Update", form terisi data lama
export default function TodoFormModal({ mode = "add", initialData, onSubmit, onClose }) {
  const [form, setForm] = useState(() => ({
    ...EMPTY_FORM,
    ...(initialData
      ? {
          title: initialData.title,
          description: initialData.description,
          status: initialData.status,
          priority: initialData.priority,
          deadline: initialData.deadline,
        }
      : {}),
  }));
  const [errors, setErrors] = useState({});

  const isUpdate = mode === "update";

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const validate = () => {
    const err = {};
    if (!form.title.trim()) err.title = "Judul wajib diisi";
    if (!form.deadline) err.deadline = "Deadline wajib diisi";
    return err;
  };

  const handleSubmit = (e) => {
    e.preventDefault(); // cegah reload halaman
    const err = validate();
    if (Object.keys(err).length) {
      setErrors(err);
      return;
    }
    onSubmit({
      ...form,
      title: form.title.trim(),
      description: form.description.trim(),
    });
  };

  return (
    <Modal onClose={onClose}>
      <form onSubmit={handleSubmit} noValidate>
        <h2 className="modal-title">{isUpdate ? "Update Todo" : "Tambah Todo"}</h2>

        <label htmlFor="title">Judul</label>
        <input id="title" name="title" value={form.title} onChange={handleChange}
          className={errors.title ? "invalid" : ""} autoFocus />
        {errors.title && <small className="error">{errors.title}</small>}

        <label htmlFor="description">Deskripsi</label>
        <textarea id="description" name="description" rows={2}
          value={form.description} onChange={handleChange} />

        <div className="row">
          <div>
            <label htmlFor="status">Status</label>
            <select id="status" name="status" value={form.status} onChange={handleChange}>
              {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="priority">Prioritas</label>
            <select id="priority" name="priority" value={form.priority} onChange={handleChange}>
              {PRIORITY_OPTIONS.map((p) => <option key={p} value={p}>{p}</option>)}
            </select>
          </div>
        </div>

        <label htmlFor="deadline">Deadline</label>
        <input id="deadline" type="date" name="deadline" value={form.deadline}
          onChange={handleChange} className={errors.deadline ? "invalid" : ""} />
        {errors.deadline && <small className="error">{errors.deadline}</small>}

        <div className="modal-actions">
          <button type="button" className="btn btn-red" onClick={onClose}>Batal</button>
          <button type="submit" className="btn btn-blue">{isUpdate ? "Update" : "Tambah"}</button>
        </div>
      </form>
    </Modal>
  );
}
