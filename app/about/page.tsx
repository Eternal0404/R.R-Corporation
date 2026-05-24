"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  Shield,
  Globe,
  Award,
  Users,
  Target,
  Eye,
  CheckCircle,
  User,
} from "lucide-react";

const values = [
  "ISO 9001 Certified Quality",
  "Competitive Bulk Pricing",
  "Pan-Bangladesh Logistics Network",
  "Technical Expert Support",
  "Consistent Batch Quality",
  "Reliable On-Time Delivery",
];

const whyChooseUs = [
  {
    icon: Shield,
    title: "Quality Assurance",
    description:
      "Every batch comes with Certificate of Analysis meeting international standards.",
  },
  {
    icon: Globe,
    title: "Pan-Bangladesh Reach",
    description:
      "We deliver to all major cities and industrial zones across Bangladesh.",
  },
  {
    icon: Award,
    title: "Trusted Brands",
    description:
      "We source only from reputed manufacturers like Fufeng and certified suppliers.",
  },
  {
    icon: Users,
    title: "Expert Team",
    description:
      "Our technical team provides guidance on product selection and application.",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary to-secondary py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="mb-4 text-4xl font-bold text-white lg:text-5xl">
              About R.R Corporation
            </h1>
            <p className="mx-auto max-w-2xl text-lg text-white/80">
              Your trusted partner in food-grade chemical distribution since 2015
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="mb-6 text-3xl font-bold text-gray-900">
                Our Story
              </h2>
              <p className="mb-4 text-gray-600">
                Founded in 2015, R.R Corporation began with a simple mission: to
                provide food manufacturers and pharmaceutical companies with a
                reliable source of high-quality chemical additives.
              </p>
              <p className="mb-4 text-gray-600">
                What started as a small distribution operation has grown into a
                trusted pan-Bangladesh supplier, serving over 200 clients across the
                food, pharmaceutical, and industrial sectors.
              </p>
              <p className="text-gray-600">
                Our partnership with Fufeng, a leading Xanthan Gum manufacturer,
                and our commitment to quality have made us the go-to distributor
                for businesses who refuse to compromise on ingredient quality.
              </p>

              {/* CEO Section */}
              <div className="mt-8 rounded-xl bg-gradient-to-r from-primary/10 to-secondary/10 p-6 border border-primary/20">
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/20">
                    <User className="h-8 w-8 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">MD Belal Hossain</h3>
                    <p className="text-primary font-medium">Chief Executive Officer</p>
                  </div>
                </div>
                <p className="text-gray-600 text-sm italic">
                  "Our vision is to become the most trusted chemical distribution partner in South Asia, 
                  building long-term relationships with our clients through consistent quality and reliable service."
                </p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <img
                src="https://picsum.photos/seed/about1/800/600"
                alt="R.R Corporation Warehouse"
                className="rounded-xl shadow-xl"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="rounded-xl bg-white p-8 shadow-lg"
            >
              <div className="mb-4 inline-flex rounded-full bg-primary/10 p-3">
                <Target className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-4 text-2xl font-bold text-gray-900">Our Mission</h3>
              <p className="text-gray-600">
                To be the most reliable and trusted distributor of food-grade
                chemicals in India, ensuring consistent quality, competitive
                pricing, and exceptional service that helps our clients succeed.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="rounded-xl bg-white p-8 shadow-lg"
            >
              <div className="mb-4 inline-flex rounded-full bg-secondary/10 p-3">
                <Eye className="h-6 w-6 text-secondary" />
              </div>
              <h3 className="mb-4 text-2xl font-bold text-gray-900">Our Vision</h3>
              <p className="text-gray-600">
                To become the first choice for food-grade chemical solutions
                across South Asia, building long-term partnerships based on trust,
                quality, and mutual growth.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12 text-center"
          >
            <h2 className="mb-4 text-3xl font-bold text-gray-900 lg:text-4xl">
              Why R.R Corporation?
            </h2>
            <p className="mx-auto max-w-2xl text-gray-600">
              What sets us apart from other chemical distributors
            </p>
          </motion.div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {whyChooseUs.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="rounded-xl bg-white p-6 shadow-lg"
              >
                <item.icon className="mb-4 h-8 w-8 text-primary" />
                <h3 className="mb-2 font-semibold text-gray-900">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-primary py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h2 className="mb-8 text-3xl font-bold text-white lg:text-4xl">
              Our Core Values
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {values.map((value, index) => (
                <motion.div
                  key={value}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex items-center gap-3 rounded-lg bg-white/10 px-6 py-4 text-white"
                >
                  <CheckCircle className="h-5 w-5 text-accent" />
                  <span className="font-medium">{value}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8 text-center">
          <h2 className="mb-4 text-3xl font-bold text-gray-900">
            Ready to Partner with Us?
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-gray-600">
            Get in touch today for a consultation and discover how R.R Corporation can support your business.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-8 py-3 text-base font-semibold text-white shadow transition-all hover:bg-primary/90"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  );
}