import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useGlobalState } from "../hooks/useGlobalState";
import { useNotification } from "../context/NotificationContext";
import { Search, Sparkles, AlertCircle, RefreshCw, ChevronRight, Bookmark } from "lucide-react";
import { diseasesData } from "../utils/mockData";

const DiseaseSearch = () => {
  const { setDisease, addRecentSearch, state } = useGlobalState();
  const { showNotification } = useNotification();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [currentStep, setCurrentStep] = useState("");

  const steps = [
    "Analyzing protein targets...",
    "Docking small molecules...",
    "Scoring pharmacophore match...",
    "Predicting toxicity parameters..."
  ];

  const handleSelect = (diseaseName) => {
    setLoading(true);
    let stepIdx = 0;
    setCurrentStep(steps[0]);

    const timer = setInterval(() => {
      stepIdx++;
      if (stepIdx < steps.length) {
        setCurrentStep(steps[stepIdx]);
      } else {
        clearInterval(timer);
        setLoading(false);
        setDisease(diseaseName);
        addRecentSearch(diseaseName);
        showNotification(`AI discovery completed for ${diseaseName}!`, "success");
        navigate("/analysis-dashboard");
      }
    }, 600);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    // Check matches
    const matched = Object.keys(diseasesData).find(
      (k) => k.toLowerCase().includes(query.toLowerCase())
    );

    if (matched) {
      handleSelect(matched);
    } else {
      showNotification("No direct match found. Simulating AI discovery with a common target...", "info");
      handleSelect("Breast cancer"); // Fallback to a different disease to demonstrate variety
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-7xl px-6 py-10 lg:px-12">
        
        {/* Header Search Box */}
        <div className="mb-10 rounded-[2rem] bg-slate-900/40 p-8 shadow-glass border border-white/5 backdrop-blur-xl">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-2">
              <span className="text-xs uppercase tracking-[0.3em] text-brand-400 font-semibold flex items-center gap-1.5">
                <Sparkles className="h-4.5 w-4.5" />
                AI-Driven Exploration
              </span>
              <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                Disease & Target Search
              </h1>
              <p className="text-slate-400 max-w-xl text-sm leading-relaxed">
                Query complex pathologies to immediately isolate structural proteins and auto-synthesized molecular entities.
              </p>
            </div>
            <form onSubmit={handleSearchSubmit} className="w-full max-w-xl">
              <div className="relative">
                <Search className="absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Type breast cancer, Alzheimer's, or COVID-19..."
                  className="w-full rounded-full border border-white/10 bg-slate-950/80 pl-14 pr-6 py-4 text-slate-100 outline-none ring-1 ring-white/5 transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
                />
              </div>
            </form>
          </div>
        </div>

        {/* Live Loading Overlay */}
        {loading && (
          <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-950/80 backdrop-blur-md">
            <div className="relative flex flex-col items-center max-w-md rounded-[2.5rem] border border-white/10 bg-slate-900/90 p-10 text-center shadow-2xl">
              <RefreshCw className="h-12 w-12 text-indigo-400 animate-spin mb-6" />
              <h3 className="text-xl font-bold text-white mb-2">DrugAI Discovery Pipeline</h3>
              <p className="text-slate-400 text-sm mb-6">Running ensemble neural network predictions...</p>
              <div className="w-full bg-slate-950 rounded-full h-1.5 mb-4 overflow-hidden border border-white/5">
                <div className="bg-indigo-500 h-1.5 rounded-full animate-pulse w-4/5" />
              </div>
              <span className="text-xs font-mono text-indigo-300">{currentStep}</span>
            </div>
          </div>
        )}

        <div className="grid gap-8 lg:grid-cols-[0.75fr_0.4fr]">
          <div className="space-y-8">
            
            {/* Disease grid selector */}
            <section className="rounded-[2rem] bg-slate-900/20 p-8 shadow-glass border border-white/5 backdrop-blur-xl">
              <h2 className="text-2xl font-bold text-white mb-6">Select a pathology target</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {Object.keys(diseasesData).map((diseaseName) => (
                  <button
                    key={diseaseName}
                    onClick={() => handleSelect(diseaseName)}
                    className="group relative rounded-2xl border border-white/5 bg-slate-950/50 p-6 text-left transition hover:border-indigo-500/30 hover:bg-slate-900/50"
                  >
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-xs font-mono text-indigo-300">{diseasesData[diseaseName].code}</span>
                      <ChevronRight className="h-4 w-4 text-slate-500 transition group-hover:translate-x-1 group-hover:text-indigo-400" />
                    </div>
                    <h3 className="text-lg font-bold text-white group-hover:text-indigo-200">{diseaseName}</h3>
                    <p className="mt-2 text-slate-400 text-xs line-clamp-2 leading-relaxed">
                      {diseasesData[diseaseName].summary}
                    </p>
                  </button>
                ))}
              </div>
            </section>

            {/* Recent search section */}
            <section className="rounded-[2rem] bg-slate-900/20 p-8 shadow-glass border border-white/5 backdrop-blur-xl">
              <h2 className="text-2xl font-bold text-white mb-6">Recent AI Search Sessions</h2>
              <div className="space-y-3">
                {state.recentSearches.map((item, index) => (
                  <div
                    key={index}
                    onClick={() => handleSelect(Object.keys(diseasesData).includes(item) ? item : "Alzheimer's Disease")}
                    className="flex items-center justify-between rounded-xl border border-white/5 bg-slate-950/40 p-4 transition cursor-pointer hover:bg-slate-900/60"
                  >
                    <span className="text-sm font-semibold text-slate-200">{item}</span>
                    <span className="text-xs bg-brand-500/10 px-2.5 py-1 rounded-full text-brand-300">Ready</span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Right sidebar */}
          <aside className="space-y-8">
            <section className="rounded-[2.2rem] bg-slate-900/20 p-8 shadow-glass border border-white/5 backdrop-blur-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 h-24 w-24 rounded-full bg-indigo-500/5 blur-xl" />
              <h2 className="text-xl font-bold text-white mb-4">Discovery Engine</h2>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                Selecting a target initiates automatic 3D protein structure modeling via RCSB PDB placeholders and outputs candidate drugs matching properties computed via PubChem API models.
              </p>
              <div className="rounded-2xl bg-indigo-500/5 p-4 border border-indigo-500/15">
                <h4 className="text-xs font-bold text-indigo-300 uppercase tracking-wider mb-2">Live Status</h4>
                <p className="text-xs text-slate-300 leading-relaxed">All ML endpoints operational. High-performance computing nodes active.</p>
              </div>
            </section>

            <section className="rounded-[2.2rem] bg-brand-500/5 p-8 text-brand-50 border border-brand-500/10 relative">
              <h3 className="text-lg font-bold text-white mb-3">AI Quicktip</h3>
              <p className="text-slate-300 text-xs leading-relaxed">
                Click on "COVID-19" to observe live SARS-CoV-2 protease inhibitor evaluations, such as Nirmatrelvir structural analysis.
              </p>
            </section>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default DiseaseSearch;
