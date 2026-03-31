import { Bell, Search, ShoppingBag } from "lucide-react";

export function AppHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-surface-800/80 backdrop-blur-xl">
      <div className="flex items-center justify-between gap-4 px-6 py-4 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-white/5 p-2 text-brand-300 lg:hidden">
            <ShoppingBag size={18} />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-300">
              Dashboard profesional
            </p>
            <h1 className="text-2xl font-semibold tracking-tight text-slate-100">Panel de Productos</h1>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            className="hidden items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-300 transition hover:border-white/20 hover:bg-white/10 md:flex"
          >
            <Search size={16} />
            Buscar
          </button>
          <button
            type="button"
            className="rounded-xl border border-white/10 bg-white/5 p-2 text-slate-300 transition hover:border-white/20 hover:bg-white/10 hover:text-brand-300"
            aria-label="Notificaciones"
          >
            <Bell size={17} />
          </button>
          <p className="hidden text-sm text-slate-400 md:block">
            Admin <span className="text-brand-300">Online</span>
          </p>
        </div>
      </div>
    </header>
  );
}
