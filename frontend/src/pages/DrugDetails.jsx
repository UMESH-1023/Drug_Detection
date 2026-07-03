const DrugDetails = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-6xl px-6 py-10 lg:px-12">
        <div className="rounded-[2rem] bg-slate-900/80 p-8 shadow-glass ring-1 ring-white/5 backdrop-blur-xl">
          <div className="grid gap-8 lg:grid-cols-[0.75fr_0.45fr]">
            <div className="space-y-6">
              <div className="rounded-3xl bg-slate-950/80 p-6 ring-1 ring-white/5">
                <h1 className="text-3xl font-semibold text-white">DRG-1024</h1>
                <p className="mt-3 text-slate-400">A promising candidate molecule with strong affinity for kinase targets and low predicted toxicity.</p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  { label: 'Chemical formula', value: 'C21H25N3O7' },
                  { label: 'Molecular weight', value: '451.45 g/mol' },
                  { label: 'SMILES', value: 'CC(=O)NC1=CC=CC=C1C(=O)O' },
                  { label: 'TPSA', value: '98.7 Å²' },
                  { label: 'H-bond donors', value: '3' },
                  { label: 'H-bond acceptors', value: '7' },
                ].map((item) => (
                  <div key={item.label} className="rounded-3xl bg-slate-950/80 p-5 ring-1 ring-white/5">
                    <p className="text-sm text-slate-400">{item.label}</p>
                    <p className="mt-2 text-lg font-semibold text-white">{item.value}</p>
                  </div>
                ))}
              </div>
              <div className="rounded-[2rem] bg-slate-950/80 p-6 ring-1 ring-white/5">
                <h2 className="text-xl font-semibold text-white">AI explanation</h2>
                <p className="mt-4 text-slate-300">
                  The model prioritizes DRG-1024 due to strong predicted binding at the kinase active site, favorable drug-likeness, and low risk of off-target reactivity.
                </p>
              </div>
            </div>
            <aside className="space-y-6">
              <div className="rounded-[2rem] bg-slate-950/80 p-6 ring-1 ring-white/5">
                <h2 className="text-xl font-semibold text-white">Similar drugs</h2>
                <ul className="mt-4 space-y-3">
                  {['SNG-210', 'MLC-487', 'GTM-904'].map((drug) => (
                    <li key={drug} className="rounded-3xl bg-slate-900/80 p-4 text-slate-200">{drug}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-[2rem] bg-slate-950/80 p-6 ring-1 ring-white/5">
                <h2 className="text-xl font-semibold text-white">Protein details</h2>
                <div className="mt-4 space-y-3 text-slate-200">
                  <div>
                    <p className="text-sm text-slate-400">Protein name</p>
                    <p>CDK2</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-400">Gene</p>
                    <p>CDK2</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-400">Function</p>
                    <p>Cell cycle regulation</p>
                  </div>
                </div>
              </div>
              <div className="rounded-[2rem] bg-slate-950/80 p-6 ring-1 ring-white/5">
                <h2 className="text-xl font-semibold text-white">Structure</h2>
                <div className="mt-4 h-48 rounded-3xl bg-slate-900/80" />
              </div>
            </aside>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DrugDetails;
