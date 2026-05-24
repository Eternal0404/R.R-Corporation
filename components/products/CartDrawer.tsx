"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { X, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import Link from "next/link";
import { useCart } from "@/lib/cart-context";
import { formatCurrency, cn } from "@/lib/utils";

export function CartDrawer() {
  const { items, isOpen, setIsOpen, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-white/95 backdrop-blur-xl shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-gray-200/50 bg-white/80 px-6 py-4 backdrop-blur-md">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                  <ShoppingBag className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-gray-900">Your Cart</h2>
                  <p className="text-sm text-gray-500">{items.length} item{items.length !== 1 ? "s" : ""}</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="rounded-full p-2 text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gray-100">
                    <ShoppingBag className="h-8 w-8 text-gray-400" />
                  </div>
                  <h3 className="mb-2 text-lg font-medium text-gray-900">Your cart is empty</h3>
                  <p className="mb-6 text-sm text-gray-500">
                    Add some products to get started
                  </p>
                  <Link
                    href="/products"
                    onClick={() => setIsOpen(false)}
                    className="rounded-lg bg-primary px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-primary/90"
                  >
                    Browse Products
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {items.map((item) => (
                    <motion.div
                      key={item.product.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: -100 }}
                      className="flex gap-4 rounded-xl border border-gray-200/50 bg-white/80 p-4 backdrop-blur-sm transition-all hover:shadow-md"
                    >
                      <Image
                        src={item.product.image_url || "https://picsum.photos/seed/cart/200/200"}
                        alt={item.product.name}
                        width={80}
                        height={80}
                        className="h-20 w-20 flex-shrink-0 rounded-lg object-cover"
                      />
                      <div className="flex flex-1 flex-col">
                        <h3 className="font-medium text-gray-900 line-clamp-2">
                          {item.product.name}
                        </h3>
                        <p className="text-sm text-gray-500">
                          {item.product.pack_size} • {item.product.unit}
                        </p>
                        <div className="mt-auto flex items-end justify-between pt-2">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                              className="flex h-8 w-8 items-center justify-center rounded-full border border-gray-200 text-gray-600 transition-all hover:bg-gray-50 hover:border-primary hover:text-primary"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="w-8 text-center text-sm font-medium">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                              className="flex h-8 w-8 items-center justify-center rounded-full border border-gray-200 text-gray-600 transition-all hover:bg-gray-50 hover:border-primary hover:text-primary"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                            <button
                              onClick={() => removeFromCart(item.product.id)}
                              className="ml-2 flex h-8 w-8 items-center justify-center rounded-full text-red-500 transition-all hover:bg-red-50"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                          <span className="font-semibold text-primary">
                            {formatCurrency((item.product.price || 0) * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-gray-200/50 bg-white/80 px-6 py-4 backdrop-blur-md">
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="text-xl font-bold text-gray-900">
                    {formatCurrency(cartTotal)}
                  </span>
                </div>
                <div className="space-y-3">
                  <Link
                    href="/checkout"
                    onClick={() => setIsOpen(false)}
                    className="block w-full rounded-xl bg-gradient-to-r from-primary to-secondary py-3.5 text-center text-base font-semibold text-white shadow-lg shadow-primary/30 transition-all hover:shadow-xl hover:shadow-primary/40 hover:scale-[1.02]"
                  >
                    Proceed to Checkout
                  </Link>
                  <button
                    onClick={clearCart}
                    className="block w-full rounded-xl border border-gray-200 py-2.5 text-center text-sm font-medium text-gray-600 transition-all hover:bg-gray-50"
                  >
                    Clear Cart
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}