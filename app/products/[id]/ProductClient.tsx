"use client";

import Image from "next/image";
import { useCart } from "@/app/cart/cartContext";

export default function ProductClient({ product }: any) {

  const { addToCart } = useCart();

  return (
    <main className="max-w-6xl mx-auto px-6 py-20">

      <div className="grid md:grid-cols-2 gap-16">

        {/* 商品画像 */}

        <div className="relative w-full h-[500px] bg-gray-100">

          <Image
            src={product.image_url}
            alt={product.name}
            fill
            className="object-cover"
          />

        </div>

        {/* 商品情報 */}

        <div className="flex flex-col justify-center">

          <h1 className="text-3xl font-semibold mb-4">
            {product.name}
          </h1>

          <p className="text-xl text-gray-600 mb-6">
            ¥{product.price}
          </p>

          <p className="text-gray-500 leading-relaxed mb-10">
            {product.description}
          </p>

          <button
            onClick={() => addToCart(product)}
            className="bg-black text-white px-8 py-4 rounded-full hover:bg-gray-800 w-fit"
          >
            Add to Cart
          </button>

        </div>

      </div>

    </main>
  );
}