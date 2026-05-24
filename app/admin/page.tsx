"use client";

import { useEffect, useState, useCallback } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  Package,
  ShoppingCart,
  Users,
  MessageSquare,
  TrendingUp,
  AlertTriangle,
  ArrowRight,
  Eye,
  RefreshCw,
  Download,
  ChevronUp,
  ChevronDown,
  Calendar,
  DollarSign,
  Target,
  Star,
  CheckCircle,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts";
import { supabase } from "@/lib/supabase";
import { StatsCard } from "@/components/admin/StatsCard";
import { Breadcrumbs } from "@/components/admin/Breadcrumbs";
import { ActivityFeed, DonutChart, ProgressBar, type Activity } from "@/components/admin/ActivityFeed";
import { formatCurrency, formatDate } from "@/lib/utils";
import type { Order, Inquiry, Product, DashboardStats } from "@/types";

interface Testimonial {
  id: string;
  name: string;
  content: string;
  company: string | null;
}

type DateRange = "7D" | "30D" | "90D" | "YEAR";

export default function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats>({
    totalProducts: 0,
    totalOrders: 0,
    totalCustomers: 0,
    pendingInquiries: 0,
  });
  const [recentOrders, setRecentOrders] = useState<Order[]>([]);
  const [recentInquiries, setRecentInquiries] = useState<Inquiry[]>([]);
  const [lowStockProducts, setLowStockProducts] = useState<Product[]>([]);
  const [chartData, setChartData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [visitorCount, setVisitorCount] = useState(0);
  const [recentTestimonials, setRecentTestimonials] = useState<Testimonial[]>([]);
  const [dateRange, setDateRange] = useState<DateRange>("30D");
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [sortConfig, setSortConfig] = useState<{ key: string; direction: "asc" | "desc" } | null>(null);
  const [activities, setActivities] = useState<Activity[]>([]);
  const [quickStats, setQuickStats] = useState({
    revenueThisMonth: 0,
    avgOrderValue: 0,
    customerRetention: 0,
    topProduct: "",
  });
  const [orderStatusData, setOrderStatusData] = useState<{ name: string; value: number; color: string }[]>([]);
  const [fulfillmentProgress, setFulfillmentProgress] = useState<{ label: string; value: number; max: number }[]>([]);

  const dateRangeConfig = {
    "7D": { days: 7, label: "7D" },
    "30D": { days: 30, label: "30D" },
    "90D": { days: 90, label: "90D" },
    "YEAR": { days: 365, label: "This Year" },
  };

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      const days = dateRangeConfig[dateRange].days;
      const startDate = new Date();
      startDate.setDate(startDate.getDate() - days);

      const [
        productsRes,
        ordersRes,
        customersRes,
        inquiriesRes,
        visitorsRes,
        testimonialsRes,
      ] = await Promise.all([
        supabase.from("products").select("id, stock_quantity, low_stock_threshold", { count: "exact" }),
        supabase.from("orders").select("*").gte("created_at", startDate.toISOString()).order("created_at", { ascending: false }),
        supabase.from("customers").select("id", { count: "exact" }),
        supabase.from("inquiries").select("id", { count: "exact" }).eq("status", "pending"),
        supabase.from("visitors").select("id", { count: "exact" }),
        supabase.from("testimonials").select("id, name, content, company").eq("is_active", true).order("created_at", { ascending: false }).limit(3),
      ]);

      setStats({
        totalProducts: productsRes.count || 0,
        totalOrders: ordersRes.data?.length || 0,
        totalCustomers: customersRes.count || 0,
        pendingInquiries: inquiriesRes.count || 0,
      });

      setVisitorCount(visitorsRes.count || 0);
      setRecentTestimonials(testimonialsRes.data || []);
      setRecentOrders(ordersRes.data?.slice(0, 10) || []);
      setLastUpdated(new Date());

      const inquiriesData = await supabase.from("inquiries").select("*").order("created_at", { ascending: false }).limit(5);
      setRecentInquiries(inquiriesData.data || []);

      const lowStock = await supabase.from("products").select("*").lte("stock_quantity", 10).gt("stock_quantity", 0).limit(5);
      setLowStockProducts(lowStock.data || []);

      const chartDataFormatted = generateChartData(ordersRes.data || [], days);
      setChartData(chartDataFormatted);

      const newActivities = generateActivities(ordersRes.data || [], inquiriesRes.data || []);
      setActivities(newActivities);

      const statusCounts: Record<string, number> = { received: 0, processing: 0, shipped: 0, delivered: 0, cancelled: 0 };
      ordersRes.data?.forEach((order) => {
        statusCounts[order.status] = (statusCounts[order.status] || 0) + 1;
      });
      const statusColors: Record<string, string> = {
        received: "#8B5CF6",
        processing: "#F59E0B",
        shipped: "#3B82F6",
        delivered: "#10B981",
        cancelled: "#EF4444",
      };
      setOrderStatusData(
        Object.entries(statusCounts)
          .filter(([_, v]) => v > 0)
          .map(([status, value]) => ({
            name: status.charAt(0).toUpperCase() + status.slice(1),
            value,
            color: statusColors[status] || "#6B7280",
          }))
      );

      const totalRevenue = ordersRes.data?.reduce((sum, o) => sum + o.total_amount, 0) || 0;
      const totalOrders = ordersRes.data?.length || 0;

      const customerRetention = customersRes.count && customersRes.count > 0
        ? Math.round(((new Set(ordersRes.data?.map(o => o.customer_id).filter(Boolean))).size / customersRes.count) * 100)
        : 0;

      const { data: orderItemsData } = await supabase
        .from("order_items")
        .select("product_name, quantity")
        .gte("created_at", startDate.toISOString());

      const productSales: Record<string, number> = {};
      orderItemsData?.forEach(item => {
        productSales[item.product_name] = (productSales[item.product_name] || 0) + item.quantity;
      });
      const topProduct = Object.entries(productSales).sort((a, b) => b[1] - a[1])[0]?.[0] || "N/A";

      setQuickStats({
        revenueThisMonth: totalRevenue,
        avgOrderValue: totalOrders > 0 ? totalRevenue / totalOrders : 0,
        customerRetention,
        topProduct,
      });

      const fulfillment = [
        { label: "Received", value: statusCounts.received, max: totalOrders || 1 },
        { label: "Processing", value: statusCounts.processing, max: totalOrders || 1 },
        { label: "Shipped", value: statusCounts.shipped, max: totalOrders || 1 },
        { label: "Delivered", value: statusCounts.delivered, max: totalOrders || 1 },
      ];
      setFulfillmentProgress(fulfillment);
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
    } finally {
      setLoading(false);
    }
  }, [dateRange]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  function generateChartData(orders: Order[], days: number) {
    const data: { [key: string]: { orders: number; revenue: number } } = {};
    for (let i = days - 1; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const key = date.toISOString().split("T")[0];
      data[key] = { orders: 0, revenue: 0 };
    }
    orders.forEach((order) => {
      const key = order.created_at.split("T")[0];
      if (data[key]) {
        data[key].orders++;
        data[key].revenue += order.total_amount;
      }
    });
    return Object.entries(data).map(([date, values]) => ({
      date: new Date(date).toLocaleDateString("en-US", { month: "short", day: "numeric" }),
      ...values,
    }));
  }

  function generateActivities(orders: Order[], inquiries: any[]): Activity[] {
    const acts: Activity[] = [];
    orders.slice(0, 5).forEach((order) => {
      acts.push({
        id: `order-${order.id}`,
        type: "new_order",
        title: "New Order",
        description: `${order.order_number} - ${formatCurrency(order.total_amount)}`,
        timestamp: new Date(order.created_at),
      });
    });
    inquiries.slice(0, 3).forEach((inquiry) => {
      acts.push({
        id: `inquiry-${inquiry.id}`,
        type: "inquiry",
        title: "New Inquiry",
        description: inquiry.name,
        timestamp: new Date(inquiry.created_at),
      });
    });
    return acts.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime()).slice(0, 10);
  }

  function getSparklineData(values: number[]): { value: number }[] {
    return values.map((v) => ({ value: v }));
  }

  function exportToCSV() {
    const headers = ["Order #", "Customer", "Total", "Status", "Date"];
    const rows = recentOrders.map((order) => [
      order.order_number,
      order.customer_name,
      order.total_amount.toString(),
      order.status,
      order.created_at,
    ]);
    const csvContent = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `orders-export-${new Date().toISOString().split("T")[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function sortTable(key: string) {
    setSortConfig((prev) =>
      prev?.key === key
        ? prev.direction === "asc"
          ? { key, direction: "desc" }
          : null
        : { key, direction: "asc" }
    );
  }

  const sortedOrders = [...recentOrders].sort((a, b) => {
    if (!sortConfig) return 0;
    const { key, direction } = sortConfig;
    const aVal = a[key as keyof Order];
    const bVal = b[key as keyof Order];
    if (aVal == null || bVal == null) return 0;
    if (aVal < bVal) return direction === "asc" ? -1 : 1;
    if (aVal > bVal) return direction === "asc" ? 1 : -1;
    return 0;
  });

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="rounded-xl bg-white p-6 shadow-lg">
              <div className="skeleton mb-4 h-4 w-24 rounded" />
              <div className="skeleton mb-2 h-8 w-16 rounded" />
              <div className="skeleton h-4 w-20 rounded" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  const sparklineOrders = getSparklineData(chartData.slice(-7).map((d) => d.orders));
  const sparklineRevenue = getSparklineData(chartData.slice(-7).map((d) => d.revenue || 0));

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Breadcrumbs items={[{ label: "Admin" }, { label: "Dashboard" }]} />
          <h1 className="mt-2 text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-sm text-gray-500">Welcome back! Here's what's happening with your business.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 rounded-lg bg-gray-100 p-1">
            {(["7D", "30D", "90D", "YEAR"] as DateRange[]).map((range) => (
              <button
                key={range}
                onClick={() => setDateRange(range)}
                className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                  dateRange === range ? "bg-white text-gray-900 shadow-sm" : "text-gray-600 hover:text-gray-900"
                }`}
              >
                {range}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Calendar className="h-4 w-4" />
            <span>Updated {lastUpdated ? formatDate(lastUpdated.toISOString()) : "never"}</span>
            <button onClick={fetchData} className="rounded-lg p-1.5 hover:bg-gray-100 transition-colors" title="Refresh">
              <RefreshCw className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <StatsCard
          title="Total Products"
          value={stats.totalProducts}
          icon={Package}
          iconColor="bg-primary/10 text-primary"
          sparklineData={getSparklineData([3, 5, 4, 6, 5, 7, 8])}
        />
        <StatsCard
          title="Total Orders"
          value={stats.totalOrders}
          change={12}
          changeLabel="vs last month"
          icon={ShoppingCart}
          iconColor="bg-green-100 text-green-600"
          sparklineData={sparklineOrders}
        />
        <StatsCard
          title="Total Customers"
          value={stats.totalCustomers}
          icon={Users}
          iconColor="bg-blue-100 text-blue-600"
          sparklineData={getSparklineData([2, 4, 3, 5, 6, 5, 7])}
        />
        <StatsCard
          title="Pending Inquiries"
          value={stats.pendingInquiries}
          icon={MessageSquare}
          iconColor="bg-amber-100 text-amber-600"
          sparklineData={getSparklineData([1, 2, 1, 3, 2, 4, 3])}
        />
        <StatsCard
          title="Total Visitors"
          value={visitorCount}
          icon={Eye}
          iconColor="bg-purple-100 text-purple-600"
          sparklineData={getSparklineData([10, 15, 12, 18, 16, 20, 22])}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="rounded-xl bg-white p-5 shadow-lg border border-gray-100"
        >
          <div className="flex items-center gap-3">
            <div className="rounded-full bg-green-100 p-2.5">
              <DollarSign className="h-5 w-5 text-green-600" />
            </div>
            <div>
              <p className="text-xs text-gray-500">Revenue (Period)</p>
              <p className="text-lg font-bold text-gray-900">{formatCurrency(quickStats.revenueThisMonth)}</p>
            </div>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="rounded-xl bg-white p-5 shadow-lg border border-gray-100"
        >
          <div className="flex items-center gap-3">
            <div className="rounded-full bg-blue-100 p-2.5">
              <Target className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <p className="text-xs text-gray-500">Avg Order Value</p>
              <p className="text-lg font-bold text-gray-900">{formatCurrency(quickStats.avgOrderValue)}</p>
            </div>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="rounded-xl bg-white p-5 shadow-lg border border-gray-100"
        >
          <div className="flex items-center gap-3">
            <div className="rounded-full bg-purple-100 p-2.5">
              <Users className="h-5 w-5 text-purple-600" />
            </div>
            <div>
              <p className="text-xs text-gray-500">Customer Retention</p>
              <p className="text-lg font-bold text-gray-900">{quickStats.customerRetention}%</p>
            </div>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="rounded-xl bg-white p-5 shadow-lg border border-gray-100"
        >
          <div className="flex items-center gap-3">
            <div className="rounded-full bg-amber-100 p-2.5">
              <Star className="h-5 w-5 text-amber-600" />
            </div>
            <div>
              <p className="text-xs text-gray-500">Top Product</p>
              <p className="text-lg font-bold text-gray-900 truncate">{quickStats.topProduct || "N/A"}</p>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="rounded-xl bg-white p-6 shadow-lg border border-gray-100"
        >
          <h3 className="mb-4 text-lg font-semibold text-gray-900">Orders & Revenue</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="date" fontSize={12} tickLine={false} />
                <YAxis fontSize={12} tickLine={false} />
                <Tooltip />
                <Line type="monotone" dataKey="orders" stroke="#1E40AF" strokeWidth={2} dot={false} name="Orders" />
                <Line type="monotone" dataKey="revenue" stroke="#0F766E" strokeWidth={2} dot={false} name="Revenue" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="rounded-xl bg-white p-6 shadow-lg border border-gray-100"
        >
          <h3 className="mb-4 text-lg font-semibold text-gray-900">Order Status Distribution</h3>
          <DonutChart data={orderStatusData} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="rounded-xl bg-white p-6 shadow-lg border border-gray-100"
        >
          <h3 className="mb-4 text-lg font-semibold text-gray-900">Fulfillment Progress</h3>
          <div className="space-y-4">
            {fulfillmentProgress.map((item) => (
              <ProgressBar key={item.label} label={item.label} value={item.value} max={item.max} />
            ))}
          </div>
        </motion.div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="rounded-xl bg-white p-6 shadow-lg border border-gray-100"
        >
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900">Recent Orders</h3>
            <div className="flex items-center gap-2">
              <button
                onClick={exportToCSV}
                className="flex items-center gap-1.5 rounded-lg border border-gray-300 px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
              >
                <Download className="h-4 w-4" />
                Export CSV
              </button>
              <Link href="/admin/orders" className="flex items-center gap-1 text-sm text-primary hover:underline">
                View All <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b text-left text-xs font-medium text-gray-500">
                  <th className="pb-3 cursor-pointer hover:text-gray-700" onClick={() => sortTable("order_number")}>
                    <div className="flex items-center gap-1">
                      Order #
                      {sortConfig?.key === "order_number" && (
                        sortConfig.direction === "asc" ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />
                      )}
                    </div>
                  </th>
                  <th className="pb-3 cursor-pointer hover:text-gray-700" onClick={() => sortTable("customer_name")}>
                    <div className="flex items-center gap-1">
                      Customer
                      {sortConfig?.key === "customer_name" && (
                        sortConfig.direction === "asc" ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />
                      )}
                    </div>
                  </th>
                  <th className="pb-3 cursor-pointer hover:text-gray-700" onClick={() => sortTable("total_amount")}>
                    <div className="flex items-center gap-1">
                      Total
                      {sortConfig?.key === "total_amount" && (
                        sortConfig.direction === "asc" ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />
                      )}
                    </div>
                  </th>
                  <th className="pb-3">Status</th>
                  <th className="pb-3 cursor-pointer hover:text-gray-700" onClick={() => sortTable("created_at")}>
                    <div className="flex items-center gap-1">
                      Date
                      {sortConfig?.key === "created_at" && (
                        sortConfig.direction === "asc" ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />
                      )}
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {sortedOrders.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-8 text-center text-gray-500">
                      <div className="flex flex-col items-center">
                        <ShoppingCart className="h-10 w-10 text-gray-300 mb-2" />
                        <p>No orders yet</p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  sortedOrders.slice(0, 5).map((order, index) => (
                    <motion.tr
                      key={order.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: index * 0.05 }}
                      className="border-b last:border-0 hover:bg-gray-50 transition-colors cursor-default"
                    >
                      <td className="py-3 font-medium text-primary">{order.order_number}</td>
                      <td className="py-3">{order.customer_name}</td>
                      <td className="py-3">{formatCurrency(order.total_amount)}</td>
                      <td className="py-3">
                        <span
                          className={`rounded-full px-2 py-1 text-xs font-medium ${
                            order.status === "delivered"
                              ? "bg-green-100 text-green-700"
                              : order.status === "cancelled"
                              ? "bg-red-100 text-red-700"
                              : order.status === "processing"
                              ? "bg-amber-100 text-amber-700"
                              : order.status === "shipped"
                              ? "bg-blue-100 text-blue-700"
                              : "bg-purple-100 text-purple-700"
                          }`}
                        >
                          {order.status}
                        </span>
                      </td>
                      <td className="py-3 text-gray-500">{formatDate(order.created_at)}</td>
                    </motion.tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="rounded-xl bg-white p-6 shadow-lg border border-gray-100"
        >
          <h3 className="mb-4 text-lg font-semibold text-gray-900">Activity Feed</h3>
          <ActivityFeed activities={activities} />
        </motion.div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="rounded-xl bg-white p-6 shadow-lg border border-gray-100"
        >
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900">Low Stock Alerts</h3>
            <Link href="/admin/inventory" className="flex items-center gap-1 text-sm text-primary hover:underline">
              View All <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          {lowStockProducts.length === 0 ? (
            <div className="flex flex-col items-center py-8 text-gray-500">
              <div className="rounded-full bg-green-100 p-4 mb-3">
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
              <p className="text-sm">All products are well stocked!</p>
            </div>
          ) : (
            <div className="space-y-3">
              {lowStockProducts.map((product) => (
                <div
                  key={product.id}
                  className="flex items-center justify-between rounded-lg bg-amber-50 p-3 border border-amber-100 transition-shadow hover:shadow-md"
                >
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="h-5 w-5 text-amber-500" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">{product.name}</p>
                      <p className="text-xs text-gray-500">
                        {product.stock_quantity} left (threshold: {product.low_stock_threshold})
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="rounded-xl bg-white p-6 shadow-lg border border-gray-100"
        >
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900">Recent Inquiries</h3>
            <Link href="/admin/inquiries" className="flex items-center gap-1 text-sm text-primary hover:underline">
              View All <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b text-left text-xs font-medium text-gray-500">
                  <th className="pb-3">Ref #</th>
                  <th className="pb-3">Name</th>
                  <th className="pb-3">Company</th>
                  <th className="pb-3">Status</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {recentInquiries.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="py-8 text-center text-gray-500">
                      <div className="flex flex-col items-center">
                        <MessageSquare className="h-10 w-10 text-gray-300 mb-2" />
                        <p>No inquiries yet</p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  recentInquiries.map((inquiry, index) => (
                    <motion.tr
                      key={inquiry.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: index * 0.05 }}
                      className="border-b last:border-0 hover:bg-gray-50 transition-colors cursor-default"
                    >
                      <td className="py-3 font-medium text-primary">{inquiry.inquiry_number}</td>
                      <td className="py-3">{inquiry.name}</td>
                      <td className="py-3">{inquiry.company_name || "-"}</td>
                      <td className="py-3">
                        <span
                          className={`rounded-full px-2 py-1 text-xs font-medium ${
                            inquiry.status === "pending"
                              ? "bg-amber-100 text-amber-700"
                              : inquiry.status === "closed"
                              ? "bg-gray-100 text-gray-700"
                              : "bg-blue-100 text-blue-700"
                          }`}
                        >
                          {inquiry.status}
                        </span>
                      </td>
                    </motion.tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.7 }}
        className="rounded-xl bg-white p-6 shadow-lg border border-gray-100"
      >
        <h3 className="mb-4 text-lg font-semibold text-gray-900">Quick Actions</h3>
        <div className="flex flex-wrap gap-4">
          <Link
            href="/admin/products/add"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary/90 shadow-sm transition-shadow hover:shadow-md"
          >
            + Add Product
          </Link>
          <Link
            href="/admin/orders/new"
            className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 shadow-sm transition-shadow hover:shadow-md"
          >
            + Create Order
          </Link>
          <Link
            href="/admin/inquiries"
            className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 shadow-sm transition-shadow hover:shadow-md"
          >
            View All Inquiries
          </Link>
          <Link
            href="/admin/testimonials"
            className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 shadow-sm transition-shadow hover:shadow-md"
          >
            Manage Testimonials
          </Link>
        </div>
      </motion.div>
    </div>
  );
}