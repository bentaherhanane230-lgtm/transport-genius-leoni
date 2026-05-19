"use client";

import { FileText, UploadCloud, X } from "lucide-react";
import { useState } from "react";

type Doc = {
  id: string;
  name: string;
  type: string;
  size: number;
};

export default function DocumentUpload() {
  const [docs, setDocs] = useState<Doc[]>([]);

  function onUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setDocs((old) => [{ id: crypto.randomUUID(), name: file.name, type: file.type || "document", size: file.size }, ...old]);
    e.target.value = "";
  }

  return (
    <div className="glass rounded-3xl p-5">
      <h2 className="mb-4 text-lg font-bold text-cyan-100">Documents CMR / BL / Facture / EX1 / T1 / AWB</h2>

      <label className="inline-flex cursor-pointer items-center gap-2 rounded-2xl bg-cyan-400 px-4 py-2 text-sm font-bold text-slate-950 hover:bg-cyan-300 transition-colors">
        <UploadCloud className="h-4 w-4" />
        Ajouter document
        <input type="file" className="hidden" onChange={onUpload} />
      </label>

      {docs.length === 0 && (
        <div className="mt-8 flex flex-col items-center justify-center gap-3 py-10 text-slate-500">
          <FileText className="h-10 w-10 opacity-30" />
          <p className="text-sm">Aucun document ajouté. Importez un fichier CMR, BL, EX1, T1 ou AWB.</p>
        </div>
      )}

      <div className="mt-5 grid gap-3">
        {docs.map((doc) => (
          <div key={doc.id} className="flex items-center justify-between rounded-2xl border border-slate-700 bg-slate-950 p-4">
            <div className="flex items-center gap-3">
              <FileText className="h-5 w-5 text-cyan-300 shrink-0" />
              <div>
                <b className="text-white text-sm">{doc.name}</b>
                <div className="text-xs text-slate-500">{doc.type} • {Math.round(doc.size / 1024)} KB</div>
              </div>
            </div>
            <button
              onClick={() => setDocs((old) => old.filter((d) => d.id !== doc.id))}
              className="text-red-300 hover:text-red-200 transition-colors ml-4"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
