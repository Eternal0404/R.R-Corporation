"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useToast } from "@/components/ui/use-toast";
import { supabase } from "@/lib/supabase";
import {
  Search,
  Plus,
  X,
  Loader2,
  ChevronDown,
  User,
  Mail,
  Phone,
  Building,
  MapPin,
  FileText,
  Download,
} from "lucide-react";
import type { Customer, Order, Inquiry } from "@/types";
import { formatDate, cn } from "@/lib/utils";

const segmentColors = {
  new: "bg-blue-100 text-blue-700",
  regular: "bg-green-100 text-green-700",
  vip: "bg-purple-100 text-purple-700",
};

export default function AdminCustomersPage() {
  const { toast } = useToast();
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [customerOrders, setCustomerOrders] = useState<Order[]>([]);
  const [customerInquiries, setCustomerInquiries] = useState<Inquiry[]>([]);
  const [showAddCustomer, setShowAddCustomer] = useState(false);
  const [newCustomer, setNewCustomer] = useState({
    contact_person: "",
    email: "",
    phone: "",
    company_name: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    gst_number: "",
    segment: "new" as "new" | "regular" | "vip",
    notes: "",
  });

  useEffect(() => {
    fetchCustomers();
  }, []);

  useEffect(() => {
    if (selectedCustomer) {
      fetchCustomerDetails(selectedCustomer.id);
    }
  }, [selectedCustomer]);

  async function fetchCustomers() {
    try {
      const { data } = await supabase
        .from("customers")
        .select("*")
        .order("created_at", { ascending: false });
      setCustomers(data || []);
    } catch (error) {
      console.error("Error fetching customers:", error);
    } finally {
      setLoading(false);
    }
  }

  async function fetchCustomerDetails(customerId: string) {
    const [ordersRes, inquiriesRes] = await Promise.all([
      supabase.from("orders").select("*").eq("customer_id", customerId),
      supabase.from("inquiries").select("*").eq("customer_id", customerId),
    ]);
    setCustomerOrders(ordersRes.data || []);
    setCustomerInquiries(inquiriesRes.data || []);
  }

  async function handleAddCustomer() {
    if (!newCustomer.contact_person || !newCustomer.email) {
      toast({ title: "Name and email are required", variant: "destructive" });
      return;
    }

    try {
      await supabase.from("customers").insert(newCustomer);
      toast({ title: "Customer added successfully", variant: "success" });
      setShowAddCustomer(false);
      setNewCustomer({
        contact_person: "",
        email: "",
        phone: "",
        company_name: "",
        address: "",
        city: "",
        state: "",
        pincode: "",
        gst_number: "",
        segment: "new",
        notes: "",
      });
      fetchCustomers();
    } catch (error) {
      toast({ title: "Error adding customer", variant: "destructive" });
    }
  }

  async function updateCustomerSegment(
    customerId: string,
    segment: "new" | "regular" | "vip"
  ) {
    try {
      await supabase
        .from("customers")
        .update({ segment })
        .eq("id", customerId);
      fetchCustomers();
    } catch (error) {
      toast({ title: "Error updating segment", variant: "destructive" });
    }
  }

  async function updateCustomerNotes(customerId: string, notes: string) {
    try {
      await supabase.from("customers").update({ notes }).eq("id", customerId);
    } catch (error) {
      toast({ title: "Error updating notes", variant: "destructive" });
    }
  }

  function exportToCSV() {
    const headers = [
      "Name",
      "Company",
      "Email",
      "Phone",
      "City",
      "State",
      "Segment",
    ];
    const rows = filteredCustomers.map((c) => [
      c.contact_person,
      c.company_name || "",
      c.email,
      c.phone || "",
      c.city || "",
      c.state || "",
      c.segment,
    ]);

    const csv = [headers, ...rows].map((row) => row.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "customers.csv";
    a.click();
  }

  const filteredCustomers = customers.filter((c) => {
    return (
      searchQuery === "" ||
      c.contact_person?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.company_name?.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Customers</h1>
          <p className="text-sm text-gray-500">Manage your customer relationships</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={exportToCSV}
            className="inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            <Download className="h-4 w-4" /> Export CSV
          </button>
          <button
            onClick={() => setShowAddCustomer(true)}
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary/90"
          >
            <Plus className="h-4 w-4" /> Add Customer
          </button>
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Search by name, email, or company..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full rounded-lg border pl-10 pr-4 py-2.5 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
        />
      </div>

      {/* Customer List */}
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
        ) : filteredCustomers.length === 0 ? (
          <div className="p-12 text-center">
            <User className="mx-auto mb-4 h-12 w-12 text-gray-400" />
            <p className="text-gray-500">No customers found</p>
          </div>
        ) : (
          <div className="divide-y">
            {filteredCustomers.map((customer) => (
              <div
                key={customer.id}
                className={cn(
                  "flex cursor-pointer items-center justify-between p-4 hover:bg-gray-50",
                  selectedCustomer?.id === customer.id && "bg-primary/5"
                )}
                onClick={() => setSelectedCustomer(customer)}
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                    {customer.contact_person.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">
                      {customer.contact_person}
                    </p>
                    <p className="text-sm text-gray-500">
                      {customer.company_name || "No company"}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span
                    className={cn(
                      "rounded-full px-2 py-1 text-xs font-medium",
                      segmentColors[customer.segment]
                    )}
                  >
                    {customer.segment.toUpperCase()}
                  </span>
                  <ChevronDown
                    className={cn(
                      "h-5 w-5 text-gray-400 transition-transform",
                      selectedCustomer?.id === customer.id && "rotate-180"
                    )}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </motion.div>

      {/* Customer Detail Panel */}
      <AnimatePresence>
        {selectedCustomer && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="rounded-xl bg-white shadow-lg"
          >
            <div className="flex items-center justify-between border-b p-4">
              <h3 className="text-lg font-semibold text-gray-900">
                Customer Details
              </h3>
              <button
                onClick={() => setSelectedCustomer(null)}
                className="rounded-lg p-2 hover:bg-gray-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="grid gap-6 p-6 lg:grid-cols-2">
              {/* Info */}
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-xl font-bold text-white">
                    {selectedCustomer.contact_person.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="text-lg font-semibold">
                      {selectedCustomer.contact_person}
                    </p>
                    <p className="text-sm text-gray-500">
                      {selectedCustomer.company_name || "No company"}
                    </p>
                  </div>
                </div>

                <div className="grid gap-3">
                  <div className="flex items-center gap-2 text-sm">
                    <Mail className="h-4 w-4 text-gray-400" />
                    <span>{selectedCustomer.email}</span>
                  </div>
                  {selectedCustomer.phone && (
                    <div className="flex items-center gap-2 text-sm">
                      <Phone className="h-4 w-4 text-gray-400" />
                      <span>{selectedCustomer.phone}</span>
                    </div>
                  )}
                  {selectedCustomer.city && (
                    <div className="flex items-center gap-2 text-sm">
                      <MapPin className="h-4 w-4 text-gray-400" />
                      <span>
                        {selectedCustomer.city}, {selectedCustomer.state}
                      </span>
                    </div>
                  )}
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium">
                    Segment
                  </label>
                  <select
                    value={selectedCustomer.segment}
                    onChange={(e) =>
                      updateCustomerSegment(
                        selectedCustomer.id,
                        e.target.value as any
                      )
                    }
                    className="rounded-lg border px-3 py-2"
                  >
                    <option value="new">New</option>
                    <option value="regular">Regular</option>
                    <option value="vip">VIP</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium">Notes</label>
                  <textarea
                    value={selectedCustomer.notes || ""}
                    onBlur={(e) =>
                      updateCustomerNotes(selectedCustomer.id, e.target.value)
                    }
                    className="w-full rounded-lg border px-3 py-2 text-sm"
                    rows={3}
                    placeholder="Add notes about this customer..."
                  />
                </div>
              </div>

              {/* History */}
              <div className="space-y-4">
                <div>
                  <h4 className="mb-2 text-sm font-semibold text-gray-700">
                    Order History ({customerOrders.length})
                  </h4>
                  {customerOrders.length === 0 ? (
                    <p className="text-sm text-gray-500">No orders yet</p>
                  ) : (
                    <div className="space-y-2">
                      {customerOrders.slice(0, 5).map((order) => (
                        <div
                          key={order.id}
                          className="flex items-center justify-between rounded-lg bg-gray-50 p-3 text-sm"
                        >
                          <span className="font-medium text-primary">
                            {order.order_number}
                          </span>
                          <span className="text-gray-600">
                            {formatDate(order.created_at)}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div>
                  <h4 className="mb-2 text-sm font-semibold text-gray-700">
                    Inquiry History ({customerInquiries.length})
                  </h4>
                  {customerInquiries.length === 0 ? (
                    <p className="text-sm text-gray-500">No inquiries yet</p>
                  ) : (
                    <div className="space-y-2">
                      {customerInquiries.slice(0, 5).map((inquiry) => (
                        <div
                          key={inquiry.id}
                          className="flex items-center justify-between rounded-lg bg-gray-50 p-3 text-sm"
                        >
                          <span className="font-medium text-primary">
                            {inquiry.inquiry_number}
                          </span>
                          <span
                            className={cn(
                              "rounded-full px-2 py-0.5 text-xs",
                              inquiry.status === "pending"
                                ? "bg-amber-100 text-amber-700"
                                : "bg-green-100 text-green-700"
                            )}
                          >
                            {inquiry.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Add Customer Modal */}
      {showAddCustomer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl bg-white p-6 shadow-xl"
          >
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-semibold text-gray-900">
                Add New Customer
              </h2>
              <button
                onClick={() => setShowAddCustomer(false)}
                className="rounded-lg p-2 hover:bg-gray-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="mb-1 block text-sm font-medium">Name *</label>
                <input
                  value={newCustomer.contact_person}
                  onChange={(e) =>
                    setNewCustomer({ ...newCustomer, contact_person: e.target.value })
                  }
                  className="w-full rounded-lg border px-4 py-2.5"
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium">Email *</label>
                <input
                  type="email"
                  value={newCustomer.email}
                  onChange={(e) =>
                    setNewCustomer({ ...newCustomer, email: e.target.value })
                  }
                  className="w-full rounded-lg border px-4 py-2.5"
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium">Phone</label>
                <input
                  value={newCustomer.phone}
                  onChange={(e) =>
                    setNewCustomer({ ...newCustomer, phone: e.target.value })
                  }
                  className="w-full rounded-lg border px-4 py-2.5"
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium">
                  Company Name
                </label>
                <input
                  value={newCustomer.company_name}
                  onChange={(e) =>
                    setNewCustomer({ ...newCustomer, company_name: e.target.value })
                  }
                  className="w-full rounded-lg border px-4 py-2.5"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-1 block text-sm font-medium">City</label>
                  <input
                    value={newCustomer.city}
                    onChange={(e) =>
                      setNewCustomer({ ...newCustomer, city: e.target.value })
                    }
                    className="w-full rounded-lg border px-4 py-2.5"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium">State</label>
                  <input
                    value={newCustomer.state}
                    onChange={(e) =>
                      setNewCustomer({ ...newCustomer, state: e.target.value })
                    }
                    className="w-full rounded-lg border px-4 py-2.5"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium">Segment</label>
                <select
                  value={newCustomer.segment}
                  onChange={(e) =>
                    setNewCustomer({
                      ...newCustomer,
                      segment: e.target.value as any,
                    })
                  }
                  className="w-full rounded-lg border px-4 py-2.5"
                >
                  <option value="new">New</option>
                  <option value="regular">Regular</option>
                  <option value="vip">VIP</option>
                </select>
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-3 border-t pt-4">
              <button
                onClick={() => setShowAddCustomer(false)}
                className="rounded-lg border px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={handleAddCustomer}
                className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary/90"
              >
                Add Customer
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}