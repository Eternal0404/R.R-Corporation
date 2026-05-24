"use client";

import { motion } from "framer-motion";
import {
  ShoppingCart,
  MessageSquare,
  Package,
  UserPlus,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import { formatDate } from "@/lib/utils";

export type ActivityType =
  | "new_order"
  | "inquiry"
  | "product_added"
  | "customer_added"
  | "order_delivered"
  | "low_stock";

export interface Activity {
  id: string;
  type: ActivityType;
  title: string;
  description: string;
  timestamp: Date;
}

interface ActivityFeedProps {
  activities: Activity[];
}

const activityConfig: Record<
  ActivityType,
  { icon: typeof ShoppingCart; color: string; bgColor: string }
> = {
  new_order: {
    icon: ShoppingCart,
    color: "text-blue-600",
    bgColor: "bg-blue-100",
  },
  inquiry: {
    icon: MessageSquare,
    color: "text-amber-600",
    bgColor: "bg-amber-100",
  },
  product_added: {
    icon: Package,
    color: "text-green-600",
    bgColor: "bg-green-100",
  },
  customer_added: {
    icon: UserPlus,
    color: "text-purple-600",
    bgColor: "bg-purple-100",
  },
  order_delivered: {
    icon: CheckCircle,
    color: "text-teal-600",
    bgColor: "bg-teal-100",
  },
  low_stock: {
    icon: AlertCircle,
    color: "text-red-600",
    bgColor: "bg-red-100",
  },
};

function groupActivitiesByTime(activities: Activity[]) {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  const weekAgo = new Date(today);
  weekAgo.setDate(weekAgo.getDate() - 7);

  const groups: { title: string; items: Activity[] }[] = [
    { title: "Today", items: [] },
    { title: "Yesterday", items: [] },
    { title: "This Week", items: [] },
    { title: "Earlier", items: [] },
  ];

  activities.forEach((activity) => {
    const actDate = new Date(activity.timestamp);
    if (actDate >= today) {
      groups[0].items.push(activity);
    } else if (actDate >= yesterday) {
      groups[1].items.push(activity);
    } else if (actDate >= weekAgo) {
      groups[2].items.push(activity);
    } else {
      groups[3].items.push(activity);
    }
  });

  return groups.filter((g) => g.items.length > 0);
}

export function ActivityFeed({ activities }: ActivityFeedProps) {
  const grouped = groupActivitiesByTime(activities);

  if (activities.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-8 text-gray-500">
        <div className="rounded-full bg-gray-100 p-4">
          <ShoppingCart className="h-8 w-8 text-gray-400" />
        </div>
        <p className="mt-3 text-sm">No recent activity</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {grouped.map((group) => (
        <div key={group.title}>
          <h4 className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-500">
            {group.title}
          </h4>
          <div className="space-y-2">
            {group.items.map((activity, index) => {
              const config = activityConfig[activity.type];
              const Icon = config.icon;
              return (
                <motion.div
                  key={activity.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="flex items-start gap-3 rounded-lg p-3 transition-colors hover:bg-gray-50"
                >
                  <div
                    className={`rounded-full p-2 ${config.bgColor}`}
                  >
                    <Icon className={`h-4 w-4 ${config.color}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900">
                      {activity.title}
                    </p>
                    <p className="text-xs text-gray-500 truncate">
                      {activity.description}
                    </p>
                    <p className="mt-1 text-xs text-gray-400">
                      {formatDate(activity.timestamp.toISOString())}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

interface DonutChartProps {
  data: { name: string; value: number; color: string }[];
  title?: string;
}

export function DonutChart({ data, title }: DonutChartProps) {
  const total = data.reduce((sum, d) => sum + d.value, 0);
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  let cumulativeOffset = 0;

  if (total === 0) {
    return (
      <div className="flex flex-col items-center justify-center">
        {title && <h4 className="mb-4 text-sm font-medium text-gray-700">{title}</h4>}
        <div className="relative h-32 w-32 rounded-full bg-gray-100 flex items-center justify-center">
          <p className="text-sm text-gray-500">No data</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center">
      {title && <h4 className="mb-4 text-sm font-medium text-gray-700">{title}</h4>}
      <div className="relative h-32 w-32">
        <svg width="128" height="128" viewBox="0 0 128 128">
          {data.map((segment, index) => {
            const percentage = segment.value / total;
            const strokeLength = percentage * circumference;
            const strokeOffset = cumulativeOffset;
            cumulativeOffset += strokeLength;
            return (
              <circle
                key={index}
                cx="64"
                cy="64"
                r={radius}
                fill="none"
                stroke={segment.color}
                strokeWidth="16"
                strokeDasharray={`${strokeLength} ${circumference - strokeLength}`}
                strokeDashoffset={-strokeOffset}
                transform="rotate(-90 64 64)"
              />
            );
          })}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-bold text-gray-900">{total}</span>
          <span className="text-xs text-gray-500">Total</span>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap justify-center gap-3">
        {data.map((segment, index) => (
          <div key={index} className="flex items-center gap-1">
            <div
              className="h-3 w-3 rounded-full"
              style={{ backgroundColor: segment.color }}
            />
            <span className="text-xs text-gray-600">
              {segment.name} ({segment.value})
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

interface ProgressBarProps {
  label: string;
  value: number;
  max: number;
  color?: string;
}

export function ProgressBar({ label, value, max, color = "#1E40AF" }: ProgressBarProps) {
  const percentage = max > 0 ? Math.min((value / max) * 100, 100) : 0;
  return (
    <div className="space-y-1">
      <div className="flex justify-between text-sm">
        <span className="text-gray-600">{label}</span>
        <span className="font-medium text-gray-900">
          {value} / {max}
        </span>
      </div>
      <div className="h-2 rounded-full bg-gray-100">
        <div
          className="h-2 rounded-full transition-all duration-300"
          style={{ width: `${percentage}%`, backgroundColor: color }}
        />
      </div>
    </div>
  );
}