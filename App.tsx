import { useMemo, useState } from "react";
import * as XLSX from "xlsx";
import { Sidebar, SidebarProvider } from "@/components/sidebar";
import Header from "@/components/header";
import KpiCards from "@/components/kpi-cards";
import CostChart from "@/components/charts/cost-chart";
import ETAChart from "@/components/charts/eta-chart";
import FillRateChart from "@/components/charts/fillrate-chart";
import PlanningBoard from "@/components/planning-board";
import ReportingDashboard from "@/components/reporting-dashboard";
import DocumentUpload from "@/components/document-upload";
import { type Operation, operations as initialOperations, realFileSummary } from "@/lib/mock-data";

function normalize(row: Record<string, unknown>): Operation {
  return {
    id: String(row.ID || row.id || crypto.randomUUID()),
    flux: (row.Flux || row.Source || "Export") as Operation["flux"],
    transporteur: String(row.Transporteur || row.LSP || row.Carrier || ""),
    destination: String(row.Destinataire || row.Destination || ""),
    otr: String(row["N° OTR"] || row.OTR || row.DTE || ""),
    remorque: String(row["N° Remorque"] || row.Remorque || row["Plate number"] || ""),
    departPrevu: String(row["Départ Prévu"] || row["Planned departure"] || ""),
    arriveePrevue: String(row["Arrivée Prévue"] || row["Planned arrival"] || ""),
    departReel: String(row["Date Départ"] || row["Real departure"] || ""),
    arriveeReelle: String(row["Date Arrivée"] || row["Real arrival"] || ""),
    palettes: Number(row.Palettes || row.Palette || 0),
    cost: Number(row["Coût total"] || row["Cout transport"] || row.Cost || 0),
    budget: Number(row.Budget || 0),
    status: (row.Statut || row.Status || row.Position || "TBC") as Operation["status"],
    position: String(row.Position || ""),
    week: String(row.Week || row.Semaine || ""),
  };
}

export default function App() {
  const [active, setActive] = useState("Dashboard");
  const [query, setQuery] = useState("");
  const [operations, setOperations] = useState<Operation[]>(initialOperations);

  const filtered = useMemo(() => {
    return operations.filter((op) =>
      JSON.stringify(op).toLowerCase().includes(query.toLowerCase())
    );
  }, [operations, query]);

  function onImport(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (ev) => {
      const data = new Uint8Array(ev.target?.result as ArrayBuffer);
      const workbook = XLSX.read(data, { type: "array" });
      const rows: Operation[] = [];
      workbook.SheetNames.forEach((sheet) => {
        const json = XLSX.utils.sheet_to_json<Record<string, unknown>>(workbook.Sheets[sheet], { defval: "" });
        json.forEach((row) => rows.push(normalize(row)));
      });
      setOperations((old) => [...rows, ...old]);
    };
    reader.readAsArrayBuffer(file);
    e.target.value = "";
  }

  function onExport() {
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(operations), "Operations");
    XLSX.writeFile(wb, "Transport_Genius_LEONI.xlsx");
  }

  return (
    <SidebarProvider>
      <main className="min-h-screen" style={{ background: "radial-gradient(circle at top right, rgba(14,116,144,0.12) 0%, transparent 35%), #020617" }}>
      <div className="flex min-h-screen">
        <Sidebar active={active} setActive={setActive} />
        <section className="flex-1 p-4 lg:p-8 min-w-0">
          <Header active={active} query={query} setQuery={setQuery} onImport={onImport} onExport={onExport} />

          {active === "Dashboard" && (
            <div className="space-y-6">
              <KpiCards operations={filtered} />
              <div className="grid gap-6 xl:grid-cols-3">
                <CostChart operations={filtered} />
                <ETAChart operations={filtered} />
                <FillRateChart operations={filtered} />
              </div>
              <div className="grid gap-6 xl:grid-cols-2">
                <PlanningBoard operations={filtered} />
                <div className="glass rounded-3xl p-5">
                  <h2 className="mb-3 text-lg font-bold text-cyan-100">AI Control Tower</h2>
                  <p className="text-sm leading-7 text-slate-300">
                    Données réelles déclarées: Tracking{" "}
                    <b className="text-white">{realFileSummary.trackingOperations}</b> opérations, régulier{" "}
                    <b className="text-white">{realFileSummary.regularOperations}</b> opérations, exceptionnel{" "}
                    <b className="text-white">{realFileSummary.exceptionalOperations}</b> opérations.
                    Le site recalcule les KPI après chaque import Excel et détecte retards, coût élevé, documents manquants et fill rate faible.
                  </p>
                  <div className="mt-4 grid grid-cols-2 gap-3">
                    <div className="rounded-2xl border border-orange-400/20 bg-orange-500/5 p-3">
                      <div className="text-xs text-orange-300 font-bold uppercase tracking-wide">Coût exceptionnel</div>
                      <div className="mt-1 text-lg font-black text-white">
                        {new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(realFileSummary.exceptionalCost)}
                      </div>
                    </div>
                    <div className="rounded-2xl border border-cyan-400/20 bg-cyan-500/5 p-3">
                      <div className="text-xs text-cyan-300 font-bold uppercase tracking-wide">Palettes régulier</div>
                      <div className="mt-1 text-lg font-black text-white">{realFileSummary.regularPallets.toLocaleString("fr-FR")}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {active === "Tracking" && <ReportingDashboard operations={filtered} />}
          {active === "Planning" && <PlanningBoard operations={filtered} />}
          {active === "Reporting" && <ReportingDashboard operations={filtered} />}
          {active === "Documents" && <DocumentUpload />}
          {active === "AI Insights" && (
            <div className="glass rounded-3xl p-6">
              <h2 className="text-2xl font-black text-cyan-100">AI Transport Insights</h2>
              <p className="mt-2 text-sm text-slate-400">Analyse basée sur {realFileSummary.trackingOperations} opérations • {realFileSummary.trackingPeriod}</p>
              <ul className="mt-6 space-y-4">
                {[
                  { color: "red", label: "Coût élevé", text: "Priorité: contrôler les opérations Air/Van car elles augmentent fortement le budget. Le coût exceptionnel représente " + new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(realFileSummary.exceptionalCost) + " sur la période." },
                  { color: "orange", label: "Retards ETA", text: "Surveiller les retards par destination: Pitesti, Sunderland, Bursa. Les shifts de nuit (22h–06h) augmentent le risque de retard au départ." },
                  { color: "yellow", label: "Fill rate", text: "Utiliser le fill rate 78 palettes = 100% pour réduire les camions sous-chargés. Plusieurs opérations affichent moins de 80% de chargement." },
                  { color: "cyan", label: "Scorecard transporteur", text: "Créer score transporteur: ETA + coût + incidents + réactivité. Germanetti et TNA montrent les meilleures performances OTD sur la période." },
                ].map(({ color, label, text }) => (
                  <li key={label} className={`rounded-2xl border border-${color}-400/20 bg-${color}-500/5 p-4`}>
                    <div className={`text-xs font-bold uppercase tracking-wide text-${color}-300 mb-1`}>{label}</div>
                    <p className="text-sm text-slate-300 leading-6">{text}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      </div>
      </main>
    </SidebarProvider>
  );
}
