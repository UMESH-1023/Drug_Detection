const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-slate-950/90 text-slate-400 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8 sm:flex-row sm:items-center sm:justify-between lg:px-12">
        <p>© 2026 DrugAI Discovery. Built for Cognizant Hackathon.</p>
        <div className="flex flex-wrap gap-4 text-sm">
          <a href="/about" className="transition hover:text-white">About</a>
          <a href="/contact" className="transition hover:text-white">Contact</a>
          <a href="/reports" className="transition hover:text-white">Reports</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
