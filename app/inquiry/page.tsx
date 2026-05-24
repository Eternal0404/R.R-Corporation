"use client";

import { useState, useEffect, Suspense } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSearchParams } from "next/navigation";
import { useToast } from "@/components/ui/use-toast";
import { supabase, generateInquiryNumber } from "@/lib/supabase";
import { Loader2, CheckCircle, ChevronRight, ChevronLeft } from "lucide-react";
import type { Product } from "@/types";

const steps = ["Personal Info", "Product Selection", "Review & Submit"];

function InquiryContent() {
  const { toast } = useToast();
  const searchParams = useSearchParams();
  const preselectedProduct = searchParams.get("product");

  const [currentStep, setCurrentStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company_name: "",
    city: "",
    state: "",
    message: "",
  });
  const [selectedProducts, setSelectedProducts] = useState<
    { product_id: string; quantity: number }[]
  >([]);

  useEffect(() => {
    async function fetchProducts() {
      const { data } = await supabase
        .from("products")
        .select("id, name, pack_size, unit, min_order_qty")
        .eq("is_active", true);
      setProducts((data || []) as Product[]);

      if (preselectedProduct) {
        setSelectedProducts([{ product_id: preselectedProduct, quantity: 1 }]);
      }
    }
    fetchProducts();
  }, [preselectedProduct]);

  const addProduct = () => {
    setSelectedProducts([...selectedProducts, { product_id: "", quantity: 1 }]);
  };

  const removeProduct = (index: number) => {
    setSelectedProducts(selectedProducts.filter((_, i) => i !== index));
  };

  const updateProduct = (
    index: number,
    field: "product_id" | "quantity",
    value: string | number
  ) => {
    const updated = [...selectedProducts];
    updated[index] = { ...updated[index], [field]: value };
    setSelectedProducts(updated);
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const inquiryNumber = await generateInquiryNumber();

      const { data: inquiry, error: inquiryError } = await supabase
        .from("inquiries")
        .insert({
          inquiry_number: inquiryNumber,
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          company_name: formData.company_name,
          city: formData.city,
          state: formData.state,
          message: formData.message,
          status: "pending",
        })
        .select()
        .single();

      if (inquiryError) throw inquiryError;

      for (const item of selectedProducts) {
        if (!item.product_id) continue;
        const product = products.find((p) => p.id === item.product_id);
        await supabase.from("inquiry_items").insert({
          inquiry_id: inquiry.id,
          product_id: item.product_id,
          product_name: product?.name || "Unknown",
          quantity: item.quantity,
        });
      }

      toast({
        title: "Inquiry Submitted!",
        description: `Your inquiry ${inquiryNumber} has been submitted. Our team will contact you shortly.`,
        variant: "success",
      });

      setCurrentStep(0);
      setFormData({ name: "", email: "", phone: "", company_name: "", city: "", state: "", message: "" });
      setSelectedProducts([]);
    } catch (error) {
      console.error("Error submitting inquiry:", error);
      toast({
        title: "Error",
        description: "Failed to submit inquiry. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const canProceed = () => {
    if (currentStep === 0) {
      return formData.name && formData.email;
    }
    if (currentStep === 1) {
      return selectedProducts.length > 0 && selectedProducts.every((p) => p.product_id);
    }
    return true;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="bg-primary py-12">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="mb-4 text-4xl font-bold text-white lg:text-5xl">
              Request a Quote
            </h1>
            <p className="mx-auto max-w-2xl text-lg text-white/80">
              Fill out the form below and our team will get back to you with a
              customized quote.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="mx-auto max-w-3xl px-4 py-12 lg:px-8">
        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={step} className="flex items-center">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-full font-semibold ${
                    index <= currentStep
                      ? "bg-primary text-white"
                      : "bg-gray-200 text-gray-500"
                  }`}
                >
                  {index < currentStep ? (
                    <CheckCircle className="h-5 w-5" />
                  ) : (
                    index + 1
                  )}
                </div>
                <span
                  className={`ml-2 text-sm font-medium ${
                    index <= currentStep ? "text-primary" : "text-gray-500"
                  }`}
                >
                  {step}
                </span>
                {index < steps.length - 1 && (
                  <div
                    className={`mx-4 h-0.5 w-12 flex-1 ${
                      index < currentStep ? "bg-primary" : "bg-gray-200"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Form */}
        <div className="rounded-xl bg-white p-6 shadow-lg lg:p-8">
          <AnimatePresence mode="wait">
            {currentStep === 0 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4"
              >
                <h3 className="mb-4 text-xl font-semibold text-gray-900">
                  Personal & Company Information
                </h3>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-sm font-medium text-gray-700">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full rounded-lg border px-4 py-2.5 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-sm font-medium text-gray-700">
                      Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full rounded-lg border px-4 py-2.5 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                      placeholder="john@company.com"
                    />
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-sm font-medium text-gray-700">
                      Phone
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full rounded-lg border px-4 py-2.5 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-sm font-medium text-gray-700">
                      Company Name
                    </label>
                    <input
                      type="text"
                      value={formData.company_name}
                      onChange={(e) => setFormData({ ...formData, company_name: e.target.value })}
                      className="w-full rounded-lg border px-4 py-2.5 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-sm font-medium text-gray-700">
                      City
                    </label>
                    <input
                      type="text"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className="w-full rounded-lg border px-4 py-2.5 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-sm font-medium text-gray-700">
                      State
                    </label>
                    <input
                      type="text"
                      value={formData.state}
                      onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                      className="w-full rounded-lg border px-4 py-2.5 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {currentStep === 1 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4"
              >
                <h3 className="mb-4 text-xl font-semibold text-gray-900">
                  Select Products
                </h3>
                {selectedProducts.map((item, index) => (
                  <div key={index} className="flex gap-4">
                    <select
                      value={item.product_id}
                      onChange={(e) => updateProduct(index, "product_id", e.target.value)}
                      className="flex-1 rounded-lg border px-4 py-2.5 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                    >
                      <option value="">Select a product</option>
                      {products.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name} - {p.pack_size}
                        </option>
                      ))}
                    </select>
                    <input
                      type="number"
                      min={1}
                      value={item.quantity}
                      onChange={(e) => updateProduct(index, "quantity", parseInt(e.target.value) || 1)}
                      className="w-24 rounded-lg border px-4 py-2.5 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                    />
                    <button
                      onClick={() => removeProduct(index)}
                      className="rounded-lg border px-4 py-2.5 text-red-500 hover:bg-red-50"
                    >
                      Remove
                    </button>
                  </div>
                ))}
                <button
                  onClick={addProduct}
                  className="rounded-lg border border-dashed border-primary px-4 py-2.5 text-primary hover:bg-primary/5"
                >
                  + Add Another Product
                </button>
              </motion.div>
            )}

            {currentStep === 2 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4"
              >
                <h3 className="mb-4 text-xl font-semibold text-gray-900">
                  Review Your Inquiry
                </h3>
                <div className="rounded-lg bg-gray-50 p-4">
                  <p className="mb-2 text-sm font-medium text-gray-700">Contact Info</p>
                  <p className="text-sm text-gray-600">
                    {formData.name} | {formData.email} | {formData.phone}
                  </p>
                  <p className="text-sm text-gray-600">
                    {formData.company_name} | {formData.city}, {formData.state}
                  </p>
                </div>
                <div className="rounded-lg bg-gray-50 p-4">
                  <p className="mb-2 text-sm font-medium text-gray-700">Products</p>
                  {selectedProducts.map((item) => {
                    const product = products.find((p) => p.id === item.product_id);
                    return (
                      <div key={item.product_id} className="flex justify-between text-sm">
                        <span>{product?.name}</span>
                        <span>Qty: {item.quantity}</span>
                      </div>
                    );
                  })}
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">
                    Additional Message
                  </label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full rounded-lg border px-4 py-2.5 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                    placeholder="Any specific requirements or questions..."
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Navigation */}
          <div className="mt-8 flex justify-between">
            <button
              onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
              disabled={currentStep === 0}
              className="flex items-center gap-2 rounded-lg border px-6 py-2.5 font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50"
            >
              <ChevronLeft className="h-4 w-4" /> Previous
            </button>
            {currentStep < steps.length - 1 ? (
              <button
                onClick={() => setCurrentStep(Math.min(steps.length - 1, currentStep + 1))}
                disabled={!canProceed()}
                className="flex items-center gap-2 rounded-lg bg-primary px-6 py-2.5 font-medium text-white hover:bg-primary/90 disabled:opacity-50"
              >
                Next <ChevronRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={loading}
                className="flex items-center gap-2 rounded-lg bg-accent px-6 py-2.5 font-semibold text-accent-foreground hover:bg-accent/90 disabled:opacity-50"
              >
                {loading ? (
                  <><Loader2 className="h-4 w-4 animate-spin" /> Submitting...</>
                ) : (
                  <>Submit Inquiry <CheckCircle className="h-4 w-4" /></>
                )}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function InquiryPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-gray-50" />}>
      <InquiryContent />
    </Suspense>
  );
}