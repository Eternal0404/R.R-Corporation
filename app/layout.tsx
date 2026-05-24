import type { Metadata } from "next";
import { Inter } from "next/font/google";
import dynamic from "next/dynamic";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Toaster } from "@/components/ui/toaster";
import { CartProvider } from "@/lib/cart-context";
import { CartDrawer } from "@/components/products/CartDrawer";
import { AuthProvider } from "@/lib/supabase-auth";
import Script from "next/script";

const ChatBot = dynamic(() => import("@/components/ai/ChatBot"), { ssr: false });

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "R.R Corporation | Trusted Chemical & Food Additive Distributor",
  description:
    "R.R Corporation is a trusted B2B distributor of high-quality food-grade chemicals including Xanthan Gum by Fufeng and Cantaxanthin. Serving food manufacturers, pharmaceutical companies, and industrial buyers across Bangladesh.",
  keywords: [
    "Xanthan Gum",
    "Fufeng",
    "Cantaxanthin",
    "food additives",
    "chemical distributor",
    "B2B",
    "MD Belal Hossain",
    "R.R Corporation Bangladesh",
  ],
  openGraph: {
    title: "R.R Corporation | Trusted Chemical Distributor",
    description: "Premium food-grade chemicals for industrial applications. CEO: MD Belal Hossain",
    type: "website",
    siteName: "R.R Corporation",
  },
  creator: {
    name: "MD Belal Hossain",
    role: "CEO",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Script
          src="https://js.puter.com/v2/"
          strategy="beforeInteractive"
        />
        <Script id="puter-quiet">{`puter.quiet = true;`}</Script>
        <CartProvider>
          <AuthProvider>
            <div className="min-h-screen flex flex-col">
              <Navbar />
              <main className="flex-1">{children}</main>
              <Footer />
            </div>
            <CartDrawer />
          </AuthProvider>
        </CartProvider>
        <ChatBot />
        <Toaster />
      </body>
    </html>
  );
}