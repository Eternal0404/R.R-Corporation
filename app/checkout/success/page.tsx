"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import Link from "next/link";
import { CheckCircle, ArrowRight, Package } from "lucide-react";

function OrderContent() {
  const searchParams = useSearchParams();
  const orderNumber = searchParams.get("order") || "Unknown";

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="mx-auto max-w-2xl px-4 py-16 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="rounded-2xl bg-white p-8 text-center shadow-xl"
        >
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
            <CheckCircle className="h-10 w-10 text-green-600" />
          </div>

          <h1 className="mb-2 text-3xl font-bold text-gray-900">Order Placed Successfully!</h1>
          <p className="mb-6 text-gray-500">
            Thank you for your order. We will process it shortly.
          </p>

          <div className="mb-8 rounded-xl bg-gray-50 p-4">
            <p className="text-sm text-gray-500">Order Number</p>
            <p className="text-2xl font-bold text-primary">{orderNumber}</p>
          </div>

          <div className="space-y-3">
            <Link
              href="/products"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3 font-semibold text-white hover:bg-primary/90"
            >
              Continue Shopping
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              href="/"
              className="flex w-full items-center justify-center gap-2 rounded-xl border py-3 font-medium hover:bg-gray-50"
            >
              Back to Home
            </Link>
          </div>
        </motion.div>

        <div className="mt-8 rounded-xl bg-white p-6 shadow-lg">
          <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-gray-900">
            <Package className="h-5 w-5 text-primary" />
            What happens next?
          </h3>
          <ul className="space-y-3 text-sm text-gray-600">
            <li className="flex items-start gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">1</span>
              <span>Our team will review your order within 24 hours</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">2</span>
              <span>We will send you a quote via email</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">3</span>
              <span>Once approved, we will arrange shipping</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">4</span>
              <span>You will receive tracking details once shipped</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default function CheckoutSuccessPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-gray-50 pt-20" />}>
      <OrderContent />
    </Suspense>
  );
}