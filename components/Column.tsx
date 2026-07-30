"use client";

import { useState } from "react";
import { Status, STATUS_LABEL, Task } from "@/types";
import { STATUS_STYLES } from "./constants";
import TaskCard from "./TaskCard";

export default function Column({
  status,
  tasks,
  onMove,
}: {
  status: Status;
  tasks: Task[];
  onMove: (id: number, status: Status) => void;
}) {
  const [dragOver, setDragOver] = useState(false);
  const style = STATUS_STYLES[status];

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setDragOver(true);
      }}
      onDragLeave={() => setDragOver(false)}
      onDrop={(e) => {
        e.preventDefault();
        setDragOver(false);
        const id = Number(e.dataTransfer.getData("text/plain"));
        if (id) onMove(id, status);
      }}
      className={`flex h-full w-[85vw] max-w-sm shrink-0 snap-center flex-col rounded-2xl ${style.bg} border-2 ${
        dragOver ? "border-dashed border-slate-600" : "border-transparent"
      } md:w-full md:max-w-none`}
    >
      <div className={`sticky top-0 rounded-t-2xl ${style.header} px-4 py-3`}>
        <h2 className="text-xl font-bold">
          {STATUS_LABEL[status]}{" "}
          <span className="text-base font-semibold opacity-70">({tasks.length})</span>
        </h2>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-3">
        {tasks.length === 0 && (
          <p className="rounded-lg border-2 border-dashed border-slate-300 p-4 text-center text-sm text-slate-400">
            Belum ada tugas di sini
          </p>
        )}
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} onMove={onMove} />
        ))}
      </div>
    </div>
  );
}
