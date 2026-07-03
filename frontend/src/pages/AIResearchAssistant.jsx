const AIResearchAssistant = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-6xl px-6 py-10 lg:px-12">
        <div className="rounded-[2rem] bg-slate-900/80 p-8 shadow-glass ring-1 ring-white/5 backdrop-blur-xl">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-brand-200">AI Research Assistant</p>
              <h1 className="mt-3 text-4xl font-semibold text-white">Chat with the AI assistant for drug discovery research.</h1>
            </div>
            <div className="rounded-3xl bg-brand-500/10 px-5 py-3 text-sm text-brand-100">Science-first assistant</div>
          </div>
          <div className="mt-10 grid gap-8 lg:grid-cols-[0.7fr_0.3fr]">
            <div className="rounded-[2rem] bg-slate-950/80 p-6 ring-1 ring-white/5">
              <div className="h-[420px] space-y-5 overflow-y-auto pr-2">
                {[
                  { from: 'assistant', text: 'How can I interpret the binding affinity score for CDK2 inhibitors?' },
                  { from: 'user', text: 'Show the top safety considerations for kinase-targeting molecules.' },
                ].map((message, index) => (
                  <div key={index} className={`rounded-3xl p-5 ${message.from === 'assistant' ? 'bg-slate-900 text-white' : 'bg-slate-800/80 text-slate-200'}`}>
                    <p className="text-sm uppercase tracking-[0.24em] text-brand-200">{message.from}</p>
                    <p className="mt-3 text-base leading-7">{message.text}</p>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex gap-4">
                <input type="text" placeholder="Ask a research question..." className="flex-1 rounded-3xl border border-white/10 bg-slate-950/80 px-5 py-4 text-slate-100 outline-none ring-1 ring-white/5" />
                <button className="rounded-full bg-brand-500 px-5 py-4 text-sm font-semibold text-white transition hover:bg-brand-400">Send</button>
              </div>
            </div>
            <aside className="space-y-6">
              <div className="rounded-[2rem] bg-slate-950/80 p-6 ring-1 ring-white/5">
                <h2 className="text-xl font-semibold text-white">Suggested prompts</h2>
                <ul className="mt-4 space-y-3 text-slate-200">
                  {[
                    'Explain molecular docking results for CDK2.',
                    'Compare drug-likeness metrics for candidate compounds.',
                    'Summarize toxicity risk factors for kinase inhibitors.',
                  ].map((prompt) => (
                    <li key={prompt} className="rounded-3xl bg-slate-900/80 px-4 py-3">{prompt}</li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIResearchAssistant;
