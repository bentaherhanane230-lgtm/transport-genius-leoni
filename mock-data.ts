export type Operation = {
  id: string;
  flux: "Export" | "Import" | "Air" | "Van";
  transporteur: string;
  destination: string;
  otr: string;
  remorque: string;
  departPrevu: string;
  arriveePrevue: string;
  departReel: string;
  arriveeReelle: string;
  palettes: number;
  cost: number;
  budget: number;
  status: "Livré" | "En transit" | "Retard" | "TBC";
  position: string;
  week: string;
};

export const operations: Operation[] = [
  { id: "145923232", flux: "Export", transporteur: "Germanetti", destination: "UP53 / Pitesti", otr: "12289", remorque: "XA-971-EM", departPrevu: "2026-05-18 13:00", arriveePrevue: "2026-05-25 08:00", departReel: "2026-05-18 12:15", arriveeReelle: "2026-05-24 18:00", palettes: 78, cost: 3400, budget: 3600, status: "Livré", position: "Delivered", week: "W21" },
  { id: "145687544", flux: "Export", transporteur: "Maghreb Express", destination: "Sunderland / UP22", otr: "12273", remorque: "OV-86-SK", departPrevu: "2026-05-18 06:00", arriveePrevue: "2026-05-24 08:00", departReel: "2026-05-18 07:00", arriveeReelle: "", palettes: 66, cost: 4200, budget: 4100, status: "En transit", position: "France / Calais", week: "W21" },
  { id: "DTE-452", flux: "Air", transporteur: "Airsea", destination: "Pitesti", otr: "DTE-452", remorque: "AWB-8891", departPrevu: "2026-05-18 20:00", arriveePrevue: "2026-05-20 08:00", departReel: "", arriveeReelle: "", palettes: 2, cost: 8900, budget: 5000, status: "Retard", position: "Waiting MLV", week: "W21" },
  { id: "IMP-771", flux: "Import", transporteur: "TNA", destination: "LEONI Bouznika", otr: "IMP-771", remorque: "TR-550", departPrevu: "2026-05-17 23:00", arriveePrevue: "2026-05-18 05:00", departReel: "2026-05-17 23:10", arriveeReelle: "2026-05-18 04:40", palettes: 45, cost: 800, budget: 900, status: "Livré", position: "Delivered", week: "W21" },
  { id: "EXP-889", flux: "Export", transporteur: "Meyer & Meyer", destination: "Bursa", otr: "12310", remorque: "MM-912", departPrevu: "2026-05-16 14:00", arriveePrevue: "2026-05-27 08:00", departReel: "2026-05-16 16:00", arriveeReelle: "", palettes: 70, cost: 5100, budget: 5000, status: "En transit", position: "Sete Port", week: "W20" },
  { id: "145901123", flux: "Export", transporteur: "Germanetti", destination: "Vigo / UP41", otr: "12291", remorque: "XA-812-EM", departPrevu: "2026-05-17 08:00", arriveePrevue: "2026-05-22 08:00", departReel: "2026-05-17 08:30", arriveeReelle: "2026-05-22 07:45", palettes: 75, cost: 3200, budget: 3400, status: "Livré", position: "Delivered", week: "W21" },
  { id: "145901456", flux: "Export", transporteur: "Trans Alliance", destination: "Nitra / UP31", otr: "12295", remorque: "TA-554", departPrevu: "2026-05-19 10:00", arriveePrevue: "2026-05-25 08:00", departReel: "", arriveeReelle: "", palettes: 60, cost: 3800, budget: 3700, status: "TBC", position: "Planned", week: "W21" },
  { id: "VAN-201", flux: "Van", transporteur: "Express Courier", destination: "Casablanca", otr: "VAN-201", remorque: "EC-202", departPrevu: "2026-05-19 07:00", arriveePrevue: "2026-05-19 12:00", departReel: "2026-05-19 07:15", arriveeReelle: "", palettes: 4, cost: 650, budget: 600, status: "En transit", position: "A7 Autoroute", week: "W21" },
  { id: "IMP-802", flux: "Import", transporteur: "Marsa Maroc", destination: "LEONI Bouznika", otr: "IMP-802", remorque: "MM-315", departPrevu: "2026-05-20 02:00", arriveePrevue: "2026-05-20 08:00", departReel: "", arriveeReelle: "", palettes: 52, cost: 950, budget: 1000, status: "TBC", position: "Planned", week: "W21" },
  { id: "AIR-109", flux: "Air", transporteur: "DHL Express", destination: "Sunderland", otr: "AIR-109", remorque: "AWB-7712", departPrevu: "2026-05-19 15:00", arriveePrevue: "2026-05-21 09:00", departReel: "", arriveeReelle: "", palettes: 1, cost: 12400, budget: 8000, status: "Retard", position: "Pending customs", week: "W21" },
];

export const realFileSummary = {
  trackingOperations: 494,
  exceptionalOperations: 215,
  regularOperations: 363,
  exceptionalCost: 1108279,
  regularCost: 2291182,
  regularPallets: 27061,
  trackingPeriod: "13/12/2025 → 19/05/2026",
  reportingPeriod: "18/12/2025 → 18/05/2026"
};
