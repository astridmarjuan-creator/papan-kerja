"use client";

import { STATUSES, STATUS_LABEL, Status, Task } from "@/types";
import { STATUS_STYLES } from "./constants";

export default function TaskCard({
  task,
  onMove,
}: {
  task: Task;
  onMove: (id: number, status: Status) => void;
}) {
  const index = STATUSES.indexOf(task.status);
  const prev = STATUSES[index - 1];
  const next = STATUSES[index + 1];
  const style = STATUS_STYLES[task.status];

  return (
    <div
      draggable
      onDragStart={(e) => {
        e.dataTransfer.effectAllowed = "move";
        e.dataTransfer.setData("text/plain", String(task.id));
      }}
      className={`rounded-xl border-2 ${style.border} bg-white p-4 shadow-sm cursor-grab active:cursor-grabbing`}
    >
      <p className="text-lg font-semibold leading-snug break-words">{task.title}</p>
      <p className="mt-2 flex items-center gap-2 text-base text-slate-600">
        <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-slate-200 text-xs font-bold text-slate-700">
          {task.assignee.trim().charAt(0).toUpperCase() || "?"}
        </span>
        {task.assignee}
      </p>

      <div className="mt-3 flex items-center justify-between gap-2">
        <button
          type="button"
          disabled={!prev}
          onClick={() => prev && onMove(task.id, prev)}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 disabled:invisible active:bg-slate-100"
          aria-label={`Pindahkan ke ${prev ? STATUS_LABEL[prev] : ""}`}
        >
          ← {prev ? STATUS_LABEL[prev] : ""}
        </button>
        <button
          type="button"
          disabled={!next}
          onClick={() => next && onMove(task.id, next)}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 disabled:invisible active:bg-slate-100"
          aria-label={`Pindahkan ke ${next ? STATUS_LABEL[next] : ""}`}
        >
          {next ? STATUS_LABEL[next] : ""} →
        </button>
      </div>
    </div>
  );
}
