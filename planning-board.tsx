import { type Operation } from "@/lib/mock-data";
import { Clock3 } from "lucide-react";

const slots = ["06:00", "10:00", "14:00", "18:00", "22:00", "23:00", "01:00", "03:00", "05:00"];

export default function PlanningBoard({ operations }: { operations: Operation[] }) {
  return (
    <div className="glass rounded-3xl p-5">
      <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-cyan-100">
        <Clock3 className="h-5 w-5" /> Planning quai magasin
      </h2>
      <div className="grid gap-3 md:grid-cols-3 xl:grid-cols-5">
        {slots.map((slot) => {
          const blocked = ["06:00", "14:00", "22:00"].includes(slot);
          return (
            <div key={slot} className={`rounded-2xl border p-4 ${blocked ? "border-red-400/30 bg-red-500/10" : "border-cyan-400/10 bg-slate-950"}`}>
              <div className="font-black text-white">{slot}</div>
              <div className="mt-1 text-xs text-slate-400">{blocked ? "Shift change: éviter chargement" : "Disponible / planning"}</div>
            </div>
          );
        })}
      </div>

      <div className="mt-5 grid gap-3">
        {operations.slice(0, 4).map((op) => (
          <div key={op.id} className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-700 bg-slate-950 p-4 md:flex-row md:items-center">
            <div>
              <b className="text-white">{op.destination}</b>
              <div className="text-xs text-slate-400">{op.transporteur} • OTR {op.otr} • {op.palettes} palettes</div>
            </div>
            <div className="text-sm text-cyan-200 shrink-0">{op.departPrevu}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
