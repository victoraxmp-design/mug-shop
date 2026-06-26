"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const { items, removeItem, updateQuantity, totalPrice, clearCart } =
    useCart();

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-16 w-16 mx-auto text-zinc-300"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z"
          />
        </svg>
        <h1 className="text-2xl font-bold text-zinc-900 mt-6">
          Tu carrito está vacío
        </h1>
        <p className="text-zinc-500 mt-2">
          Agrega algunos mugs personalizados desde nuestro catálogo.
        </p>
        <Link
          href="/"
          className="inline-block mt-6 px-6 py-3 bg-zinc-900 text-white rounded-xl font-medium text-sm hover:bg-zinc-800 transition-colors"
        >
          Ver catálogo
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold text-zinc-900">
          Tu carrito ({items.length} {items.length === 1 ? "producto" : "productos"})
        </h1>
        <button
          onClick={clearCart}
          className="text-sm text-zinc-500 hover:text-red-600 transition-colors"
        >
          Vaciar carrito
        </button>
      </div>

      <div className="space-y-4">
        {items.map((item) => {
          const size = item.product.sizes.find(
            (s) => s.name === item.customization.sizeName
          );
          const itemPrice =
            item.product.basePrice + (size?.priceModifier ?? 0);

          return (
            <div
              key={item.cartId}
              className="flex gap-4 bg-white rounded-xl border border-zinc-200 p-4"
            >
              <div className="w-24 h-24 relative bg-zinc-50 rounded-lg overflow-hidden shrink-0">
                <Image
                  src={item.product.images[0]}
                  alt={item.product.name}
                  fill
                  className="object-cover"
                  sizes="96px"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-zinc-900">
                  {item.product.name}
                </h3>
                <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1 text-sm text-zinc-500">
                  <span>Color: {item.customization.colorName}</span>
                  <span>Tamaño: {item.customization.sizeName}</span>
                  {item.customization.text && (
                    <span>Texto: &ldquo;{item.customization.text}&rdquo;</span>
                  )}
                </div>
                <div className="flex items-center justify-between mt-3">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() =>
                        updateQuantity(item.cartId, item.quantity - 1)
                      }
                      className="w-8 h-8 rounded-lg border border-zinc-300 flex items-center justify-center text-zinc-600 hover:bg-zinc-50 transition-colors text-sm"
                    >
                      −
                    </button>
                    <span className="text-sm font-medium w-8 text-center">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() =>
                        updateQuantity(item.cartId, item.quantity + 1)
                      }
                      className="w-8 h-8 rounded-lg border border-zinc-300 flex items-center justify-center text-zinc-600 hover:bg-zinc-50 transition-colors text-sm"
                    >
                      +
                    </button>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-semibold text-zinc-900">
                      ${(itemPrice * item.quantity).toFixed(2)}
                    </span>
                    <button
                      onClick={() => removeItem(item.cartId)}
                      className="text-zinc-400 hover:text-red-500 transition-colors"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={1.5}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-8 bg-white rounded-xl border border-zinc-200 p-6">
        <div className="flex items-center justify-between">
          <span className="text-lg font-semibold text-zinc-900">Total</span>
          <span className="text-2xl font-bold text-zinc-900">
            ${totalPrice.toFixed(2)}
          </span>
        </div>
        <button className="w-full mt-4 px-6 py-3 bg-zinc-900 text-white rounded-xl font-semibold text-sm hover:bg-zinc-800 transition-colors active:scale-[0.99]">
          Proceder al pago
        </button>
        <p className="text-xs text-zinc-400 text-center mt-2">
          Simulación — tienda en desarrollo
        </p>
      </div>
    </div>
  );
}
