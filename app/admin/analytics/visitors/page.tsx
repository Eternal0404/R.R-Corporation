"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { supabase } from "@/lib/supabase";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { Users, Eye, Clock, Globe } from "lucide-react";

interface VisitorData {
  id: string;
  session_id: string;
  page_url: string;
  referrer: string | null;
  visited_at: string;
}

interface PageViewStat {
  page_url: string;
  views: number;
  unique_sessions: number;
}

export default function VisitorsAnalyticsPage() {
  const [visitors, setVisitors] = useState<VisitorData[]>([]);
  const [loading, setLoading] = useState(true);
  const [totalVisitors, setTotalVisitors] = useState(0);
  const [uniqueSessions, setUniqueSessions] = useState(0);
  const [totalPageViews, setTotalPageViews] = useState(0);

  useEffect(() => {
    fetchVisitorData();
  }, []);

  async function fetchVisitorData() {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from("visitors")
        .select("*")
        .order("visited_at", { ascending: false });

      if (error) throw error;

      setVisitors(data || []);

      const sessions = new Set(data?.map((v) => v.session_id) || []);
      setTotalVisitors(data?.length || 0);
      setUniqueSessions(sessions.size);
      setTotalPageViews(data?.length || 0);
    } catch (error) {
      console.error("Error fetching visitor data:", error);
    } finally {
      setLoading(false);
    }
  }

  const getVisitorsOverTime = () => {
    const days = 30;
    const data: { [key: string]: { date: string; visitors: number; pageViews: number } } = {};

    for (let i = days - 1; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const key = date.toISOString().split("T")[0];
      data[key] = { date: key, visitors: 0, pageViews: 0 };
    }

    visitors.forEach((visitor) => {
      const key = visitor.visited_at.split("T")[0];
      if (data[key]) {
        data[key].visitors++;
        data[key].pageViews++;
      }
    });

    return Object.entries(data).map(([_, values]) => ({
      date: new Date(values.date).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      }),
      visitors: values.visitors,
      pageViews: values.pageViews,
    }));
  };

  const getTopPages = (): PageViewStat[] => {
    const pageStats: { [key: string]: { views: number; sessions: Set<string> } } = {};

    visitors.forEach((visitor) => {
      if (!pageStats[visitor.page_url]) {
        pageStats[visitor.page_url] = { views: 0, sessions: new Set() };
      }
      pageStats[visitor.page_url].views++;
      pageStats[visitor.page_url].sessions.add(visitor.session_id);
    });

    return Object.entries(pageStats)
      .map(([page_url, stats]) => ({
        page_url,
        views: stats.views,
        unique_sessions: stats.sessions.size,
      }))
      .sort((a, b) => b.views - a.views)
      .slice(0, 10);
  };

  const getRecentActivity = () => {
    return visitors.slice(0, 20).map((visitor) => ({
      session_id: visitor.session_id.substring(0, 8) + "...",
      page_url: visitor.page_url,
      visited_at: new Date(visitor.visited_at).toLocaleString("en-US", {
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }),
    }));
  };

  const visitorsOverTimeData = getVisitorsOverTime();
  const topPagesData = getTopPages();
  const recentActivityData = getRecentActivity();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Visitor Analytics</h1>
        <p className="text-sm text-gray-500">Track website traffic and user engagement</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="rounded-xl bg-white p-6 shadow-lg"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Visitors</p>
              <p className="mt-1 text-2xl font-bold text-gray-900">{totalVisitors}</p>
            </div>
            <div className="rounded-full bg-blue-100 p-3">
              <Users className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="rounded-xl bg-white p-6 shadow-lg"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Unique Sessions</p>
              <p className="mt-1 text-2xl font-bold text-gray-900">{uniqueSessions}</p>
            </div>
            <div className="rounded-full bg-green-100 p-3">
              <Clock className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="rounded-xl bg-white p-6 shadow-lg"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Page Views</p>
              <p className="mt-1 text-2xl font-bold text-gray-900">{totalPageViews}</p>
            </div>
            <div className="rounded-full bg-purple-100 p-3">
              <Eye className="h-6 w-6 text-purple-600" />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="rounded-xl bg-white p-6 shadow-lg"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Avg Pages/Session</p>
              <p className="mt-1 text-2xl font-bold text-gray-900">
                {uniqueSessions > 0 ? (totalPageViews / uniqueSessions).toFixed(1) : "0"}
              </p>
            </div>
            <div className="rounded-full bg-amber-100 p-3">
              <Globe className="h-6 w-6 text-amber-600" />
            </div>
          </div>
        </motion.div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="rounded-xl bg-white p-6 shadow-lg"
        >
          <h3 className="mb-4 text-lg font-semibold text-gray-900">
            Visitor Trend (Last 30 Days)
          </h3>
          <div className="h-64">
            {loading ? (
              <div className="flex h-full items-center justify-center">
                <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={visitorsOverTimeData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" fontSize={12} />
                  <YAxis fontSize={12} />
                  <Tooltip />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="visitors"
                    stroke="#1E40AF"
                    strokeWidth={2}
                    name="Visitors"
                  />
                  <Line
                    type="monotone"
                    dataKey="pageViews"
                    stroke="#0F766E"
                    strokeWidth={2}
                    name="Page Views"
                  />
                </LineChart>
              </ResponsiveContainer>
            )}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="rounded-xl bg-white p-6 shadow-lg"
        >
          <h3 className="mb-4 text-lg font-semibold text-gray-900">Top Pages</h3>
          <div className="h-64">
            {loading ? (
              <div className="flex h-full items-center justify-center">
                <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
              </div>
            ) : topPagesData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={topPagesData.slice(0, 5)} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" fontSize={12} />
                  <YAxis
                    dataKey="page_url"
                    type="category"
                    fontSize={10}
                    width={120}
                    tickFormatter={(value) =>
                      value.length > 20 ? value.substring(0, 20) + "..." : value
                    }
                  />
                  <Tooltip />
                  <Bar dataKey="views" fill="#1E40AF" name="Views" />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex h-full items-center justify-center text-gray-500">
                No page data available
              </div>
            )}
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="rounded-xl bg-white p-6 shadow-lg"
      >
        <h3 className="mb-4 text-lg font-semibold text-gray-900">Recent Activity</h3>
        {loading ? (
          <div className="flex items-center justify-center py-8">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
          </div>
        ) : recentActivityData.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b text-left text-xs font-medium text-gray-500">
                  <th className="pb-3">Session</th>
                  <th className="pb-3">Page</th>
                  <th className="pb-3">Time</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {recentActivityData.map((activity, index) => (
                  <tr key={index} className="border-b last:border-0">
                    <td className="py-3 font-mono text-gray-600">{activity.session_id}</td>
                    <td className="py-3">{activity.page_url}</td>
                    <td className="py-3 text-gray-500">{activity.visited_at}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="py-8 text-center text-gray-500">No visitor data yet</p>
        )}
      </motion.div>
    </div>
  );
}