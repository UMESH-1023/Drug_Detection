const Reports = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-7xl px-6 py-10 lg:px-12">
        <div className="rounded-[2rem] bg-slate-900/80 p-8 shadow-glass ring-1 ring-white/5 backdrop-blur-xl">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-brand-200">Reports</p>
              <h1 className="mt-3 text-4xl font-semibold text-white">Generate export-ready drug discovery reports.</h1>
            </div>
            <div className="flex gap-3 flex-wrap">
              <button className="rounded-full bg-brand-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-400">PDF export</button>
              <button className="rounded-full border border-white/10 bg-slate-900/80 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:bg-slate-800">CSV export</button>
              <button className="rounded-full border border-white/10 bg-slate-900/80 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:bg-slate-800">JSON export</button>
            </div>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {['Summary report', 'Protein binding report', 'Candidate ranking report'].map((item) => (
              <div key={item} className="rounded-[2rem] bg-slate-950/80 p-6 ring-1 ring-white/5">
                <h2 className="text-lg font-semibold text-white">{item}</h2>
                <p className="mt-3 text-slate-400">Export structured insights, charts, and dataset annotations for review and collaboration.</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;
