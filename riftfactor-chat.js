/**
 * RiftFactor AI Chat Widget
 * A production-quality, embeddable AI chatbot for business websites.
 *
 * Usage:
 *   <script src="riftfactor-chat.js"></script>
 *   <script>RiftFactorChat.init({ businessName: "Acme Corp" });</script>
 *
 * Copyright (c) 2026 RiftFactor. All rights reserved.
 */

(function () {
  "use strict";

  /* ------------------------------------------------------------------ */
  /*  Default configuration                                              */
  /* ------------------------------------------------------------------ */

  var DEFAULT_CONFIG = {
    businessName: "Our Business",
    primaryColor: "#059669",   // Emerald green
    accentColor: "#34d399",
    position: "right",         // "right" | "left"
    greeting: "Hi there! I'm the RiftFactor AI assistant. How can I help you today?",
    placeholder: "Type a message...",
    avatarUrl: null,           // Falls back to SVG icon
  };

  /* ------------------------------------------------------------------ */
  /*  Demo response engine                                               */
  /* ------------------------------------------------------------------ */

  var RESPONSES = [
    {
      keywords: ["hour", "hours", "open", "close", "schedule", "when"],
      reply: "We're open **Monday through Friday, 9 AM to 6 PM** and **Saturday 10 AM to 3 PM**. Closed on Sundays and public holidays. Need to book outside these hours? Just ask about appointments!",
    },
    {
      keywords: ["price", "pricing", "cost", "how much", "rate", "fee", "quote"],
      reply: "Our pricing is tailored to your needs:\n\n- **Starter** — $49/mo (ideal for small teams)\n- **Professional** — $149/mo (most popular)\n- **Enterprise** — Custom pricing\n\nWant a personalized quote? I can connect you with our sales team.",
    },
    {
      keywords: ["book", "appointment", "schedule", "reserve", "meeting", "demo"],
      reply: "I'd love to help you book a time! You can:\n\n1. **Schedule online** at our booking page\n2. **Call us** at (555) 123-4567\n3. **Reply here** with your preferred date and I'll check availability\n\nWhat works best for you?",
    },
    {
      keywords: ["contact", "email", "phone", "reach", "talk", "support", "help"],
      reply: "Here's how to reach us:\n\n- **Email:** hello@yourbusiness.com\n- **Phone:** (555) 123-4567\n- **Live Chat:** You're already here!\n\nOur support team typically responds within 1 hour during business hours.",
    },
    {
      keywords: ["location", "address", "where", "directions", "find", "map"],
      reply: "You can find us at **123 Innovation Drive, Suite 400, San Francisco, CA 94102**. We're right next to the Embarcadero BART station. Free parking available in the building garage.",
    },
    {
      keywords: ["refund", "cancel", "return", "money back"],
      reply: "We offer a **30-day money-back guarantee** on all plans — no questions asked. If you need to cancel or request a refund, just email billing@yourbusiness.com or let me connect you with our support team.",
    },
    {
      keywords: ["thanks", "thank you", "awesome", "great", "perfect"],
      reply: "You're very welcome! Is there anything else I can help you with? I'm here whenever you need me.",
    },
    {
      keywords: ["hi", "hello", "hey", "yo", "sup", "good morning", "good afternoon"],
      reply: "Hello! Welcome — great to have you here. I can help with questions about our hours, pricing, booking appointments, or anything else. What would you like to know?",
    },
  ];

  var FALLBACK_REPLIES = [
    "That's a great question! Let me connect you with a team member who can help. Could you leave your email and we'll follow up within the hour?",
    "I want to make sure you get the best answer. Would you like me to have a specialist reach out to you?",
    "I appreciate your question! For detailed inquiries like this, our team can provide a thorough answer. Want to schedule a quick call?",
  ];

  /**
   * Find the best response for a given user message.
   * Uses keyword matching with a fallback rotation.
   */
  var fallbackIndex = 0;
  function findResponse(text) {
    var lower = text.toLowerCase();
    for (var i = 0; i < RESPONSES.length; i++) {
      var entry = RESPONSES[i];
      for (var k = 0; k < entry.keywords.length; k++) {
        if (lower.indexOf(entry.keywords[k]) !== -1) {
          return entry.reply;
        }
      }
    }
    var reply = FALLBACK_REPLIES[fallbackIndex % FALLBACK_REPLIES.length];
    fallbackIndex++;
    return reply;
  }

  /* ------------------------------------------------------------------ */
  /*  Markdown-lite renderer (bold only)                                 */
  /* ------------------------------------------------------------------ */

  function renderMarkdown(text) {
    return text
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/\n/g, "<br>");
  }

  /* ------------------------------------------------------------------ */
  /*  Styles                                                             */
  /* ------------------------------------------------------------------ */

  function injectStyles(config) {
    var pos = config.position === "left" ? "left" : "right";
    var oppositePos = pos === "left" ? "right" : "left";
    var primary = config.primaryColor;
    var accent = config.accentColor;

    var css = `
      /* ---- RiftFactor Chat Widget ---- */

      @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');

      #rf-chat-widget * {
        box-sizing: border-box;
        margin: 0;
        padding: 0;
        font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      }

      /* Bubble trigger */
      #rf-chat-bubble {
        position: fixed;
        bottom: 24px;
        ${pos}: 24px;
        width: 60px;
        height: 60px;
        border-radius: 50%;
        background: linear-gradient(135deg, ${primary}, ${accent});
        color: #fff;
        border: none;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 4px 24px rgba(0, 0, 0, 0.3), 0 0 0 0 rgba(5, 150, 105, 0.4);
        z-index: 99999;
        transition: transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.25s ease;
        animation: rf-pulse 2.5s infinite;
      }
      #rf-chat-bubble:hover {
        transform: scale(1.1);
        box-shadow: 0 6px 32px rgba(0, 0, 0, 0.4);
      }
      #rf-chat-bubble.rf-hidden {
        transform: scale(0);
        pointer-events: none;
      }
      #rf-chat-bubble svg { width: 28px; height: 28px; }

      @keyframes rf-pulse {
        0%, 100% { box-shadow: 0 4px 24px rgba(0,0,0,0.3), 0 0 0 0 rgba(5,150,105,0.4); }
        50% { box-shadow: 0 4px 24px rgba(0,0,0,0.3), 0 0 0 10px rgba(5,150,105,0); }
      }

      /* Chat window */
      #rf-chat-window {
        position: fixed;
        bottom: 96px;
        ${pos}: 24px;
        width: 380px;
        max-width: calc(100vw - 32px);
        height: 540px;
        max-height: calc(100vh - 120px);
        background: #1a1a2e;
        border-radius: 20px;
        box-shadow: 0 24px 80px rgba(0, 0, 0, 0.5), 0 0 1px rgba(255,255,255,0.1);
        display: flex;
        flex-direction: column;
        overflow: hidden;
        z-index: 99999;
        opacity: 0;
        transform: translateY(20px) scale(0.95);
        pointer-events: none;
        transition: opacity 0.3s cubic-bezier(0.16, 1, 0.3, 1),
                    transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
      }
      #rf-chat-window.rf-open {
        opacity: 1;
        transform: translateY(0) scale(1);
        pointer-events: auto;
      }

      /* Header */
      .rf-header {
        background: linear-gradient(135deg, ${primary}, ${accent});
        padding: 18px 20px;
        display: flex;
        align-items: center;
        gap: 12px;
        flex-shrink: 0;
      }
      .rf-header-avatar {
        width: 40px;
        height: 40px;
        border-radius: 12px;
        background: rgba(255,255,255,0.2);
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }
      .rf-header-avatar svg { width: 22px; height: 22px; color: #fff; }
      .rf-header-info { flex: 1; }
      .rf-header-title {
        font-size: 15px;
        font-weight: 700;
        color: #fff;
        letter-spacing: -0.01em;
      }
      .rf-header-subtitle {
        font-size: 12px;
        color: rgba(255,255,255,0.8);
        display: flex;
        align-items: center;
        gap: 5px;
        margin-top: 2px;
      }
      .rf-online-dot {
        width: 7px;
        height: 7px;
        border-radius: 50%;
        background: #34d399;
        display: inline-block;
        animation: rf-blink 1.5s infinite;
      }
      @keyframes rf-blink {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.4; }
      }
      .rf-close-btn {
        width: 32px;
        height: 32px;
        border-radius: 8px;
        background: rgba(255,255,255,0.15);
        border: none;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: background 0.15s;
      }
      .rf-close-btn:hover { background: rgba(255,255,255,0.25); }
      .rf-close-btn svg { width: 18px; height: 18px; color: #fff; }

      /* Messages area */
      .rf-messages {
        flex: 1;
        overflow-y: auto;
        padding: 16px;
        display: flex;
        flex-direction: column;
        gap: 12px;
        scrollbar-width: thin;
        scrollbar-color: rgba(255,255,255,0.1) transparent;
      }
      .rf-messages::-webkit-scrollbar { width: 4px; }
      .rf-messages::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 4px; }

      /* Message bubbles */
      .rf-msg {
        max-width: 85%;
        padding: 12px 16px;
        border-radius: 16px;
        font-size: 14px;
        line-height: 1.55;
        color: #e2e8f0;
        animation: rf-fadeIn 0.3s ease;
      }
      @keyframes rf-fadeIn {
        from { opacity: 0; transform: translateY(8px); }
        to { opacity: 1; transform: translateY(0); }
      }
      .rf-msg-bot {
        align-self: flex-start;
        background: #262640;
        border-bottom-left-radius: 4px;
      }
      .rf-msg-bot strong { color: #6ee7b7; }
      .rf-msg-user {
        align-self: flex-end;
        background: linear-gradient(135deg, ${primary}, ${accent});
        color: #fff;
        border-bottom-right-radius: 4px;
      }

      /* Typing indicator */
      .rf-typing {
        align-self: flex-start;
        display: flex;
        gap: 5px;
        padding: 14px 18px;
        background: #262640;
        border-radius: 16px;
        border-bottom-left-radius: 4px;
        animation: rf-fadeIn 0.3s ease;
      }
      .rf-typing-dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: ${accent};
        animation: rf-bounce 1.2s infinite;
      }
      .rf-typing-dot:nth-child(2) { animation-delay: 0.15s; }
      .rf-typing-dot:nth-child(3) { animation-delay: 0.3s; }
      @keyframes rf-bounce {
        0%, 60%, 100% { transform: translateY(0); opacity: 0.4; }
        30% { transform: translateY(-6px); opacity: 1; }
      }

      /* Quick replies */
      .rf-quick-replies {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        padding: 0 16px 8px;
        flex-shrink: 0;
      }
      .rf-quick-btn {
        padding: 7px 14px;
        border-radius: 20px;
        border: 1px solid rgba(5, 150, 105, 0.35);
        background: rgba(5, 150, 105, 0.12);
        color: #fff;
        font-size: 12.5px;
        font-weight: 500;
        cursor: pointer;
        transition: all 0.15s;
        white-space: nowrap;
      }
      .rf-quick-btn:hover {
        background: rgba(5, 150, 105, 0.3);
        border-color: ${accent};
      }

      /* Input area */
      .rf-input-area {
        padding: 12px 16px;
        border-top: 1px solid rgba(255,255,255,0.06);
        display: flex;
        gap: 8px;
        align-items: center;
        flex-shrink: 0;
        background: #16162a;
      }
      .rf-input {
        flex: 1;
        padding: 10px 16px;
        border-radius: 12px;
        border: 1px solid rgba(255,255,255,0.08);
        background: #1e1e3a;
        color: #e2e8f0;
        font-size: 14px;
        outline: none;
        transition: border-color 0.15s;
      }
      .rf-input::placeholder { color: rgba(255,255,255,0.3); }
      .rf-input:focus { border-color: ${primary}; }
      .rf-send-btn {
        width: 40px;
        height: 40px;
        border-radius: 12px;
        background: linear-gradient(135deg, ${primary}, ${accent});
        border: none;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: transform 0.15s, opacity 0.15s;
        flex-shrink: 0;
      }
      .rf-send-btn:hover { transform: scale(1.08); }
      .rf-send-btn:disabled { opacity: 0.4; cursor: default; transform: none; }
      .rf-send-btn svg { width: 18px; height: 18px; color: #fff; }

      /* Powered-by */
      .rf-powered {
        text-align: center;
        padding: 6px 0 10px;
        font-size: 11px;
        color: rgba(255,255,255,0.25);
        flex-shrink: 0;
        background: #16162a;
      }
      .rf-powered a {
        color: ${accent};
        text-decoration: none;
        font-weight: 600;
      }
      .rf-powered a:hover { text-decoration: underline; }

      /* Mobile */
      @media (max-width: 480px) {
        #rf-chat-window {
          bottom: 0;
          ${pos}: 0;
          width: 100%;
          max-width: 100%;
          height: 100%;
          max-height: 100%;
          border-radius: 0;
        }
        #rf-chat-bubble {
          bottom: 16px;
          ${pos}: 16px;
        }
      }
    `;

    var style = document.createElement("style");
    style.id = "rf-chat-styles";
    style.textContent = css;
    document.head.appendChild(style);
  }

  /* ------------------------------------------------------------------ */
  /*  SVG Icons                                                          */
  /* ------------------------------------------------------------------ */

  var ICONS = {
    chat: '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/></svg>',
    close: '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>',
    send: '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M5 12h14M12 5l7 7-7 7"/></svg>',
    bot: '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714a2.25 2.25 0 00.659 1.591L19 14.5m-4.25-11.396c.251.023.501.05.75.082M12 3v5.714"/><circle cx="12" cy="17" r="3"/></svg>',
  };

  /* ------------------------------------------------------------------ */
  /*  DOM Construction                                                   */
  /* ------------------------------------------------------------------ */

  function buildWidget(config) {
    // Container
    var container = document.createElement("div");
    container.id = "rf-chat-widget";

    // Floating bubble
    var bubble = document.createElement("button");
    bubble.id = "rf-chat-bubble";
    bubble.innerHTML = ICONS.chat;
    bubble.setAttribute("aria-label", "Open chat");

    // Chat window
    var win = document.createElement("div");
    win.id = "rf-chat-window";
    win.innerHTML = [
      '<div class="rf-header">',
      '  <div class="rf-header-avatar">' + ICONS.bot + "</div>",
      '  <div class="rf-header-info">',
      '    <div class="rf-header-title">RiftFactor AI</div>',
      '    <div class="rf-header-subtitle"><span class="rf-online-dot"></span> Online &middot; Typically replies instantly</div>',
      "  </div>",
      '  <button class="rf-close-btn" aria-label="Close chat">' + ICONS.close + "</button>",
      "</div>",
      '<div class="rf-messages" id="rf-messages"></div>',
      '<div class="rf-quick-replies" id="rf-quick-replies"></div>',
      '<div class="rf-input-area">',
      '  <input class="rf-input" id="rf-input" type="text" placeholder="' + config.placeholder + '" aria-label="Type your message" autocomplete="off" />',
      '  <button class="rf-send-btn" id="rf-send-btn" aria-label="Send">' + ICONS.send + "</button>",
      "</div>",
      '<div class="rf-powered">Powered by <a href="https://github.com/RiftFactor-ai" target="_blank" rel="noopener">RiftFactor</a></div>',
    ].join("\n");

    container.appendChild(bubble);
    container.appendChild(win);
    document.body.appendChild(container);

    return { container: container, bubble: bubble, win: win };
  }

  /* ------------------------------------------------------------------ */
  /*  Widget Controller                                                  */
  /* ------------------------------------------------------------------ */

  function initWidget(config) {
    config = Object.assign({}, DEFAULT_CONFIG, config || {});
    injectStyles(config);
    var dom = buildWidget(config);

    var messagesEl = document.getElementById("rf-messages");
    var inputEl = document.getElementById("rf-input");
    var sendBtn = document.getElementById("rf-send-btn");
    var quickRepliesEl = document.getElementById("rf-quick-replies");
    var isOpen = false;

    // -- Toggle chat window -----------------------------------------------
    function toggle() {
      isOpen = !isOpen;
      dom.win.classList.toggle("rf-open", isOpen);
      dom.bubble.classList.toggle("rf-hidden", isOpen);
      if (isOpen) inputEl.focus();
    }

    dom.bubble.addEventListener("click", toggle);
    dom.win.querySelector(".rf-close-btn").addEventListener("click", toggle);

    // -- Add message to chat ----------------------------------------------
    function addMessage(text, sender) {
      var div = document.createElement("div");
      div.className = "rf-msg rf-msg-" + sender;
      div.innerHTML = renderMarkdown(text);
      messagesEl.appendChild(div);
      messagesEl.scrollTop = messagesEl.scrollHeight;
    }

    // -- Typing indicator -------------------------------------------------
    function showTyping() {
      var el = document.createElement("div");
      el.className = "rf-typing";
      el.id = "rf-typing";
      el.innerHTML = '<div class="rf-typing-dot"></div><div class="rf-typing-dot"></div><div class="rf-typing-dot"></div>';
      messagesEl.appendChild(el);
      messagesEl.scrollTop = messagesEl.scrollHeight;
    }
    function hideTyping() {
      var el = document.getElementById("rf-typing");
      if (el) el.remove();
    }

    // -- Quick reply buttons ----------------------------------------------
    function showQuickReplies() {
      var options = ["What are your hours?", "Show me pricing", "Book a demo", "Contact info"];
      quickRepliesEl.innerHTML = "";
      options.forEach(function (text) {
        var btn = document.createElement("button");
        btn.className = "rf-quick-btn";
        btn.textContent = text;
        btn.addEventListener("click", function () {
          handleSend(text);
          quickRepliesEl.innerHTML = "";
        });
        quickRepliesEl.appendChild(btn);
      });
    }

    // -- Send handler -----------------------------------------------------
    function handleSend(text) {
      text = text || inputEl.value.trim();
      if (!text) return;
      inputEl.value = "";
      addMessage(text, "user");
      quickRepliesEl.innerHTML = "";

      // Simulate thinking delay (600-1400ms)
      showTyping();
      var delay = 600 + Math.floor(Math.random() * 800);
      setTimeout(function () {
        hideTyping();
        var reply = findResponse(text);
        addMessage(reply, "bot");
      }, delay);
    }

    sendBtn.addEventListener("click", function () { handleSend(); });
    inputEl.addEventListener("keydown", function (e) {
      if (e.key === "Enter") handleSend();
    });

    // -- Initial greeting -------------------------------------------------
    setTimeout(function () {
      addMessage(config.greeting, "bot");
      showQuickReplies();
    }, 400);
  }

  /* ------------------------------------------------------------------ */
  /*  Public API                                                         */
  /* ------------------------------------------------------------------ */

  window.RiftFactorChat = {
    init: initWidget,
  };
})();
