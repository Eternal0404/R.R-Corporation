"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Home, ArrowLeft, Search } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center"
      >
        <div className="mb-8 text-8xl font-bold text-primary/20">404</div>
        <h1 className="mb-4 text-3xl font-bold text-gray-900">
          Page Not Found
        </h1>
        <p className="mx-auto mb-8 max-w-md text-gray-600">
          Sorry, we couldn't find the page you're looking for. It might have
          been moved or deleted.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-semibold text-white shadow transition-all hover:bg-primary/90"
          >
            <Home className="h-5 w-5" /> Go Home
          </Link>
          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-6 py-3 font-semibold text-gray-700 shadow transition-all hover:bg-gray-50"
          >
            <ArrowLeft className="h-5 w-5" /> Go Back
          </button>
        </div>
      </motion.div>
    </div>
  );
}