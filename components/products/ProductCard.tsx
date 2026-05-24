"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import {
  Package,
  ShoppingCart,
  Heart,
  Check,
  Star,
  Shield,
  Award,
  CheckCircle,
} from "lucide-react";
import { Product } from "@/types";
import {
  getStockStatus,
  getStockStatusLabel,
  getStockStatusColor,
} from "@/lib/utils";
import { useCart } from "@/lib/cart-context";

interface ProductCardProps {
  product: Product;
  index?: number;
  showCompare?: boolean;
  onCompareToggle?: (product: Product) => void;
  isComparing?: boolean;
}

interface WishlistState {
  [productId: string]: boolean;
}

export function ProductCard({
  product,
  index = 0,
  showCompare = false,
  onCompareToggle,
  isComparing = false,
}: ProductCardProps) {
  const { addToCart, itemCount } = useCart();
  const [isAdding, setIsAdding] = useState(false);
  const [showAdded, setShowAdded] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [wishlist, setWishlist] = useState<WishlistState>({});

  const stockStatus = getStockStatus(
    product.stock_quantity,
    product.low_stock_threshold
  );

  useEffect(() => {
    const stored = localStorage.getItem("wishlist");
    if (stored) {
      try {
        setWishlist(JSON.parse(stored));
      } catch {
        setWishlist({});
      }
    }
  }, []);

  useEffect(() => {
    if (Object.keys(wishlist).length > 0) {
      localStorage.setItem("wishlist", JSON.stringify(wishlist));
    }
  }, [wishlist]);

  const isLowStock = product.stock_quantity <= (product.low_stock_threshold || 10);
  const hasDiscount = product.price && product.price < 100;
  const isNew =
    product.created_at &&
    new Date(product.created_at) > new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const newWishlist = { ...wishlist, [product.id]: !wishlist[product.id] };
    setWishlist(newWishlist);
  };

  const handleCompareToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (onCompareToggle) {
      onCompareToggle(product);
    }
  };

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsAdding(true);
    await new Promise((resolve) => setTimeout(resolve, 300));
    addToCart(product, quantity);
    setIsAdding(false);
    setShowAdded(true);
    setTimeout(() => setShowAdded(false), 1500);
  };

  const incrementQuantity = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setQuantity((q) => q + 1);
  };

  const decrementQuantity = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (quantity > 1) {
      setQuantity((q) => q - 1);
    }
  };

  const renderStars = (rating: number = 4) => {
    return (
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`h-3 w-3 ${
              star <= rating
                ? "fill-amber-400 text-amber-400"
                : "fill-gray-200 text-gray-200"
            }`}
          />
        ))}
        <span className="ml-1 text-xs text-gray-500">(128)</span>
      </div>
    );
  };

  const renderTrustBadges = () => {
    const badges: { icon: typeof Shield; label: string }[] = [];
    if (product.certifications?.includes("ISO")) {
      badges.push({ icon: Shield, label: "ISO Certified" });
    }
    if (product.certifications?.includes("Halal")) {
      badges.push({ icon: Award, label: "Halal" });
    }
    if (product.certifications?.includes("Kosher")) {
      badges.push({ icon: CheckCircle, label: "Kosher" });
    }
    return badges;
  };

  const trustBadges = renderTrustBadges();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="relative"
    >
      <div className="group h-full rounded-xl bg-white p-4 shadow-lg transition-all hover:-translate-y-1 hover:shadow-xl">
        {/* Compare Checkbox */}
        {showCompare && (
          <div className="absolute left-3 top-3 z-20">
            <button
              onClick={handleCompareToggle}
              className={`flex h-6 w-6 items-center justify-center rounded-md border-2 transition-all ${
                isComparing
                  ? "border-primary bg-primary text-white"
                  : "border-gray-300 bg-white/80 hover:border-primary"
              }`}
            >
              {isComparing && <Check className="h-3.5 w-3.5" />}
            </button>
          </div>
        )}

        {/* Wishlist Button */}
        <button
          onClick={handleWishlistToggle}
          className="absolute right-3 top-3 z-20 rounded-full bg-white/90 p-2 shadow transition-all hover:scale-110 hover:bg-white"
        >
          <Heart
            className={`h-4 w-4 transition-colors ${
              wishlist[product.id]
                ? "fill-red-500 text-red-500"
                : "text-gray-400 hover:text-red-500"
            }`}
          />
        </button>

        {/* Image */}
        <div className="relative mb-4 aspect-square overflow-hidden rounded-lg bg-gray-100">
          <Image
            src={product.image_url || "https://picsum.photos/seed/product/400/300"}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110 group-hover:shadow-[0_0_30px_rgba(0,0,0,0.15)]"
          />

          {/* Badges */}
          <div className="absolute left-3 top-3 flex flex-col gap-1.5">
            {product.is_featured && (
              <span className="rounded-full bg-accent px-2.5 py-1 text-xs font-semibold text-accent-foreground shadow-md">
                Featured
              </span>
            )}
            {hasDiscount && (
              <span className="rounded-full bg-red-500 px-2.5 py-1 text-xs font-semibold text-white shadow-md">
                Sale
              </span>
            )}
            {isNew && (
              <span className="rounded-full bg-emerald-500 px-2.5 py-1 text-xs font-semibold text-white shadow-md">
                New
              </span>
            )}
          </div>

          {/* Quick Add Overlay */}
          <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center gap-3"
            >
              <div className="flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 shadow-lg backdrop-blur-sm">
                <button
                  onClick={decrementQuantity}
                  className="flex h-7 w-7 items-center justify-center rounded-full bg-gray-100 text-gray-600 transition-colors hover:bg-gray-200"
                >
                  -
                </button>
                <span className="w-8 text-center font-semibold">{quantity}</span>
                <button
                  onClick={incrementQuantity}
                  className="flex h-7 w-7 items-center justify-center rounded-full bg-gray-100 text-gray-600 transition-colors hover:bg-gray-200"
                >
                  +
                </button>
              </div>
              <button
                onClick={handleAddToCart}
                disabled={isAdding}
                className="flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-white shadow-lg transition-all hover:bg-primary/90 disabled:opacity-70"
              >
                {isAdding ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity }}
                    className="h-4 w-4 rounded-full border-2 border-white/30 border-t-white"
                  />
                ) : showAdded ? (
                  <>
                    <Check className="h-4 w-4" />
                    Added!
                  </>
                ) : (
                  <>
                    <ShoppingCart className="h-4 w-4" />
                    Add to Cart
                  </>
                )}
              </button>
            </motion.div>
          </div>

          {/* Stock Status */}
          <div className="absolute bottom-2 right-2 rounded-full bg-white/90 px-2.5 py-1 text-xs font-medium text-gray-700 shadow-md backdrop-blur-sm">
            <Package className="mr-1 inline h-3 w-3" />
            {product.stock_quantity} in stock
          </div>
        </div>

        {/* Content */}
        <div className="space-y-3">
          {/* Brand & Stock Status */}
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
              {product.brand || "Standard"}
            </span>
            {isLowStock && (
              <span className="rounded-full bg-amber-100 px-2.5 py-1 text-xs font-medium text-amber-700">
                Only {product.stock_quantity} left
              </span>
            )}
          </div>

          {/* Rating */}
          <div className="flex items-center gap-2">
            {renderStars(4)}
          </div>

          {/* Product Name */}
          <h3 className="font-semibold text-gray-900 line-clamp-2">
            {product.name}
          </h3>

          {/* Pack Size */}
          <p className="text-sm text-gray-500">
            {product.pack_size} • {product.unit}
          </p>

          {/* Trust Badges */}
          {trustBadges.length > 0 && (
            <div className="flex items-center gap-2">
              {trustBadges.map((badge, idx) => (
                <span
                  key={idx}
                  className="flex items-center gap-1 rounded bg-gray-50 px-2 py-0.5 text-xs text-gray-600"
                  title={badge.label}
                >
                  <badge.icon className="h-3 w-3" />
                  {badge.label}
                </span>
              ))}
            </div>
          )}

          {/* Price */}
          <div className="flex items-baseline gap-2">
            {product.price ? (
              <>
                <span className="text-xl font-bold text-gray-900">
                  ${product.price.toFixed(2)}
                </span>
                {hasDiscount && (
                  <span className="text-sm text-gray-400 line-through">
                    $120.00
                  </span>
                )}
              </>
            ) : (
              <span className="text-sm font-medium text-gray-500">
                Quote on Request
              </span>
            )}
          </div>

          {/* Description */}
          <p className="line-clamp-2 text-sm text-gray-600">
            {product.short_description}
          </p>

          {/* Applications Tags */}
          {product.applications && product.applications.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {product.applications.slice(0, 3).map((app) => (
                <span
                  key={app}
                  className="rounded bg-gray-100 px-2 py-0.5 text-xs text-gray-600"
                >
                  {app}
                </span>
              ))}
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-2 pt-2">
            <Link
              href={`/products/${product.slug}`}
              className="flex-1 items-center justify-center gap-2 rounded-lg border border-primary px-3 py-2.5 text-sm font-medium text-primary transition-all hover:bg-primary hover:text-white"
            >
              View Details
            </Link>
            <button
              onClick={handleAddToCart}
              disabled={isAdding}
              className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-accent px-3 py-2.5 text-sm font-medium text-accent-foreground transition-all hover:bg-accent/90 disabled:opacity-70"
            >
              {isAdding ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity }}
                  className="h-4 w-4 rounded-full border-2 border-white/30 border-t-white"
                />
              ) : showAdded ? (
                <>
                  <Check className="h-4 w-4" />
                  Added
                </>
              ) : (
                <>
                  <ShoppingCart className="h-4 w-4" />
                  Add
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}