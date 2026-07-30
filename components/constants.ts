import { Status } from "@/types";

export const STATUS_STYLES: Record<
  Status,
  { bg: string; header: string; border: string; dot: string }
> = {
  belum_mulai: {
    bg: "bg-slate-100",
    header: "bg-slate-300 text-slate-800",
    border: "border-slate-400",
    dot: "bg-slate-500",
  },
  dikerjakan: {
    bg: "bg-amber-50",
    header: "bg-amber-300 text-amber-900",
    border: "border-amber-400",
    dot: "bg-amber-500",
  },
  selesai: {
    bg: "bg-emerald-50",
    header: "bg-emerald-300 text-emerald-900",
    border: "border-emerald-500",
    dot: "bg-emerald-600",
  },
};
