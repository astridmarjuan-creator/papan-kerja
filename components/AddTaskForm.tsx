"use client";

import { useState } from "react";
import { STATUSES, STATUS_LABEL, Status } from "@/types";

export default function AddTaskForm({
  assigneeSuggestions,
  onAdd,
  onClose,
}: {
  assigneeSuggestions: string[];
  onAdd: (title: string, assignee: string, status: Status) => Promise<void>;
  onClose: () => void;
}) {
  const [title, setTitle] = useState("");
  const [assignee, setAssignee] = useState("");
  const [status, setStatus] = useState<Status>("belum_mulai");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim() || !assignee.trim()) {
      setError("Nama tugas dan penanggung jawab wajib diisi.");
      return;
    }
    setSaving(true);
    setError("");
    try {
      await onAdd(title.trim(), assignee.trim(), status);
      onClose();
    } catch {
      setError("Gagal menyimpan tugas. Coba lagi.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="fixed inset-0 z-20 flex items-end justify-center bg-black/40 md:items-center">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-t-2xl bg-white p-6 shadow-xl md:rounded-2xl"
      >
        <h2 className="mb-4 text-2xl font-bold">Tugas Baru</h2>

        <label className="mb-3 block">
          <span className="mb-1 block text-base font-medium">Nama tugas</span>
          <input
            autoFocus
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Contoh: Buat konten IG minggu ini"
            className="w-full rounded-lg border-2 border-slate-300 p-3 text-lg"
          />
        </label>

        <label className="mb-3 block">
          <span className="mb-1 block text-base font-medium">Penanggung jawab</span>
          <input
            value={assignee}
            onChange={(e) => setAssignee(e.target.value)}
            placeholder="Pilih atau ketik nama"
            list="assignee-list"
            className="w-full rounded-lg border-2 border-slate-300 p-3 text-lg"
          />
          <datalist id="assignee-list">
            {assigneeSuggestions.map((name) => (
              <option key={name} value={name} />
            ))}
          </datalist>
        </label>

        <label className="mb-4 block">
          <span className="mb-1 block text-base font-medium">Status awal</span>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as Status)}
            className="w-full rounded-lg border-2 border-slate-300 p-3 text-lg"
          >
            {STATUSES.map((s) => (
              <option key={s} value={s}>
                {STATUS_LABEL[s]}
              </option>
            ))}
          </select>
        </label>

        {error && <p className="mb-4 text-base font-medium text-red-600">{error}</p>}

        <div className="flex gap-3">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 rounded-lg border-2 border-slate-300 py-3 text-lg font-semibold text-slate-700"
          >
            Batal
          </button>
          <button
            type="submit"
            disabled={saving}
            className="flex-1 rounded-lg bg-slate-900 py-3 text-lg font-semibold text-white disabled:opacity-60"
          >
            {saving ? "Menyimpan..." : "Simpan"}
          </button>
        </div>
      </form>
    </div>
  );
}
