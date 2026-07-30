export type Status = "belum_mulai" | "dikerjakan" | "selesai";

export const STATUSES: Status[] = ["belum_mulai", "dikerjakan", "selesai"];

export const STATUS_LABEL: Record<Status, string> = {
  belum_mulai: "Belum Mulai",
  dikerjakan: "Dikerjakan",
  selesai: "Selesai",
};

export type Task = {
  id: number;
  title: string;
  assignee: string;
  status: Status;
  created_at: string;
};
