"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useToast } from "@/components/ui/use-toast";
import { supabase, generateOrderNumber } from "@/lib/supabase";
import {
  Search,
  Plus,
  Eye,
  X,
  Loader2,
  ChevronDown,
  Package,
} from "lucide-react";
import type { Order, OrderItem, Product } from "@/types";
import { formatCurrency, formatDate, cn } from "@/lib/utils";

const statusOptions = [
  "received",
  "processing",
  "shipped",
  "delivered",
  "cancelled",
];

export default function AdminOrdersPage() {
  const { toast } = useToast();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null);
  const [showNewOrder, setShowNewOrder] = useState(false);

  const [newOrderItems, setNewOrderItems] = useState<
    { product_id: string; quantity: number; unit_price: number }[]
  >([{ product_id: "", quantity: 1, unit_price: 0 }]);
  const [newOrderCustomer, setNewOrderCustomer] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
  });
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    fetchOrders();
    fetchProducts();
  }, []);

  async function fetchOrders() {
    try {
      const { data } = await supabase
        .from("orders")
        .select("*, items:order_items(*)")
        .order("created_at", { ascending: false });
      setOrders(data || []);
    } catch (error) {
      console.error("Error fetching orders:", error);
    } finally {
      setLoading(false);
    }
  }

  async function fetchProducts() {
    const { data } = await supabase
      .from("products")
      .select("id, name, pack_size, price")
      .eq("is_active", true);
    setProducts((data || []) as Product[]);
  }

  async function updateStatus(orderId: string, newStatus: string) {
    try {
      await supabase
        .from("orders")
        .update({ status: newStatus, updated_at: new Date().toISOString() })
        .eq("id", orderId);
      toast({ title: "Order status updated", variant: "success" });
      fetchOrders();
    } catch (error) {
      toast({ title: "Error updating status", variant: "destructive" });
    }
  }

  async function handleCreateOrder() {
    if (!newOrderCustomer.name || !newOrderCustomer.email) {
      toast({ title: "Customer name and email are required", variant: "destructive" });
      return;
    }

    const validItems = newOrderItems.filter((item) => item.product_id);
    if (validItems.length === 0) {
      toast({ title: "At least one product is required", variant: "destructive" });
      return;
    }

    try {
      const orderNumber = await generateOrderNumber();
      const totalAmount = validItems.reduce(
        (sum, item) => sum + item.quantity * item.unit_price,
        0
      );

      const { data: order, error: orderError } = await supabase
        .from("orders")
        .insert({
          order_number: orderNumber,
          customer_name: newOrderCustomer.name,
          customer_email: newOrderCustomer.email,
          customer_phone: newOrderCustomer.phone,
          customer_company: newOrderCustomer.company,
          status: "received",
          total_amount: totalAmount,
        })
        .select()
        .single();

      if (orderError) throw orderError;

      for (const item of validItems) {
        const product = products.find((p) => p.id === item.product_id);
        await supabase.from("order_items").insert({
          order_id: order.id,
          product_id: item.product_id,
          product_name: product?.name || "Unknown",
          quantity: item.quantity,
          unit_price: item.unit_price,
          total_price: item.quantity * item.unit_price,
        });
      }

      toast({ title: "Order created successfully", variant: "success" });
      setShowNewOrder(false);
      setNewOrderCustomer({ name: "", email: "", phone: "", company: "" });
      setNewOrderItems([{ product_id: "", quantity: 1, unit_price: 0 }]);
      fetchOrders();
    } catch (error) {
      console.error("Error creating order:", error);
      toast({ title: "Error creating order", variant: "destructive" });
    }
  }

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      searchQuery === "" ||
      order.order_number.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customer_name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus =
      statusFilter === "" || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Orders</h1>
          <p className="text-sm text-gray-500">Manage customer orders</p>
        </div>
        <button
          onClick={() => setShowNewOrder(true)}
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary/90"
        >
          <Plus className="h-4 w-4" /> Create Order
        </button>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search by order # or customer..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-lg border pl-10 pr-4 py-2.5 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-lg border px-4 py-2.5 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
        >
          <option value="">All Status</option>
          {statusOptions.map((status) => (
            <option key={status} value={status}>
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </option>
          ))}
        </select>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="rounded-xl bg-white shadow-lg"
      >
        {loading ? (
          <div className="p-8">
            <div className="space-y-4">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="skeleton h-16 w-full rounded-lg" />
              ))}
            </div>
          </div>
        ) : filteredOrders.length === 0 ? (
          <div className="p-12 text-center">
            <Package className="mx-auto mb-4 h-12 w-12 text-gray-400" />
            <p className="text-gray-500">No orders found</p>
          </div>
        ) : (
          <div className="divide-y">
            {filteredOrders.map((order) => (
              <div key={order.id}>
                <div
                  className="flex cursor-pointer items-center justify-between p-4 hover:bg-gray-50"
                  onClick={() =>
                    setExpandedOrder(
                      expandedOrder === order.id ? null : order.id
                    )
                  }
                >
                  <div className="flex items-center gap-4">
                    <div>
                      <p className="font-medium text-primary">
                        {order.order_number}
                      </p>
                      <p className="text-sm text-gray-500">
                        {order.customer_name}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <p className="text-sm font-medium">
                      {formatCurrency(order.total_amount)}
                    </p>
                    <select
                      value={order.status}
                      onChange={(e) => {
                        e.stopPropagation();
                        updateStatus(order.id, e.target.value);
                      }}
                      onClick={(e) => e.stopPropagation()}
                      className={cn(
                        "rounded-full border-0 px-3 py-1 text-xs font-medium",
                        order.status === "delivered"
                          ? "bg-green-100 text-green-700"
                          : order.status === "cancelled"
                          ? "bg-red-100 text-red-700"
                          : order.status === "shipped"
                          ? "bg-blue-100 text-blue-700"
                          : "bg-amber-100 text-amber-700"
                      )}
                    >
                      {statusOptions.map((s) => (
                        <option key={s} value={s}>
                          {s.charAt(0).toUpperCase() + s.slice(1)}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      className={cn(
                        "h-5 w-5 text-gray-400 transition-transform",
                        expandedOrder === order.id && "rotate-180"
                      )}
                    />
                  </div>
                </div>

                <AnimatePresence>
                  {expandedOrder === order.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="border-t bg-gray-50 p-4">
                        <div className="mb-4 grid gap-4 md:grid-cols-2">
                          <div>
                            <p className="text-sm font-medium text-gray-700">
                              Customer Details
                            </p>
                            <p className="text-sm text-gray-600">
                              {order.customer_name}
                            </p>
                            <p className="text-sm text-gray-600">
                              {order.customer_email}
                            </p>
                            {order.customer_phone && (
                              <p className="text-sm text-gray-600">
                                {order.customer_phone}
                              </p>
                            )}
                            {order.customer_company && (
                              <p className="text-sm text-gray-600">
                                {order.customer_company}
                              </p>
                            )}
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-700">
                              Order Details
                            </p>
                            <p className="text-sm text-gray-600">
                              Date: {formatDate(order.created_at)}
                            </p>
                            {order.notes && (
                              <p className="text-sm text-gray-600">
                                Notes: {order.notes}
                              </p>
                            )}
                          </div>
                        </div>

                        <div>
                          <p className="mb-2 text-sm font-medium text-gray-700">
                            Items
                          </p>
                          <table className="w-full rounded-lg bg-white">
                            <thead className="bg-gray-100">
                              <tr className="text-left text-xs">
                                <th className="px-4 py-2">Product</th>
                                <th className="px-4 py-2">Qty</th>
                                <th className="px-4 py-2">Unit Price</th>
                                <th className="px-4 py-2">Total</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y">
                              {(order.items || []).map((item) => (
                                <tr key={item.id} className="text-sm">
                                  <td className="px-4 py-2">
                                    {item.product_name}
                                  </td>
                                  <td className="px-4 py-2">{item.quantity}</td>
                                  <td className="px-4 py-2">
                                    {formatCurrency(item.unit_price)}
                                  </td>
                                  <td className="px-4 py-2">
                                    {formatCurrency(item.total_price)}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        )}
      </motion.div>

      {showNewOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-white p-6 shadow-xl"
          >
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-semibold text-gray-900">
                Create New Order
              </h2>
              <button
                onClick={() => setShowNewOrder(false)}
                className="rounded-lg p-2 hover:bg-gray-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="mb-3 text-sm font-semibold text-gray-700">
                  Customer Information
                </h3>
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-sm text-gray-600">
                      Name *
                    </label>
                    <input
                      value={newOrderCustomer.name}
                      onChange={(e) =>
                        setNewOrderCustomer({
                          ...newOrderCustomer,
                          name: e.target.value,
                        })
                      }
                      className="w-full rounded-lg border px-4 py-2.5"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-sm text-gray-600">
                      Email *
                    </label>
                    <input
                      type="email"
                      value={newOrderCustomer.email}
                      onChange={(e) =>
                        setNewOrderCustomer({
                          ...newOrderCustomer,
                          email: e.target.value,
                        })
                      }
                      className="w-full rounded-lg border px-4 py-2.5"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-sm text-gray-600">
                      Phone
                    </label>
                    <input
                      value={newOrderCustomer.phone}
                      onChange={(e) =>
                        setNewOrderCustomer({
                          ...newOrderCustomer,
                          phone: e.target.value,
                        })
                      }
                      className="w-full rounded-lg border px-4 py-2.5"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-sm text-gray-600">
                      Company
                    </label>
                    <input
                      value={newOrderCustomer.company}
                      onChange={(e) =>
                        setNewOrderCustomer({
                          ...newOrderCustomer,
                          company: e.target.value,
                        })
                      }
                      className="w-full rounded-lg border px-4 py-2.5"
                    />
                  </div>
                </div>
              </div>

              <div>
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-gray-700">Products</h3>
                  <button
                    onClick={() =>
                      setNewOrderItems([
                        ...newOrderItems,
                        { product_id: "", quantity: 1, unit_price: 0 },
                      ])
                    }
                    className="text-sm text-primary hover:underline"
                  >
                    + Add Product
                  </button>
                </div>
                <div className="space-y-3">
                  {newOrderItems.map((item, index) => (
                    <div key={index} className="flex gap-3">
                      <select
                        value={item.product_id}
                        onChange={(e) => {
                          const product = products.find(
                            (p) => p.id === e.target.value
                          );
                          const updated = [...newOrderItems];
                          updated[index] = {
                            ...updated[index],
                            product_id: e.target.value,
                            unit_price: product?.price || 0,
                          };
                          setNewOrderItems(updated);
                        }}
                        className="flex-1 rounded-lg border px-3 py-2"
                      >
                        <option value="">Select product</option>
                        {products.map((p) => (
                          <option key={p.id} value={p.id}>
                            {p.name} - {p.pack_size}
                          </option>
                        ))}
                      </select>
                      <input
                        type="number"
                        value={item.quantity}
                        onChange={(e) => {
                          const updated = [...newOrderItems];
                          updated[index].quantity = parseInt(e.target.value) || 1;
                          setNewOrderItems(updated);
                        }}
                        className="w-20 rounded-lg border px-3 py-2"
                      />
                      <input
                        type="number"
                        value={item.unit_price}
                        onChange={(e) => {
                          const updated = [...newOrderItems];
                          updated[index].unit_price =
                            parseFloat(e.target.value) || 0;
                          setNewOrderItems(updated);
                        }}
                        className="w-28 rounded-lg border px-3 py-2"
                        placeholder="Price"
                      />
                      <button
                        onClick={() =>
                          setNewOrderItems(
                            newOrderItems.filter((_, i) => i !== index)
                          )
                        }
                        className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
                <p className="mt-2 text-sm text-gray-500">
                  Total:{" "}
                  {formatCurrency(
                    newOrderItems.reduce(
                      (sum, item) => sum + item.quantity * item.unit_price,
                      0
                    )
                  )}
                </p>
              </div>

              <div className="flex justify-end gap-3 border-t pt-4">
                <button
                  onClick={() => setShowNewOrder(false)}
                  className="rounded-lg border px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={handleCreateOrder}
                  className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary/90"
                >
                  Create Order
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}