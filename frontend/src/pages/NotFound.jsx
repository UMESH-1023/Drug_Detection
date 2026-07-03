const NotFound = () => {
  return (
    <div className="grid min-h-screen place-items-center bg-slate-950 text-slate-100 px-6">
      <div className="max-w-xl rounded-[2rem] bg-slate-900/80 p-10 text-center shadow-glass ring-1 ring-white/5 backdrop-blur-xl">
        <p className="text-sm uppercase tracking-[0.3em] text-brand-200">404</p>
        <h1 className="mt-5 text-5xl font-semibold text-white">Page not found</h1>
        <p className="mt-4 text-slate-400">The page you are looking for does not exist. Return to the dashboard to continue exploring DrugAI Discovery.</p>
        <a href="/" className="mt-8 inline-flex rounded-full bg-brand-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-400">Go home</a>
      </div>
    </div>
  );
};

export default NotFound;
