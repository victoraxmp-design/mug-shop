"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import type { Product } from "@/lib/types";
import { useCart } from "@/context/CartContext";

interface Props {
  product: Product;
}

export default function MugCustomizer({ product }: Props) {
  const { addItem } = useCart();

  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [customText, setCustomText] = useState("");
  const [added, setAdded] = useState(false);

  const price =
    product.basePrice +
    (selectedSize?.priceModifier ?? 0);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    addItem(product, {
      text: customText,
      colorHex: selectedColor.hex,
      colorName: selectedColor.name,
      sizeName: selectedSize.name,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="aspect-square relative bg-zinc-50 rounded-xl overflow-hidden border border-zinc-200">
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
        {customText && (
          <div
            className="absolute inset-0 flex items-center justify-center"
            style={{ fontFamily: "Georgia, serif" }}
          >
            <span
              className="text-2xl font-bold px-4 py-2 rounded-lg text-center max-w-[80%] leading-tight"
              style={{
                color:
                  selectedColor.hex === "#FFFFFF" ||
                  selectedColor.hex === "#FEF3C7" ||
                  selectedColor.hex === "#E5E7EB"
                    ? "#1a1a1a"
                    : "#ffffff",
                backgroundColor: `${selectedColor.hex}CC`,
                textShadow:
                  selectedColor.hex === "#FFFFFF" ||
                  selectedColor.hex === "#FEF3C7" ||
                  selectedColor.hex === "#E5E7EB"
                    ? "0 1px 2px rgba(0,0,0,0.1)"
                    : "0 1px 2px rgba(0,0,0,0.3)",
              }}
            >
              {customText}
            </span>
          </div>
        )}
      </div>

      <div>
        <label className="text-sm font-medium text-zinc-700 block mb-2">
          Color
        </label>
        <div className="flex flex-wrap gap-2">
          {product.colors.map((color) => (
            <button
              key={color.hex}
              type="button"
              onClick={() => setSelectedColor(color)}
              className={`w-10 h-10 rounded-full border-2 transition-all ${
                selectedColor.hex === color.hex
                  ? "border-zinc-900 scale-110"
                  : "border-zinc-300 hover:border-zinc-400"
              }`}
              style={{ backgroundColor: color.hex }}
              title={color.name}
            />
          ))}
        </div>
        <p className="text-xs text-zinc-500 mt-1">{selectedColor.name}</p>
      </div>

      <div>
        <label className="text-sm font-medium text-zinc-700 block mb-2">
          Tamaño
        </label>
        <div className="grid grid-cols-3 gap-2">
          {product.sizes.map((size) => (
            <button
              key={size.name}
              type="button"
              onClick={() => setSelectedSize(size)}
              className={`px-4 py-3 rounded-lg border-2 text-sm font-medium transition-all ${
                selectedSize.name === size.name
                  ? "border-zinc-900 bg-zinc-50 text-zinc-900"
                  : "border-zinc-200 text-zinc-600 hover:border-zinc-300"
              }`}
            >
              <span className="block">{size.name}</span>
              <span className="block text-xs text-zinc-400 mt-0.5">
                {size.ml}ml
              </span>
            </button>
          ))}
        </div>
      </div>

      <div>
        <label
          htmlFor="custom-text"
          className="text-sm font-medium text-zinc-700 block mb-2"
        >
          Texto personalizado
        </label>
        <input
          id="custom-text"
          type="text"
          value={customText}
          onChange={(e) => setCustomText(e.target.value)}
          placeholder="Ej: Juan, Team Coffee, Mi Marca..."
          maxLength={30}
          className="w-full px-4 py-3 rounded-lg border border-zinc-300 text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900 focus:border-transparent"
        />
        <p className="text-xs text-zinc-400 mt-1">
          {customText.length}/30 caracteres
        </p>
      </div>

      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-zinc-500">Total</p>
          <p className="text-2xl font-bold text-zinc-900">
            ${price.toFixed(2)}
          </p>
        </div>
        <button
          type="submit"
          className={`px-8 py-3 rounded-xl font-semibold text-sm transition-all ${
            added
              ? "bg-green-600 text-white"
              : "bg-zinc-900 text-white hover:bg-zinc-800 active:scale-95"
          }`}
        >
          {added ? "✓ Agregado" : "Agregar al carrito"}
        </button>
      </div>
    </form>
  );
}
