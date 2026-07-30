import { NextRequest, NextResponse } from "next/server";
import { updateTaskStatus } from "@/lib/db";
import { STATUSES } from "@/types";

export const dynamic = "force-dynamic";

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id: idParam } = await params;
  const id = Number(idParam);
  const body = await req.json();

  if (!Number.isInteger(id) || !STATUSES.includes(body.status)) {
    return NextResponse.json({ error: "Permintaan tidak valid." }, { status: 400 });
  }

  const task = await updateTaskStatus(id, body.status);
  if (!task) {
    return NextResponse.json({ error: "Tugas tidak ditemukan." }, { status: 404 });
  }
  return NextResponse.json(task);
}
