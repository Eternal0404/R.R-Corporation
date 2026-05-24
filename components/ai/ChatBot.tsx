"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Minus, Send, Circle, Sparkles, Bot, Zap, MessageSquare, Share2, ThumbsUp, ThumbsDown, Paperclip, Mic, Smile, Volume2, VolumeX, HelpCircle, Package, RefreshCw, ShoppingCart, Phone } from "lucide-react";
import { cn } from "@/lib/utils";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
  status?: "sent" | "delivered";
}

interface QuickQuestion {
  text: string;
  icon: React.ReactNode;
  action: string;
}

const knowledgeBase = {
  greeting: `Hello! Welcome to R.R Corporation! I'm your AI assistant.

CEO: MD Belal Hossain

I can help you with:
• Product information and specifications
• Pricing and quote requests
• Order placement process
• Delivery and shipping
• Certifications and quality
• Company information
• Speak directly with our team

What would you like to know?`,

  products: {
    keywords: ['product', 'products', 'sell', 'offer', 'range', 'catalog', 'available', 'what do you have'],
    response: `We offer a range of premium food-grade chemicals and additives:

• Xanthan Gum by Fufeng (25 kg bags)
  - Premium food-grade thickener
  - Applications: Sauces, dressings, bakery, dairy
  - Certifications: ISO 9001, Halal, Kosher, Non-GMO

• Cantaxanthin (20 kg packs)
  - Carotenoid pigment for coloring
  - Applications: Poultry feed, aquaculture, food coloring
  - Certifications: ISO 9001, EU Approved

All products meet international quality standards.

Would you like more details on any specific product?`,
  },

  xanthan_gum: {
    keywords: ['xanthan', 'gum', 'fufeng', 'thickener', 'thickening', 'xantham'],
    response: `Xanthan Gum by Fufeng is one of our flagship products:

SPECIFICATIONS:
• Pack Size: 25 kg bags
• Appearance: White to cream powder
• Purity: ≥ 99%
• Viscosity: 1200-1600 mPa.s
• Moisture: ≤ 13%
• pH (1% solution): 6.0 - 8.0

APPLICATIONS:
• Food & Beverage (sauces, dressings, bakery, dairy)
• Pharmaceuticals
• Oil & Gas (fracturing)
• Cosmetics

CERTIFICATIONS:
ISO 9001, Halal, Kosher, Non-GMO

For exact pricing, please submit a quote request at /inquiry or contact us at info@rrcorporation.com`,
  },

  cantaxanthin: {
    keywords: ['cantaxanthin', 'cantax', 'colorant', 'pigment', 'coloring', 'red', 'purple', 'astaxanthin'],
    response: `Cantaxanthin is our premium carotenoid pigment:

SPECIFICATIONS:
• Pack Size: 20 kg packs
• Appearance: Dark red to purple powder
• Purity: ≥ 96%
• Loss on Drying: ≤ 0.5%
• Heavy Metals: ≤ 10 ppm

APPLICATIONS:
• Poultry Feed (egg yolk coloring)
• Aquaculture (fish pigmentation)
• Food Coloring
• Cosmetics

CERTIFICATIONS:
ISO 9001, EU Approved

For pricing and availability, please submit a quote request at /inquiry`,
  },

  pricing: {
    keywords: ['price', 'cost', 'rate', 'rates', 'pricing', 'quote', 'quotation', 'how much'],
    response: `For accurate pricing, we recommend submitting a quote request since prices vary based on:

• Order quantity (volume discounts available)
• Current market conditions
• Delivery location
• Payment terms

TO REQUEST A QUOTE:
1. Visit /inquiry page
2. Select your products
3. Add quantities
4. Submit your request

Our team will respond within 24 hours with competitive bulk pricing.

Alternatively, email us at info@rrcorporation.com`,
  },

  ordering: {
    keywords: ['order', 'ordering', 'buy', 'purchase', 'how to order', 'place order', 'how can i buy'],
    response: `Here's how to place an order:

OPTION 1 - Online Quote Request:
1. Go to /inquiry page
2. Fill in your details
3. Select products and quantities
4. Submit and we'll contact you

OPTION 2 - Direct Contact:
• Email: info@rrcorporation.com
• Phone: +880 1711699978

MINIMUM ORDER:
• 1 unit of any product
• (25 kg for Xanthan Gum, 20 kg for Cantaxanthin)

We offer flexible payment terms for regular customers. Contact us to discuss your requirements!`,
  },

  delivery: {
    keywords: ['delivery', 'shipping', 'deliver', 'ship', 'dispatch', 'transit', 'time', 'how long'],
    response: `We offer delivery across Bangladesh:

DELIVERY INFO:
• We deliver to all major cities and industrial zones
• Logistics partners ensure safe and timely delivery
• Tracking details shared once dispatched

ESTIMATED TIMELINES:
• Dhaka: 1-2 business days
• Other areas: 3-5 business days
• Remote locations: 5-7 business days

For urgent requirements, contact us directly to arrange expedited shipping.`,
  },

  certifications: {
    keywords: ['certification', 'certified', 'certificate', 'quality', 'standard', 'iso', 'halal', 'kosher', 'non-gmo'],
    response: `Quality and certifications are our priority:

OUR CERTIFICATIONS:
• ISO 9001 (Quality Management)
• Halal Certified
• Kosher Certified
• Non-GMO Verified

Every batch comes with Certificate of Analysis (COA) ensuring:
• Purity levels as specified
• Moisture content
• Heavy metals within limits
• Microbial compliance

We maintain strict quality control from sourcing to delivery.`,
  },

  samples: {
    keywords: ['sample', 'samples', 'trial', 'testing', 'specimen', 'test product'],
    response: `We understand you may want to test products before bulk orders.

SAMPLE POLICY:
• Samples available for qualified buyers
• Contact us with your company details
• Shipping costs may apply

To request samples or discuss testing:
• Email: info@rrcorporation.com
• Phone: +880 1711699978

Include your company profile and intended application for best guidance.`,
  },

  contact: {
    keywords: ['contact', 'email', 'phone', 'reach', 'talk', 'speak', 'call', 'get in touch'],
    response: `Get in touch with us:

📧 Email: info@rrcorporation.com
📞 Phone: +880 1711699978
📍 Address: Khilgaon, Rail Gate, Dhaka, Bangladesh

BUSINESS HOURS:
Available 24/7

For immediate assistance during business hours, call us directly. For quote requests, use the /inquiry form for fastest response.`,
  },

  company: {
    keywords: ['company', 'about', 'who', 'rr corporation', 'corporation', 'years', 'your company', 'background', 'ceo', 'belal', 'md'],
    response: `R.R Corporation - Your Trusted Chemical Partner:

CEO: MD Belal Hossain

ESTABLISHED: 2015
• Over 10 years in chemical distribution
• Serving 200+ clients across Bangladesh
• Pan-Bangladesh presence

OUR COMMITMENT:
• Premium quality products
• Competitive pricing
• Reliable delivery
• Expert technical support

We source from reputable manufacturers like Fufeng to ensure consistent quality. Our team includes technical experts who can guide product selection for your specific applications.`,
  },

  payment: {
    keywords: ['payment', 'pay', 'payment terms', 'credit', 'billing', 'bank', 'transfer'],
    response: `We offer flexible payment options:

STANDARD TERMS:
• Net 30-45 days for established customers
• Letter of Credit (L/C) acceptable
• Bank transfers

FOR NEW CUSTOMERS:
• Advance payment or
• Cash on delivery (select locations)
• 50% advance, 50% on delivery

We also offer:
• Bulk order discounts
• Long-term contract pricing
• Flexible credit facilities for regular buyers

Contact us to discuss payment terms suitable for your business.`,
  },

  bulk: {
    keywords: ['bulk', 'bulk order', 'large order', 'wholesale', 'container', 'big order', 'large quantity'],
    response: `We specialize in bulk orders!

BULK PRICING BENEFITS:
• Volume discounts on all products
• Dedicated account management
• Priority dispatch scheduling
• Custom packaging options

POPULAR BULK PRODUCTS:
• Xanthan Gum (Fufeng) - Full containers available
• Cantaxanthin - Volume pricing

For container-level orders or long-term supply agreements, contact us directly at info@rrcorporation.com

We ensure consistent quality across all batches regardless of order size.`,
  },

  help: {
    keywords: ['help', 'guide', 'support', 'assist', 'how', 'what can i ask', 'options', 'menu'],
    response: `Here's what I can help you with:

🛒 ORDERS
• Place orders - "How to place an order?"
• Track orders - "Track my order"
• Bulk orders - "I need bulk pricing"

📦 PRODUCTS
• View catalog - "What products do you have?"
• Xanthan Gum details - "Tell me about Xanthan Gum"
• Cantaxanthin details - "Tell me about Cantaxanthin"

💰 PRICING & PAYMENT
• Get quotes - "What are your prices?"
• Payment methods - "How can I pay?"

🚚 SHIPPING
• Delivery info - "What are delivery times?"
• Shipping areas - "Do you deliver to [area]?"

📋 CERTIFICATIONS
• Quality docs - "What certifications do you have?"

Just type your question or choose from the quick actions below!`,
  },

  track_order: {
    keywords: ['track', 'tracking', 'track order', 'where is my order', 'order status', 'delivery status'],
    response: `I'd be happy to help you track your order!

To track your order, please provide:

📋 ORDER DETAILS NEEDED:
• Order number (if available)
• Phone number or email used for ordering

📍 ALTERNATIVELY:
• Check your email for tracking updates
• Contact us directly at +880 1711699978

⏰ TYPICAL DELIVERY TIMES:
• Dhaka: 1-2 business days
• Other areas: 3-5 business days
• Remote: 5-7 business days

If you've already placed an order, our team will send tracking details once your order is dispatched.

Need immediate assistance? Call us at +880 1711699978`,
  },

  thanks: {
    keywords: ['thank', 'thanks', 'appreciate', 'helpful', 'thankyou', 'nice', 'great'],
    response: `You're welcome! Is there anything else I can help you with?

Feel free to ask about:
• Our products and specifications
• Pricing and quote requests
• Ordering process
• Certifications
• Delivery information

You can also:
• Submit a quote request at /inquiry
• Email us at info@rrcorporation.com
• Call us during business hours

Happy to assist! 😊`,
  },

  goodbye: {
    keywords: ['bye', 'goodbye', 'see you', 'take care', 'later', 'exit', 'close'],
    response: `Thank you for visiting R.R Corporation!

Remember:
• Request quotes at /inquiry
• Email: info@rrcorporation.com
• We're here Mon-Sat, 9AM-6PM IST

Looking forward to serving you. Have a great day! 👋`,
  },
};

