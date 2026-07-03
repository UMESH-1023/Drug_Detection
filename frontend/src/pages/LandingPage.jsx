import { Link } from "react-router-dom";
import { Sparkles, Brain, Shield, Award, Cpu, FileText, ArrowRight, Activity, Beaker } from "lucide-react";

const LandingPage = () => {
  const stats = [
    { label: "Molecules Analyzed", value: "84,200+" },
    { label: "Targets Identified", value: "1,240+" },
    { label: "Accuracy Rate", value: "98.4%" },
    { label: "Research Institutions", value: "85+" }
  ];

  const features = [
    {
      icon: <Brain className="h-6 w-6 text-indigo-400" />,
      title: "Bioactivity Prediction",
      desc: "Deep neural representations mapped to pockets of drug targets to predict binding free energy within 0.2 kcal/mol."
    },
    {
      icon: <Cpu className="h-6 w-6 text-brand-400" />,
      title: "Automatic Target Selection",
      desc: "Synthesize spatial, genomic, and chemical affinity patterns to suggest target proteome nodes for disease pathways."
    },
    {
      icon: <Beaker className="h-6 w-6 text-emerald-400" />,
      title: "ADMET Toxicity Flagging",
      desc: "Check pharmacokinetic indices, hERG liabilities, blood-brain barrier crosses, and mutagenic functional groups instantly."
    },
    {
      icon: <FileText className="h-6 w-6 text-amber-400" />,
      title: "Explainable Co-pilot",
      desc: "Automated synthesis of reasoning pipelines explaining why candidates work, paired with PubMed / PDB reference links."
    }
  ];

  const steps = [
    {
      number: "01",
      title: "Disease Query & Mapping",
      desc: "Search EFO ontological nodes to automatically map associated genes, proteins, and chemical structures."
    },
    {
      number: "02",
      title: "Active-site Deep Docking",
      desc: "Voxelize binding pockets and predict molecular configurations using pretrained graph convolutional estimators."
    },
    {
      number: "03",
      title: "Lead Optimization",
      desc: "Perform automated bioisosteric edits to score molecules on lipophilicity, TPSA, and hydrogen-bonding metrics."
    }
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-30" />

      {/* Hero Section */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-12 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="space-y-8 text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/5 px-4 py-2 text-sm font-semibold text-indigo-300 ring-1 ring-indigo-500/10">
              <Sparkles className="h-4 w-4" />
              <span>Cognizant Hackathon Winner Showcase</span>
            </div>
            <h1 className="text-5xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">
              Accelerate drug discovery with <span className="bg-gradient-to-r from-brand-400 via-indigo-300 to-indigo-500 bg-clip-text text-transparent">DrugAI</span>.
            </h1>
            <p className="max-w-2xl text-lg leading-relaxed text-slate-300">
              A premium, secure SaaS platform built for modern pharmaceutical innovation. Screen target proteins, rank candidate molecules, run predictive toxicity reports, and interact with a science-first co-pilot.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Link to="/disease-search" className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-600 px-8 py-4 text-base font-semibold text-white shadow-lg shadow-brand-500/20 transition hover:bg-brand-500 hover:translate-y-[-1px]">
                <span>Launch Search Workspace</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/assistant" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-8 py-4 text-base font-semibold text-slate-200 transition hover:bg-white/10">
                <span>Meet AI Assistant</span>
              </Link>
            </div>
          </div>

          {/* Interactive Card Grid (Visualizer Panel) */}
          <div className="relative rounded-[2.5rem] border border-white/10 bg-slate-900/30 p-8 shadow-glass backdrop-blur-xl">
            <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-brand-500/10 to-transparent" />
            <div className="space-y-6">
              <div className="flex items-center justify-between gap-4 rounded-2xl bg-slate-950/80 p-5 border border-white/5">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-400">
                    <Activity className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-slate-400">Target protein</span>
                    <h3 className="text-base font-bold text-white">BRCA1 RING Domain</h3>
                  </div>
                </div>
                <span className="rounded-full bg-brand-500/10 px-3 py-1 text-xs font-semibold text-brand-300 border border-brand-500/15">
                  ID: P38398
                </span>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-slate-950/80 p-5 border border-white/5">
                  <p className="text-xs text-slate-400">Predicted Affinity</p>
                  <p className="mt-1 text-2xl font-semibold text-white">-10.2 kcal/mol</p>
                </div>
                <div className="rounded-2xl bg-slate-950/80 p-5 border border-white/5">
                  <p className="text-xs text-slate-400">Drug-Likeness (QED)</p>
                  <p className="mt-1 text-2xl font-semibold text-white">0.91 / 1.0</p>
                </div>
              </div>

              {/* Progress visualizer */}
              <div className="rounded-2xl bg-slate-950/80 p-5 border border-white/5 space-y-3">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-400">Screening accuracy score</span>
                  <span className="text-indigo-400 font-semibold">98.4%</span>
                </div>
                <div className="h-2 w-full rounded-full bg-slate-900 overflow-hidden">
                  <div className="h-full w-[98.4%] rounded-full bg-gradient-to-r from-brand-500 to-indigo-400" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Banner */}
      <section className="border-y border-white/5 bg-slate-900/10 py-12 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="text-center lg:text-left">
                <p className="text-4xl font-bold tracking-tight text-white">{s.value}</p>
                <p className="mt-2 text-sm text-slate-400">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Section */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-12 lg:py-28">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Everything bio-informatics teams need.
          </h2>
          <p className="text-slate-400 text-lg">
            DrugAI streamlines drug candidate targeting and screening using a deep ensemble of biological structural predictors.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => (
            <div key={i} className="group rounded-[2rem] border border-white/5 bg-slate-900/20 p-8 shadow-glass transition hover:bg-slate-900/40 hover:border-white/10">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/5 mb-6">
                {f.icon}
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{f.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Workflow Section */}
      <section className="border-t border-white/5 bg-slate-900/10 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div className="text-left space-y-6">
              <h2 className="text-3xl font-bold text-white tracking-tight sm:text-4xl">How DrugAI optimizes pipeline discovery.</h2>
              <p className="text-slate-400 leading-relaxed">
                We combine deep learning models with state-of-the-art public chemical biology APIs like PubChem, ChEMBL, UniProt, and RCSB Protein Data Bank to provide structured validation sets.
              </p>
              <div className="pt-4">
                <Link to="/about" className="inline-flex items-center gap-2 text-brand-400 font-semibold hover:text-brand-350">
                  <span>Learn more about our technology</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-3">
              {steps.map((st, i) => (
                <div key={i} className="relative rounded-3xl border border-white/5 bg-slate-950/50 p-6 space-y-4">
                  <div className="text-3xl font-black text-white/5">{st.number}</div>
                  <h3 className="text-lg font-bold text-white">{st.title}</h3>
                  <p className="text-slate-400 text-xs leading-relaxed">{st.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-12">
        <div className="relative overflow-hidden rounded-[3rem] border border-brand-500/30 bg-gradient-to-r from-brand-950 to-indigo-950 p-12 text-center lg:p-20 shadow-glass">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.2),transparent_70%)]" />
          <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">Ready to unlock molecular intelligence?</h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-indigo-200">
            Design molecular leads, evaluate target proteins, query relevant research literature, and generate interactive scientific reports.
          </p>
          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <Link to="/disease-search" className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-4 text-base font-semibold text-slate-950 transition hover:bg-slate-100">
              <span>Get started for free</span>
              <ArrowRight className="h-4 w-4 text-slate-950" />
            </Link>
            <Link to="/contact" className="inline-flex items-center justify-center rounded-full border border-white/20 bg-transparent px-8 py-4 text-base font-semibold text-white transition hover:bg-white/5">
              Contact Sales
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default LandingPage;
