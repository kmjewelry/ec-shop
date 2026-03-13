import "./globals.css";
import Header from "./components/Header";
import { CartProvider } from "./cart/cartContext";

export const metadata = {
  title: "Jewelry Store",
  description: "Online Jewelry Shop",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body className="bg-white text-gray-900">

        <CartProvider>

          <Header />

          <main>
            {children}
          </main>

        </CartProvider>

      </body>
    </html>
  );
}