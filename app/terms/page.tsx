"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="mx-auto max-w-4xl px-4 py-12 lg:px-8">
        <Link href="/" className="mb-6 inline-flex items-center gap-2 text-gray-500 hover:text-primary">
          <ArrowLeft className="h-4 w-4" /> Back to Home
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl bg-white p-8 shadow-lg"
        >
          <h1 className="mb-6 text-3xl font-bold text-gray-900">Terms of Service</h1>
          
          <div className="prose prose-gray max-w-none space-y-6 text-gray-600">
            <p>Last updated: May 24, 2026</p>
            
            <h2 className="text-xl font-semibold text-gray-900">1. Acceptance of Terms</h2>
            <p>By accessing and using the R.R Corporation website and services, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.</p>
            
            <h2 className="text-xl font-semibold text-gray-900">2. Products and Pricing</h2>
            <p>All products are offered subject to availability. Prices are subject to change without notice. Some products may be quoted on request basis. We reserve the right to limit quantities.</p>
            
            <h2 className="text-xl font-semibold text-gray-900">3. Orders and Payment</h2>
            <p>Orders are confirmed upon receipt of payment or credit approval. We accept various payment methods as specified during checkout. All prices are in INR unless otherwise specified.</p>
            
            <h2 className="text-xl font-semibold text-gray-900">4. Shipping and Delivery</h2>
            <p>Shipping costs are calculated at checkout. Delivery times are estimates and may vary based on location and availability. Risk of loss passes upon delivery.</p>
            
            <h2 className="text-xl font-semibold text-gray-900">5. Returns and Refunds</h2>
            <p>Returns are accepted within 14 days of delivery for unused products in original packaging. Custom orSpecial order items are non-returnable. Contact our support for return authorization.</p>
            
            <h2 className="text-xl font-semibold text-gray-900">6. Liability</h2>
            <p>R.R Corporation shall not be liable for any indirect, incidental, or consequential damages arising from the use of our products or services.</p>
            
            <h2 className="text-xl font-semibold text-gray-900">7. Contact</h2>
            <p>For questions regarding these terms, please contact us at info@rrcorporation.com or call +880 1711699978.</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}