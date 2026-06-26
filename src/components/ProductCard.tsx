import Link from "next/link";
import Image from "next/image";
import type { Product } from "@/lib/types";

interface Props {
  product: Product;
}

export default function ProductCard({ product }: Props) {
  const minPrice = product.basePrice;
  const maxPrice =
    product.basePrice +
    Math.max(...product.sizes.map((s) => s.priceModifier));

  return (
    <Link
      href={`/productos/${product.slug}`}
      className="group bg-white rounded-xl border border-zinc-200 overflow-hidden hover:shadow-lg hover:border-zinc-300 transition-all duration-200"
    >
      <div className="aspect-square relative bg-zinc-50 overflow-hidden">
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-zinc-900 group-hover:text-zinc-600 transition-colors">
          {product.name}
        </h3>
        <p className="text-sm text-zinc-500 mt-1 line-clamp-2">
          {product.description}
        </p>
        <p className="text-sm font-medium text-zinc-900 mt-2">
          {minPrice === maxPrice
            ? `$${minPrice.toFixed(2)}`
            : `$${minPrice.toFixed(2)} - $${maxPrice.toFixed(2)}`}
        </p>
      </div>
    </Link>
  );
}