function findBestMatch(userInput: string): string {
  const input = userInput.toLowerCase();
  
  if (/\b(hi|hello|hey|namaste|greetings|hi there)\b/i.test(input)) {
    return knowledgeBase.greeting;
  }
  
  for (const [key, data] of Object.entries(knowledgeBase)) {
    if (key === 'greeting') continue;
    const kbData = data as { keywords?: string[]; response?: string };
    if ('keywords' in kbData && Array.isArray(kbData.keywords) && kbData.response) {
      for (const keyword of kbData.keywords) {
        if (input.includes(keyword.toLowerCase())) {
          return kbData.response;
        }
      }
    }
  }
  
  return `Thank you for your question!

Based on R.R Corporation's offerings, I can help you with:

• Product Information - Xanthan Gum, Cantaxanthin
• Pricing - Submit quote at /inquiry
• Ordering - Direct contact or online form
• Delivery - Bangladesh-wide shipping
• Quality - ISO 9001, Halal, Kosher certified

For the most accurate information, please:
• Visit /products for full catalog
• Submit a quote at /inquiry
• Email: info@rrcorporation.com

How else can I assist you?`;
}

const quickQuestions: QuickQuestion[] = [
  { text: "View Products", icon: <Package className="h-4 w-4" />, action: "What products do you have?" },
  { text: "Track Order", icon: <Package className="h-4 w-4" />, action: "Track my order" },
  { text: "Get Help", icon: <HelpCircle className="h-4 w-4" />, action: "I need help" },
  { text: "New Order", icon: <ShoppingCart className="h-4 w-4" />, action: "I want to place an order" },
];

