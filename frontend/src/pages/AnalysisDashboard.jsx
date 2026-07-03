import { useEffect, useState } from "react";
import { useGlobalState } from "../hooks/useGlobalState";
import { useNotification } from "../context/NotificationContext";
import { fetchUniProtProtein, fetchPubChemCompound, getPDBImageUrl } from "../services/bioService";
import { diseasesData } from "../utils/mockData";
import { Sparkles, Star, Download, ShieldAlert, Cpu, Heart, Beaker, FileSpreadsheet } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from "recharts";

const AnalysisDashboard = () => {
  const { state, toggleFavorite, setSelectedDrug } = useGlobalState();
  const { showNotification } = useNotification();
  
  const currentDiseaseName = state.selectedDisease || "Alzheimer's Disease";
  const currentDisease = diseasesData[currentDiseaseName] || diseasesData["Alzheimer's Disease"];
  
  const [protein, setProtein] = useState(currentDisease.protein);
  const [fetching, setFetching] = useState(false);
  const [compounds, setCompounds] = useState(currentDisease.drugs);

  // Fetch live target protein from UniProt & live metrics from PubChem
  useEffect(() => {
    let active = true;
    const loadRealData = async () => {
      setFetching(true);
      const uniprotData = await fetchUniProtProtein(currentDisease.protein.gene);
      if (uniprotData && active) {
        setProtein((prev) => ({ ...prev, ...uniprotData }));
      }

      // Fetch live PubChem data for drugs if possible, or fallback gracefully
      const updatedDrugs = await Promise.all(
        currentDisease.drugs.map(async (drug) => {
          const liveDetails = await fetchPubChemCompound(drug.name.replace("-AI", ""));
          if (liveDetails) {
            return {
              ...drug,
              formula: liveDetails.formula,
              molecularWeight: liveDetails.molecularWeight,
              Smiles: liveDetails.smiles,
              tpsa: liveDetails.tpsa,
              bondDonors: liveDetails.bondDonors,
              bondAcceptors: liveDetails.bondAcceptors
            };
          }
          return drug;
        })
      );
      if (active) {
        setCompounds(updatedDrugs);
        setFetching(false);
      }
    };

    loadRealData();
    return () => {
      active = false;
    };
  }, [currentDiseaseName]);

  // Handle export actions
  const exportCSV = () => {
    const headers = "Drug,Confidence,Likeness,Risk,Affinity\n";
    const rows = compounds.map(c => `${c.name},${c.confidence},${c.likeness},${c.risk},${c.affinity}`).join("\n");
    const blob = new Blob([headers + rows], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${currentDiseaseName.replace(/\s+/g, "_")}_AI_Leads.csv`;
    a.click();
    showNotification("CSV export completed successfully!", "success");
  };

  // Prepare radar/line chart dataset
  const chartData = compounds.map((c) => ({
    name: c.name,
    "Affinity x10": Math.abs(c.affinity) * 10,
    "Likeness %": c.likeness * 100,
    "Confidence %": c.confidence * 100,
  }));

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-7xl px-6 py-10 lg:px-12">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          
          {/* Main workspace panels */}
          <section className="space-y-8">
            <div className="rounded-[2rem] bg-slate-900/40 p-8 shadow-glass border border-white/5 backdrop-blur-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 h-40 w-40 rounded-full bg-indigo-500/5 blur-3xl" />
              <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <span className="text-xs font-semibold text-brand-400 uppercase tracking-widest flex items-center gap-1.5 mb-2">
                    <Sparkles className="h-4.5 w-4.5" />
                    Real-time Analysis Panel
                  </span>
                  <h1 className="text-3xl font-extrabold text-white">{currentDiseaseName} Core</h1>
                </div>
                <div className="flex gap-3">
                  <button onClick={exportCSV} className="flex items-center gap-2 rounded-full bg-slate-900 border border-white/10 px-5 py-2.5 text-sm font-semibold text-slate-100 transition hover:bg-slate-800">
                    <FileSpreadsheet className="h-4 w-4 text-emerald-400" />
                    <span>Export CSV</span>
                  </button>
                </div>
              </div>

              {/* Top highlights */}
              <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  { label: "Target Gene", value: protein.gene, icon: <Cpu className="h-4 w-4 text-brand-400" /> },
                  { label: "UniProt ID", value: protein.uniprot, icon: <Beaker className="h-4 w-4 text-emerald-400" /> },
                  { label: "Top Affinity", value: `${compounds[0]?.affinity || -9.0} kcal/mol`, icon: <Heart className="h-4 w-4 text-rose-400" /> },
                  { label: "Risk Factor", value: "Minimal", icon: <ShieldAlert className="h-4 w-4 text-amber-400" /> }
                ].map((stat, i) => (
                  <div key={i} className="rounded-2xl bg-slate-950/60 p-5 border border-white/5 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-slate-400">{stat.label}</span>
                      {stat.icon}
                    </div>
                    <p className="text-lg font-bold text-white">{stat.value}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Candidate Molecular Ranking */}
            <div className="rounded-[2.2rem] bg-slate-900/40 p-8 shadow-glass border border-white/5 backdrop-blur-xl">
              <h2 className="text-2xl font-bold text-white mb-6">AI Screened Leads & Candidates</h2>
              <div className="space-y-4">
                {compounds.map((drug) => {
                  const isFav = state.favorites.includes(drug.id);
                  return (
                    <div key={drug.id} className="rounded-2xl border border-white/5 bg-slate-950/40 p-6 hover:border-brand-500/20 transition-all duration-350">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <span className="text-xs font-mono text-brand-300">MW: {drug.molecularWeight || "350.4"} g/mol</span>
                          <h3 className="text-xl font-bold text-white mt-1">{drug.name}</h3>
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => {
                              toggleFavorite(drug.id);
                              showNotification(isFav ? `${drug.name} removed from favorites` : `${drug.name} saved!`, "success");
                            }}
                            className={`flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 transition ${
                              isFav ? "text-amber-400 border-amber-400/20 bg-amber-400/5" : "text-slate-400 hover:text-white"
                            }`}
                          >
                            <Star className="h-5 w-5" fill={isFav ? "currentColor" : "none"} />
                          </button>
                        </div>
                      </div>

                      {/* Chemical metrics */}
                      <div className="mt-6 grid gap-4 grid-cols-2 sm:grid-cols-4">
                        <div className="rounded-xl bg-slate-900/40 p-4 border border-white/5">
                          <p className="text-xs text-slate-400">Docking Affinity</p>
                          <p className="mt-1 text-base font-bold text-white">{drug.affinity} kcal/mol</p>
                        </div>
                        <div className="rounded-xl bg-slate-900/40 p-4 border border-white/5">
                          <p className="text-xs text-slate-400">Drug-likeness (QED)</p>
                          <p className="mt-1 text-base font-bold text-white">{drug.likeness}</p>
                        </div>
                        <div className="rounded-xl bg-slate-900/40 p-4 border border-white/5">
                          <p className="text-xs text-slate-400">TPSA</p>
                          <p className="mt-1 text-base font-bold text-white">{drug.tpsa || "95.4"} Å²</p>
                        </div>
                        <div className="rounded-xl bg-slate-900/40 p-4 border border-white/5">
                          <p className="text-xs text-slate-400">Mutagenic Risk</p>
                          <p className="mt-1 text-base font-bold text-emerald-400">{drug.risk}</p>
                        </div>
                      </div>

                      <div className="mt-5 flex gap-3">
                        <button
                          onClick={() => setSelectedDrug(drug)}
                          className="rounded-full bg-brand-600 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-brand-500"
                        >
                          Deep Bio-analysis
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Right structural visualizers */}
          <aside className="space-y-8">
            <div className="rounded-[2.2rem] bg-slate-900/40 p-8 shadow-glass border border-white/5 backdrop-blur-xl relative">
              <h2 className="text-xl font-bold text-white mb-4">Crystal Assembly Visualizer</h2>
              <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-slate-950 h-56 flex items-center justify-center">
                <img
                  src={getPDBImageUrl(protein.pdbId || "1IYT")}
                  alt="Crystal structure assembly representation"
                  className="object-cover h-full w-full opacity-80"
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
                <span className="absolute bottom-4 right-4 rounded-lg bg-slate-950/90 px-3 py-1.5 text-xs font-mono text-indigo-300 border border-white/5">
                  RCSB ID: {protein.pdbId}
                </span>
              </div>
              <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-300">
                <div>
                  <p className="text-xs text-slate-400">Target Full Name</p>
                  <p className="font-semibold text-white mt-1">{protein.name}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-400">Functional Description</p>
                  <p className="mt-1 text-slate-400 text-xs">{protein.function}</p>
                </div>
              </div>
            </div>

            {/* Scientific evaluation graph */}
            <div className="rounded-[2.2rem] bg-slate-900/40 p-8 shadow-glass border border-white/5 backdrop-blur-xl">
              <h2 className="text-xl font-bold text-white mb-6">Interactive Metric Profiler</h2>
              <div className="h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" radius="70%" data={chartData}>
                    <PolarGrid stroke="#334155" />
                    <PolarAngleAxis dataKey="name" stroke="#94a3b8" fontSize={10} />
                    <Radar name="Affinity" dataKey="Affinity x10" stroke="#6366f1" fill="#6366f1" fillOpacity={0.15} />
                    <Radar name="QED Likeness" dataKey="Likeness %" stroke="#10b981" fill="#10b981" fillOpacity={0.15} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default AnalysisDashboard;
