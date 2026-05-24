"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useToast } from "@/components/ui/use-toast";
import { supabase } from "@/lib/supabase";
import {
  Package,
  Plus,
  X,
  Loader2,
  TrendingUp,
  TrendingDown,
  Minus,
  RotateCcw,
} from "lucide-react";
import type { Product, InventoryLog } from "@/types";
import { formatDate, cn } from "@/lib/utils";

export default function AdminInventoryPage() {
  const { toast } = useToast();
  const [products, setProducts] = useState<Product[]>([]);
  const [inventoryLogs, setInventoryLogs] = useState<InventoryLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [updateForm, setUpdateForm] = useState({
    change_type: "stock_in" as "stock_in" | "stock_out" | "adjustment" | "return",
    quantity: 1,
    batch_number: "",
    reason: "",
  });

  useEffect(() => {
    fetchProducts();
    fetchInventoryLogs();
  }, []);

  async function fetchProducts() {
    try {
      const { data } = await supabase
        .from("products")
        .select("*")
        .order("name");
      setProducts(data || []);
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  }

  async function fetchInventoryLogs() {
    try {
      const { data } = await supabase
        .from("inventory_logs")
        .select("*, product:products(name)")
        .order("created_at", { ascending: false })
        .limit(50);
      setInventoryLogs(data || []);
    } catch (error) {
      console.error("Error fetching inventory logs:", error);
    }
  }

  async function handleUpdateStock() {
    if (!selectedProduct || !updateForm.quantity) return;

    try {
      const newQuantity =
        updateForm.change_type === "stock_in"
          ? selectedProduct.stock_quantity + updateForm.quantity
          : updateForm.change_type === "stock_out"
          ? selectedProduct.stock_quantity - updateForm.quantity
          : updateForm.change_type === "adjustment"
          ? updateForm.quantity
          : selectedProduct.stock_quantity + updateForm.quantity;

      await supabase
        .from("products")
        .update({ stock_quantity: Math.max(0, newQuantity) })
        .eq("id", selectedProduct.id);

      await supabase.from("inventory_logs").insert({
        product_id: selectedProduct.id,
        change_type: updateForm.change_type,
        quantity: updateForm.quantity,
        batch_number: updateForm.batch_number || null,
        reason: updateForm.reason || null,
      });

      toast({ title: "Stock updated successfully", variant: "success" });
      setShowUpdateModal(false);
      setSelectedProduct(null);
      setUpdateForm({
        change_type: "stock_in",
        quantity: 1,
        batch_number: "",
        reason: "",
      });
      fetchProducts();
      fetchInventoryLogs();
    } catch (error) {
      toast({ title: "Error updating stock", variant: "destructive" });
    }
  }

  const getStockColor = (product: Product) => {
    if (product.stock_quantity <= 0) return "text-red-600 bg-red-50";
    if (product.stock_quantity <= product.low_stock_threshold)
      return "text-amber-600 bg-amber-50";
    return "text-green-600 bg-green-50";
  };

  const getStockIcon = (changeType: string) => {
    switch (changeType) {
      case "stock_in":
        return <TrendingUp className="h-4 w-4 text-green-500" />;
      case "stock_out":
        return <TrendingDown className="h-4 w-4 text-red-500" />;
      case "adjustment":
        return <Minus className="h-4 w-4 text-blue-500" />;
      case "return":
        return <RotateCcw className="h-4 w-4 text-purple-500" />;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Inventory</h1>
        <p className="text-sm text-gray-500">Manage stock levels and inventory logs</p>
      </div>

      {/* Products Stock Table */}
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
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr className="text-left text-xs font-medium text-gray-500">
                  <th className="px-4 py-3">Product</th>
                  <th className="px-4 py-3">Current Stock</th>
                  <th className="px-4 py-3">Threshold</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {products.map((product) => (
                  <tr key={product.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3">
                      <p className="font-medium text-gray-900">{product.name}</p>
                      <p className="text-xs text-gray-500">{product.sku}</p>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-lg font-semibold">
                        {product.stock_quantity}
                      </span>{" "}
                      {product.unit}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-500">
                      {product.low_stock_threshold}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={cn(
                          "rounded-full px-3 py-1 text-xs font-medium",
                          getStockColor(product)
                        )}
                      >
                        {product.stock_quantity <= 0
                          ? "Out of Stock"
                          : product.stock_quantity <=
                            product.low_stock_threshold
                          ? "Low Stock"
                          : "In Stock"}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <button
                        onClick={() => {
                          setSelectedProduct(product);
                          setShowUpdateModal(true);
                        }}
                        className="inline-flex items-center gap-1 rounded-lg bg-primary px-3 py-1.5 text-xs font-medium text-white hover:bg-primary/90"
                      >
                        <Plus className="h-3 w-3" /> Update Stock
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </motion.div>

      {/* Inventory Logs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="rounded-xl bg-white shadow-lg"
      >
        <div className="border-b p-4">
          <h3 className="text-lg font-semibold text-gray-900">
            Inventory History
          </h3>
        </div>
        <div className="max-h-96 overflow-y-auto">
          {inventoryLogs.length === 0 ? (
            <div className="p-8 text-center text-gray-500">
              No inventory logs yet
            </div>
          ) : (
            <table className="w-full">
              <thead className="sticky top-0 bg-gray-50 text-left text-xs font-medium text-gray-500">
                <tr>
                  <th className="px-4 py-2">Date</th>
                  <th className="px-4 py-2">Product</th>
                  <th className="px-4 py-2">Type</th>
                  <th className="px-4 py-2">Qty</th>
                  <th className="px-4 py-2">Batch</th>
                  <th className="px-4 py-2">Reason</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {inventoryLogs.map((log) => (
                  <tr key={log.id} className="text-sm">
                    <td className="px-4 py-2 text-gray-500">
                      {formatDate(log.created_at)}
                    </td>
                    <td className="px-4 py-2 font-medium">
                      {(log as any).product?.name || "Unknown"}
                    </td>
                    <td className="px-4 py-2">
                      <div className="flex items-center gap-2">
                        {getStockIcon(log.change_type)}
                        <span className="capitalize">
                          {log.change_type.replace("_", " ")}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-2">
                      {log.change_type === "stock_out" ||
                      log.change_type === "adjustment"
                        ? "-"
                        : "+"}
                      {log.quantity}
                    </td>
                    <td className="px-4 py-2 text-gray-500">
                      {log.batch_number || "-"}
                    </td>
                    <td className="px-4 py-2 text-gray-500">
                      {log.reason || "-"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </motion.div>

      {/* Update Stock Modal */}
      {showUpdateModal && selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl"
          >
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-semibold text-gray-900">
                Update Stock - {selectedProduct.name}
              </h2>
              <button
                onClick={() => {
                  setShowUpdateModal(false);
                  setSelectedProduct(null);
                }}
                className="rounded-lg p-2 hover:bg-gray-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mb-4 rounded-lg bg-gray-50 p-4">
              <p className="text-sm text-gray-600">Current Stock</p>
              <p className="text-2xl font-bold text-gray-900">
                {selectedProduct.stock_quantity} {selectedProduct.unit}
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Change Type
                </label>
                <select
                  value={updateForm.change_type}
                  onChange={(e) =>
                    setUpdateForm({
                      ...updateForm,
                      change_type: e.target.value as any,
                    })
                  }
                  className="w-full rounded-lg border px-4 py-2.5"
                >
                  <option value="stock_in">Stock In</option>
                  <option value="stock_out">Stock Out</option>
                  <option value="adjustment">Adjustment</option>
                  <option value="return">Return</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Quantity *
                </label>
                <input
                  type="number"
                  min={1}
                  value={updateForm.quantity}
                  onChange={(e) =>
                    setUpdateForm({
                      ...updateForm,
                      quantity: parseInt(e.target.value) || 1,
                    })
                  }
                  className="w-full rounded-lg border px-4 py-2.5"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Batch Number (Optional)
                </label>
                <input
                  value={updateForm.batch_number}
                  onChange={(e) =>
                    setUpdateForm({
                      ...updateForm,
                      batch_number: e.target.value,
                    })
                  }
                  className="w-full rounded-lg border px-4 py-2.5"
                  placeholder="e.g., BATCH-2025-001"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Reason (Optional)
                </label>
                <input
                  value={updateForm.reason}
                  onChange={(e) =>
                    setUpdateForm({ ...updateForm, reason: e.target.value })
                  }
                  className="w-full rounded-lg border px-4 py-2.5"
                  placeholder="e.g., New shipment received"
                />
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-3 border-t pt-4">
              <button
                onClick={() => {
                  setShowUpdateModal(false);
                  setSelectedProduct(null);
                }}
                className="rounded-lg border px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={handleUpdateStock}
                className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary/90"
              >
                Update Stock
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}