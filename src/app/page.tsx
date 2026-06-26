import { getAllProducts, getCategories } from "@/lib/products";
import ProductGrid from "@/components/ProductGrid";

export default function HomePage() {
  const products = getAllProducts();
  const categories = getCategories();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <section className="text-center mb-16">
        <h1 className="text-4xl sm:text-5xl font-bold text-zinc-900 tracking-tight">
          Mugs Personalizados
        </h1>
        <p className="mt-4 text-lg text-zinc-500 max-w-xl mx-auto">
          Elige tu estilo, color y texto. Cada mug es único, como tú.
        </p>
      </section>

      <section>
        <div className="flex items-center gap-4 mb-8 overflow-x-auto pb-2">
          {categories.map((cat) => (
            <a
              key={cat}
              href={`#${cat}`}
              className="shrink-0 px-4 py-2 rounded-full border border-zinc-200 text-sm font-medium text-zinc-600 hover:bg-zinc-100 hover:border-zinc-300 transition-colors capitalize"
            >
              {cat === "clasicos"
                ? "Clásicos"
                : cat === "viajeros"
                  ? "Viajeros"
                  : cat === "especiales"
                    ? "Especiales"
                    : cat === "artesanales"
                      ? "Artesanales"
                      : cat}
            </a>
          ))}
        </div>

        <ProductGrid products={products} />
      </section>
    </div>
  );
}
