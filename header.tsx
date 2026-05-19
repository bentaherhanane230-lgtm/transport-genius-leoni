import { Download, Search, Upload } from "lucide-react";

export default function Header({
  active,
  query,
  setQuery,
  onImport,
  onExport,
}: {
  active: string;
  query: string;
  setQuery: (v: string) => void;
  onImport: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onExport: () => void;
}) {
  return (
    <header className="mb-6 rounded-3xl border border-cyan-400/10 bg-gradient-to-r from-slate-900 via-slate-900 to-cyan-950/30 p-5 shadow-[0_0_40px_rgba(34,211,238,0.08)]">
      <div className="flex flex-col justify-between gap-4 xl:flex-row xl:items-center">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-white">{active}</h1>
          <p className="text-sm text-slate-400">Transport control tower: ETA, coûts, budget, planning quai, documents et KPI transporteurs.</p>
        </div>

        <div className="flex flex-wrap gap-3">
          <label className="flex cursor-pointer items-center gap-2 rounded-2xl bg-cyan-400 px-4 py-2 text-sm font-bold text-slate-950 hover:bg-cyan-300 transition-colors">
            <Upload className="h-4 w-4" /> Import Excel
            <input type="file" accept=".xlsx,.xls,.csv" className="hidden" onChange={onImport} />
          </label>
          <button onClick={onExport} className="flex items-center gap-2 rounded-2xl border border-cyan-400/30 px-4 py-2 text-sm text-cyan-200 hover:bg-cyan-400/10 transition-colors">
            <Download className="h-4 w-4" /> Export Excel
          </button>
        </div>
      </div>

      <div className="mt-5 flex items-center gap-2 rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3">
        <Search className="h-4 w-4 text-slate-500 shrink-0" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Recherche: OTR, transporteur, destination, remorque..."
          className="w-full bg-transparent text-sm outline-none text-slate-100 placeholder:text-slate-500"
        />
      </div>
    </header>
  );
}
