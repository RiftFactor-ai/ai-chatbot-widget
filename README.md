# RiftFactor AI Chat Widget

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Responsive](https://img.shields.io/badge/Mobile-Responsive-6C3AED?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

A production-quality, embeddable AI chat widget for business websites. Drop it in with a single `<script>` tag — no backend, no API keys, no build step required.

---

## Screenshots

### Floating Chat Bubble
A polished floating action button with a subtle pulse animation sits in the bottom-right corner of any page. It features a gradient purple design that draws attention without being intrusive.

### Open Chat Window
The chat window slides up with a smooth spring animation. It includes a branded header with online status indicator, a dark-themed message area, and a clean input bar. Bot responses render with markdown-style bold text and appear after a realistic typing indicator.

### Quick Reply Buttons
On launch, the widget surfaces four quick-reply buttons (Hours, Pricing, Book a Demo, Contact Info) so visitors can get answers in one tap — zero typing required.

### Mobile View
On screens under 480px, the chat window expands to full screen for a native-app feel, with all elements properly scaled and accessible.

---

## Features

- **One-line embed** — Single `<script>` tag + init call. That's it.
- **Zero dependencies** — No React, no jQuery, no frameworks. Pure vanilla JS.
- **No API key needed** — Ships with smart demo responses out of the box.
- **Smooth animations** — CSS spring transitions for open/close, fade-in for messages, bouncing typing dots.
- **Dark theme** — Modern dark UI with gradient accents that looks premium on any site.
- **Typing indicator** — Three-dot bounce animation simulates real AI thinking time.
- **Quick replies** — Pre-built suggestion buttons for common business queries.
- **Markdown support** — Bold text rendering in bot responses.
- **Mobile responsive** — Full-screen mode on small devices, desktop popover on larger screens.
- **Customizable** — Colors, greeting message, position, placeholder text, and business name.
- **Accessible** — ARIA labels, keyboard navigation (Enter to send), focus management.
- **Lightweight** — Under 12KB total. No external CSS or JS dependencies.

---

## Quick Start

### 1. Add the script to your HTML

```html
<script src="riftfactor-chat.js"></script>
<script>
  RiftFactorChat.init({
    businessName: "Your Company",
  });
</script>
```

### 2. Open your page

That's it. The chat bubble appears in the bottom-right corner.

### 3. See it in action

Open `demo.html` in your browser to see the widget embedded on a sample business website.

---

## Customization

Pass options to `RiftFactorChat.init()` to match your brand:

```javascript
RiftFactorChat.init({
  // Your company name (shown internally for context)
  businessName: "Acme Corp",

  // Primary brand color (gradient start)
  primaryColor: "#6C3AED",

  // Accent color (gradient end, highlights)
  accentColor: "#A78BFA",

  // Widget position: "right" or "left"
  position: "right",

  // First message shown to visitors
  greeting: "Hi! How can we help you today?",

  // Input field placeholder text
  placeholder: "Type a message...",
});
```

### Configuration Options

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `businessName` | `string` | `"Our Business"` | Your company name |
| `primaryColor` | `string` | `"#6C3AED"` | Primary gradient color |
| `accentColor` | `string` | `"#A78BFA"` | Secondary gradient / accent color |
| `position` | `string` | `"right"` | Corner position: `"right"` or `"left"` |
| `greeting` | `string` | `"Hi there!..."` | Bot's opening message |
| `placeholder` | `string` | `"Type a message..."` | Input placeholder |

### Built-in Demo Responses

The widget responds intelligently to common topics:

| Topic | Trigger Words |
|-------|--------------|
| Business hours | "hours", "open", "close", "schedule" |
| Pricing | "price", "cost", "how much", "rate" |
| Booking | "book", "appointment", "demo", "meeting" |
| Contact info | "contact", "email", "phone", "support" |
| Location | "location", "address", "directions" |
| Refunds | "refund", "cancel", "return" |
| Greetings | "hi", "hello", "hey" |

For unrecognized queries, the widget gracefully offers to connect visitors with a human.

---

## File Structure

```
ai-chatbot-widget/
  riftfactor-chat.js   # The widget (embed this)
  demo.html            # Full demo on a sample site
  README.md            # Documentation
```

---

## Tech Stack

- **Vanilla JavaScript** — No framework dependencies, runs everywhere
- **CSS-in-JS injection** — Styles are scoped and injected at runtime
- **Google Fonts (Inter)** — Clean, modern typography loaded on demand
- **CSS animations** — Hardware-accelerated transitions and keyframe animations
- **IIFE pattern** — Zero global pollution (only `window.RiftFactorChat` exposed)

---

## Browser Support

- Chrome 60+
- Firefox 60+
- Safari 12+
- Edge 79+
- Mobile Safari & Chrome (iOS/Android)

---

## Connecting to a Real AI Backend

This demo uses simulated responses. To connect to a live AI API (OpenAI, Anthropic, etc.), replace the `findResponse()` function with an async fetch call to your backend:

```javascript
// Example: Replace demo responses with real API
async function findResponse(text) {
  const res = await fetch("https://your-api.com/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message: text }),
  });
  const data = await res.json();
  return data.reply;
}
```

---

## License

MIT License. Free for commercial and personal use.

---

<p align="center">
  <strong>Built by <a href="https://github.com/RiftFactor-ai">RiftFactor</a></strong><br/>
  <em>AI solutions for modern businesses</em>
</p>
