const About = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-6xl px-6 py-10 lg:px-12">
        <div className="rounded-[2rem] bg-slate-900/80 p-8 shadow-glass ring-1 ring-white/5 backdrop-blur-xl">
          <h1 className="text-4xl font-semibold text-white">About DrugAI Discovery</h1>
          <p className="mt-6 text-slate-300">
            DrugAI Discovery is a premium AI platform designed for pharmaceutical research teams. It combines molecule prediction, target protein analysis, and explainable insights in a secure SaaS-style interface.
          </p>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              { title: 'Mission', description: 'Accelerate drug discovery through AI-driven predictions and therapeutic ranking.' },
              { title: 'Vision', description: 'Enable safer, faster molecule selection for the next generation of life-saving therapies.' },
              { title: 'Values', description: 'Innovation, transparency, and actionable science-first intelligence.' },
            ].map((item) => (
              <div key={item.title} className="rounded-3xl bg-slate-950/80 p-6 ring-1 ring-white/5">
                <h2 className="text-xl font-semibold text-white">{item.title}</h2>
                <p className="mt-3 text-slate-300">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
