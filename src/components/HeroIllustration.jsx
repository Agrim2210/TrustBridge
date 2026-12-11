import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Lock, BookOpen, Wallet, HeartHandshake, CheckCircle2 } from 'lucide-react';

export function HeroIllustration() {
  return (
    <div className="relative mx-auto w-full max-w-lg">
      {/* Soft ambient sky-blue backdrop */}
      <div
        aria-hidden="true"
        className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-[#E0F2FE]/80 via-[#F0F9FF] to-white blur-xl"
      />

      <div className="relative overflow-hidden rounded-3xl border border-[#BAE6FD]/80 bg-white/95 p-6 shadow-card sm:p-7">
        {/* Top calm badge */}
        <div className="mb-5 flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F0F9FF] px-3 py-1 text-xs font-semibold text-[#0284C7] ring-1 ring-[#BAE6FD]">
            <Shield className="h-3.5 w-3.5" />
            Protected context routing
          </span>
          <span className="text-xs font-medium text-[#64748B]">You stay in control</span>
        </div>

        {/* Central private student message card */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="relative z-10 rounded-2xl border border-[#BAE6FD] bg-gradient-to-b from-[#F0F9FF] to-white p-4 shadow-soft"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0284C7] text-white">
                <Lock className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#0284C7]">
                  Your Private Message
                </p>
                <p className="text-xs text-[#64748B]">Identity not required to begin</p>
              </div>
            </div>
            <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-medium text-[#475569] ring-1 ring-[#E2E8F0]">
              Never forwarded in full
            </span>
          </div>

          <div className="mt-3 space-y-1.5 rounded-xl bg-white/90 p-3 text-xs leading-relaxed text-[#475569] ring-1 ring-[#E2E8F0]/80">
            <span className="inline-block rounded bg-emerald-100/80 px-1.5 py-0.5 text-emerald-950">
              Fee payment difficulty
            </span>{' '}
            ·{' '}
            <span className="inline-block rounded bg-sky-100/80 px-1.5 py-0.5 text-sky-950">
              Missed assignments
            </span>{' '}
            ·{' '}
            <span className="inline-block rounded bg-violet-100/80 px-1.5 py-0.5 text-violet-950">
              Want to speak privately
            </span>
          </div>
        </motion.div>

        {/* Gentle SVG connecting pathways */}
        <div className="relative -my-1 flex justify-center" aria-hidden="true">
          <svg
            viewBox="0 0 360 64"
            className="h-14 w-full max-w-[340px]"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Left branch */}
            <path
              d="M180 2 C180 28, 60 22, 60 60"
              stroke="#7DD3FC"
              strokeWidth="2"
              strokeDasharray="4 4"
            />
            {/* Center branch */}
            <path d="M180 2 L180 60" stroke="#0284C7" strokeWidth="2" strokeDasharray="4 4" />
            {/* Right branch */}
            <path
              d="M180 2 C180 28, 300 22, 300 60"
              stroke="#7DD3FC"
              strokeWidth="2"
              strokeDasharray="4 4"
            />
            {/* Center shield junction dot */}
            <circle cx="180" cy="24" r="10" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.5" />
            <path
              d="M176.5 24 L179 26.5 L183.5 21.5"
              stroke="#0284C7"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Three soft support pathways */}
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="rounded-2xl border border-[#E2E8F0] bg-[#F0F9FF]/70 p-3 transition hover:border-[#BAE6FD]"
          >
            <div className="mb-2 flex items-center justify-between">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-100 text-[#0284C7]">
                <BookOpen className="h-3.5 w-3.5" />
              </div>
              <CheckCircle2 className="h-3.5 w-3.5 text-[#0284C7]" />
            </div>
            <p className="text-xs font-semibold text-[#0F172A]">Academic support</p>
            <p className="mt-0.5 text-[11px] leading-snug text-[#475569]">
              Receives assignment context only
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.18 }}
            className="rounded-2xl border border-[#E2E8F0] bg-[#F0F9FF]/70 p-3 transition hover:border-[#BAE6FD]"
          >
            <div className="mb-2 flex items-center justify-between">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700">
                <Wallet className="h-3.5 w-3.5" />
              </div>
              <CheckCircle2 className="h-3.5 w-3.5 text-[#0284C7]" />
            </div>
            <p className="text-xs font-semibold text-[#0F172A]">Financial assistance</p>
            <p className="mt-0.5 text-[11px] leading-snug text-[#475569]">
              Receives fee guidance request only
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.26 }}
            className="rounded-2xl border border-[#E2E8F0] bg-[#F0F9FF]/70 p-3 transition hover:border-[#BAE6FD]"
          >
            <div className="mb-2 flex items-center justify-between">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-violet-100 text-violet-700">
                <HeartHandshake className="h-3.5 w-3.5" />
              </div>
              <CheckCircle2 className="h-3.5 w-3.5 text-[#0284C7]" />
            </div>
            <p className="text-xs font-semibold text-[#0F172A]">Personal wellbeing</p>
            <p className="mt-0.5 text-[11px] leading-snug text-[#475569]">
              Receives private consultation note
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
