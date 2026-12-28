"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const WHATSAPP = "https://wa.me/923422981356?text=" + encodeURIComponent("Assalam o Alaikum, I found you through your website.");
const WELCOME =
  "Assalam o Alaikum! 👋 I'm the **HMT Assistant**. Tell me what you need, in English, Roman Urdu or اردو.\n\n- Accounts, payroll and reports\n- Stock, billing, Excel and ERP systems\n- Websites and mobile apps\n- Step by step help with Gas Khata and our other apps\n- School and madrasa software\n- Free courses and tools";

const QUICK_PROMPTS = [
  "📱 گیس کھاتہ میں اسٹاک رپورٹ کیسے دیکھیں؟",
  "📦 Stock & billing system",
  "📒 Bookkeeping for my business",
  "🌐 مجھے ویب سائٹ بنوانی ہے",
  "🏫 مدرسہ اور سکول سافٹ ویئر",
  "🎓 Free computer course",
  "✍️ Urdu Writer app",
];

/* Shows **bold**, `code`, [links](/page) and "- " lists. Text is never treated as HTML. */
function Rich({ text }) {
  const inline = (line) =>
    line.split(/(\[[^\]]+\]\((?:\/|https:\/\/)[^)\s]*\)|\*\*[^*]+\*\*|`[^`]+`)/g).map((part, i) => {
      const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (link) {
        const [, label, href] = link;
        const cls = href.startsWith("https://wa.me/")
          ? "mt-1 inline-block rounded-xl bg-[#25d366] px-3.5 py-2 font-black text-[#06301b] hover:bg-[#3be37a]"
          : "font-bold text-amber-300 underline underline-offset-2 hover:text-amber-200";
        return href.startsWith("/") && !href.startsWith("//") ? (
          <Link key={i} href={href} className={cls}>{label}</Link>
        ) : (
          <a key={i} href={href} target="_blank" rel="noopener noreferrer" className={cls}>{label}</a>
        );
      }
      if (/^\*\*[^*]+\*\*$/.test(part)) return <strong key={i} className="text-white">{part.slice(2, -2)}</strong>;
      if (/^`[^`]+`$/.test(part)) return <code key={i} dir="ltr" className="inline-block rounded bg-black/40 px-1.5 py-0.5 text-amber-200">{part.slice(1, -1)}</code>;
      return part;
    });
  return text.split("\n").map((line, i) => {
    const item = line.match(/^\s*[-*•]\s+(.*)$/);
    return (
      <div key={i} className={item ? "ps-3.5 relative" : "min-h-[0.6em]"}>
        {item && <span className="absolute start-0">•</span>}
        {inline(item ? item[1] : line)}
      </div>
    );
  });
}