const playSound = (type: 'send' | 'receive') => {
  try {
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = type === 'send' ? 800 : 600;
    oscillator.type = 'sine';
    gainNode.gain.value = 0.1;
    
    oscillator.start();
    oscillator.stop(audioContext.currentTime + 0.1);
  } catch (e) {
  }
};

export function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [showReactions, setShowReactions] = useState<string | null>(null);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [isHoveringMessage, setIsHoveringMessage] = useState<string | null>(null);
  const [showConversationControls, setShowConversationControls] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setTimeout(() => {
        setIsTyping(true);
        setTimeout(() => {
          setIsTyping(false);
          const greetingMsg: ChatMessage = {
            id: Date.now().toString(),
            role: "assistant",
            content: knowledgeBase.greeting,
            timestamp: new Date(),
            status: "delivered",
          };
          setMessages([greetingMsg]);
          if (soundEnabled) playSound('receive');
        }, 1500);
      }, 500);
    }
  }, [isOpen, messages.length, soundEnabled]);

  const sendMessage = useCallback((messageText: string) => {
    if (!messageText.trim()) return;

    if (soundEnabled) playSound('send');

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: "user",
      content: messageText,
      timestamp: new Date(),
      status: "sent",
    };

    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);
    setShowConversationControls(true);

    setTimeout(() => {
      setMessages(prev => prev.map(m => m.id === userMessage.id ? { ...m, status: "delivered" } : m));
    }, 800);

    setTimeout(() => {
      const response = findBestMatch(messageText);
      
      setIsLoading(false);
      setIsTyping(true);

      setTimeout(() => {
        setIsTyping(false);
        const assistantMessage: ChatMessage = {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: response,
          timestamp: new Date(),
          status: "delivered",
        };
        
        setMessages(prev => [...prev, assistantMessage]);
        if (soundEnabled) playSound('receive');
      }, 1200 + Math.random() * 800);
    }, 400);
  }, [soundEnabled]);

  const handleQuickQuestion = useCallback((question: string) => {
    sendMessage(question);
  }, [sendMessage]);

  const handleReaction = useCallback((messageId: string, reaction: 'like' | 'dislike') => {
    setShowReactions(null);
  }, []);

  const startNewConversation = useCallback(() => {
    setMessages([]);
    setShowConversationControls(false);
    setTimeout(() => {
      setIsTyping(true);
      setTimeout(() => {
        setIsTyping(false);
        const greetingMsg: ChatMessage = {
          id: Date.now().toString(),
          role: "assistant",
          content: knowledgeBase.greeting,
          timestamp: new Date(),
          status: "delivered",
        };
        setMessages([greetingMsg]);
        if (soundEnabled) playSound('receive');
      }, 1500);
    }, 500);
  }, [soundEnabled]);

  const shareConversation = useCallback(() => {
    const text = messages.map(m => `${m.role === 'user' ? 'You' : 'Assistant'}: ${m.content}`).join('\n\n');
    if (navigator.share) {
      navigator.share({ text });
    } else {
      navigator.clipboard.writeText(text);
    }
  }, [messages]);

  const lastMessageId = messages.length > 0 ? messages[messages.length - 1].id : null;

  return (
    <>
      <style>{`
        @keyframes wave {
          0%, 100% { transform: translateX(0) translateY(0); }
          25% { transform: translateX(-2px) translateY(1px); }
          50% { transform: translateX(0) translateY(-1px); }
          75% { transform: translateX(2px) translateY(1px); }
        }
        .wave-animation { animation: wave 3s ease-in-out infinite; }
        .wave-delay-1 { animation-delay: 0.5s; }
        .wave-delay-2 { animation-delay: 1s; }
      `}</style>

      {/* Floating Button */}
      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", delay: 0.5, stiffness: 260, damping: 20 }}
        onClick={() => { setIsOpen(true); setIsMinimized(false); }}
        className={cn(
          "fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-primary via-primary to-secondary shadow-[0_8px_32px_rgba(30,64,175,0.4)] transition-all hover:scale-105 hover:shadow-[0_12px_40px_rgba(30,64,175,0.5)] active:scale-95",
          isOpen && "hidden"
        )}
        aria-label="Open AI Assistant"
      >
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary to-secondary animate-pulse opacity-20" />
        <Sparkles className="h-6 w-6 text-white relative z-10" />
        <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br from-accent to-amber-500 text-[10px] font-bold text-white shadow-lg">
          AI
        </span>
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.9 }}
            transition={{ type: "spring", duration: 0.5, stiffness: 300, damping: 30 }}
            className={cn(
              "fixed bottom-6 right-6 z-50 flex flex-col overflow-hidden rounded-3xl bg-white/80 backdrop-blur-xl shadow-[0_8px_64px_rgba(0,0,0,0.15)] border border-white/20",
              isMinimized ? "h-20 w-72" : "h-[calc(100vh-120px)] max-h-[600px] w-[calc(100vw-32px)] max-w-md lg:h-[600px] lg:w-[440px]"
            )}
          >
            {/* Enhanced Header with Wave Effect */}
            <div className="relative flex items-center justify-between px-6 py-4 bg-gradient-to-r from-primary via-primary/95 to-secondary overflow-hidden">
              <div className="absolute inset-0 bg-black/10" />
              <div className="absolute -top-20 -right-20 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
              
              {/* Animated Wave Gradient */}
              <div className="absolute bottom-0 left-0 right-0 h-1.5 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-500 wave-animation" />
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-500 wave-animation wave-delay-1 opacity-60" />
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-500 wave-animation wave-delay-2 opacity-40" />
              </div>
              
              <div className="flex items-center gap-3 relative z-10">
                <div className="relative">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm">
                    <Bot className="h-6 w-6 text-white" />
                  </div>
                  <span className="absolute -right-0.5 -top-0.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-emerald-400">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                  </span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">R.R Corp Assistant</p>
                  <p className="text-xs text-white/70 flex items-center gap-1">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
                    </span>
                    Online • Ready to help
                  </p>
                </div>
              </div>
              
              <div className="flex items-center gap-2 relative z-10">
                {isTyping && (
                  <motion.span
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-xs text-white/80 bg-white/10 px-2 py-1 rounded-full"
                  >
                    typing...
                  </motion.span>
                )}
                <button
                  onClick={() => setSoundEnabled(!soundEnabled)}
                  className="rounded-xl p-2 text-white/80 backdrop-blur-sm transition-all hover:bg-white/20 hover:text-white"
                  title={soundEnabled ? "Mute sounds" : "Enable sounds"}
                >
                  {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
                </button>
                <button
                  onClick={() => setIsMinimized(!isMinimized)}
                  className="rounded-xl p-2 text-white/80 backdrop-blur-sm transition-all hover:bg-white/20 hover:text-white"
                >
                  {isMinimized ? <MessageCircle className="h-4 w-4" /> : <Minus className="h-4 w-4" />}
                </button>
                <button
                  onClick={() => { setIsOpen(false); setIsMinimized(false); }}
                  className="rounded-xl p-2 text-white/80 backdrop-blur-sm transition-all hover:bg-white/20 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {!isMinimized && (
              <>
                {/* Conversation Controls */}
                {showConversationControls && messages.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-gray-50 to-white border-b border-gray-100"
                  >
                    <button
                      onClick={startNewConversation}
                      className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-primary bg-primary/10 rounded-full hover:bg-primary/20 transition-all"
                    >
                      <RefreshCw className="h-3 w-3" /> New Chat
                    </button>
                    <button
                      onClick={shareConversation}
                      className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-gray-600 bg-gray-100 rounded-full hover:bg-gray-200 transition-all"
                    >
                      <Share2 className="h-3 w-3" /> Share
                    </button>
                    <button
                      className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-gray-600 bg-gray-100 rounded-full hover:bg-gray-200 transition-all"
                    >
                      <ThumbsUp className="h-3 w-3" /> Feedback
                    </button>
                  </motion.div>
                )}

                {/* Messages with Background Pattern */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-b from-gray-50/50 via-transparent to-white/50 relative">
                  {/* Subtle Background Pattern */}
                  <div className="absolute inset-0 opacity-5 pointer-events-none" style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
                  }} />
                  
                  {messages.length === 0 && !isTyping && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex flex-col items-center justify-center h-full text-center px-4 relative z-10"
                    >
                      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-primary/10 to-secondary/10 backdrop-blur-sm">
                        <Sparkles className="h-8 w-8 text-primary" />
                      </div>
                      <h3 className="mb-2 text-lg font-semibold text-gray-900">Welcome to R.R Corp</h3>
                      <p className="mb-6 text-sm text-gray-500 max-w-xs">
                        I&apos;m your AI assistant. Ask me anything about our products, pricing, or ordering.
                      </p>
                      
                      {/* Enhanced Quick Questions with Icons */}
                      <div className="grid grid-cols-2 gap-2 w-full max-w-xs">
                        {quickQuestions.map((q, i) => (
                          <motion.button
                            key={i}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: i * 0.1 }}
                            onClick={() => handleQuickQuestion(q.action)}
                            className="flex items-center gap-2 px-3 py-2 rounded-full bg-white border border-gray-200 text-xs font-medium text-gray-700 hover:border-primary hover:text-primary hover:bg-primary/5 transition-all shadow-sm"
                          >
                            {q.icon}
                            {q.text}
                          </motion.button>
                        ))}
                      </div>
                      
                      {/* Fallback text buttons */}
                      <div className="flex flex-wrap gap-2 justify-center mt-4">
                        {[
                          "What products do you sell?",
                          "How to place an order?",
                          "Tell me about Xanthan Gum",
                          "What certifications do you have?",
                        ].map((q) => (
                          <button
                            key={q}
                            onClick={() => handleQuickQuestion(q)}
                            className="rounded-full border border-primary/20 bg-white/80 backdrop-blur-sm px-3 py-1.5 text-xs font-medium text-primary transition-all hover:bg-primary hover:text-white hover:border-primary"
                          >
                            {q}
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {messages.map((msg, index) => (
                    <motion.div
                      key={msg.id}
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ duration: 0.2 }}
                      className={cn("flex relative", msg.role === "user" ? "justify-end" : "justify-start")}
                      onMouseEnter={() => setIsHoveringMessage(msg.id)}
                      onMouseLeave={() => setIsHoveringMessage(null)}
                    >
                      <div
                        className={cn(
                          "max-w-[85%] rounded-2xl px-4 py-3 text-sm shadow-md backdrop-blur-sm transition-all duration-200",
                          msg.role === "user"
                            ? "bg-gradient-to-br from-primary via-primary to-blue-600 text-white shadow-primary/30"
                            : "bg-gradient-to-br from-white to-gray-50 border border-gray-100 text-gray-800 shadow-gray-200/50"
                        )}
                      >
                        <p className="whitespace-pre-wrap leading-relaxed">{msg.content}</p>
                        
                        {/* Timestamp on hover */}
                        <div className={cn(
                          "flex items-center gap-2 mt-1.5 transition-opacity duration-200",
                          isHoveringMessage === msg.id ? "opacity-100" : "opacity-0"
                        )}>
                          <p className={cn("text-[10px]", msg.role === "user" ? "text-white/60" : "text-gray-400")}>
                            {msg.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                          </p>
                          {msg.role === "user" && msg.status && (
                            <span className="text-[10px] text-white/60">
                              {msg.status === "delivered" ? "✓✓" : "✓"}
                            </span>
                          )}
                        </div>
                      </div>
                      
                      {/* Reaction buttons on last message */}
                      {msg.id === lastMessageId && msg.role === "assistant" && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: isHoveringMessage === msg.id ? 1 : 0, scale: isHoveringMessage === msg.id ? 1 : 0.8 }}
                          className="absolute -bottom-8 left-4 flex items-center gap-1 bg-white rounded-full shadow-lg border border-gray-100 px-2 py-1"
                        >
                          <button
                            onClick={() => handleReaction(msg.id, 'like')}
                            className="p-1 hover:bg-gray-100 rounded-full transition-all"
                            title="Good response"
                          >
                            <ThumbsUp className="h-3 w-3 text-gray-500 hover:text-emerald-500" />
                          </button>
                          <button
                            onClick={() => handleReaction(msg.id, 'dislike')}
                            className="p-1 hover:bg-gray-100 rounded-full transition-all"
                            title="Poor response"
                          >
                            <ThumbsDown className="h-3 w-3 text-gray-500 hover:text-red-500" />
                          </button>
                        </motion.div>
                      )}
                    </motion.div>
                  ))}

                  {/* Enhanced Typing Indicator */}
                  {isTyping && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex justify-start"
                    >
                      <div className="max-w-[85%] rounded-2xl bg-gradient-to-br from-white to-gray-50 border border-gray-100 px-4 py-3 shadow-md">
                        <div className="flex items-center gap-3">
                          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
                            <Bot className="h-4 w-4 text-primary" />
                          </div>
                          <div className="flex items-center gap-2">
                            <Circle className="h-2 w-2 animate-bounce text-primary [animation-delay:0ms]" />
                            <Circle className="h-2 w-2 animate-bounce text-primary [animation-delay:150ms]" />
                            <Circle className="h-2 w-2 animate-bounce text-primary [animation-delay:300ms]" />
                          </div>
                          <span className="text-xs text-gray-500 ml-2">Agent is typing...</span>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  <div ref={messagesEndRef} />
                </div>

                {/* Enhanced Input */}
                <div className="border-t border-gray-200/50 bg-white/80 backdrop-blur-xl p-4">
                  <div className="flex items-center gap-2">
                    {/* Input buttons row */}
                    <div className="flex items-center gap-1">
                      <button
                        className="p-2 rounded-xl text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-all"
                        title="Emoji picker (coming soon)"
                      >
                        <Smile className="h-4 w-4" />
                      </button>
                      <button
                        className="p-2 rounded-xl text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-all"
                        title="File attachment (coming soon)"
                      >
                        <Paperclip className="h-4 w-4" />
                      </button>
                      <button
                        className="p-2 rounded-xl text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-all"
                        title="Voice input (coming soon)"
                      >
                        <Mic className="h-4 w-4" />
                      </button>
                    </div>
                    
                    <label htmlFor="chat-input" className="sr-only">Type your message</label>
                    <input
                      id="chat-input"
                      ref={inputRef}
                      type="text"
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && !e.shiftKey) {
                          e.preventDefault();
                          sendMessage(input);
                        }
                      }}
                      placeholder="Ask about our products..."
                      className="flex-1 rounded-xl border border-gray-200/50 bg-white/80 px-4 py-2.5 text-sm backdrop-blur-sm focus:border-primary/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                    />
                    <button
                      onClick={() => sendMessage(input)}
                      disabled={!input.trim() || isLoading}
                      className={cn(
                        "flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary text-white shadow-lg transition-all hover:shadow-xl active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed",
                        !input.trim() || isLoading ? "" : "hover:from-primary/90"
                      )}
                    >
                      <Send className="h-4 w-4" />
                    </button>
                  </div>
                  
                  {/* Character count and footer */}
                  <div className="flex items-center justify-between mt-2">
                    <p className="text-[10px] text-gray-400 flex items-center gap-1">
                      {input.length > 0 && <span className={cn(input.length > 500 && "text-amber-500")}>{input.length}/500</span>}
                    </p>
                    <p className="text-[10px] text-gray-400 flex items-center gap-1">
                      <Zap className="h-3 w-3" /> Built-in Knowledge Base • Instant Response
                    </p>
                  </div>
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}