import Link from "next/link";
import Image from "next/image";

export default function Header() {
  return (
    <header
      className="w-full text-white shadow-sm"
      style={{ backgroundColor: "#0B1F3A" }}
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between px-8 py-4">

        <Link href="/" className="flex items-center">
          <Image
            src="/logo.png"
            alt="Logo"
            width={140}
            height={40}
            priority
          />
        </Link>

        <nav className="flex gap-10 text-sm tracking-wide">

          <Link href="/products" className="hover:text-gray-300">
            Products
          </Link>

          <Link href="/cart" className="hover:text-gray-300">
            Cart
          </Link>

        </nav>

      </div>
    </header>
  );
}