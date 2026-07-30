"use client";

import { useEffect, useMemo, useState, useCallback } from "react";
import { STATUSES, Status, Task } from "@/types";
import Column from "./Column";
import AddTaskForm from "./AddTaskForm";

const POLL_MS = 4000;

export default function Board() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [errorBanner, setErrorBanner] = useState("");

  const loadTasks = useCallback(async () => {
    try {
      const res = await fetch("/api/tasks", { cache: "no-store" });
      if (!res.ok) throw new Error();
      const data: Task[] = await res.json();
      setTasks(data);
      setErrorBanner("");
    } catch {
      setErrorBanner("Gagal memuat data. Memeriksa koneksi...");
    } finally {
      setLoaded(true);
    }
  }, []);

  useEffect(() => {
    loadTasks();
    const interval = setInterval(loadTasks, POLL_MS);
    return () => clearInterval(interval);
  }, [loadTasks]);

  const assigneeSuggestions = useMemo(() => {
    const seen = new Set<string>();
    tasks.forEach((t) => seen.add(t.assignee));
    return Array.from(seen).sort((a, b) => a.localeCompare(b));
  }, [tasks]);

  async function handleAdd(title: string, assignee: string, status: Status) {
    const res = await fetch("/api/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, assignee, status }),
    });
    if (!res.ok) throw new Error("failed");
    const task: Task = await res.json();
    setTasks((prev) => [...prev, task]);
  }

  async function handleMove(id: number, status: Status) {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, status } : t)));
    try {
      const res = await fetch(`/api/tasks/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) throw new Error();
    } catch {
      setErrorBanner("Gagal menyimpan perubahan status. Memuat ulang...");
      loadTasks();
    }
  }

  return (
    <main className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b-2 border-slate-200 bg-white px-4 py-4 md:px-8">
        <h1 className="text-2xl font-extrabold md:text-3xl">Papan Kerja Tim</h1>
        <button
          onClick={() => setShowForm(true)}
          className="rounded-xl bg-slate-900 px-5 py-3 text-lg font-bold text-white shadow"
        >
          + Tugas Baru
        </button>
      </header>

      {errorBanner && (
        <p className="bg-red-100 px-4 py-2 text-center text-sm font-medium text-red-700">
          {errorBanner}
        </p>
      )}

      <div className="flex-1 overflow-x-auto overflow-y-hidden">
        <div className="flex h-full snap-x snap-mandatory gap-4 px-4 py-4 md:grid md:snap-none md:grid-cols-3 md:px-8">
          {STATUSES.map((status) => (
            <Column
              key={status}
              status={status}
              tasks={tasks.filter((t) => t.status === status)}
              onMove={handleMove}
            />
          ))}
        </div>
      </div>

      {loaded && tasks.length === 0 && !errorBanner && (
        <p className="pb-6 text-center text-lg text-slate-400">
          Belum ada tugas. Klik &ldquo;+ Tugas Baru&rdquo; untuk mulai.
        </p>
      )}

      {showForm && (
        <AddTaskForm
          assigneeSuggestions={assigneeSuggestions}
          onAdd={handleAdd}
          onClose={() => setShowForm(false)}
        />
      )}
    </main>
  );
}
