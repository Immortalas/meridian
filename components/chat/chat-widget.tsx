'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Sparkles } from 'lucide-react';
import { SERVICES } from '@/lib/data';

type Msg = { role: 'bot' | 'user'; text: string };

const QUICK = [
  'What services do you offer?',
  'Book a consultation',
  'How much does it cost?',
];

/** Lightweight rule-based assistant; swap `respond()` for a real API call. */
function respond(input: string): string {
  const q = input.toLowerCase();
  if (q.includes('service'))
    return `We offer ${SERVICES.slice(0, 3)
      .map((s) => s.title)
      .join(', ')} and more. Which area interests you?`;
  if (q.includes('book') || q.includes('consult'))
    return 'Love that. Share your name + email and our team will reach out within one business day — or use the “Book Consultation” button up top.';
  if (q.includes('cost') || q.includes('price'))
    return 'Engagements typically run 8–16 weeks. Pricing is scoped to outcomes — tell me a bit about your goal and I can point you to the right path.';
  if (q.includes('hello') || q.includes('hi'))
    return 'Hi there 👋 I’m Mero, the Meridian assistant. How can I help today?';
  return 'Great question — I can help with services, pricing, or booking a consultation. Want me to capture your details for a human follow-up?';
}

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([
    { role: 'bot', text: 'Hi 👋 I’m Mero. Ask me anything about Meridian.' },
  ]);
  const [input, setInput] = useState('');
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, open]);

  const send = (text: string) => {
    if (!text.trim()) return;
    setMessages((m) => [...m, { role: 'user', text }]);
    setInput('');
    setTimeout(() => {
      setMessages((m) => [...m, { role: 'bot', text: respond(text) }]);
    }, 500);
  };

  return (
    <>
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setOpen((v) => !v)}
        className="fixed bottom-6 right-6 z-50 grid h-14 w-14 place-items-center rounded-full bg-brand-600 text-white shadow-glow"
        aria-label="Open chat assistant"
      >
        <AnimatePresence mode="wait">
          {open ? (
            <motion.span key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
              <X size={22} />
            </motion.span>
          ) : (
            <motion.span key="m" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}>
              <MessageSquare size={22} />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-24 right-6 z-50 flex h-[460px] w-[min(360px,calc(100vw-3rem))] flex-col overflow-hidden rounded-3xl border border-ink/10 bg-white shadow-lift"
          >
            <div className="flex items-center gap-3 border-b border-ink/10 bg-ink p-4 text-white">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-brand-600">
                <Sparkles size={16} />
              </span>
              <div>
                <p className="text-sm font-semibold">Mero · AI Assistant</p>
                <p className="text-xs text-white/50">Typically replies instantly</p>
              </div>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto p-4">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm ${
                    m.role === 'user'
                      ? 'ml-auto bg-brand-600 text-white'
                      : 'bg-canvas-subtle text-ink'
                  }`}
                >
                  {m.text}
                </div>
              ))}
              <div ref={endRef} />
            </div>

            <div className="border-t border-ink/10 p-3">
              <div className="mb-2 flex flex-wrap gap-1.5">
                {QUICK.map((q) => (
                  <button
                    key={q}
                    onClick={() => send(q)}
                    className="rounded-full border border-ink/10 px-2.5 py-1 text-xs text-ink-muted transition-colors hover:border-brand-400 hover:text-brand-700"
                  >
                    {q}
                  </button>
                ))}
              </div>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  send(input);
                }}
                className="flex items-center gap-2"
              >
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask anything…"
                  className="flex-1 rounded-full border border-ink/10 bg-canvas-subtle px-4 py-2.5 text-sm outline-none focus:border-brand-400"
                />
                <button
                  type="submit"
                  className="grid h-9 w-9 place-items-center rounded-full bg-brand-600 text-white"
                  aria-label="Send"
                >
                  <Send size={16} />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
