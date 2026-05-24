---
title: "ChatBot"
tags: [component, ai, frontend]
created: 2026-05-24
updated: 2026-05-25
source: "components/ai/ChatBot.tsx"
---

# ChatBot

## Purpose

A self-contained AI chatbot with **892 lines** of code providing customer support without external API calls. Uses **Puter.js** (a client-side AI library) for the AI interaction layer, while maintaining a comprehensive built-in knowledge base about the company, products, and policies. The chatbot provides instant responses (no network latency to external AI APIs) by matching user input against a keyword-indexed knowledge base.

## Location

`components/ai/ChatBot.tsx`

## Architecture

### Technology Stack
| Technology | Purpose |
|------------|---------|
| Puter.js | Client-side AI library (external dependency) |
| framer-motion | Animations (floating button, chat window, messages) |
| lucide-react | Icons (Sparkles, Bot, Send, etc.) |
| React hooks | State management, effects, callbacks |

### State Machine

```
States:
├── closed (floating button visible)
├── open + minimized (collapsed bar)
└── open + full (chat window expanded)

Sub-states:
├── hasMessages: false → Shows welcome screen with quick questions
├── hasMessages: true → Shows message history
├── isTyping: true → Shows typing indicator (3 bouncing dots)
└── isLoading: true → Send button disabled, "typing..." badge in header
```

## Knowledge Base (18 Topics)

The chatbot uses a keyword-matching algorithm (`findBestMatch()`) to route queries to the appropriate response. Each topic has:
- **keywords**: Array of trigger words/phrases
- **response**: Pre-written answer text

### Topic Index

| # | Topic Key | Keywords Count | Description |
|---|-----------|----------------|-------------|
| 1 | `greeting` | 6+ patterns | Hello, welcome message, trigger phrases (hi, hello, hey, namaste, greetings, hi there) |
| 2 | `products` | 8 | General product overview, Xanthan Gum and Cantaxanthin summaries |
| 3 | `xanthan_gum` | 6 | Detailed specs: 25kg, ≥99% purity, 1200-1600 mPa.s viscosity, ISO 9001/Halal/Kosher/Non-GMO |
| 4 | `cantaxanthin` | 8 | Detailed specs: 20kg, ≥96% purity, ≤10ppm heavy metals, EU Approved |
| 5 | `pricing` | 7 | Quote-based pricing, volume discounts, /inquiry reference |
| 6 | `ordering` | 7 | How to order, minimum orders, contact info |
| 7 | `delivery` | 8 | Delivery timelines: Dhaka 1-2 days, other 3-5 days, remote 5-7 days |
| 8 | `certifications` | 10 | ISO 9001, Halal, Kosher, Non-GMO, COA details |
| 9 | `samples` | 5 | Sample policy, qualified buyers, shipping costs |
| 10 | `contact` | 9 | Email: info@rrcorporation.com, Phone: +880 1711699978, Address: Khilgaon, Rail Gate, Dhaka |
| 11 | `company` | 10 | Established 2015, 10+ years, 200+ clients, Bangladesh-wide |
| 12 | `payment` | 7 | Net 30-45 days, L/C acceptable, bank transfers, bulk discounts |
| 13 | `bulk` | 8 | Bulk benefits, container orders, dedicated account management |
| 14 | `help` | 10 | Menu of available topics |
| 15 | `track_order` | 6 | Tracking info, order number, phone/email |
| 16 | `thanks` | 6 | Thank you response, cross-sell other topics |
| 17 | `goodbye` | 7 | Farewell, business hours reminder (Mon-Sat, 9AM-6PM IST) |
| 18 | *(fallback)* | N/A | Catch-all for unrecognized input, lists main topics |

### Keyword Matching Algorithm (`findBestMatch`)

```typescript
function findBestMatch(userInput: string): string {
  const input = userInput.toLowerCase();
  
  // First check for greeting patterns (highest priority)
  if (/\b(hi|hello|hey|namaste|greetings|hi there)\b/i.test(input)) {
    return knowledgeBase.greeting;
  }
  
  // Iterate through all topics
  for (const [key, data] of Object.entries(knowledgeBase)) {
    if (key === 'greeting') continue; // Skip greeting (handled above)
    if ('keywords' in data && Array.isArray(data.keywords)) {
      for (const keyword of data.keywords) {
        if (input.includes(keyword.toLowerCase())) {
          return data.response;
        }
      }
    }
  }
  
  // Default fallback response
  return `Thank you for your question! ...`;
}
```

