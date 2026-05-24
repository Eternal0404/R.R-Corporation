---
title: "CTABanner"
tags: [component, homepage, sections]
created: 2026-05-24
source: "components/sections/CTABanner.tsx"
---

# CTABanner

## Purpose

Call-to-action banner section displayed before footer. Encourages visitors to request a quote or call.

## Location

`components/sections/CTABanner.tsx`

## Content

```typescript
const CTABanner = () => {
  return (
    <section className="bg-gradient-to-r from-primary to-secondary py-16">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          Ready to do business?
        </h2>
        <p className="text-white/80 text-lg mb-8">
          Partner with R.R Corporation for all your chemical and food additive needs.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/inquiry" className="bg-white text-primary px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors">
            Request a Quote
          </Link>
          <a href="tel:+91XXXXXXXXXX" className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white/10 transition-colors">
            Call Us Now
          </a>
        </div>
      </div>
    </section>
  )
}
```

## ISSUE ⚠️

`tel:+91XXXXXXXXXX` is a **HARDCODED PLACEHOLDER** phone number. This should be `tel:+8801711699978` based on the contact info elsewhere in the app (Navbar, Footer).

## Related Pages

- [[entities/pages/HomePage]] - Parent page that includes this section
- [[entities/components/Navbar]] - Has correct phone number
- [[entities/components/Footer]] - Has correct phone number