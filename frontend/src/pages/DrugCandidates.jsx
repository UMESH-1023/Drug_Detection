const DrugCandidates = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-7xl px-6 py-10 lg:px-12">
        <div className="rounded-[2rem] bg-slate-900/80 p-8 shadow-glass ring-1 ring-white/5 backdrop-blur-xl">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-brand-200">Drug Candidates</p>
              <h1 className="mt-3 text-4xl font-semibold text-white">Explore top-ranked molecules for your selected disease.</h1>
            </div>
            <div className="flex flex-wrap gap-3">
              <button className="rounded-full bg-brand-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-400">Sort by affinity</button>
              <button className="rounded-full border border-white/10 bg-slate-900/80 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:bg-slate-800">Filter</button>
            </div>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {['DRG-1024', 'MLC-487', 'SNG-210', 'XRT-331'].map((drug) => (
              <div key={drug} className="rounded-[2rem] bg-slate-950/80 p-6 ring-1 ring-white/5 transition hover:-translate-y-1 hover:bg-slate-900/90">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm text-slate-400">Drug name</p>
                    <h2 className="mt-2 text-2xl font-semibold text-white">{drug}</h2>
                  </div>
                  <div className="rounded-full bg-brand-500/10 px-4 py-2 text-sm text-brand-100">Rank #1</div>
                </div>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-3xl bg-slate-900/70 p-4">
                    <p className="text-sm text-slate-400">Confidence</p>
                    <p className="mt-2 text-white">91%</p>
                  </div>
                  <div className="rounded-3xl bg-slate-900/70 p-4">
                    <p className="text-sm text-slate-400">Drug-likeness</p>
                    <p className="mt-2 text-white">0.88</p>
                  </div>
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <button className="rounded-full bg-brand-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-400">Analyze</button>
                  <button className="rounded-full border border-white/10 bg-slate-900/80 px-4 py-2 text-sm font-semibold text-slate-100 transition hover:bg-slate-800">Compare</button>
                  <button className="rounded-full bg-slate-800/80 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:bg-slate-700">Favorite</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DrugCandidates;
