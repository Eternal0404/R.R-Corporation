"use client";

import { useState } from "react";
import { useToast } from "@/components/ui/use-toast";
import { supabase, generateInquiryNumber } from "@/lib/supabase";
import { Loader2 } from "lucide-react";

interface InquiryFormProps {
  productId?: string;
  productName?: string;
}

export function InquiryForm({ productId, productName }: InquiryFormProps) {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company_name: "",
    message: productName
      ? `I'm interested in ${productName}. Please provide a quote.`
      : "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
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
          message: formData.message,
          status: "pending",
        })
        .select()
        .single();

      if (inquiryError) throw inquiryError;

      if (productId) {
        await supabase.from("inquiry_items").insert({
          inquiry_id: inquiry.id,
          product_id: productId,
          quantity: 1,
        });
      }

      toast({
        title: "Inquiry Submitted!",
        description: `Your inquiry ${inquiryNumber} has been submitted. We'll get back to you soon.`,
        variant: "success",
      });

      setFormData({
        name: "",
        email: "",
        phone: "",
        company_name: "",
        message: "",
      });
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

  return (
    <div className="rounded-xl bg-white p-6 shadow-lg">
      <h3 className="mb-4 text-lg font-semibold text-gray-900">
        Request a Quote
      </h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Your Name *
          </label>
          <input
            type="text"
            required
            value={formData.name}
            onChange={(e) =>
              setFormData({ ...formData, name: e.target.value })
            }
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
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
            className="w-full rounded-lg border px-4 py-2.5 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
            placeholder="john@company.com"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Phone
          </label>
          <input
            type="tel"
            value={formData.phone}
            onChange={(e) =>
              setFormData({ ...formData, phone: e.target.value })
            }
            className="w-full rounded-lg border px-4 py-2.5 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
            placeholder="+91 XXXXX XXXXX"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Company Name
          </label>
          <input
            type="text"
            value={formData.company_name}
            onChange={(e) =>
              setFormData({ ...formData, company_name: e.target.value })
            }
            className="w-full rounded-lg border px-4 py-2.5 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
            placeholder="Your Company Pvt Ltd"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Message *
          </label>
          <textarea
            required
            rows={4}
            value={formData.message}
            onChange={(e) =>
              setFormData({ ...formData, message: e.target.value })
            }
            className="w-full rounded-lg border px-4 py-2.5 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
            placeholder="Tell us about your requirements..."
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-primary py-3 font-semibold text-white transition-all hover:bg-primary/90 disabled:opacity-50"
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <Loader2 className="h-4 w-4 animate-spin" /> Submitting...
            </span>
          ) : (
            "Submit Inquiry"
          )}
        </button>
      </form>
    </div>
  );
}