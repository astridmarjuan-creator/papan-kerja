import { NextRequest, NextResponse } from "next/server";
import { getTasks, createTask } from "@/lib/db";
import { STATUSES, Status } from "@/types";

export const dynamic = "force-dynamic";

export async function GET() {
  const tasks = await getTasks();
  return NextResponse.json(tasks);
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const title = typeof body.title === "string" ? body.title.trim() : "";
  const assignee = typeof body.assignee === "string" ? body.assignee.trim() : "";
  const status: Status = STATUSES.includes(body.status) ? body.status : "belum_mulai";

  if (!title || !assignee) {
    return NextResponse.json(
      { error: "Nama tugas dan penanggung jawab wajib diisi." },
      { status: 400 }
    );
  }

  const task = await createTask(title, assignee, status);
  return NextResponse.json(task, { status: 201 });
}
