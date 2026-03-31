import { CircleDollarSign, FileText, PackagePlus } from "lucide-react";

type ProductFormData = {
  name: string;
  detail: string;
  price: string;
};

type ProductFormProps = {
  formData: ProductFormData;
  onChange: (field: keyof ProductFormData, value: string) => void;
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
};

export function ProductForm({ formData, onChange, onSubmit }: ProductFormProps) {
  return (
    <section className="rounded-3xl border border-white/10 bg-surface-800/80 p-8 shadow-card">
      <div className="mb-7 flex items-center gap-3">
        <div className="rounded-2xl bg-white/5 p-2 text-brand-300">
          <PackagePlus size={20} />
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.14em] text-slate-500">Gestión</p>
          <h2 className="text-2xl font-semibold tracking-tight text-slate-100">Registrar Producto</h2>
        </div>
      </div>

      <form onSubmit={onSubmit} className="space-y-5">
        <div className="space-y-2.5">
          <label htmlFor="name" className="text-sm font-medium text-slate-300">
            Nombre del producto
          </label>
          <div className="group flex items-center rounded-2xl border border-white/10 bg-surface-900/80 px-3 transition focus-within:border-brand-400 focus-within:shadow-glow">
            <FileText size={16} className="mr-2 text-slate-500 transition group-focus-within:text-brand-300" />
            <input
              id="name"
              type="text"
              value={formData.name}
              onChange={(event) => onChange("name", event.target.value)}
              placeholder="Ej. Teclado mecánico"
              className="w-full bg-transparent px-1 py-3 text-slate-100 outline-none placeholder:text-slate-500"
              required
            />
          </div>
        </div>

        <div className="space-y-2.5">
          <label htmlFor="detail" className="text-sm font-medium text-slate-300">
            Detalle
          </label>
          <textarea
            id="detail"
            value={formData.detail}
            onChange={(event) => onChange("detail", event.target.value)}
            placeholder="Describe el producto..."
            className="min-h-32 w-full resize-y rounded-2xl border border-white/10 bg-surface-900/80 px-4 py-3 text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-brand-400 focus:shadow-glow"
            required
          />
        </div>

        <div className="space-y-2.5">
          <label htmlFor="price" className="text-sm font-medium text-slate-300">
            Valor
          </label>
          <div className="group flex items-center rounded-2xl border border-white/10 bg-surface-900/80 px-3 transition focus-within:border-brand-400 focus-within:shadow-glow">
            <CircleDollarSign
              size={16}
              className="mr-2 text-slate-500 transition group-focus-within:text-brand-300"
            />
            <input
              id="price"
              type="number"
              min="0"
              step="0.01"
              value={formData.price}
              onChange={(event) => onChange("price", event.target.value)}
              placeholder="Ej. 1299.99"
              className="w-full bg-transparent px-1 py-3 text-slate-100 outline-none placeholder:text-slate-500"
              required
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full rounded-2xl border border-white/10 bg-slate-100 px-4 py-3.5 font-semibold text-slate-900 transition duration-300 hover:-translate-y-0.5 hover:bg-white focus:outline-none focus:ring-2 focus:ring-slate-400"
        >
          Agregar Producto
        </button>
      </form>
    </section>
  );
}
