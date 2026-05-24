"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { useToast } from "@/components/ui/use-toast";
import { supabase, generateSlug } from "@/lib/supabase";
import { Loader2, Plus, X, Image as ImageIcon, Upload } from "lucide-react";
import type { Product, Category, ProductFormData } from "@/types";
import { cn } from "@/lib/utils";

interface ProductFormProps {
  product?: Product | null;
  categories: Category[];
  onSuccess: () => void;
  onCancel: () => void;
}

export function ProductForm({
  product,
  categories,
  onSuccess,
  onCancel,
}: ProductFormProps) {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [specs, setSpecs] = useState<{ key: string; value: string }[]>(
    Object.entries(product?.specifications || {}).map(([key, value]) => ({
      key,
      value: value as string,
    }))
  );
  const [applications, setApplications] = useState<string[]>(
    product?.applications || []
  );
  const [certifications, setCertifications] = useState<string[]>(
    product?.certifications || []
  );
  const [tags, setTags] = useState<string[]>(product?.tags || []);
  const [imagePreview, setImagePreview] = useState<string>(
    product?.image_url || ""
  );

  const { register, handleSubmit, setValue, watch } = useForm<ProductFormData>({
    defaultValues: {
      name: product?.name || "",
      brand: product?.brand || "",
      category_id: product?.category_id || "",
      sku: product?.sku || "",
      pack_size: product?.pack_size || "",
      unit: product?.unit || "kg",
      min_order_qty: product?.min_order_qty || 1,
      price: product?.price?.toString() || "",
      short_description: product?.short_description || "",
      full_description: product?.full_description || "",
      image_url: product?.image_url || "",
      is_active: product?.is_active ?? true,
      is_featured: product?.is_featured ?? false,
      stock_quantity: product?.stock_quantity || 0,
      low_stock_threshold: product?.low_stock_threshold || 10,
    },
  });

  const addSpec = () => {
    setSpecs([...specs, { key: "", value: "" }]);
  };

  const removeSpec = (index: number) => {
    setSpecs(specs.filter((_, i) => i !== index));
  };

  const updateSpec = (
    index: number,
    field: "key" | "value",
    value: string
  ) => {
    const updated = [...specs];
    updated[index] = { ...updated[index], [field]: value };
    setSpecs(updated);
  };

  const addTag = (
    setter: React.Dispatch<React.SetStateAction<string[]>>,
    value: string
  ) => {
    if (value.trim()) {
      setter((prev) => [...prev, value.trim()]);
    }
  };

  const removeTag = (
    setter: React.Dispatch<React.SetStateAction<string[]>>,
    tag: string
  ) => {
    setter((prev) => prev.filter((t) => t !== tag));
  };

  const onSubmit = async (data: ProductFormData) => {
    setLoading(true);
    try {
      const specifications: Record<string, string> = {};
      specs.forEach(({ key, value }) => {
        if (key.trim()) {
          specifications[key.trim()] = value;
        }
      });

      const productData = {
        name: data.name,
        slug: generateSlug(data.name),
        brand: data.brand,
        category_id: data.category_id,
        sku: data.sku,
        pack_size: data.pack_size,
        unit: data.unit,
        min_order_qty: data.min_order_qty,
        price: data.price ? parseFloat(data.price) : null,
        short_description: data.short_description,
        full_description: data.full_description,
        specifications,
        applications,
        certifications,
        tags,
        image_url: data.image_url,
        is_active: data.is_active,
        is_featured: data.is_featured,
        stock_quantity: data.stock_quantity,
        low_stock_threshold: data.low_stock_threshold,
        updated_at: new Date().toISOString(),
      };

      if (product) {
        await supabase
          .from("products")
          .update(productData)
          .eq("id", product.id);
        toast({ title: "Product updated successfully", variant: "success" });
      } else {
        await supabase.from("products").insert(productData);
        toast({ title: "Product created successfully", variant: "success" });
      }

      onSuccess();
    } catch (error) {
      console.error("Error saving product:", error);
      toast({ title: "Error saving product", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Product Name *
          </label>
          <input
            {...register("name", { required: true })}
            className="w-full rounded-lg border px-4 py-2.5 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Brand *
          </label>
          <input
            {...register("brand", { required: true })}
            className="w-full rounded-lg border px-4 py-2.5 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Category *
          </label>
          <select
            {...register("category_id", { required: true })}
            className="w-full rounded-lg border px-4 py-2.5 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          >
            <option value="">Select category</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            SKU *
          </label>
          <input
            {...register("sku", { required: true })}
            className="w-full rounded-lg border px-4 py-2.5 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Pack Size
          </label>
          <input
            {...register("pack_size")}
            placeholder="e.g., 25 kg"
            className="w-full rounded-lg border px-4 py-2.5 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Unit
          </label>
          <select
            {...register("unit")}
            className="w-full rounded-lg border px-4 py-2.5 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          >
            <option value="kg">kg</option>
            <option value="bag">bag</option>
            <option value="pack">pack</option>
            <option value="liter">liter</option>
            <option value="piece">piece</option>
          </select>
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Min. Order Qty
          </label>
          <input
            type="number"
            {...register("min_order_qty")}
            min={1}
            className="w-full rounded-lg border px-4 py-2.5 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
        </div>
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700">
          Price (Leave blank for "Quote on Request")
        </label>
        <input
          type="number"
          {...register("price")}
          step="0.01"
          className="w-full rounded-lg border px-4 py-2.5 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700">
          Short Description *
        </label>
        <textarea
          {...register("short_description", { required: true })}
          rows={2}
          maxLength={200}
          className="w-full rounded-lg border px-4 py-2.5 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700">
          Full Description
        </label>
        <textarea
          {...register("full_description")}
          rows={4}
          className="w-full rounded-lg border px-4 py-2.5 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
        />
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Stock Quantity
          </label>
          <input
            type="number"
            {...register("stock_quantity")}
            min={0}
            className="w-full rounded-lg border px-4 py-2.5 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Low Stock Threshold
          </label>
          <input
            type="number"
            {...register("low_stock_threshold")}
            min={0}
            className="w-full rounded-lg border px-4 py-2.5 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
        </div>
      </div>

      {/* Specifications */}
      <div>
        <div className="mb-2 flex items-center justify-between">
          <label className="text-sm font-medium text-gray-700">
            Specifications
          </label>
          <button
            type="button"
            onClick={addSpec}
            className="flex items-center gap-1 text-sm text-primary hover:underline"
          >
            <Plus className="h-4 w-4" /> Add Row
          </button>
        </div>
        <div className="space-y-2">
          {specs.map((spec, index) => (
            <div key={index} className="flex gap-2">
              <input
                value={spec.key}
                onChange={(e) => updateSpec(index, "key", e.target.value)}
                placeholder="Key (e.g., Purity)"
                className="flex-1 rounded-lg border px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
              <input
                value={spec.value}
                onChange={(e) => updateSpec(index, "value", e.target.value)}
                placeholder="Value (e.g., ≥ 99%)"
                className="flex-1 rounded-lg border px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
              <button
                type="button"
                onClick={() => removeSpec(index)}
                className="rounded-lg p-2 text-red-500 hover:bg-red-50"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Image Upload */}
      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700">
          Product Image
        </label>
        <div className="rounded-xl border-2 border-dashed border-gray-200 bg-gray-50/50 p-6 transition-colors hover:border-primary/50">
          <div className="flex flex-col items-center justify-center gap-4">
            {imagePreview ? (
              <div className="relative group">
                <img
                  src={imagePreview}
                  alt="Product preview"
                  className="h-48 w-auto max-w-full rounded-lg object-contain"
                  onError={() => setImagePreview("")}
                />
                <button
                  type="button"
                  onClick={() => {
                    setImagePreview("");
                    setValue("image_url", "");
                  }}
                  className="absolute -right-2 -top-2 rounded-full bg-red-500 p-1.5 text-white shadow-lg opacity-0 transition-opacity group-hover:opacity-100 hover:bg-red-600"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <div className="flex h-48 w-full max-w-md items-center justify-center rounded-lg bg-white">
                <div className="text-center">
                  <ImageIcon className="mx-auto mb-3 h-12 w-12 text-gray-300" />
                  <p className="text-sm text-gray-500">
                    Enter image URL below to preview
                  </p>
                </div>
              </div>
            )}
            <div className="w-full max-w-md">
              <div className="relative">
                <Upload className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <input
                  {...register("image_url")}
                  placeholder="https://... (paste image URL here)"
                  className="w-full rounded-lg border bg-white px-4 py-2.5 pl-10 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  onChange={(e) => {
                    const value = e.target.value;
                    setValue("image_url", value);
                    if (value) {
                      setImagePreview(value);
                    }
                  }}
                />
              </div>
              <p className="mt-2 text-xs text-gray-400">
                Paste a direct image URL. For actual file upload, configure Supabase Storage.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Toggles */}
      <div className="flex gap-6">
        <label className="flex items-center gap-2">
          <input type="checkbox" {...register("is_active")} className="rounded" />
          <span className="text-sm text-gray-700">Active</span>
        </label>
        <label className="flex items-center gap-2">
          <input type="checkbox" {...register("is_featured")} className="rounded" />
          <span className="text-sm text-gray-700">Featured</span>
        </label>
      </div>

      {/* Actions */}
      <div className="flex justify-end gap-3 border-t pt-4">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg border px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={loading}
          className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary/90 disabled:opacity-50"
        >
          {loading ? (
            <span className="flex items-center gap-2">
              <Loader2 className="h-4 w-4 animate-spin" /> Saving...
            </span>
          ) : (
            product ? "Update Product" : "Create Product"
          )}
        </button>
      </div>
    </form>
  );
}