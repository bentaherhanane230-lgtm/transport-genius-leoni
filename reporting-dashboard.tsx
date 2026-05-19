import { type Operation } from "@/lib/mock-data";
import { fillRate, formatCurrency, statusClass } from "@/lib/utils";

export default function ReportingDashboard({ operations }: { operations: Operation[] }) {
  return (
    <div className="glass rounded-3xl p-5">
      <h2 className="mb-4 text-lg font-bold text-cyan-100">Reporting opérations</h2>
      <div className="overflow-auto">
        <table className="w-full min-w-[1100px] text-sm">
          <thead className="text-xs uppercase text-slate-500">
            <tr>
              {["Status", "Flux", "Week", "Transporteur", "Destination", "OTR", "Remorque", "Palettes", "Fill", "Cost", "Budget", "Gap", "Position"].map((h) => (
                <th key={h} className="border-b border-slate-800 p-3 text-left">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {operations.map((op) => (
              <tr key={op.id} className="border-b border-slate-800 hover:bg-slate-800/40 transition-colors">
                <td className="p-3">
                  <span className={`rounded-full border px-3 py-1 text-xs font-bold ${statusClass(op.status)}`}>{op.status}</span>
                </td>
                <td className="p-3 text-slate-300">{op.flux}</td>
                <td className="p-3 text-slate-300">{op.week}</td>
                <td className="p-3 text-slate-300">{op.transporteur}</td>
                <td className="p-3 text-slate-300">{op.destination}</td>
                <td className="p-3 font-bold text-cyan-200">{op.otr}</td>
                <td className="p-3 text-slate-300">{op.remorque}</td>
                <td className="p-3 text-slate-300">{op.palettes}</td>
                <td className="p-3 text-slate-300">{fillRate(op.palettes)}%</td>
                <td className="p-3 text-slate-300">{formatCurrency(op.cost)}</td>
                <td className="p-3 text-slate-300">{formatCurrency(op.budget)}</td>
                <td className={`p-3 font-bold ${op.cost > op.budget ? "text-orange-300" : "text-emerald-300"}`}>{formatCurrency(op.cost - op.budget)}</td>
                <td className="p-3 text-slate-400">{op.position}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
