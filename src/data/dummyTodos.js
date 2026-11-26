// Data dummy awal. Struktur atribut mengikuti ketentuan kuis:
// id, title, description, priority, deadline, status
// Nanti (pertemuan berikutnya) data ini diganti dengan hasil GET /api/todos.

export const STATUS_OPTIONS = ["to-do", "in progress", "done"];
export const PRIORITY_OPTIONS = ["low", "medium", "high"];

export const dummyTodos = [
  {
    id: 1,
    title: "Mengerjakan Proyek Computer Vision",
    description:
      "Menyelesaikan proyek akhir computer vision tentang deteksi penggunaan helm",
    priority: "high",
    deadline: "2026-12-11",
    status: "in progress",
  },
  {
    id: 2,
    title: "Mempelajari Dasar Zustand",
    description:
      "Membaca dokumentasi Zustand dan mencoba membuat store sederhana",
    priority: "low",
    deadline: "2026-12-25",
    status: "in progress",
  },
  {
    id: 3,
    title: "Membuat Website Portfolio",
    description:
      "Mendesain dan membangun website portfolio pribadi menggunakan React",
    priority: "medium",
    deadline: "2026-12-20",
    status: "to-do",
  },
  {
    id: 4,
    title: "Mempelajari React Hooks",
    description: "Memahami useState, useEffect, useContext, dan custom hooks",
    priority: "low",
    deadline: "2026-12-05",
    status: "done",
  },
];
