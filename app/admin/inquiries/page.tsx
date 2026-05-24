"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useToast } from "@/components/ui/use-toast";
import { supabase } from "@/lib/supabase";
import {
  Search,
  Eye,
  X,
  ChevronDown,
  MessageSquare,
  CheckCircle,
} from "lucide-react";
import type { Inquiry, InquiryItem } from "@/types";
import { formatDate, cn } from "@/lib/utils";

const statusColors = {
  pending: "bg-amber-100 text-amber-700",
  in_review: "bg-blue-100 text-blue-700",
  quoted: "bg-purple-100 text-purple-700",
  converted: "bg-green-100 text-green-700",
  closed: "bg-gray-100 text-gray-700",
};

export default function AdminInquiriesPage() {
  const { toast } = useToast();
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [expandedInquiry, setExpandedInquiry] = useState<string | null>(null);
  const [adminNotes, setAdminNotes] = useState<{ [key: string]: string }>({});

  useEffect(() => {
    fetchInquiries();
  }, []);

  async function fetchInquiries() {
    try {
      const { data } = await supabase
        .from("inquiries")
        .select("*, items:inquiry_items(*)")
        .order("created_at", { ascending: false });
      setInquiries(data || []);

      const notesMap: { [key: string]: string } = {};
      data?.forEach((i) => {
        if (i.admin_notes) {
          notesMap[i.id] = i.admin_notes;
        }
      });
      setAdminNotes(notesMap);
    } catch (error) {
      console.error("Error fetching inquiries:", error);
    } finally {
      setLoading(false);
    }
  }

  async function updateStatus(inquiryId: string, newStatus: string) {
    try {
      await supabase
        .from("inquiries")
        .update({ status: newStatus })
        .eq("id", inquiryId);
      toast({ title: "Status updated", variant: "success" });
      fetchInquiries();
    } catch (error) {
      toast({ title: "Error updating status", variant: "destructive" });
    }
  }

  async function saveAdminNotes(inquiryId: string) {
    try {
      await supabase
        .from("inquiries")
        .update({ admin_notes: adminNotes[inquiryId] })
        .eq("id", inquiryId);
      toast({ title: "Notes saved", variant: "success" });
    } catch (error) {
      toast({ title: "Error saving notes", variant: "destructive" });
    }
  }

  async function toggleRead(inquiryId: string, isRead: boolean) {
    try {
      await supabase
        .from("inquiries")
        .update({ is_read: !isRead })
        .eq("id", inquiryId);
      fetchInquiries();
    } catch (error) {
      toast({ title: "Error updating", variant: "destructive" });
    }
  }

  const filteredInquiries = inquiries.filter((inquiry) => {
    const matchesSearch =
      searchQuery === "" ||
      inquiry.inquiry_number.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inquiry.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inquiry.company_name?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus =
      statusFilter === "" || inquiry.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Inquiries</h1>
        <p className="text-sm text-gray-500">Manage customer inquiries and quote requests</p>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-4 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search by ref #, name, or company..."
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
          <option value="pending">Pending</option>
          <option value="in_review">In Review</option>
          <option value="quoted">Quoted</option>
          <option value="converted">Converted</option>
          <option value="closed">Closed</option>
        </select>
      </div>

      {/* Inquiries List */}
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
        ) : filteredInquiries.length === 0 ? (
          <div className="p-12 text-center">
            <MessageSquare className="mx-auto mb-4 h-12 w-12 text-gray-400" />
            <p className="text-gray-500">No inquiries found</p>
          </div>
        ) : (
          <div className="divide-y">
            {filteredInquiries.map((inquiry) => (
              <div key={inquiry.id}>
                <div
                  className={cn(
                    "flex cursor-pointer items-center justify-between p-4 hover:bg-gray-50",
                    !inquiry.is_read && "bg-blue-50/50"
                  )}
                  onClick={() =>
                    setExpandedInquiry(
                      expandedInquiry === inquiry.id ? null : inquiry.id
                    )
                  }
                >
                  <div className="flex items-center gap-4">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleRead(inquiry.id, inquiry.is_read);
                      }}
                      className={cn(
                        "rounded-full p-1",
                        inquiry.is_read ? "text-gray-300" : "text-blue-500"
                      )}
                    >
                      {inquiry.is_read ? (
                        <CheckCircle className="h-5 w-5" />
                      ) : (
                        <div className="h-5 w-5 rounded-full border-2 border-blue-500" />
                      )}
                    </button>
                    <div>
                      <p className="font-medium text-primary">
                        {inquiry.inquiry_number}
                        {!inquiry.is_read && (
                          <span className="ml-2 inline-flex h-2 w-2 rounded-full bg-blue-500" />
                        )}
                      </p>
                      <p className="text-sm text-gray-500">
                        {inquiry.name} • {inquiry.company_name || "No company"}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span
                      className={cn(
                        "rounded-full px-3 py-1 text-xs font-medium",
                        statusColors[inquiry.status]
                      )}
                    >
                      {inquiry.status.replace("_", " ")}
                    </span>
                    <span className="text-sm text-gray-500">
                      {formatDate(inquiry.created_at)}
                    </span>
                    <ChevronDown
                      className={cn(
                        "h-5 w-5 text-gray-400 transition-transform",
                        expandedInquiry === inquiry.id && "rotate-180"
                      )}
                    />
                  </div>
                </div>

                <AnimatePresence>
                  {expandedInquiry === inquiry.id && (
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
                              Contact Information
                            </p>
                            <p className="text-sm text-gray-600">
                              {inquiry.name}
                            </p>
                            <p className="text-sm text-gray-600">
                              {inquiry.email}
                            </p>
                            {inquiry.phone && (
                              <p className="text-sm text-gray-600">
                                {inquiry.phone}
                              </p>
                            )}
                            {inquiry.city && (
                              <p className="text-sm text-gray-600">
                                {inquiry.city}, {inquiry.state}
                              </p>
                            )}
                          </div>
                          <div>
                            <label className="mb-1 block text-sm font-medium text-gray-700">
                              Status
                            </label>
                            <select
                              value={inquiry.status}
                              onChange={(e) => {
                                e.stopPropagation();
                                updateStatus(inquiry.id, e.target.value);
                              }}
                              onClick={(e) => e.stopPropagation()}
                              className="rounded-lg border px-3 py-2"
                            >
                              <option value="pending">Pending</option>
                              <option value="in_review">In Review</option>
                              <option value="quoted">Quoted</option>
                              <option value="converted">Converted</option>
                              <option value="closed">Closed</option>
                            </select>
                          </div>
                        </div>

                        {/* Products */}
                        {(inquiry.items || []).length > 0 && (
                          <div className="mb-4">
                            <p className="mb-2 text-sm font-medium text-gray-700">
                              Products Requested
                            </p>
                            <div className="rounded-lg bg-white p-3">
                              {(inquiry.items || []).map((item) => (
                                <div
                                  key={item.id}
                                  className="flex items-center justify-between py-2 text-sm"
                                >
                                  <span>{item.product_name}</span>
                                  <span className="font-medium">
                                    Qty: {item.quantity}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Message */}
                        {inquiry.message && (
                          <div className="mb-4">
                            <p className="mb-1 text-sm font-medium text-gray-700">
                              Message
                            </p>
                            <p className="rounded-lg bg-white p-3 text-sm text-gray-600">
                              {inquiry.message}
                            </p>
                          </div>
                        )}

                        {/* Admin Notes */}
                        <div>
                          <div className="mb-1 flex items-center justify-between">
                            <label className="text-sm font-medium text-gray-700">
                              Admin Notes
                            </label>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                saveAdminNotes(inquiry.id);
                              }}
                              className="text-xs text-primary hover:underline"
                            >
                              Save Notes
                            </button>
                          </div>
                          <textarea
                            value={adminNotes[inquiry.id] || ""}
                            onChange={(e) =>
                              setAdminNotes({
                                ...adminNotes,
                                [inquiry.id]: e.target.value,
                              })
                            }
                            onClick={(e) => e.stopPropagation()}
                            className="w-full rounded-lg border px-3 py-2 text-sm"
                            rows={2}
                            placeholder="Add internal notes..."
                          />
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
    </div>
  );
}