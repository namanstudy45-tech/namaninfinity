import React, { useState } from 'react';
import { ArrowUp, ArrowUpRight, Mail } from 'lucide-react';
import { ASK_NAMAN_SUGGESTIONS, PROFILE } from '../data/portfolioData';
import { CinematicReveal } from './CinematicReveal';
import { getNamanReply } from '../utils/namanChatbot';

interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
  includeContactLinks?: boolean;
}

export function AskNamanSection() {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);

  const sendQuestion = (rawQuestion: string) => {
    const trimmed = rawQuestion.trim();
    if (!trimmed) return;

    setInput('');

    const userMsg: Message = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const reply = getNamanReply(trimmed);
    const botMsg: Message = {
      id: `m-${Date.now() + 1}`,
      role: 'model',
      text: reply.text,
      includeContactLinks: reply.includeContactLinks,
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendQuestion(input);
  };

  return (
    <section
      id="ask-naman"
      className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 pt-12 pb-20 sm:pb-28"
    >
      <CinematicReveal>
        <div className="glass-panel rounded-2xl p-6 sm:p-9">
          <div className="flex items-center gap-3.5">
            <img
              src={PROFILE.avatarUrl}
              alt={PROFILE.name}
              referrerPolicy="no-referrer"
              className="h-12 w-12 rounded-xl object-cover object-top border border-amber-300/35 shrink-0"
            />
            <div>
              <p className="text-xs font-semibold text-amber-300">
                Interactive Q&amp;A
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-slate-50">
                Have a question for{' '}
                <span className="italic font-normal text-amber-200">Naman?</span>
              </h2>
            </div>
          </div>

          <p className="mt-3 text-sm sm:text-base text-slate-300">
            Ask anything about my journey, my skills, KLYVEN, Pikoo OS,
            ClassSync, or the team building with me.
          </p>

          {/* Quick-Tap Suggestion Chips */}
          <div className="mt-5 flex flex-wrap gap-2">
            {ASK_NAMAN_SUGGESTIONS.map((suggestion) => (
              <button
                key={suggestion}
                type="button"
                onClick={() => sendQuestion(suggestion)}
                className="min-h-[38px] px-3.5 py-1.5 rounded-xl bg-slate-900/70 hover:bg-slate-800/90 border border-white/12 hover:border-amber-300/40 text-xs font-medium text-slate-200 hover:text-amber-300 transition-all whitespace-nowrap cursor-pointer"
              >
                {suggestion}
              </button>
            ))}
          </div>

          {/* Conversation Thread */}
          {messages.length > 0 && (
            <div className="mt-6 pt-5 border-t border-white/10 space-y-4 max-h-[380px] overflow-y-auto pr-1">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${
                    msg.role === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-amber-400 text-[#0b101b] font-medium'
                        : 'bg-slate-900/80 border border-white/10 text-slate-100'
                    }`}
                  >
                    {msg.role === 'model' && (
                      <p className="mb-1 text-xs font-semibold text-amber-300">
                        Naman Sharma · {PROFILE.handle}
                      </p>
                    )}
                    <p className="whitespace-pre-line">{msg.text}</p>

                    {msg.role === 'model' && msg.includeContactLinks && (
                      <div className="mt-3 pt-2.5 border-t border-white/10 flex flex-wrap gap-2.5">
                        <a
                          href={PROFILE.instagramUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-xs font-semibold text-[#0b101b] transition-colors whitespace-nowrap"
                        >
                          <span>Instagram ({PROFILE.handle})</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                        <a
                          href={PROFILE.xUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-lg border border-white/15 bg-slate-800/80 hover:border-amber-300/40 hover:text-amber-300 text-xs font-semibold text-slate-100 transition-colors whitespace-nowrap"
                        >
                          <span>X ({PROFILE.xHandle})</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                        <a
                          href={`mailto:${PROFILE.email}`}
                          className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-lg border border-white/15 bg-slate-800/80 hover:border-amber-300/40 hover:text-amber-300 text-xs font-semibold text-slate-100 transition-colors whitespace-nowrap"
                        >
                          <Mail className="h-3.5 w-3.5" />
                          <span>{PROFILE.email}</span>
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Sleek Glass Input Bar with exact placeholder "Ask Naman" */}
          <form onSubmit={handleSubmit} className="mt-6">
            <div className="flex items-center gap-2 rounded-2xl bg-slate-900/80 border border-white/15 p-1.5 pl-4 shadow-sm focus-within:border-amber-300/60 focus-within:ring-2 focus-within:ring-amber-400/20 transition-all">
              <label htmlFor="ask-naman-input" className="sr-only">
                Ask Naman
              </label>
              <input
                id="ask-naman-input"
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask Naman"
                className="w-full bg-transparent py-2.5 text-sm sm:text-base text-slate-50 placeholder:text-slate-400 focus:outline-none"
              />
              <button
                type="submit"
                disabled={!input.trim()}
                aria-label="Send question to Naman"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-amber-400 hover:bg-amber-300 disabled:bg-amber-400/35 text-[#0b101b] transition-colors shrink-0 cursor-pointer disabled:cursor-not-allowed"
              >
                <ArrowUp className="h-4 w-4" />
              </button>
            </div>
          </form>
        </div>
      </CinematicReveal>
    </section>
  );
}
