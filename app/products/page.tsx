import Link from "next/link";
import { supabase } from "@/lib/supabase";
import Image from "next/image";

export default async function ProductsPage() {

  const { data: products } = await supabase
    .from("products")
    .select("*");

  return (
    <main className="max-w-6xl mx-auto px-6 py-16">

      <h1 className="text-3xl font-semibold mb-12 text-center">
        Collection
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">

        {products?.map((product) => (

          <Link key={product.id} href={`/products/${product.id}`}>

            <div className="group cursor-pointer">

              {/* 商品画像 */}

              <div className="relative w-full h-[320px] bg-gray-100 overflow-hidden">

                <Image
                  src={product.image_url}
                  alt={product.name}
                  fill
                  className="object-cover group-hover:scale-105 transition"
                />

              </div>

              {/* 商品情報 */}

              <div className="mt-4 text-center">

                <h2 className="text-lg font-medium">
                  {product.name}
                </h2>

                <p className="text-gray-500 mt-1">
                  ¥{product.price}
                </p>

              </div>

            </div>

          </Link>

        ))}

      </div>

    </main>
  );
}