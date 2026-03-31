import { Boxes, LayoutDashboard, PanelLeft, Sparkles } from "lucide-react";

export function AppSidebar() {
  return (
    <aside className="hidden w-72 shrink-0 border-r border-white/10 bg-surface-800/90 p-6 backdrop-blur-xl lg:block">
      <div className="flex h-full flex-col">
        <div className="mb-10 flex items-center gap-3">
          <div className="rounded-xl bg-white/5 p-2 text-brand-300">
            <LayoutDashboard size={20} />
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Workspace</p>
            <p className="text-sm font-semibold text-slate-200">Control Panel</p>
          </div>
        </div>

        <nav className="space-y-2">
          <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm font-medium text-brand-300">
            <Boxes size={16} />
            Productos
          </div>
          <div className="flex items-center gap-3 rounded-xl px-3 py-2 text-sm text-slate-400">
            <PanelLeft size={16} />
            Dashboard
          </div>
        </nav>

        <div className="mt-auto rounded-2xl border border-white/10 bg-white/5 p-4">
          <div className="mb-2 flex items-center gap-2 text-brand-300">
            <Sparkles size={16} />
            <p className="text-xs font-semibold uppercase tracking-[0.12em]">Tip Pro</p>
          </div>
          <p className="text-sm leading-relaxed text-slate-400">
            Mantén descripciones claras y precios consistentes para mejorar la experiencia de tu
            catálogo.
          </p>
        </div>
      </div>
    </aside>
  );
}
