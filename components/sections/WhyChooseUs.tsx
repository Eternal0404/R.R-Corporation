"use client";

import { motion } from "framer-motion";
import {
  Shield,
  Truck,
  DollarSign,
  Headphones,
  Award,
  Clock,
  Sparkles,
} from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Premium Quality",
    description:
      "ISO 9001 certified products with guaranteed purity and consistency. Every batch comes with comprehensive COA.",
  },
  {
    icon: Truck,
    title: "Reliable Delivery",
    description:
      "Pan-India logistics network ensuring timely delivery. We understand the urgency of production schedules.",
  },
  {
    icon: DollarSign,
    title: "Competitive Pricing",
    description:
      "Direct-from-manufacturer pricing with flexible payment terms. Volume discounts for large orders.",
  },
  {
    icon: Headphones,
    title: "Expert Support",
    description:
      "Technical team available to assist with product selection, application guidance, and troubleshooting.",
  },
  {
    icon: Award,
    title: "Trusted Brands",
    description:
      "We distribute only from reputable manufacturers like Fufeng, ensuring quality every single time.",
  },
  {
    icon: Clock,
    title: "24/7 Availability",
    description:
      "Our AI chatbot and sales team are always available. Place orders anytime through our digital platform.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="bg-gradient-to-b from-white to-gray-50/50 py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <h2 className="mb-4 text-3xl font-bold text-gray-900 lg:text-4xl">
            Why Choose R.R Corporation?
          </h2>
          <p className="mx-auto max-w-2xl text-gray-600">
            We are committed to being your preferred chemical distribution partner
            with unmatched service and quality.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group rounded-2xl bg-white/80 p-6 shadow-xl backdrop-blur-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >
              <div className="mb-5 inline-flex rounded-xl bg-gradient-to-br from-primary to-secondary p-4 text-white shadow-lg shadow-primary/30 transition-all duration-300 group-hover:scale-110 group-hover:shadow-xl">
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-gray-900">
                {feature.title}
              </h3>
              <p className="text-sm text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}