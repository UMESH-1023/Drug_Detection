const ResearchPapers = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-7xl px-6 py-10 lg:px-12">
        <div className="rounded-[2rem] bg-slate-900/80 p-8 shadow-glass ring-1 ring-white/5 backdrop-blur-xl">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-brand-200">Research Papers</p>
              <h1 className="mt-3 text-4xl font-semibold text-white">Access the latest scientific literature on drug discovery.</h1>
            </div>
            <button className="rounded-full bg-brand-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-400">Search papers</button>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {[
              {
                title: 'AI-guided kinase inhibitor design',
                authors: 'M. Patel, A. Chen',
                journal: 'Nature Biotechnology',
                year: 2025,
                abstract: 'A study demonstrating how generative models accelerate kinase drug candidate selection.',
              },
              {
                title: 'Predictive toxicity modeling',
                authors: 'S. Gupta, J. Lee',
                journal: 'Science Translational Medicine',
                year: 2024,
                abstract: 'A framework for integrating toxicity predictions into early-stage lead selection.',
              },
            ].map((paper) => (
              <article key={paper.title} className="rounded-[2rem] bg-slate-950/80 p-6 ring-1 ring-white/5">
                <h2 className="text-xl font-semibold text-white">{paper.title}</h2>
                <p className="mt-2 text-slate-400">{paper.authors} · {paper.journal} · {paper.year}</p>
                <p className="mt-4 text-slate-300">{paper.abstract}</p>
                <button className="mt-6 inline-flex rounded-full bg-brand-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-400">Read more</button>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResearchPapers;
