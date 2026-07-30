import { neon, NeonQueryFunction } from "@neondatabase/serverless";
import { Status, Task } from "@/types";

let sql: NeonQueryFunction<false, false> | null = null;

function getSql() {
  if (!sql) {
    const connectionString =
      process.env.DATABASE_URL || process.env.POSTGRES_URL || process.env.DATABASE_URL_UNPOOLED;
    if (!connectionString) {
      throw new Error(
        "Tidak ada koneksi database. Hubungkan Postgres (Neon) di tab Storage pada dashboard Vercel."
      );
    }
    sql = neon(connectionString);
  }
  return sql;
}

let ready: Promise<void> | null = null;

function init() {
  if (!ready) {
    ready = getSql()`
      CREATE TABLE IF NOT EXISTS tasks (
        id SERIAL PRIMARY KEY,
        title TEXT NOT NULL,
        assignee TEXT NOT NULL,
        status TEXT NOT NULL DEFAULT 'belum_mulai',
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      );
    `.then(() => undefined);
  }
  return ready;
}

export async function getTasks(): Promise<Task[]> {
  await init();
  const rows = await getSql()`SELECT * FROM tasks ORDER BY created_at ASC`;
  return rows as Task[];
}

export async function createTask(title: string, assignee: string, status: Status): Promise<Task> {
  await init();
  const rows = await getSql()`
    INSERT INTO tasks (title, assignee, status)
    VALUES (${title}, ${assignee}, ${status})
    RETURNING *
  `;
  return rows[0] as Task;
}

export async function updateTaskStatus(id: number, status: Status): Promise<Task | undefined> {
  await init();
  const rows = await getSql()`
    UPDATE tasks SET status = ${status} WHERE id = ${id}
    RETURNING *
  `;
  return rows[0] as Task | undefined;
}
