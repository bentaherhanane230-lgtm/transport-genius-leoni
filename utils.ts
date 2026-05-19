import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(Number(amount || 0));

export const fillRate = (pallets: number) => Math.round((Number(pallets || 0) / 78) * 100);

export const statusClass = (status: string) => {
  const s = String(status || "").toLowerCase();
  if (s.includes("retard") || s.includes("late")) return "bg-red-500/15 text-red-300 border-red-400/30";
  if (s.includes("transit")) return "bg-orange-500/15 text-orange-300 border-orange-400/30";
  if (s.includes("livré") || s.includes("delivered")) return "bg-emerald-500/15 text-emerald-300 border-emerald-400/30";
  return "bg-slate-500/15 text-slate-300 border-slate-400/30";
};
