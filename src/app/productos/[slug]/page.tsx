import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getAllProducts, getProductBySlug } from "@/lib/products";
import MugCustomizer from "@/components/MugCustomizer";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllProducts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};
  return {
    title: `${product.name} | MugShop`,
    description: product.description,
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <div className="grid md:grid-cols-2 gap-12">
        <div>
          <MugCustomizer product={product} />
        </div>
        <div className="space-y-6">
          <div>
            <p className="text-sm text-zinc-500 uppercase tracking-wide">
              {product.category}
            </p>
            <h1 className="text-3xl font-bold text-zinc-900 mt-1">
              {product.name}
            </h1>
          </div>
          <p className="text-zinc-600 leading-relaxed">
            {product.description}
          </p>
          <div className="border-t border-zinc-200 pt-6 space-y-3">
            <h3 className="font-semibold text-zinc-900">Detalles</h3>
            <ul className="space-y-2 text-sm text-zinc-600">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-zinc-400" />
                Cerámica de alta calidad
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-zinc-400" />
                Aptos para microondas y lavavajillas
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-zinc-400" />
                Personalización con texto incluida
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-zinc-400" />
                Impresión de alta duración
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
