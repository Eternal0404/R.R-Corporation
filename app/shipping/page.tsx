"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Truck, Globe, Clock, Package } from "lucide-react";

export default function ShippingPage() {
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
              <Truck className="h-8 w-8 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Shipping & Delivery</h1>
              <p className="text-gray-500">Information about our shipping policies and procedures.</p>
            </div>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Globe className="mt-1 h-5 w-5 text-primary" />
                <div>
                  <h3 className="font-semibold text-gray-900">Global Shipping</h3>
                  <p className="text-sm text-gray-600">We ship to customers worldwide. Export documentation provided for international orders.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <Clock className="mt-1 h-5 w-5 text-primary" />
                <div>
                  <h3 className="font-semibold text-gray-900">Processing Time</h3>
                  <p className="text-sm text-gray-600">Orders are typically processed within 2-3 business days. Custom orders may require additional time.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <Package className="mt-1 h-5 w-5 text-primary" />
                <div>
                  <h3 className="font-semibold text-gray-900">Packaging</h3>
                  <p className="text-sm text-gray-600">All products are packaged according to international shipping standards for hazardous/non-hazardous materials.</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="rounded-xl bg-gray-50 p-4">
                <h3 className="mb-2 font-semibold text-gray-900">Shipping Methods</h3>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Standard Freight (5-10 business days)</li>
                  <li>• Express Air (2-5 business days)</li>
                  <li>• Sea Freight (15-30 business days)</li>
                  <li>• Door-to-Door Delivery</li>
                </ul>
              </div>

              <div className="rounded-xl bg-gray-50 p-4">
                <h3 className="mb-2 font-semibold text-gray-900">Shipping Costs</h3>
                <p className="text-sm text-gray-600">Shipping costs are calculated based on weight, volume, and destination. Contact us for a detailed quote.</p>
              </div>
            </div>
          </div>

          <div className="mt-8 border-t pt-8">
            <h2 className="mb-4 text-xl font-semibold text-gray-900">Track Your Order</h2>
            <p className="mb-4 text-gray-600">Once your order ships, you will receive a tracking number via email. Use this number to monitor your shipment status.</p>
            <p className="text-sm text-gray-500">For shipping inquiries, contact us at info@rrcorporation.com or +880 1711699978.</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}