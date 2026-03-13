import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main>

      {/* Hero */}

      <section className="relative w-full h-[520px]">

        <Image
          src="/hero.jpg"
          alt="Jewelry"
          fill
          className="object-cover"
          priority
        />

        <div className="absolute inset-0 flex flex-col items-center justify-center text-white bg-black/30">

          <h1 className="text-5xl font-semibold mb-6">
            Timeless Jewelry
          </h1>

          <Link
            href="/products"
            className="bg-white text-black px-8 py-3 rounded-full hover:bg-gray-200"
          >
            Explore Collection
          </Link>

        </div>

      </section>


      {/* Brand section */}

      <section className="max-w-5xl mx-auto text-center py-24 px-6">

        <h2 className="text-3xl font-semibold mb-6">
          Crafted With Precision
        </h2>

        <p className="text-gray-600 leading-relaxed">
          Discover our carefully designed jewelry pieces created with
          craftsmanship and attention to detail.
        </p>

      </section>


      {/* CTA */}

      <section className="text-center pb-24">

        <Link
          href="/products"
          className="bg-black text-white px-8 py-4 rounded-full hover:bg-gray-800"
        >
          View Products
        </Link>

      </section>

    </main>
  );
}