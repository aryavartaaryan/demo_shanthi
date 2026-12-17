import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';
import { getReply, replyForStarter, COMPANION_NAME } from '../../lib/companion';

/**
 * Session-scoped conversation state (UI-first).
 * History lives for the current browser session; nothing is stored or sent.
 * A real AI integration replaces `getReply` — this provider stays the same.
 */

const CompanionCtx = createContext(null);

let uid = 0;
const nextId = () => `m${++uid}`;

const WELCOME = {
  id: nextId(),
  role: 'companion',
  text:
    'Hi, I am Pranav — your Life Transformer Friend.\n\nEvery journey back to yourself begins with one honest question — and a friend who’s glad you asked. Let me help you explore Shanthi’s approach, therapies and programmes, or find your next gentle step.\n\nSo — what’s stirring in your heart today?',
  showStarters: true,
  ts: Date.now(),
};

export function CompanionProvider({ children }) {
  const [messages, setMessages] = useState([WELCOME]);
  const [typing, setTyping] = useState(false);
  const [open, setOpen] = useState(false);
  const timer = useRef(null);

  const send = useCallback((raw) => {
    const text = (raw || '').trim();
    if (!text) return;
    const userMsg = { id: nextId(), role: 'user', text, ts: Date.now() };
    setMessages((m) => [...m, userMsg]);
    setTyping(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      const reply = getReply(text);
      setTyping(false);
      setMessages((m) => [
        ...m,
        {
          id: nextId(),
          role: 'companion',
          text: reply.text,
          cards: reply.cards,
          cta: reply.cta,
          quick: reply.quick,
          ts: Date.now(),
        },
      ]);
    }, 650 + Math.min(900, text.length * 12));
  }, []);

  const sendStarter = useCallback((label) => {
    const userMsg = { id: nextId(), role: 'user', text: label, ts: Date.now() };
    setMessages((m) => [...m, userMsg]);
    setTyping(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      const reply = replyForStarter(label);
      setTyping(false);
      setMessages((m) => [
        ...m,
        {
          id: nextId(),
          role: 'companion',
          text: reply.text,
          cards: reply.cards,
          cta: reply.cta,
          quick: reply.quick,
          ts: Date.now(),
        },
      ]);
    }, 700 + Math.random() * 500);
  }, []);

  const clear = useCallback(() => {
    clearTimeout(timer.current);
    setTyping(false);
    setMessages([{ ...WELCOME, id: nextId(), ts: Date.now() }]);
  }, []);

  const value = useMemo(
    () => ({ messages, typing, open, setOpen, send, sendStarter, clear, name: COMPANION_NAME }),
    [messages, typing, open, send, sendStarter, clear]
  );

  return <CompanionCtx.Provider value={value}>{children}</CompanionCtx.Provider>;
}

export function useCompanion() {
  const ctx = useContext(CompanionCtx);
  if (!ctx) throw new Error('useCompanion must be used inside CompanionProvider');
  return ctx;
}
