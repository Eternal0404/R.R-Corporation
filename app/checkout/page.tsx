"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, ShoppingCart, Trash2, Plus, Minus, CheckCircle, Loader2 } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { formatCurrency } from "@/lib/utils";
import { supabase } from "@/lib/supabase";
import { useToast } from "@/components/ui/use-toast";
import { generateOrderNumber } from "@/lib/supabase";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, updateQuantity, removeFromCart, clearCart, cartTotal } = useCart();
  const { toast } = useToast();
  const [step, setStep] = useState<"cart" | "info" | "review">("cart");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    address: "",
    city: "",
    notes: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateInfo = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = "Invalid email";
    if (!formData.phone.trim()) newErrors.phone = "Phone is required";
    if (!formData.address.trim()) newErrors.address = "Address is required";
    if (!formData.city.trim()) newErrors.city = "City is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmitOrder = async () => {
    if (!validateInfo()) {
      setStep("info");
      return;
    }

    setIsSubmitting(true);
    try {
      const orderNumber = await generateOrderNumber();

      const { data: order, error: orderError } = await supabase
        .from("orders")
        .insert({
          order_number: orderNumber,
          customer_name: formData.name,
          customer_email: formData.email,
          customer_phone: formData.phone,
          customer_company: formData.company || null,
          shipping_address: `${formData.address}, ${formData.city}`,
          status: "received",
          total_amount: cartTotal,
          notes: formData.notes || null,
        })
        .select()
        .single();

      if (orderError) throw orderError;

      const itemInserts = items.map(item =>
        supabase.from("order_items").insert({
          order_id: order.id,
          product_id: item.product.id,
          product_name: item.product.name,
          quantity: item.quantity,
          unit_price: item.product.price || 0,
          total_price: (item.product.price || 0) * item.quantity,
        })
      );
      const itemResults = await Promise.allSettled(itemInserts);
      const failedItems = itemResults.filter(r => r.status === 'rejected' || (r.status === 'fulfilled' && r.value.error));
      if (failedItems.length > 0) {
        console.error("Some order items failed to insert");
      }

      const stockUpdates = items.map(item =>
        supabase.rpc('decrement_stock', {
          product_id: item.product.id,
          decrement_amount: item.quantity
        })
      );
      await Promise.allSettled(stockUpdates);

      clearCart();
      router.push(`/checkout/success?order=${orderNumber}`);
    } catch (error) {
      console.error("Order error:", error);
      toast({
        title: "Order Failed",
        description: "Failed to create order. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (items.length === 0 && step === "cart") {
    return (
      <div className="min-h-screen bg-gray-50 pt-20">
        <div className="mx-auto max-w-4xl px-4 py-16 lg:px-8">
          <div className="text-center">
            <ShoppingCart className="mx-auto h-16 w-16 text-gray-400" />
            <h2 className="mt-4 text-2xl font-bold text-gray-900">Your cart is empty</h2>
            <p className="mt-2 text-gray-500">Add some products to your cart to proceed with checkout.</p>
            <Link
              href="/products"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 font-semibold text-white hover:bg-primary/90"
            >
              Browse Products
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="mx-auto max-w-4xl px-4 py-8 lg:px-8">
        <div className="mb-8">
          <Link href="/products" className="mb-4 inline-flex items-center gap-2 text-gray-500 hover:text-primary">
            <ArrowLeft className="h-4 w-4" /> Continue Shopping
          </Link>
          <h1 className="text-3xl font-bold text-gray-900">Checkout</h1>
        </div>

        {step === "cart" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="rounded-xl bg-white shadow-lg">
              <div className="border-b px-6 py-4">
                <h2 className="text-lg font-semibold">Cart Review</h2>
              </div>
              <div className="divide-y">
                {items.map((item) => (
                  <div key={item.product.id} className="flex items-center gap-4 px-6 py-4">
                    <img
                      src={item.product.image_url || "https://picsum.photos/seed/product/100/100"}
                      alt={item.product.name}
                      className="h-20 w-20 rounded-lg object-cover"
                    />
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-900">{item.product.name}</h3>
                      <p className="text-sm text-gray-500">{item.product.pack_size}</p>
                      <p className="font-semibold text-primary">
                        {item.product.price ? formatCurrency(item.product.price) : "Quote on Request"}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        className="rounded-lg border p-1 hover:bg-gray-100"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="w-8 text-center font-medium">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        className="rounded-lg border p-1 hover:bg-gray-100"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">
                        {item.product.price ? formatCurrency(item.product.price * item.quantity) : "-"}
                      </p>
                      <button
                        onClick={() => removeFromCart(item.product.id)}
                        className="text-sm text-red-500 hover:underline"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <div className="border-t px-6 py-4">
                <div className="flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span>{formatCurrency(cartTotal)}</span>
                </div>
              </div>
            </div>
            <button
              onClick={() => setStep("info")}
              className="mt-4 w-full rounded-xl bg-primary py-3 font-semibold text-white hover:bg-primary/90"
            >
              Continue to Information
            </button>
          </motion.div>
        )}

        {step === "info" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="rounded-xl bg-white shadow-lg">
              <div className="border-b px-6 py-4">
                <h2 className="text-lg font-semibold">Customer Information</h2>
              </div>
              <div className="space-y-4 p-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-sm font-medium text-gray-700">Name *</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full rounded-lg border px-4 py-2.5 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                    />
                    {errors.name && <p className="text-sm text-red-500">{errors.name}</p>}
                  </div>
                  <div>
                    <label className="mb-1 block text-sm font-medium text-gray-700">Email *</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full rounded-lg border px-4 py-2.5 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                    />
                    {errors.email && <p className="text-sm text-red-500">{errors.email}</p>}
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-sm font-medium text-gray-700">Phone *</label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full rounded-lg border px-4 py-2.5 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                    />
                    {errors.phone && <p className="text-sm text-red-500">{errors.phone}</p>}
                  </div>
                  <div>
                    <label className="mb-1 block text-sm font-medium text-gray-700">Company</label>
                    <input
                      type="text"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="w-full rounded-lg border px-4 py-2.5 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">Address *</label>
                  <input
                    type="text"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className="w-full rounded-lg border px-4 py-2.5 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                  {errors.address && <p className="text-sm text-red-500">{errors.address}</p>}
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">City *</label>
                  <input
                    type="text"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full rounded-lg border px-4 py-2.5 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                  {errors.city && <p className="text-sm text-red-500">{errors.city}</p>}
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">Notes</label>
                  <textarea
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    rows={3}
                    className="w-full rounded-lg border px-4 py-2.5 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                    placeholder="Any special instructions..."
                  />
                </div>
              </div>
              <div className="flex gap-4 border-t px-6 py-4">
                <button
                  onClick={() => setStep("cart")}
                  className="rounded-xl border px-6 py-2 font-medium hover:bg-gray-50"
                >
                  Back
                </button>
                <button
                  onClick={() => {
                    if (validateInfo()) setStep("review");
                  }}
                  className="flex-1 rounded-xl bg-primary py-2 font-semibold text-white hover:bg-primary/90"
                >
                  Review Order
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {step === "review" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="rounded-xl bg-white shadow-lg">
              <div className="border-b px-6 py-4">
                <h2 className="text-lg font-semibold">Review Your Order</h2>
              </div>
              <div className="divide-y p-6">
                <div className="mb-4">
                  <h3 className="mb-2 font-medium text-gray-700">Customer Info</h3>
                  <p><span className="text-gray-500">Name:</span> {formData.name}</p>
                  <p><span className="text-gray-500">Email:</span> {formData.email}</p>
                  <p><span className="text-gray-500">Phone:</span> {formData.phone}</p>
                  {formData.company && <p><span className="text-gray-500">Company:</span> {formData.company}</p>}
                  <p><span className="text-gray-500">Address:</span> {formData.address}, {formData.city}</p>
                </div>
                <div className="py-4">
                  <h3 className="mb-2 font-medium text-gray-700">Items</h3>
                  {items.map((item) => (
                    <div key={item.product.id} className="flex justify-between py-1">
                      <span>{item.product.name} x {item.quantity}</span>
                      <span className="font-medium">
                        {item.product.price ? formatCurrency(item.product.price * item.quantity) : "-"}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="py-4">
                  <div className="flex justify-between text-xl font-bold">
                    <span>Total</span>
                    <span>{formatCurrency(cartTotal)}</span>
                  </div>
                </div>
              </div>
              <div className="flex gap-4 border-t px-6 py-4">
                <button
                  onClick={() => setStep("info")}
                  className="rounded-xl border px-6 py-2 font-medium hover:bg-gray-50"
                >
                  Back
                </button>
                <button
                  onClick={handleSubmitOrder}
                  disabled={isSubmitting}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-primary py-2 font-semibold text-white hover:bg-primary/90 disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" /> Processing...
                    </>
                  ) : (
                    <>
                      <CheckCircle className="h-5 w-5" /> Place Order
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}