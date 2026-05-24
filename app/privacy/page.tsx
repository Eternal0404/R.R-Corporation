"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function PrivacyPage() {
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
          <h1 className="mb-6 text-3xl font-bold text-gray-900">Privacy Policy</h1>
          
          <div className="prose prose-gray max-w-none space-y-6 text-gray-600">
            <p>Last updated: May 24, 2026</p>
            
            <h2 className="text-xl font-semibold text-gray-900">1. Information We Collect</h2>
            <p>We collect information you provide directly: name, email, phone, company details, shipping address, and order history. We also collect usage data including page views and browser information.</p>
            
            <h2 className="text-xl font-semibold text-gray-900">2. How We Use Your Information</h2>
            <p>We use your information to process orders, provide customer support, send order updates, improve our services, and communicate about products. We may also use aggregated data for analytics.</p>
            
            <h2 className="text-xl font-semibold text-gray-900">3. Information Sharing</h2>
            <p>We do not sell your personal information. We may share data with service providers who assist in order fulfillment, payment processing, and website hosting. We may also disclose information when required by law.</p>
            
            <h2 className="text-xl font-semibold text-gray-900">4. Data Security</h2>
            <p>We implement appropriate security measures to protect your data. However, no method of transmission over the internet is 100% secure. We cannot guarantee absolute security.</p>
            
            <h2 className="text-xl font-semibold text-gray-900">5. Cookies</h2>
            <p>We use cookies to maintain session state, remember preferences, and analyze site traffic. You may disable cookies in your browser, but some features may not work properly.</p>
            
            <h2 className="text-xl font-semibold text-gray-900">6. Your Rights</h2>
            <p>You have the right to access, correct, or delete your personal data. Contact us at info@rrcorporation.com to exercise these rights.</p>
            
            <h2 className="text-xl font-semibold text-gray-900">7. Contact</h2>
            <p>For privacy-related questions, contact our Data Protection Officer at info@rrcorporation.com or +880 1711699978.</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}