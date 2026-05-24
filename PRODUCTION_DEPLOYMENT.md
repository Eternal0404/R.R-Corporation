# R.R Corporation - Production Deployment Guide

## Company Information
- **Company:** R.R Corporation
- **CEO:** MD Belal Hossain
- **Website:** https://rrcorporation.com
- **Email:** info@rrcorporation.com
- **Phone:** +880 1711699978
- **Address:** Khilgaon, Rail Gate, Dhaka, Bangladesh

---

## Pre-Deployment Checklist

### 1. Environment Variables (.env.local)
```env
NEXT_PUBLIC_SUPABASE_URL=https://mpvbaqpmkbznldjdomkh.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
GROQ_API_KEY=your_actual_groq_api_key  # Get from https://console.groq.com/keys
ADMIN_EMAIL=raiyanetharyt04@gmail.com
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

### 2. Required API Keys
- [ ] Groq API Key (for AI chatbot - get from https://console.groq.com/keys)
- [ ] Supabase project configured with schema.sql

### 3. Supabase Database Setup
1. Go to https://supabase.com
2. Select your project
3. Navigate to SQL Editor
4. Run the contents of `supabase/schema.sql`

---

## Deployment Steps

### Option 1: Vercel (Recommended)
```bash
npm run build
vercel deploy
```

### Option 2: Docker
```bash
docker build -t rr-corporation .
docker run -p 3000:3000 rr-corporation
```

### Option 3: Traditional Hosting
```bash
npm run build
npm run start
```

---

## Post-Deployment Configuration

### 1. Update Environment Variables on Host
Set these in your hosting platform's environment variable settings:
- `NEXT_PUBLIC_SUPABASE_URL` → Your production Supabase URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` → Your production anon key
- `GROQ_API_KEY` → Your actual Groq API key
- `ADMIN_EMAIL` → admin@rrcorporation.com
- `NEXT_PUBLIC_SITE_URL` → Your production domain

### 2. Configure Supabase
- Enable Row Level Security (RLS) in Supabase dashboard
- Update authentication settings
- Configure email templates for password reset

### 3. AI Chatbot Configuration
The chatbot uses a local knowledge base and does NOT require API keys for basic functionality.
However, for enhanced AI responses, obtain a Groq API key and set `GROQ_API_KEY`.

---

## Features Ready for Production

### Working Features:
1. **Public Pages:**
   - Homepage with featured products
   - Product catalog with search
   - Product detail pages
   - About page with CEO info
   - Contact page
   - Inquiry form
   - FAQ, Shipping, Terms, Privacy pages

2. **AI Chatbot:**
   - Knowledge base with company info
   - Product information
   - Pricing and ordering guidance
   - CEO MD Belal Hossain mentioned
   - Works offline (rule-based)

3. **Admin Dashboard:**
   - Analytics and reporting
   - Order management
   - Customer management
   - Product management
   - Inquiry management
   - Testimonial management

4. **E-commerce Features:**
   - Cart functionality with stock validation
   - Order creation and tracking
   - Stock management
   - Secure checkout

### Security Features:
- Row Level Security (RLS) policies
- Admin route protection
- Temp email blocking on registration
- Secure authentication flow

---

## AI Training Data

The app contains comprehensive company information for AI training:

1. **About Page:**
   - Founded 2015
   - CEO: MD Belal Hossain
   - 200+ clients across Bangladesh
   - Pan-Bangladesh presence

2. **AI Chatbot Knowledge Base:**
   - Products: Xanthan Gum, Cantaxanthin
   - Certifications: ISO 9001, Halal, Kosher, Non-GMO
   - Contact details
   - Payment terms
   - Delivery information

3. **Metadata:**
   - SEO optimized
   - OpenGraph tags configured
   - Keywords include CEO name

---

## Support for AI Assistant Integration

For training a custom AI assistant on company data:

1. **Data Sources:**
   - Product information in database
   - Chatbot knowledge base in `components/ai/ChatBot.tsx`
   - Company info in `app/about/page.tsx`
   - Contact information throughout the app

2. **Key Information for AI:**
   - Company: R.R Corporation
   - CEO: MD Belal Hossain
   - Location: Dhaka, Bangladesh
   - Products: Xanthan Gum (Fufeng), Cantaxanthin
   - Services: B2B chemical distribution
   - Target clients: Food manufacturers, pharmaceutical companies

3. **Domain Knowledge:**
   - Food-grade chemicals
   - Xanthan Gum applications
   - Cantaxanthin for poultry/aquaculture
   - Certifications and quality standards
   - Bulk ordering process

---

## Troubleshooting

### Common Issues:

1. **Chatbot not responding:**
   - Check GROQ_API_KEY is set
   - Verify knowledge base is loaded

2. **Auth not working:**
   - Verify Supabase URL and Anon Key
   - Check RLS policies are applied

3. **Build fails:**
   - Run `npm run lint` to check for errors
   - Ensure all environment variables are set

---

## Contact

For deployment support:
- Email: info@rrcorporation.com
- Phone: +880 1711699978
- CEO: MD Belal Hossain