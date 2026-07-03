const Contact = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-3xl px-6 py-10 lg:px-12">
        <div className="rounded-[2rem] bg-slate-900/80 p-8 shadow-glass ring-1 ring-white/5 backdrop-blur-xl">
          <h1 className="text-4xl font-semibold text-white">Contact</h1>
          <p className="mt-4 text-slate-300">Reach out to the DrugAI team for demo access, collaboration, or partnership opportunities.</p>
          <form className="mt-10 grid gap-6">
            <label className="space-y-2 text-sm text-slate-300">
              <span>Name</span>
              <input type="text" className="w-full rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-4 text-slate-100 outline-none ring-1 ring-white/5" />
            </label>
            <label className="space-y-2 text-sm text-slate-300">
              <span>Email</span>
              <input type="email" className="w-full rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-4 text-slate-100 outline-none ring-1 ring-white/5" />
            </label>
            <label className="space-y-2 text-sm text-slate-300">
              <span>Message</span>
              <textarea rows="5" className="w-full rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-4 text-slate-100 outline-none ring-1 ring-white/5" />
            </label>
            <button className="inline-flex justify-center rounded-full bg-brand-500 px-6 py-4 text-sm font-semibold text-white transition hover:bg-brand-400">
              Send message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
