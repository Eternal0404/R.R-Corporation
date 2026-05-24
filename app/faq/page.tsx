"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, HelpCircle } from "lucide-react";

const faqs = [
  {
    question: "What products do you offer?",
    answer: "We distribute a wide range of food-grade chemicals including Xanthan Gum, Cantaxanthin, and other specialty ingredients for food, pharmaceutical, and industrial applications."
  },
  {
    question: "How can I place an order?",
    answer: "Browse our products, add items to your cart, and proceed to checkout. For bulk orders or custom requirements, use our inquiry form or contact us directly."
  },
  {
    question: "What are your payment terms?",
    answer: "We offer various payment methods including bank transfer, letter of credit, and credit terms for established customers. Contact us for specific payment arrangements."
  },
  {
    question: "Do you provide samples?",
    answer: "Yes, we can provide samples for most products. Contact our sales team to request samples for your evaluation."
  },
  {
    question: "What is your minimum order quantity?",
    answer: "Minimum order quantities vary by product. Check individual product pages for specific MOQ details, or contact us for bulk pricing."
  },
  {
    question: "How long does delivery take?",
    answer: "Delivery times depend on product availability and your location. Standard orders are typically fulfilled within 5-7 business days. Contact us for estimated delivery times."
  },
  {
    question: "Do you ship internationally?",
    answer: "Yes, we ship to multiple countries worldwide. Shipping costs and times vary by destination. Contact us for specific shipping information."
  },
  {
    question: "Are your products certified?",
    answer: "Our products come with relevant certifications including ISO, Halal, Kosher, and FDA compliance. Check individual product pages for specific certifications."
  }
];

export default function FAQPage() {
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
          <div className="mb-8 flex items-center gap-4">
            <div className="rounded-full bg-primary/10 p-3">
              <HelpCircle className="h-8 w-8 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Frequently Asked Questions</h1>
              <p className="text-gray-500">Find answers to common questions about our products and services.</p>
            </div>
          </div>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="border-b border-gray-100 pb-6 last:border-0">
                <h3 className="mb-2 text-lg font-semibold text-gray-900">{faq.question}</h3>
                <p className="text-gray-600">{faq.answer}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-xl bg-primary/5 p-6">
            <h3 className="mb-2 font-semibold text-gray-900">Still have questions?</h3>
            <p className="mb-4 text-gray-600">Can not find the answer you are looking for? Our team is here to help.</p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 font-semibold text-white hover:bg-primary/90"
            >
              Contact Us
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}