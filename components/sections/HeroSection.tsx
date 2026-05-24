"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { ArrowRight, CheckCircle, Sparkles, Star, Truck, Shield, Award, ChevronDown } from "lucide-react";
import { useEffect, useState, useRef } from "react";

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  const scaleX = useTransform(scrollYProgress, [0, 0.3], [0, 1]);
  
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setMousePosition({
          x: ((e.clientX - rect.left) / rect.width - 0.5) * 20,
          y: ((e.clientY - rect.top) / rect.height - 0.5) * 20,
        });
      }
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const magneticStyle = {
    transform: `translate(${mousePosition.x}px, ${mousePosition.y}px)`,
  };

  const floatingElements = [
    { symbol: "C₆H₁₀O₅", x: "10%", y: "20%", delay: "0s", size: "text-sm" },
    { symbol: "NaCl", x: "85%", y: "15%", delay: "1s", size: "text-xs" },
    { symbol: "C₄₀H₅₆O₂", x: "90%", y: "70%", delay: "2s", size: "text-xs" },
    { symbol: "H₂O", x: "5%", y: "75%", delay: "0.5s", size: "text-sm" },
    { symbol: "CO₂", x: "80%", y: "85%", delay: "1.5s", size: "text-xs" },
  ];

  const particles = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 4 + 2,
    delay: Math.random() * 5,
    duration: Math.random() * 5 + 5,
  }));

  const trustBadges = [
    { icon: Award, text: "ISO 9001", delay: "0s" },
    { icon: Star, text: "Halal", delay: "0.5s" },
    { icon: Shield, text: "Kosher", delay: "1s" },
  ];

  return (
    <section ref={containerRef} className="relative min-h-screen overflow-hidden bg-gradient-to-br from-primary via-primary to-secondary">
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-accent via-amber-300 to-accent z-50 origin-left"
        style={{ scaleX }}
      />

      {/* Animated background blobs */}
      <div className="absolute inset-0 opacity-30">
        <motion.div 
          className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-white/20 blur-3xl"
          animate={{ scale: [1, 1.1, 1], x: [0, 20, 0], y: [0, -20, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div 
          className="absolute top-1/2 -left-24 h-64 w-64 rounded-full bg-accent/20 blur-3xl"
          animate={{ scale: [1, 1.2, 1], x: [0, -30, 0], y: [0, 30, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
        <motion.div 
          className="absolute bottom-0 right-1/3 h-48 w-48 rounded-full bg-secondary/20 blur-3xl"
          animate={{ scale: [1, 1.15, 1], x: [0, 25, 0], y: [0, -15, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 4 }}
        />
        <motion.div 
          className="absolute top-1/4 right-1/4 h-32 w-32 rounded-full bg-amber-300/10 blur-2xl"
          animate={{ scale: [1, 1.3, 1], x: [0, -15, 0], y: [0, 20, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />
        <motion.div 
          className="absolute bottom-1/4 left-1/3 h-40 w-40 rounded-full bg-blue-400/10 blur-2xl"
          animate={{ scale: [1, 1.25, 1], x: [0, 20, 0], y: [0, -25, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 3 }}
        />
      </div>

      {/* Animated grid pattern overlay */}
      <motion.div 
        className="absolute inset-0 opacity-[0.03] animate-grid" 
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}
      />

      {/* Particle effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {particles.map((particle) => (
          <motion.div
            key={particle.id}
            className="absolute rounded-full bg-white/30"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              width: particle.size,
              height: particle.size,
            }}
            animate={{
              y: [0, -100, 0],
              x: [0, 30, 0],
              opacity: [0.3, 0.7, 0.3],
            }}
            transition={{
              duration: particle.duration,
              repeat: Infinity,
              delay: particle.delay,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Floating chemical elements */}
      {floatingElements.map((el, index) => (
        <motion.div
          key={index}
          className={`absolute pointer-events-none text-white/20 font-mono ${el.size} hidden md:block`}
          style={{ left: el.x, top: el.y }}
          animate={{
            y: [0, -20, 0],
            x: [0, 10, 0],
            rotate: [0, 10, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            delay: parseFloat(el.delay),
            ease: "easeInOut",
          }}
        >
          {el.symbol}
        </motion.div>
      ))}

      {/* Decorative molecular structures */}
      <svg className="absolute top-20 left-10 w-32 h-32 text-white/10 hidden lg:block" viewBox="0 0 100 100">
        <motion.circle cx="50" cy="50" r="5" fill="currentColor" animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 2, repeat: Infinity }} />
        <motion.circle cx="25" cy="30" r="4" fill="currentColor" animate={{ scale: [1, 1.3, 1] }} transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }} />
        <motion.circle cx="75" cy="35" r="4" fill="currentColor" animate={{ scale: [1, 1.1, 1] }} transition={{ duration: 1.8, repeat: Infinity, delay: 1 }} />
        <motion.line x1="50" y1="50" x2="25" y2="30" stroke="currentColor" strokeWidth="2" />
        <motion.line x1="50" y1="50" x2="75" y2="35" stroke="currentColor" strokeWidth="2" />
        <motion.circle cx="30" cy="75" r="3" fill="currentColor" animate={{ scale: [1, 1.4, 1] }} transition={{ duration: 2.2, repeat: Infinity, delay: 0.8 }} />
        <motion.line x1="50" y1="50" x2="30" y2="75" stroke="currentColor" strokeWidth="2" />
      </svg>

      <svg className="absolute bottom-32 right-20 w-24 h-24 text-white/10 hidden lg:block" viewBox="0 0 100 100">
        <motion.polygon points="50,10 90,30 90,70 50,90 10,70 10,30" fill="none" stroke="currentColor" strokeWidth="2" animate={{ rotate: [0, 360] }} transition={{ duration: 30, repeat: Infinity, ease: "linear" }} />
        <motion.circle cx="50" cy="50" r="8" fill="currentColor" animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 2, repeat: Infinity }} />
      </svg>

      <div className="relative mx-auto max-w-7xl px-4 py-32 lg:px-8 lg:py-40">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* Text Content */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: isLoaded ? 1 : 0, y: isLoaded ? 0 : 30 }}
              transition={{ duration: 0.8 }}
              className="inline-flex items-center gap-3 rounded-2xl bg-white/10 backdrop-blur-sm px-5 py-2.5"
            >
              <div className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </div>
              <span className="text-sm font-medium text-white/90">Trusted Since 2015</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: isLoaded ? 1 : 0, y: isLoaded ? 0 : 30 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-4xl font-bold leading-tight text-white lg:text-6xl lg:leading-tight"
            >
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: isLoaded ? 1 : 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                Trusted Chemical &{" "}
              </motion.span>
              <span className="relative inline-block">
                <motion.span
                  className="bg-gradient-to-r from-accent to-amber-300 bg-clip-text text-transparent shimmer-text"
                  animate={{ scale: [1, 1.02, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  Food Additive
                </motion.span>
                <motion.span
                  className="absolute -inset-1 bg-gradient-to-r from-accent/20 to-amber-300/20 blur-xl rounded-lg"
                  animate={{ opacity: [0.3, 0.6, 0.3] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </span>
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: isLoaded ? 1 : 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                {" "}
                Distributor
              </motion.span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: isLoaded ? 1 : 0, y: isLoaded ? 0 : 30 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-lg text-white/80 lg:text-xl"
            >
              Premium Xanthan Gum by Fufeng, Cantaxanthin, and more — serving
              food manufacturers, pharmaceutical companies, and industrial buyers
              with consistent quality and reliable supply.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: isLoaded ? 1 : 0, y: isLoaded ? 0 : 30 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-wrap gap-4"
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                style={magneticStyle}
                className="magnetic-hover"
              >
                <Link
                  href="/products"
                  className="group relative inline-flex items-center gap-3 rounded-2xl bg-white px-8 py-4 text-base font-semibold text-primary shadow-2xl transition-all duration-300 hover:scale-105 hover:shadow-2xl btn-shimmer"
                >
                  <span>Explore Products</span>
                  <motion.div
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </motion.div>
                </Link>
              </motion.div>
              
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                style={magneticStyle}
                className="magnetic-hover"
              >
                <Link
                  href="/inquiry"
                  className="group relative inline-flex items-center gap-3 rounded-2xl border-2 border-white/30 bg-white/10 px-8 py-4 text-base font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:bg-white/20 border-animated"
                >
                  <span>Request Quote</span>
                  <Sparkles className="h-5 w-5 text-accent" />
                </Link>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: isLoaded ? 1 : 0, y: isLoaded ? 0 : 30 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-wrap items-center gap-x-8 gap-y-4 pt-4"
            >
              {trustBadges.map(({ icon: Icon, text }, index) => (
                <motion.div
                  key={text}
                  className="relative flex items-center gap-3 text-white/90"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: isLoaded ? 1 : 0, scale: isLoaded ? 1 : 0.8 }}
                  transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                  whileHover={{ scale: 1.1 }}
                >
                  <div className="relative">
                    <div className="absolute inset-0 rounded-xl bg-accent/30 blur-md animate-pulse-ring" />
                    <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 backdrop-blur-sm border border-white/20">
                      <motion.div
                        animate={{ rotate: [0, 360] }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                      >
                        <Icon className="h-5 w-5 text-accent" />
                      </motion.div>
                    </div>
                  </div>
                  <span className="text-sm font-medium">{text}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Hero Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: isLoaded ? 1 : 0, scale: isLoaded ? 1 : 0.9 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="relative aspect-square rounded-3xl bg-white/10 p-4 backdrop-blur-sm border-animated">
              <motion.img
                src="https://picsum.photos/seed/chemical-hero/800/600"
                alt="Chemical Products"
                className="h-full w-full rounded-2xl object-cover shadow-2xl"
                animate={{ scale: [1, 1.02, 1] }}
                transition={{ duration: 4, repeat: Infinity }}
              />
              
              {/* Floating cards */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: isLoaded ? 1 : 0, x: isLoaded ? 0 : -30 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                whileHover={{ y: -5 }}
                className="absolute -left-8 top-1/4 rounded-2xl bg-white/95 backdrop-blur-xl p-5 shadow-2xl border border-white/20"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-100">
                    <CheckCircle className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Quality</p>
                    <p className="text-sm font-bold text-gray-900">100% Pure</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: isLoaded ? 1 : 0, x: isLoaded ? 0 : 30 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                whileHover={{ y: -5 }}
                className="absolute -right-8 bottom-1/4 rounded-2xl bg-white/95 backdrop-blur-xl p-5 shadow-2xl border border-white/20"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100">
                    <span className="text-2xl">📦</span>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Stock</p>
                    <p className="text-sm font-bold text-gray-900">230+ Bags</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer"
        initial={{ opacity: 0 }}
        animate={{ opacity: isLoaded ? 1 : 0 }}
        transition={{ delay: 1.5 }}
      >
        <span className="text-xs text-white/50 font-medium">Scroll to explore</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center p-1"
        >
          <motion.div
            animate={{ y: [0, 12, 0], opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-1.5 h-1.5 rounded-full bg-white/60"
          />
        </motion.div>
      </motion.div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-gray-50 to-transparent" />
    </section>
  );
}