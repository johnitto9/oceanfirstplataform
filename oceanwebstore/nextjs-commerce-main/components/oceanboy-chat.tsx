'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';

type ChatMessage = {
  role: 'user' | 'assistant';
  content: string;
};

const initialAssistantMessage: ChatMessage = {
  role: 'assistant',
  content: '¡Hola! Soy OceanBoy 🤖. Contame qué buscás y te paso precios mayoristas al toque.'
};

const quickReplies = [
  '¿Me pasás la lista de precios completa?',
  'Necesito stock de bebidas energéticas',
  '¿Cómo gestiono el envío a Bahía Blanca?',
  'Quiero abrir cuenta mayorista'
];

export default function OceanBoyChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([initialAssistantMessage]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const typingTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const canSend = useMemo(() => input.trim().length > 0 && !isLoading, [input, isLoading]);

  useEffect(() => {
    const styleId = 'oceanboy-pulse-keyframes';
    const styleContent = `@keyframes oceanboyPulse { 0% { opacity: 0.25; transform: scale(0.92); } 50% { opacity: 0.75; transform: scale(0.98); } 100% { opacity: 0.25; transform: scale(0.92); } }
    @keyframes oceanboyGlow { 0% { opacity: 0; transform: scale(0.94); } 50% { opacity: 0.6; transform: scale(0.99); } 100% { opacity: 0; transform: scale(1.01); } }
    @keyframes oceanboyWave { 0% { opacity: 0.75; transform: scale(1); } 60% { opacity: 0.35; } 100% { opacity: 0; transform: scale(1.15); } }
    @keyframes oceanboyWaveAlt { 0% { opacity: 0.7; transform: scale(1.08); } 60% { opacity: 0.3; } 100% { opacity: 0; transform: scale(1.25); } }`;

    const existing = document.getElementById(styleId) as HTMLStyleElement | null;
    if (existing) {
      existing.innerHTML = styleContent;
    } else {
      const style = document.createElement('style');
      style.id = styleId;
      style.innerHTML = styleContent;
      document.head.appendChild(style);
    }

    return () => {
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }
    };
  }, []);

  const toggleChat = () => {
    setIsOpen((prev) => !prev);
    setError(null);
  };

  const sendMessage = async (text: string) => {
    if (!text.trim()) return;
    const userMessage: ChatMessage = { role: 'user', content: text.trim() };
    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/oceanboy', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ messages: mapToApiMessages([...messages, userMessage]) })
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error ?? 'No pudimos obtener respuesta.');
      }
      const replyText: string = data.reply?.trim() || 'Me quedé sin señal, ¿podés repetir?';
      const delay = 450 + Math.random() * 550;
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }
      typingTimeoutRef.current = setTimeout(() => {
        setMessages((prev) => [...prev, { role: 'assistant', content: replyText }]);
        setIsLoading(false);
      }, delay);
    } catch (err) {
      setError((err as Error).message);
      setIsLoading(false);
    }
  };

  const handleSend = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!canSend) return;
    const text = input.trim();
    setInput('');
    await sendMessage(text);
  };

  const handleQuickReply = (text: string) => {
    if (isLoading) return;
    sendMessage(text);
  };

  return (
    <>
      {isOpen && (
        <div className="fixed bottom-24 right-4 z-40 w-80 max-w-[calc(100vw-1.5rem)] rounded-3xl border border-white/40 bg-white/95 p-4 text-sm shadow-[0_20px_80px_rgba(12,45,102,0.3)] backdrop-blur-xl sm:bottom-28 sm:right-6 sm:w-96">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="relative h-9 w-9">
                <Image src="/ocean/logo-icon.png" alt="OceanBoy" fill sizes="36px" className="object-contain" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase text-[#ec0a8e]">OceanBoy</p>
                <p className="text-[11px] text-gray-500">Asistente mayorista</p>
              </div>
            </div>
            <button aria-label="Cerrar chat" onClick={toggleChat} className="rounded-full bg-gray-100 px-2 py-1 text-xs text-gray-500 hover:bg-gray-200">
              ✕
            </button>
          </div>

          <div className="mb-3 max-h-72 space-y-2 overflow-y-auto pr-1 text-gray-800" aria-live="polite">
            {messages.map((message, index) => (
              <div
                key={`${message.role}-${index}`}
                className={`rounded-2xl px-3 py-2 ${
                  message.role === 'assistant'
                    ? 'bg-[#e1f4fb] text-gray-800'
                    : 'ml-auto bg-[#ec0a8e] text-white'
                }`}
              >
                {message.content}
              </div>
            ))}
            {isLoading && <p className="text-xs text-gray-400">OceanBoy está escribiendo...</p>}
            {error && <p className="text-xs text-red-500">{error}</p>}
          </div>

          <div className="mb-2 flex flex-wrap gap-2">
            {quickReplies.map((reply) => (
              <button
                key={reply}
                type="button"
                onClick={() => handleQuickReply(reply)}
                className="rounded-full border border-[#ec0a8e]/40 px-3 py-1 text-xs text-[#ec0a8e] transition hover:border-[#ec0a8e] hover:bg-[#ec0a8e]/5"
              >
                {reply}
              </button>
            ))}
          </div>

          <form onSubmit={handleSend} className="flex items-center gap-2">
            <input
              aria-label="Tu mensaje"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              className="flex-1 rounded-full border border-gray-200 px-3 py-2 text-sm focus:border-[#ec0a8e] focus:outline-none"
              placeholder="Preguntá por stock, envíos..."
            />
            <button
              type="submit"
              disabled={!canSend}
              className={`rounded-full bg-[#ec0a8e] px-3 py-2 text-xs font-semibold uppercase text-white transition ${
                canSend ? 'hover:bg-[#007fb7]' : 'opacity-60'
              }`}
            >
              Enviar
            </button>
          </form>
        </div>
      )}

      <div className="pointer-events-auto fixed bottom-6 right-[6.3rem] z-40 sm:right-[6rem]">
        <button
          onClick={toggleChat}
          className="relative flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#00b4d8] to-[#0077b6] text-white shadow-[0_15px_35px_rgba(0,119,182,0.35)] cursor-pointer transition-transform duration-300 hover:scale-110"
          aria-label="Abrir chat OceanBoy"
        >
          <span className="pointer-events-none absolute inset-0">
            <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <span
                className="block h-[4.4rem] w-[4.4rem] rounded-full border-[2px] border-[#27c7ff]"
                style={{ animation: 'oceanboyWave 2.6s ease-out infinite', transformOrigin: 'center' }}
              />
            </span>
            <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <span
                className="block h-[4.8rem] w-[4.8rem] rounded-full border-[1.7px] border-[#8afcf3]/80"
                style={{ animation: 'oceanboyWaveAlt 2.9s ease-out infinite', animationDelay: '0.45s', transformOrigin: 'center' }}
              />
            </span>
          </span>
          <span className="absolute inset-0 rounded-full bg-white/20 opacity-0 blur-2xl transition-opacity duration-300" />
          <span className="absolute inset-0 rounded-full border border-white/30" />
          <span className="absolute inset-0 rounded-full bg-[#006c9d]/18" style={{ animation: 'oceanboyPulse 2.5s ease-in-out infinite' }} />
          <span
            className="absolute -inset-[0.006rem] rounded-full border border-[#9feeff]"
            style={{ animation: 'oceanboyGlow 2.5s linear infinite', boxShadow: '0 0 3px rgba(105, 229, 255, 0.35)' }}
          />
          <RobotIcon />
        </button>
      </div>
    </>
  );
}

function mapToApiMessages(messages: ChatMessage[]) {
  return messages.map((message) => ({
    role: message.role,
    content: message.content
  }));
}

function RobotIcon() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="relative z-10"
    >
      <rect x="4" y="7" width="16" height="11" rx="5" stroke="white" strokeWidth="1.5" fill="rgba(255,255,255,0.15)" />
      <circle cx="9.5" cy="12.5" r="1.5" fill="white" />
      <circle cx="14.5" cy="12.5" r="1.5" fill="white" />
      <path d="M8 17.5c1.2.9 2.8 1.1 4 0" stroke="white" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M12 5V3" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