**Note**: Uses `String.includes()` substring matching, not exact word boundary matching. This means "how much is xanthan gum" matches both `price` and `xanthan_gum` topics.

## UI Components

### Floating Button (Closed State)
```tsx
<motion.button
  className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full 
             bg-gradient-to-br from-primary via-primary to-secondary 
             shadow-[0_8px_32px_rgba(30,64,175,0.4)]"
  aria-label="Open AI Assistant"
>
  <Sparkles className="h-6 w-6 text-white" />
  <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center 
                  rounded-full bg-gradient-to-br from-accent to-amber-500 text-[10px] font-bold text-white">
    AI
  </span>
</motion.button>
```

### Chat Window Dimensions
| State | Dimensions |
|-------|------------|
| Desktop (lg+) | h-[600px] w-[440px] |
| Mobile/Tablet | h-[calc(100vh-120px)] max-h-[600px] w-[calc(100vw-32px)] max-w-md |
| Minimized | h-20 w-72 |

### Header Wave Animation
Three layered gradient bars with staggered animation delays create a wave effect:
```css
@keyframes wave {
  0%, 100% { transform: translateX(0) translateY(0); }
  25% { transform: translateX(-2px) translateY(1px); }
  50% { transform: translateX(0) translateY(-1px); }
  75% { transform: translateX(2px) translateY(1px); }
}
.wave-animation { animation: wave 3s ease-in-out infinite; }
```

### Typing Indicator
Three bouncing dots with staggered animation delays:
```tsx
<Circle className="h-2 w-2 animate-bounce text-primary [animation-delay:0ms]" />
<Circle className="h-2 w-2 animate-bounce text-primary [animation-delay:150ms]" />
<Circle className="h-2 w-2 animate-bounce text-primary [animation-delay:300ms]" />
```

## Sound Effects

Web Audio API oscillator-based sounds (no external audio files):

```typescript
const playSound = (type: 'send' | 'receive') => {
  try {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = type === 'send' ? 800 : 600; // Higher pitch for send
    oscillator.type = 'sine';
    gainNode.gain.value = 0.1; // 10% volume
    
    oscillator.start();
    oscillator.stop(audioContext.currentTime + 0.1); // 100ms duration
  } catch (e) {
    // Silently fail if AudioContext not available
  }
};
```

**Note**: Falls back silently if AudioContext not available (e.g., in some mobile browsers).

## Quick Questions Grid

```typescript
const quickQuestions: QuickQuestion[] = [
  { text: "View Products", icon: <Package />, action: "What products do you have?" },
  { text: "Track Order", icon: <Package />, action: "Track my order" },
  { text: "Get Help", icon: <HelpCircle />, action: "I need help" },
  { text: "New Order", icon: <ShoppingCart />, action: "I want to place an order" },
];
```

**Issue**: Track Order icon incorrectly uses `Package` instead of `Package` or `MapPin` (copy-paste error).

## Accessibility

- `aria-label="Open AI Assistant"` on floating button
- `<label htmlFor="chat-input">` on input field
- `sr-only` CSS class for screen-reader-only label
- Keyboard support: Enter to send message

## Props/Interface

```typescript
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
```

## Key Functions

| Function | Location | Purpose |
|----------|----------|---------|
| `findBestMatch()` | Line 351 | Keyword matching algorithm |
| `playSound()` | Line 394 | Web Audio API sound effect |
| `sendMessage()` | Line 451 | Process user input, trigger AI response |
| `handleQuickQuestion()` | Line 495 | Send pre-defined quick question |
| `handleReaction()` | Line 499 | Record message feedback (no-op - listeners not implemented) |
| `startNewConversation()` | Line 503 | Clear messages, reset state |
| `shareConversation()` | Line 523 | Export chat as text via Web Share API or clipboard |

## Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| `framer-motion` | ^11.0.0 | Animations |
| `lucide-react` | ^0.400.0 | Icons |
| `puter.js` | (external CDN) | AI integration |

## Related Pages

- [[Overview]] - Project context
- [[entities/pages/HomePage]] - Where chatbot is used
- [[entities/components/ProductCard]] - Related customer UI
- [[concepts/architecture/ServerClientSplit]] - Client component pattern