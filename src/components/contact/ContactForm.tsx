'use client';

import React, { useState } from 'react';
import { Send, CheckCircle2, Loader2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import emailjs from '@emailjs/browser';

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [status, setStatus] = useState<
    'idle' | 'loading' | 'success' | 'error'
  >('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) return;

    setStatus('loading');

    try {
      await emailjs.send(
        'service_yo3o99h',
        'template_wotsd1i',
        {
          from_name: formData.name,
          reply_to: formData.email,
          message: formData.message,
        },
        'wZhDsacEcoAd9p-Fq'
      );

      setStatus('success');

      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#00f5ff', '#8b5cf6', '#ec4899', '#ffffff'],
      });

      setTimeout(() => {
        setFormData({
          name: '',
          email: '',
          message: '',
        });

        setStatus('idle');
      }, 4000);
    } catch (error) {
      console.error('Email send error:', error);
      setStatus('error');

      setTimeout(() => setStatus('idle'), 3000);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full space-y-4 sm:space-y-6">

      {/* Full Name */}
      <div className="relative">
        <label
          htmlFor="name-input"
          className="block text-[10px] sm:text-xs font-mono text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5 sm:mb-2"
        >
          Your Full Name
        </label>

        <input
          id="name-input"
          type="text"
          required
          value={formData.name}
          onChange={(e) =>
            setFormData({ ...formData, name: e.target.value })
          }
          placeholder="e.g. Isharq Hassan"
          disabled={status === 'loading' || status === 'success'}
          className="
            w-full
            bg-slate-50 dark:bg-black/40
            border border-slate-200 dark:border-white/10
            rounded-xl
            focus:border-cyan-500 dark:focus:border-[#00f5ff]
            focus:ring-1 focus:ring-cyan-500 dark:focus:ring-[#00f5ff]
            text-xs sm:text-sm
            text-slate-900 dark:text-white
            placeholder-slate-400 dark:placeholder-slate-600
            py-3 sm:py-3.5
            px-3.5 sm:px-4
            transition
            outline-none
            disabled:opacity-50
          "
        />
      </div>

      {/* Email */}
      <div className="relative">
        <label
          htmlFor="email-input"
          className="block text-[10px] sm:text-xs font-mono text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5 sm:mb-2"
        >
          Email Address
        </label>

        <input
          id="email-input"
          type="email"
          required
          value={formData.email}
          onChange={(e) =>
            setFormData({ ...formData, email: e.target.value })
          }
          placeholder="e.g. ishraq@gmail.com"
          disabled={status === 'loading' || status === 'success'}
          className="
            w-full
            bg-slate-50 dark:bg-black/40
            border border-slate-200 dark:border-white/10
            rounded-xl
            focus:border-cyan-500 dark:focus:border-[#00f5ff]
            focus:ring-1 focus:ring-cyan-500 dark:focus:ring-[#00f5ff]
            text-xs sm:text-sm
            text-slate-900 dark:text-white
            placeholder-slate-400 dark:placeholder-slate-600
            py-3 sm:py-3.5
            px-3.5 sm:px-4
            transition
            outline-none
            disabled:opacity-50
          "
        />
      </div>

      {/* Message */}
      <div className="relative">
        <label
          htmlFor="message-input"
          className="block text-[10px] sm:text-xs font-mono text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5 sm:mb-2"
        >
          Your Message
        </label>

        <textarea
          id="message-input"
          required
          rows={4}
          value={formData.message}
          onChange={(e) =>
            setFormData({ ...formData, message: e.target.value })
          }
          placeholder="Tell me about your project, timeline, and goals..."
          disabled={status === 'loading' || status === 'success'}
          className="
            w-full
            bg-slate-50 dark:bg-black/40
            border border-slate-200 dark:border-white/10
            rounded-xl
            focus:border-cyan-500 dark:focus:border-[#00f5ff]
            focus:ring-1 focus:ring-cyan-500 dark:focus:ring-[#00f5ff]
            text-xs sm:text-sm
            text-slate-900 dark:text-white
            placeholder-slate-400 dark:placeholder-slate-600
            py-2.5 sm:py-3
            px-3.5 sm:px-4
            transition
            resize-none
            outline-none
            disabled:opacity-50
          "
        />
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={status === 'loading' || status === 'success'}
        className="
          w-full mt-2 sm:mt-3
          py-3.5 sm:py-4
          rounded-xl
          bg-gradient-to-r from-[#00f5ff] via-indigo-500 to-[#8b5cf6]
          text-slate-950
          font-black
          text-xs sm:text-sm
          uppercase
          tracking-wider
          shadow-[0_0_25px_-4px_rgba(0,245,255,0.4)]
          hover:brightness-110
          active:scale-[0.99]
          transition duration-200
          flex items-center justify-center gap-2
          cursor-pointer
          disabled:opacity-80
        "
      >
        {status === 'loading' ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin text-slate-950" />
            <span>TRANSMITTING...</span>
          </>
        ) : status === 'success' ? (
          <>
            <CheckCircle2 className="w-4 h-4 text-emerald-950" />
            <span className="text-emerald-950">
              MESSAGE SENT SUCCESSFULLY!
            </span>
          </>
        ) : status === 'error' ? (
          <span className="text-red-950">
            SOMETHING WENT WRONG!
          </span>
        ) : (
          <>
            <span>SEND MESSAGE</span>
            <Send className="w-4 h-4" />
          </>
        )}
      </button>

    </form>
  );
}