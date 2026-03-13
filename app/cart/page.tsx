"use client";

import Image from "next/image";
import { useCart } from "./cartContext";

export default function CartPage() {

  const { cart } = useCart();

  const total = cart.reduce((sum: number, item: any) => {
    return sum + item.price;
  }, 0);

  return (
    <main className="max-w-5xl mx-auto px-6 py-20">

      <h1 className="text-3xl font-semibold mb-12">
        Shopping Cart
      </h1>

      {cart.length === 0 && (
        <p className="text-gray-500">カートは空です</p>
      )}

      <div className="space-y-10">

        {cart.map((item: any, index: number) => (

          <div
            key={index}
            className="flex items-center gap-6 border-b pb-8"
          >

            <div className="relative w-[120px] h-[120px] bg-gray-100">

              <Image
                src={item.image_url}
                alt={item.name}
                fill
                className="object-cover"
              />

            </div>

            <div className="flex-1">

              <h2 className="text-lg font-medium">
                {item.name}
              </h2>

              <p className="text-gray-500 mt-2">
                ¥{item.price}
              </p>

            </div>

          </div>

        ))}

      </div>

      {cart.length > 0 && (

        <div className="mt-16 text-right">

          <p className="text-xl mb-6">
            Total ¥{total}
          </p>

          <button className="bg-black text-white px-8 py-4 rounded-full hover:bg-gray-800">
            Checkout
          </button>

        </div>

      )}

    </main>
  );
}