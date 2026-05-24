import Link from "next/link";
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Facebook,
  Twitter,
  ArrowRight,
  Sparkles,
} from "lucide-react";

const footerLinks = {
  company: [
    { name: "About Us", href: "/about" },
    { name: "Our Products", href: "/products" },
    { name: "Request Quote", href: "/inquiry" },
    { name: "Contact Us", href: "/contact" },
  ],
  products: [
    { name: "Xanthan Gum", href: "/products/xanthan-gum-fufeng-25kg" },
    { name: "Cantaxanthin", href: "/products/cantaxanthin-20kg" },
  ],
  support: [
    { name: "FAQs", href: "/faq" },
    { name: "Shipping Info", href: "/shipping" },
    { name: "Terms of Service", href: "/terms" },
    { name: "Privacy Policy", href: "/privacy" },
  ],
};

export function Footer() {
  return (
    <footer className="relative bg-gradient-to-br from-gray-900 via-gray-900 to-gray-950 text-gray-300 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-secondary/10 blur-3xl" />
      
      {/* Main footer */}
      <div className="relative mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Company Info */}
          <div className="space-y-6">
            <div className="group flex items-center gap-3">
              <div className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary shadow-lg shadow-primary/30 transition-all duration-300 group-hover:shadow-xl group-hover:shadow-primary/40">
                <span className="text-xl font-bold text-white">R</span>
              </div>
              <div>
                <span className="text-lg font-bold text-white">R.R Corporation</span>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-gray-400">
              Your trusted partner in food-grade chemical distribution. We provide
              premium ingredients to food manufacturers, pharmaceutical companies,
              and industrial buyers across Bangladesh and beyond.
            </p>
            <div className="flex items-center gap-3">
              {[
                { icon: Linkedin, href: "https://linkedin.com" },
                { icon: Facebook, href: "https://facebook.com" },
                { icon: Twitter, href: "https://twitter.com" },
              ].map(({ icon: Icon, href }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 backdrop-blur-sm transition-all duration-300 hover:bg-primary hover:scale-110 hover:shadow-lg hover:shadow-primary/30"
                >
                  <Icon className="h-4 w-4 text-gray-400 transition-colors group-hover:text-white" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-6 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-white">
              <Sparkles className="h-4 w-4 text-accent" />
              Quick Links
            </h4>
            <ul className="space-y-4">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group flex items-center gap-2 text-sm text-gray-400 transition-all hover:text-white"
                  >
                    <ArrowRight className="h-3 w-3 text-primary opacity-0 -ml-4 transition-all group-hover:opacity-100 group-hover:ml-0" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="mb-6 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-white">
              <Sparkles className="h-4 w-4 text-accent" />
              Our Products
            </h4>
            <ul className="space-y-4">
              {footerLinks.products.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group flex items-center gap-2 text-sm text-gray-400 transition-all hover:text-white"
                  >
                    <ArrowRight className="h-3 w-3 text-accent opacity-0 -ml-4 transition-all group-hover:opacity-100 group-hover:ml-0" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="mb-6 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-white">
              <Sparkles className="h-4 w-4 text-accent" />
              Contact Us
            </h4>
            <ul className="space-y-5">
              <li className="group flex items-start gap-4">
                <div className="mt-1 flex h-9 w-9 items-center justify-center rounded-lg bg-primary/20 backdrop-blur-sm transition-colors group-hover:bg-primary/30">
                  <MapPin className="h-4 w-4 text-primary" />
                </div>
                <span className="text-sm text-gray-400">
                  Khilgaon, Rail Gate, Dhaka, Bangladesh
                </span>
              </li>
              <li className="group flex items-center gap-4">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/20 backdrop-blur-sm transition-colors group-hover:bg-primary/30">
                  <Phone className="h-4 w-4 text-primary" />
                </div>
                <span className="text-sm text-gray-400">+880 1711699978</span>
              </li>
              <li className="group flex items-center gap-4">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/20 backdrop-blur-sm transition-colors group-hover:bg-primary/30">
                  <Mail className="h-4 w-4 text-primary" />
                </div>
                <span className="text-sm text-gray-400">info@rrcorporation.com</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="relative border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="text-sm text-gray-500">
              © {new Date().getFullYear()} R.R Corporation. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-sm text-gray-500">
              <Link
                href="/terms"
                className="transition-colors hover:text-white"
              >
                Terms
              </Link>
              <Link
                href="/privacy"
                className="transition-colors hover:text-white"
              >
                Privacy
              </Link>
              <Link
                href="/cookies"
                className="transition-colors hover:text-white"
              >
                Cookies
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}