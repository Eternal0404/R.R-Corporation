"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  Package,
  MapPin,
  Clock,
  CheckCircle,
  ArrowLeft,
  FileText,
  Minus,
  Plus,
  ShoppingCart,
  ShoppingBag,
} from "lucide-react";
import { supabase } from "@/lib/supabase";
import type { Product } from "@/types";
import {
  getStockStatus,
  getStockStatusLabel,
  getStockStatusColor,
  formatCurrency,
} from "@/lib/utils";
import { InquiryForm } from "@/components/products/InquiryForm";
import { useCart } from "@/lib/cart-context";
import { useToast } from "@/components/ui/use-toast";

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug as string;
  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"overview" | "specs" | "applications" | "certifications">("overview");
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();
  const { toast } = useToast();

  useEffect(() => {
    async function fetchProduct() {
      try {
        const { data, error } = await supabase
          .from("products")
          .select("*, category:categories(name)")
          .eq("slug", slug)
          .single();

        if (error) throw error;
        setProduct(data);

        if (data?.category_id) {
          const { data: related } = await supabase
            .from("products")
            .select("*, category:categories(name)")
            .eq("category_id", data.category_id)
            .neq("id", data.id)
            .eq("is_active", true)
            .limit(4);

          setRelatedProducts(related || []);
        }
      } catch (error) {
        console.error("Error fetching product:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchProduct();
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="skeleton aspect-square rounded-xl" />
            <div className="space-y-4">
              <div className="skeleton h-10 w-1/2 rounded" />
              <div className="skeleton h-6 w-1/3 rounded" />
              <div className="skeleton h-32 w-full rounded" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="rounded-xl bg-white p-12 text-center shadow-lg">
            <Package className="mx-auto mb-4 h-12 w-12 text-gray-400" />
            <h2 className="mb-2 text-xl font-semibold text-gray-900">
              Product not found
            </h2>
            <p className="mb-4 text-gray-600">
              The product you're looking for doesn't exist.
            </p>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-white"
            >
              <ArrowLeft className="h-4 w-4" /> Back to Products
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const stockStatus = getStockStatus(
    product.stock_quantity,
    product.low_stock_threshold
  );

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {/* Breadcrumb */}
        <nav className="mb-6 flex items-center gap-2 text-sm text-gray-500">
          <Link href="/" className="hover:text-primary">
            Home
          </Link>
          <span>/</span>
          <Link href="/products" className="hover:text-primary">
            Products
          </Link>
          <span>/</span>
          <span className="text-gray-900">{product.name}</span>
        </nav>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="rounded-xl bg-white p-6 shadow-lg lg:p-8"
            >
              <div className="grid gap-8 lg:grid-cols-2">
                {/* Product Image */}
                <div className="relative">
                  <img
                    src={
                      product.image_url ||
                      "https://picsum.photos/seed/product/800/600"
                    }
                    alt={product.name}
                    className="aspect-square w-full rounded-xl object-cover"
                  />
                  {product.is_featured && (
                    <span className="absolute left-4 top-4 rounded-full bg-accent px-3 py-1.5 text-sm font-medium text-accent-foreground">
                      Featured Product
                    </span>
                  )}
                </div>

                {/* Product Info */}
                <div className="space-y-6">
                  <div>
                    <div className="mb-2 flex items-center gap-2">
                      <span className="rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                        {product.brand}
                      </span>
                      <span
                        className={`rounded-full px-3 py-1 text-sm font-medium ${getStockStatusColor(
                          stockStatus
                        )}`}
                      >
                        {getStockStatusLabel(stockStatus)}
                      </span>
                    </div>
                    <h1 className="text-3xl font-bold text-gray-900">
                      {product.name}
                    </h1>
                    <p className="mt-2 text-sm text-gray-500">
                      SKU: {product.sku || "N/A"} • Pack Size:{" "}
                      {product.pack_size} • Unit: {product.unit}
                    </p>
                  </div>

                  <p className="text-lg text-gray-700">
                    {product.short_description}
                  </p>

                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-green-500" />
                      <span className="text-sm">
                        Min. Order Qty: {product.min_order_qty} {product.unit}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Package className="h-5 w-5 text-blue-500" />
                      <span className="text-sm">
                        Available Stock: {product.stock_quantity} {product.unit}s
                      </span>
                    </div>
{product.price && (
                      <div className="flex items-center gap-2">
                        <span className="text-lg font-semibold text-primary">
                          {formatCurrency(product.price)} per {product.unit}
                        </span>
                      </div>
                    )}

                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-gray-700">Qty:</span>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => setQuantity(Math.max(1, quantity - 1))}
                            className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 text-gray-600 transition-all hover:bg-gray-50 hover:border-primary hover:text-primary"
                          >
                            <Minus className="h-4 w-4" />
                          </button>
                          <span className="w-12 text-center text-base font-medium">
                            {quantity}
                          </span>
                          <button
                            onClick={() => setQuantity(quantity + 1)}
                            className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 text-gray-600 transition-all hover:bg-gray-50 hover:border-primary hover:text-primary"
                          >
                            <Plus className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col gap-3 sm:flex-row">
                      <button
                        onClick={() => {
                          addToCart(product, quantity);
                          toast({
                            title: "Added to Cart",
                            description: `${product.name} x${quantity} added to your cart`,
                            variant: "success",
                          });
                        }}
                        className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-primary py-3 text-base font-semibold text-white shadow transition-all hover:bg-primary/90"
                      >
                        <ShoppingCart className="h-5 w-5" />
                        Add to Cart
                      </button>
                      <button
                        onClick={() => {
                          addToCart(product, quantity);
                          router.push("/checkout");
                        }}
                        className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-accent to-amber-500 py-3 text-base font-semibold text-accent-foreground shadow transition-all hover:scale-[1.02] hover:shadow-lg"
                      >
                        <ShoppingBag className="h-5 w-5" />
                        Buy Now
                      </button>
                    </div>

                    <Link
                      href={`/inquiry?product=${product.id}`}
                      className="block w-full rounded-lg border border-accent py-3 text-center text-base font-semibold text-accent-foreground transition-all hover:bg-accent/10"
                    >
                      Request Quote for This Product
                    </Link>
                </div>
              </div>

              {/* Tabs */}
              <div className="mt-8 border-t pt-8">
                <div className="mb-6 flex gap-4 border-b">
                  {["overview", "specs", "applications", "certifications"].map(
                    (tab) => (
                      <button
                        key={tab}
                        onClick={() =>
                          setActiveTab(
                            tab as "overview" | "specs" | "applications" | "certifications"
                          )
                        }
                        className={`relative pb-4 text-sm font-medium capitalize transition-colors ${
                          activeTab === tab
                            ? "border-b-2 border-primary text-primary"
                            : "text-gray-500 hover:text-gray-700"
                        }`}
                      >
                        {tab}
                      </button>
                    )
                  )}
                </div>

                {activeTab === "overview" && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="prose max-w-none"
                  >
                    <p className="text-gray-700">{product.full_description}</p>
                  </motion.div>
                )}

                {activeTab === "specs" && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <table className="w-full">
                      <tbody>
                        {Object.entries(product.specifications || {}).map(
                          ([key, value]) => (
                            <tr key={key} className="border-b">
                              <td className="py-3 pr-4 font-medium text-gray-700">
                                {key}
                              </td>
                              <td className="py-3 text-gray-600">{value}</td>
                            </tr>
                          )
                        )}
                      </tbody>
                    </table>
                  </motion.div>
                )}

                {activeTab === "applications" && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <ul className="space-y-2">
                      {(product.applications || []).map((app) => (
                        <li key={app} className="flex items-center gap-2">
                          <CheckCircle className="h-5 w-5 text-green-500" />
                          <span className="text-gray-700">{app}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}

                {activeTab === "certifications" && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <ul className="space-y-2">
                      {(product.certifications || []).map((cert) => (
                        <li key={cert} className="flex items-center gap-2">
                          <CheckCircle className="h-5 w-5 text-primary" />
                          <span className="text-gray-700">{cert}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </div>
            </motion.div>

            {/* Related Products */}
            {relatedProducts.length > 0 && (
              <div className="mt-8">
                <h2 className="mb-6 text-2xl font-bold text-gray-900">
                  Related Products
                </h2>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {relatedProducts.map((relProduct) => (
                    <Link
                      key={relProduct.id}
                      href={`/products/${relProduct.slug}`}
                      className="group rounded-xl bg-white p-4 shadow-lg transition-all hover:-translate-y-1 hover:shadow-xl"
                    >
                      <img
                        src={
                          relProduct.image_url ||
                          "https://picsum.photos/seed/prod/400/300"
                        }
                        alt={relProduct.name}
                        className="mb-4 aspect-square w-full rounded-lg object-cover"
                      />
                      <h3 className="font-semibold text-gray-900 group-hover:text-primary">
                        {relProduct.name}
                      </h3>
                      <p className="text-sm text-gray-500">
                        {relProduct.pack_size}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar - Inquiry Form */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <InquiryForm productId={product.id} productName={product.name} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}