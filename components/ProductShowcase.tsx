import { Boxes, PackageSearch } from "lucide-react";
import { Product } from "@/types/product";

type ProductShowcaseProps = {
  products: Product[];
};

const currencyFormatter = new Intl.NumberFormat("es-MX", {
  style: "currency",
  currency: "MXN",
  maximumFractionDigits: 2,
});

export function ProductShowcase({ products }: ProductShowcaseProps) {
  return (
    <section className="rounded-3xl border border-white/10 bg-surface-800/80 p-8 shadow-card">
      <div className="mb-7 flex items-center gap-3">
        <div className="rounded-2xl bg-white/5 p-2 text-brand-300">
          <Boxes size={20} />
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.14em] text-slate-500">Catálogo</p>
          <h2 className="text-2xl font-semibold tracking-tight text-slate-100">Vitrina de Productos</h2>
        </div>
      </div>

      {products.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-white/15 bg-surface-900/70 px-4 py-14 text-center">
          <div className="mx-auto mb-4 w-fit rounded-full bg-white/5 p-3 text-brand-300">
            <PackageSearch size={28} />
          </div>
          <p className="text-lg font-semibold text-slate-100">Tu catálogo está vacío</p>
          <p className="mt-2 text-sm text-slate-400">
            Agrega tu primer producto para comenzar a construir una vitrina atractiva.
          </p>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2">
          {products.map((product, index) => (
            <article
              key={product.id}
              className="animate-fade-up rounded-2xl border border-white/10 bg-surface-900/75 p-5 shadow-card transition duration-300 hover:-translate-y-1 hover:border-white/20"
              style={{ animationDelay: `${Math.min(index * 90, 450)}ms` }}
            >
              <h3 className="text-lg font-semibold text-slate-100">{product.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{product.detail}</p>
              <p className="mt-4 text-base font-semibold text-brand-300">
                {currencyFormatter.format(product.price)}
              </p>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
