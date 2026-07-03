import { Link, useLocation } from "react-router-dom";
import { useGlobalState } from "../../hooks/useGlobalState";
import { Activity, Star, Menu, Sparkles, Database } from "lucide-react";
import { useState } from "react";

const Navbar = () => {
  const { state } = useGlobalState();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { label: 'Disease Search', path: '/disease-search' },
    { label: 'Dashboard', path: '/analysis-dashboard' },
    { label: 'Candidates', path: '/drug-candidates' },
    { label: 'Assistant', path: '/assistant' },
    { label: 'Papers', path: '/papers' },
    { label: 'Reports', path: '/reports' },
    { label: 'About', path: '/about' },
    { label: 'Contact', path: '/contact' }
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-slate-950/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-12">
        <Link to="/" className="flex items-center gap-2.5 font-bold tracking-tight text-white transition hover:opacity-90">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-brand-600 to-indigo-400 text-white shadow-lg shadow-brand-500/20">
            <Activity className="h-5 w-5" />
          </div>
          <div className="flex flex-col">
            <span className="text-base font-semibold leading-none">DrugAI</span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-brand-400">Discovery</span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-1 xl:flex">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.label}
                to={item.path}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  isActive
                    ? "bg-white/10 text-white"
                    : "text-slate-400 hover:bg-white/5 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="hidden items-center gap-4 xl:flex">
          <Link
            to="/drug-candidates"
            className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-amber-200 transition hover:bg-white/10"
          >
            <Star className="h-4 w-4 fill-amber-400/20 text-amber-400" />
            <span>Favorites</span>
            <span className="ml-1 rounded-full bg-amber-400/15 px-2 py-0.5 text-xs text-amber-300">
              {state.favorites.length}
            </span>
          </Link>
        </div>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 hover:text-white xl:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="border-t border-white/5 bg-slate-950 p-6 xl:hidden">
          <nav className="flex flex-col gap-3">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.label}
                  to={item.path}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-2xl px-5 py-3 text-base font-medium transition ${
                    isActive ? "bg-white/10 text-white" : "text-slate-400 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              to="/drug-candidates"
              onClick={() => setMobileOpen(false)}
              className="mt-3 flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-base font-medium text-amber-200"
            >
              <div className="flex items-center gap-2">
                <Star className="h-5 w-5 text-amber-400 fill-amber-400/20" />
                <span>My Favorites</span>
              </div>
              <span className="rounded-full bg-amber-400/15 px-3 py-1 text-sm text-amber-300">
                {state.favorites.length}
              </span>
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