export default function AiTutorWidget() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: "ai",
      text: WELCOME,
    },
  ]);
  const [inputMsg, setInputMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSendMessage = async (textToSend) => {
    const query = textToSend || inputMsg;
    if (!query.trim() || loading) return;

    const userMessage = { sender: "user", text: query.trim() };
    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setInputMsg("");
    setLoading(true);

    try {
      const res = await fetch("/api/ai-tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userMessage: query.trim(),
          page: pathname,
          messages: updatedMessages.map((m) => ({
            role: m.sender === "user" ? "user" : "assistant",
            content: m.text,
          })),
        }),
      });

      const data = await res.json();

      if (data?.reply) {
        setMessages((prev) => [...prev, { sender: "ai", text: data.reply }]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            sender: "ai",
            text: `Sorry, I could not answer just now. Please [message us on WhatsApp](${WHATSAPP}).`,
          },
        ]);
      }
    } catch (err) {
      console.warn("AI Tutor request error:", err);
      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          text: `Sorry, the connection dropped. Please try again, or [message us on WhatsApp](${WHATSAPP}).`,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleClearChat = () => {
    setMessages([
      {
        sender: "ai",
        text: WELCOME,
      },
    ]);
  };

  // The button would cover the = key there.
  if (pathname === "/calculator") return null;

  return (
    <div className={`fixed font-sans ${pathname === "/portal" && !isOpen ? "right-2 lg:right-5" : "right-5"} print:hidden ${isOpen ? "bottom-5 z-[60]" : isHome ? "bottom-28 z-50" : pathname === "/portal" ? "bottom-[4.75rem] z-30 origin-bottom-right scale-75 lg:bottom-5 lg:scale-100" : "bottom-5 z-50"}`}>
      {/* FLOATING TRIGGER BUTTON */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          aria-label="Open HMT Assistant chat"
          className="group relative flex items-center gap-3 px-4 py-3 rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-amber-500 text-white font-black text-xs shadow-2xl transition-all duration-300 hover:scale-105 hover:shadow-blue-500/30 border border-white/20"
        >
          <span className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-lg animate-bounce">
            🤖
          </span>
          <div className="text-left hidden sm:block">
            <span className="block text-[10px] font-black text-amber-200 uppercase tracking-widest leading-none">
              ASK IN اردو OR ENGLISH
            </span>
            <span className="block text-sm font-black text-white mt-0.5 leading-none">
              HMT AI Assistant
            </span>
          </div>
          <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500 border border-slate-950"></span>
          </span>
        </button>
      )}

      {/* EXPANDABLE CHAT MODAL WINDOW */}
      {isOpen && (
        <div className="w-[min(420px,calc(100vw-2.5rem))] h-[min(600px,calc(100dvh-2.5rem))] rounded-3xl bg-slate-950/95 backdrop-blur-xl border border-slate-800 shadow-2xl flex flex-col justify-between overflow-hidden animate-in fade-in zoom-in-95 duration-200">
          {/* MODAL HEADER */}
          <div className="p-4 bg-gradient-to-r from-[#031530] via-slate-900 to-indigo-950 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-amber-400 to-yellow-500 p-0.5 flex items-center justify-center shadow-lg">
                <span className="text-xl">🤖</span>
              </div>
              <div>
                <h3 className="font-black text-sm text-white flex items-center gap-1.5">
                  <span>HMT AI Assistant</span>
                  <span className="hidden sm:inline text-[9px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 px-2 py-0.5 rounded-full font-bold">
                    اردو & English
                  </span>
                </h3>
                <p className="text-[11px] leading-tight text-slate-400 font-semibold">
                  Business services, software and free courses
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handleClearChat}
                title="Clear Chat"
                className="px-2 py-1 rounded-lg text-[10px] font-bold text-slate-400 hover:text-white hover:bg-slate-800 transition"
              >
                🧹 Clear
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close chat"
                className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center font-bold text-sm transition"
              >
                ✕
              </button>
            </div>
          </div>

          {/* MESSAGES CONTAINER */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 scrollbar-thin scrollbar-thumb-slate-800">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex gap-2 text-sm ${
                  msg.sender === "user" ? "justify-end" : "justify-start"
                }`}
              >
                {msg.sender === "ai" && (
                  <div className="w-6 h-6 rounded-lg bg-amber-500 text-slate-950 flex items-center justify-center text-xs font-black shrink-0">
                    🤖
                  </div>
                )}

                <div
                  dir="auto"
                  className={`p-3 rounded-2xl max-w-[85%] leading-relaxed break-words ${
                    msg.sender === "user"
                      ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-medium rounded-tr-none shadow-md"
                      : "bg-slate-900 text-slate-200 border border-slate-800 rounded-tl-none"
                  }`}
                >
                  {msg.sender === "ai" ? <Rich text={msg.text} /> : msg.text}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex gap-2 justify-start items-center text-xs text-amber-300 font-bold">
                <div className="w-6 h-6 rounded-lg bg-amber-500 text-slate-950 flex items-center justify-center text-xs font-black shrink-0">
                  🤖
                </div>
                <div className="p-3 bg-slate-900 rounded-2xl border border-slate-800 flex items-center gap-1.5">
                  <span className="animate-pulse">Thinking / سوچ رہا ہے...</span>
                  <span className="w-1.5 h-1.5 bg-amber-400 rounded-full animate-ping"></span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* QUICK PROMPT CHIPS */}
          <div className="px-4 py-2 bg-slate-900/80 border-t border-slate-800/80 flex items-center gap-1.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {QUICK_PROMPTS.map((prompt, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(prompt)}
                disabled={loading}
                className="whitespace-nowrap px-3 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-xs font-bold text-amber-300/90 border border-slate-800 transition"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* INPUT FORM */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="p-3 bg-slate-900 border-t border-slate-800 flex items-center gap-2"
          >
            <input
              type="text"
              dir="auto"
              aria-label="Your message"
              placeholder="Type here / یہاں لکھیں"
              value={inputMsg}
              onChange={(e) => setInputMsg(e.target.value)}
              disabled={loading}
              className="min-w-0 flex-1 bg-slate-950 border border-slate-800 rounded-2xl px-3.5 py-2.5 text-base text-white sm:text-sm placeholder-slate-500 focus:outline-none focus:border-amber-400"
            />
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" title="Chat on WhatsApp" className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-[#25d366] text-[#06301b] hover:bg-[#3be37a]">
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.5 11.6a8.5 8.5 0 0 1-12.6 7.5L3.5 20.5l1.4-4.2a8.5 8.5 0 1 1 15.6-4.7Z" /><path d="M9 9.2c0 3 2.8 5.8 5.8 5.8" /></svg>
            </a>
            <button
              type="submit"
              disabled={loading || !inputMsg.trim()}
              className="px-3.5 sm:px-4 py-2.5 rounded-2xl bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-slate-950 font-black text-xs transition shadow-md shrink-0"
            >
              Send 🚀
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

