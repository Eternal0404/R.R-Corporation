"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function CookiesPage() {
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
          <h1 className="mb-6 text-3xl font-bold text-gray-900">Cookie Policy</h1>
          
          <div className="prose prose-gray max-w-none space-y-6 text-gray-600">
            <p>Last updated: May 24, 2026</p>
            
            <h2 className="text-xl font-semibold text-gray-900">What Are Cookies?</h2>
            <p>Cookies are small text files stored on your device when you visit websites. They help websites remember your preferences and understand how you use the site.</p>
            
            <h2 className="text-xl font-semibold text-gray-900">Types of Cookies We Use</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Essential Cookies:</strong> Required for the website to function. They remember your cart and login status.</li>
              <li><strong>Analytics Cookies:</strong> Help us understand how visitors use our site through tools like Google Analytics.</li>
              <li><strong>Preference Cookies:</strong> Remember your settings and preferences for future visits.</li>
            </ul>
            
            <h2 className="text-xl font-semibold text-gray-900">Managing Cookies</h2>
            <p>You can control cookies through your browser settings. Disabling cookies may affect website functionality. For more information, visit your browser's help section.</p>
            
            <h2 className="text-xl font-semibold text-gray-900">Third-Party Cookies</h2>
            <p>Some cookies are placed by third-party services like Google Maps and Puter.js. These are governed by the respective third-party privacy policies.</p>
            
            <h2 className="text-xl font-semibold text-gray-900">Updates to This Policy</h2>
            <p>We may update this policy periodically. Check this page for the latest information.</p>
            
            <h2 className="text-xl font-semibold text-gray-900">Contact</h2>
            <p>Questions? Email us at info@rrcorporation.com</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}