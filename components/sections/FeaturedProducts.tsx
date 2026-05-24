"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Package, Sparkles } from "lucide-react";
import { supabase } from "@/lib/supabase";
import type { Product } from "@/types";
import { getStockStatus, getStockStatusLabel, getStockStatusColor } from "@/lib/utils";

export function FeaturedProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchFeaturedProducts() {
      try {
        const { data, error } = await supabase
          .from("products")
          .select("*, category:categories(name)")
          .eq("is_featured", true)
          .eq("is_active", true)
          .limit(4);

        if (error) throw error;
        setProducts(data || []);
      } catch (error) {
        console.error("Error fetching featured products:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchFeaturedProducts();
  }, []);

  if (loading) {
    return (
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="mb-12 flex items-center justify-between">
            <div className="skeleton h-10 w-64 rounded-xl" />
            <div className="skeleton h-10 w-32 rounded-xl" />
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="rounded-2xl bg-white/80 p-4 shadow-xl backdrop-blur-sm">
                <div className="skeleton mb-4 aspect-square rounded-xl" />
                <div className="skeleton mb-2 h-6 w-3/4 rounded" />
                <div className="skeleton mb-4 h-4 w-1/2 rounded" />
                <div className="skeleton h-12 w-full rounded-xl" />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-24 bg-gradient-to-b from-gray-50/50 to-white">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-12 flex flex-col items-center justify-between gap-4 text-center md:flex-row md:text-left"
        >
          <div>
            <h2 className="mb-3 text-3xl font-bold text-gray-900 lg:text-4xl">
              Featured Products
            </h2>
            <p className="mx-auto max-w-2xl text-gray-600 md:mx-0">
              Discover our range of premium food-grade chemicals trusted by leading
              manufacturers across India.
            </p>
          </div>
          <Link
            href="/products"
            className="group inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/30 transition-all hover:shadow-xl hover:shadow-primary/40 hover:scale-105"
          >
            View All Products
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product, index) => {
            const stockStatus = getStockStatus(
              product.stock_quantity,
              product.low_stock_threshold
            );

            return (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="group h-full rounded-2xl bg-white/80 p-4 shadow-xl backdrop-blur-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
                  {/* Image */}
                  <div className="relative mb-4 aspect-square overflow-hidden rounded-xl bg-gray-100">
                    <Image
                      src={product.image_url || "https://picsum.photos/seed/product/400/300"}
                      alt={product.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    {product.is_featured && (
                      <div className="absolute left-3 top-3 rounded-lg bg-gradient-to-r from-accent to-amber-500 px-3 py-1.5 text-xs font-semibold text-white shadow-lg">
                        <Sparkles className="mr-1 inline h-3 w-3" />
                        Featured
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <span className="rounded-lg bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
                        {product.brand}
                      </span>
                      <span
                        className={`rounded-lg px-2.5 py-1 text-xs font-medium ${getStockStatusColor(
                          stockStatus
                        )}`}
                      >
                        {getStockStatusLabel(stockStatus)}
                      </span>
                    </div>

                    <h3 className="font-semibold text-gray-900 line-clamp-2">
                      {product.name}
                    </h3>

                    <p className="text-sm text-gray-500">
                      {product.pack_size} • {product.unit}
                    </p>

                    <p className="line-clamp-2 text-sm text-gray-600">
                      {product.short_description}
                    </p>

                    <Link
                      href={`/products/${product.slug}`}
                      className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border-2 border-primary/20 px-4 py-2.5 text-sm font-semibold text-primary transition-all hover:border-primary hover:bg-primary hover:text-white"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}