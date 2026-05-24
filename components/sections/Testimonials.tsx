"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Sparkles, Quote, Loader2 } from "lucide-react";
import { supabase } from "@/lib/supabase";

interface Testimonial {
  id: string;
  name: string;
  company: string | null;
  role: string | null;
  content: string;
  rating: number;
}

const fallbackTestimonials: Testimonial[] = [
  {
    id: "1",
    name: "Rajesh Kumar",
    company: "Fab Foods Pvt Ltd",
    role: "Procurement Manager",
    content:
      "R.R Corporation has been our trusted supplier for Xanthan Gum for over 5 years. Their consistent quality and reliable delivery have helped us maintain our product standards.",
    rating: 5,
  },
  {
    id: "2",
    name: "Priya Sharma",
    company: "PharmaCo Industries",
    role: "Quality Director",
    content:
      "The technical support from R.R Corporation is exceptional. They helped us select the right grade of ingredients for our pharmaceutical formulations.",
    rating: 5,
  },
  {
    id: "3",
    name: "Anil Mehta",
    company: "NutriBlend Foods",
    role: "Founder",
    content:
      "We switched to R.R Corporation two years ago and haven't looked back. Their pricing is competitive and the AI chatbot makes ordering so convenient.",
    rating: 5,
  },
  {
    id: "4",
    name: "Sneha Patel",
    company: "AquaFeeds India",
    role: "Technical Manager",
    content:
      "Cantaxanthin from R.R Corporation gives our aquaculture products the perfect color profile. Their batch-to-batch consistency is remarkable.",
    rating: 5,
  },
];

export function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTestimonials();
  }, []);

  async function fetchTestimonials() {
    try {
      const { data } = await supabase
        .from("testimonials")
        .select("id, name, company, role, content, rating")
        .eq("is_active", true)
        .order("display_order", { ascending: true });

      if (data && data.length > 0) {
        setTestimonials(data);
      } else {
        setTestimonials(fallbackTestimonials);
      }
    } catch (error) {
      console.error("Error fetching testimonials:", error);
      setTestimonials(fallbackTestimonials);
    } finally {
      setLoading(false);
    }
  }

  const next = () => {
    setCurrent((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setCurrent((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  useEffect(() => {
    if (testimonials.length === 0) return;
    const interval = setInterval(next, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  if (loading) {
    return (
      <section className="bg-gradient-to-b from-gray-50/50 to-white py-24">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-12 text-center"
          >
            <h2 className="mb-4 text-3xl font-bold text-gray-900 lg:text-4xl">
              What Our Clients Say
            </h2>
            <p className="mx-auto max-w-2xl text-gray-600">
              Trusted by leading food manufacturers and pharmaceutical companies
              across India.
            </p>
          </motion.div>
          <div className="flex items-center justify-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        </div>
      </section>
    );
  }

  if (testimonials.length === 0) {
    return null;
  }

  return (
    <section className="bg-gradient-to-b from-gray-50/50 to-white py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-12 text-center"
        >
          <h2 className="mb-4 text-3xl font-bold text-gray-900 lg:text-4xl">
            What Our Clients Say
          </h2>
          <p className="mx-auto max-w-2xl text-gray-600">
            Trusted by leading food manufacturers and pharmaceutical companies
            across India.
          </p>
        </motion.div>

        <div className="relative mx-auto max-w-4xl">
          <div className="overflow-hidden">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
              className="rounded-3xl bg-white/80 p-8 shadow-2xl backdrop-blur-sm md:p-12"
            >
              <Quote className="mb-6 h-12 w-12 text-primary/20" />

              <p className="mb-8 text-lg italic text-gray-700 md:text-xl">
                &ldquo;{testimonials[current].content}&rdquo;
              </p>

              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-secondary text-xl font-bold text-white shadow-lg">
                  {testimonials[current].name.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-gray-900">
                    {testimonials[current].name}
                  </p>
                  <p className="text-sm text-gray-500">
                    {testimonials[current].role}
                    {testimonials[current].company && `, ${testimonials[current].company}`}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              onClick={prev}
              className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/80 shadow-lg backdrop-blur-sm transition-all hover:bg-white hover:scale-110"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-6 w-6 text-gray-600" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrent(index)}
                  className={`h-2.5 rounded-full transition-all ${
                    index === current
                      ? "w-10 bg-gradient-to-r from-primary to-secondary"
                      : "w-2.5 bg-gray-300"
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/80 shadow-lg backdrop-blur-sm transition-all hover:bg-white hover:scale-110"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-6 w-6 text-gray-600" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}