"use client";

import { useEffect, useRef, useState } from "react";
import { Bot, MessageCircle, Send, Trash2, X } from "lucide-react";
import { useChat } from "@/hooks/use-chat";

const suggestions = [
  "Would Arsal be a good fit for my AI project?",
  "Tell me about his AI projects",
  "How can I contact Arsal and get his CV?",
];

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const { messages, isLoading, sendMessage, clearMessages } = useChat();

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [messages, isLoading]);

  useEffect(() => {
    if (isOpen) window.setTimeout(() => inputRef.current?.focus(), 200);
  }, [isOpen]);

  const handleSend = async (message = inputValue) => {
    if (!message.trim() || isLoading) return;
    setInputValue("");
    await sendMessage(message);
  };

  const closeAndClear = () => {
    setIsOpen(false);
    setInputValue("");
  };

  return (
    <>
      {isOpen && (
        <button
          type="button"
          aria-label="Close chat overlay"
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-[70] bg-black/45 md:bg-black/20"
        />
      )}

      <section
        aria-label="Ask about Arsal"
        aria-hidden={!isOpen}
        inert={!isOpen}
        className={`fixed inset-x-4 bottom-24 z-[80] flex h-[min(620px,calc(100dvh-8rem))] flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#090b12]/95 shadow-[0_28px_100px_rgba(0,0,0,0.65)] transition-all duration-300 md:inset-x-auto md:right-6 md:w-[410px] ${
          isOpen
            ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
            : "pointer-events-none translate-y-5 scale-95 opacity-0"
        }`}
      >
        <div className="relative overflow-hidden border-b border-white/10 px-5 py-4">
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/10 via-transparent to-violet-400/10" />
          <div className="relative flex items-center justify-between gap-4">
            <div className="flex min-w-0 items-center gap-3">
              <div className="relative grid size-11 shrink-0 place-items-center rounded-2xl border border-cyan-300/20 bg-cyan-300/10 text-cyan-200">
                <Bot className="size-5" />
                <span className="absolute -right-0.5 -top-0.5 size-2.5 rounded-full border-2 border-[#090b12] bg-emerald-400" />
              </div>
              <div className="min-w-0">
                <h2 className="truncate text-sm font-semibold tracking-wide text-white">
                  Arsal’s Assistant
                </h2>
              </div>
            </div>
            <div className="flex items-center gap-1">
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={clearMessages}
                  disabled={isLoading}
                  className="rounded-full p-2 text-white/45 transition hover:bg-white/10 hover:text-white"
                  aria-label="Clear conversation"
                >
                  <Trash2 className="size-4" />
                </button>
              )}
              <button
                type="button"
                onClick={closeAndClear}
                className="rounded-full p-2 text-white/55 transition hover:bg-white/10 hover:text-white"
                aria-label="Close chat"
              >
                <X className="size-5" />
              </button>
            </div>
          </div>
        </div>

        <div
          className="min-h-0 flex-1 space-y-4 overflow-y-auto px-4 py-5 [scrollbar-color:rgba(255,255,255,0.18)_transparent]"
          aria-live="polite"
        >
          {messages.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center px-3 text-center">
              <div className="mb-4 grid size-14 place-items-center rounded-2xl border border-white/10 bg-white/[0.04]">
                <MessageCircle className="size-6 text-cyan-200" />
              </div>
              <h3 className="text-base font-medium text-white">Hi, I&apos;m Arsal&apos;s AI assistant</h3>
              <p className="mt-2 max-w-[290px] text-sm leading-6 text-white/50">
                Ask me anything about his skills, projects, professional experience, or achievements.
              </p>
              <div className="mt-6 flex w-full flex-col gap-2">
                {suggestions.map((question) => (
                  <button
                    type="button"
                    key={question}
                    onClick={() => void handleSend(question)}
                    className="rounded-xl border border-white/[0.08] bg-white/[0.035] px-3 py-2.5 text-left text-xs text-white/65 transition hover:border-cyan-300/25 hover:bg-cyan-300/[0.07] hover:text-white"
                  >
                    {question}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <>
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-6 shadow-sm ${
                      message.role === "user"
                        ? "rounded-br-md bg-gradient-to-br from-cyan-300 to-cyan-400 text-slate-950"
                        : "rounded-bl-md border border-white/[0.08] bg-white/[0.055] text-white/80"
                    }`}
                  >
                    <p className="whitespace-pre-wrap break-words">{message.content}</p>
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start" aria-label="Assistant is thinking">
                  <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-md border border-white/[0.08] bg-white/[0.055] px-4 py-3">
                    {[0, 1, 2].map((index) => (
                      <span
                        key={index}
                        className="size-1.5 animate-bounce rounded-full bg-cyan-200/70"
                        style={{ animationDelay: `${index * 120}ms` }}
                      />
                    ))}
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </>
          )}
        </div>

        <div className="flex flex-wrap gap-3 border-t border-white/10 px-4 py-3 text-sm text-cyan-200">
          <a href="/ARSAL_RESUME.pdf" download="Arsal-Adnan-CV.pdf" className="hover:underline">Download CV</a>
          <a href="mailto:arsaladnan07@gmail.com" className="hover:underline">Email Arsal</a>
          <a href="https://github.com/Lunarfang08/" target="_blank" rel="noopener noreferrer" className="hover:underline">GitHub</a>
        </div>

        <form
          className="border-t border-white/10 bg-black/20 p-3"
          onSubmit={(event) => {
            event.preventDefault();
            void handleSend();
          }}
        >
          <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.045] p-1.5 transition focus-within:border-cyan-300/35 focus-within:bg-white/[0.06]">
            <input
              ref={inputRef}
              value={inputValue}
              onChange={(event) => setInputValue(event.target.value)}
              placeholder="Ask me something..."
              disabled={isLoading}
              maxLength={1000}
              className="min-w-0 flex-1 bg-transparent px-3 py-2 text-sm text-white outline-none placeholder:text-white/30 disabled:cursor-not-allowed"
              aria-label="Your question"
            />
            <button
              type="submit"
              disabled={isLoading || !inputValue.trim()}
              className="grid size-10 shrink-0 place-items-center rounded-xl bg-white text-slate-950 transition hover:bg-cyan-100 disabled:cursor-not-allowed disabled:opacity-30"
              aria-label="Send message"
            >
              <Send className="size-4" />
            </button>
          </div>
          <p className="mt-2 text-center text-[10px] text-white/25">
            Answers are generated from Arsal&apos;s professional profile.
          </p>
        </form>
      </section>

      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        className="group fixed bottom-6 right-6 z-[90] grid size-14 place-items-center rounded-full border border-white/15 bg-white text-slate-950 shadow-[0_15px_50px_rgba(0,0,0,0.45)] transition duration-300 hover:scale-105 hover:bg-cyan-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
        aria-label={isOpen ? "Close chat" : "Chat with Arsal's AI assistant"}
        aria-expanded={isOpen}
      >
        {isOpen ? (
          <X className="size-5 transition-transform group-hover:rotate-90" />
        ) : (
          <MessageCircle className="size-5" />
        )}
        {!isOpen && (
          <span className="absolute right-0 top-0 size-3 rounded-full border-2 border-slate-950 bg-emerald-400" />
        )}
      </button>
    </>
  );
}
