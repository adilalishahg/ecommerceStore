import type { Metadata } from "next";
import { Open_Sans, Poppins } from "next/font/google";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { CartProvider } from "@/components/providers/cart-provider";
import "./globals.css";

const bodyFont = Open_Sans({
  subsets: ["latin"],
  variable: "--font-body"
});

const headingFont = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-heading"
});

export const metadata: Metadata = {
  title: "Furnish | Modern Ecommerce",
  description:
    "Furnish-inspired ecommerce storefront with smooth animations, reusable components and admin panel."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${bodyFont.variable} ${headingFont.variable}`}>
        <CartProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
