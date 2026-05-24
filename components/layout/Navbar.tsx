"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  Phone,
  Mail,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Products", href: "/products" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 w-full transition-all duration-500",
        isScrolled
          ? "bg-white/90 backdrop-blur-xl shadow-lg shadow-gray-200/50"
          : "bg-white"
      )}
    >
      {/* Top bar */}
      <div className="hidden bg-gradient-to-r from-primary via-primary/95 to-secondary lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2">
          <div className="flex items-center gap-6 text-sm text-white/90">
            <span className="flex items-center gap-2 hover:text-white transition-colors">
              <Phone className="h-3.5 w-3.5" />
              +880 1711699978
            </span>
            <span className="flex items-center gap-2 hover:text-white transition-colors">
              <Mail className="h-3.5 w-3.5" />
              info@rrcorporation.com
            </span>
          </div>
          <div className="flex items-center gap-4 text-xs text-white/70">
            <span>Available 24/7</span>
          </div>
        </div>
      </div>

      {/* Main navbar */}
      <nav className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="group flex items-center gap-3">
            <div className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary shadow-lg shadow-primary/30 transition-all duration-300 group-hover:shadow-xl group-hover:shadow-primary/40 group-hover:scale-105">
              <span className="text-xl font-bold text-white">R</span>
              <div className="absolute -inset-0.5 rounded-xl bg-gradient-to-br from-primary to-secondary opacity-30 blur-sm" />
            </div>
            <div className="relative">
              <span className="text-xl font-bold text-primary">R.R</span>
              <span className="absolute -bottom-1 left-0 w-full text-[10px] text-muted-foreground">
                Corporation
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-2 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "group relative rounded-lg px-4 py-2.5 text-sm font-medium transition-all duration-200",
                  pathname === link.href
                    ? "text-primary"
                    : "text-gray-600 hover:text-primary"
                )}
              >
                {pathname === link.href && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute inset-0 rounded-lg bg-primary/10"
                    transition={{ type: "spring", duration: 0.5 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  {link.name}
                  {pathname === link.href && (
                    <Sparkles className="h-3 w-3 text-primary" />
                  )}
                </span>
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden items-center gap-4 lg:flex">
            <Link
              href="/inquiry"
              className="group relative overflow-hidden rounded-xl bg-gradient-to-r from-accent to-amber-500 px-6 py-2.5 text-sm font-semibold text-accent-foreground shadow-lg shadow-accent/30 transition-all duration-300 hover:shadow-xl hover:shadow-accent/40 hover:scale-105"
            >
              <span className="relative z-10 flex items-center gap-2">
                Request Quote
                <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
              <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-amber-500 to-accent transition-transform duration-500 group-hover:translate-x-0" />
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="rounded-xl bg-gray-100/80 p-2.5 text-gray-700 transition-all hover:bg-gray-200 lg:hidden backdrop-blur-sm"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden bg-white/95 backdrop-blur-xl lg:hidden"
          >
            <div className="border-t px-4 py-6">
              <div className="flex flex-col gap-2">
                {navLinks.map((link, index) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Link
                      href={link.href}
                      className={cn(
                        "flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-all",
                        pathname === link.href
                          ? "bg-primary/10 text-primary"
                          : "text-gray-600 hover:bg-gray-50 hover:text-primary"
                      )}
                    >
                      {link.name}
                      <ChevronRight className="h-4 w-4" />
                    </Link>
                  </motion.div>
                ))}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: navLinks.length * 0.05 }}
                  className="mt-4"
                >
                  <Link
                    href="/inquiry"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-accent to-amber-500 px-6 py-3.5 text-sm font-semibold text-accent-foreground shadow-lg"
                  >
                    Request Quote
                    <ChevronRight className="h-4 w-4" />
                  </Link>
                </motion.div>
              </div>

              {/* Mobile contact info */}
              <div className="mt-6 border-t pt-6 space-y-3 text-sm text-gray-500">
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-primary" />
                  <span>+880 1711699978</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-primary" />
                  <span>info@rrcorporation.com</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}