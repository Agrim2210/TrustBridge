import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Copy,
  Check,
  Lock,
  ArrowRight,
  Home,
  KeyRound,
  ShieldCheck,
} from 'lucide-react';
import { StepIndicator } from '../components/StepIndicator';
import { useTrustBridge } from '../context/TrustBridgeContext';

export function TicketCreatedPage() {
  const { ticket, navigateTo } = useTrustBridge();
  const [copiedField, setCopiedField] = useState(null);

  if (!ticket) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <p className="text-base text-[#475569]">No active ticket yet.</p>
        <button
          type="button"
          onClick={() => navigateTo('intake')}
          className="mt-4 rounded-full bg-[#0284C7] px-6 py-2.5 text-sm font-semibold text-white"
        >
          Start privately
        </button>
      </div>
    );
  }

  const handleCopy = async (value, fieldName) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(fieldName);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Fallback if clipboard API is unavailable
      setCopiedField(fieldName);
      setTimeout(() => setCopiedField(null), 1800);
    }
  };

  return (
    <div className="min-h-[82vh] bg-gradient-to-b from-[#F0F9FF]/70 via-white to-white py-10 sm:py-16">
      <div className="mx-auto max-w-2xl px-4 sm:px-6">
        <StepIndicator activeStep="connect" />

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="rounded-3xl border border-[#BAE6FD] bg-white p-7 shadow-card sm:p-10"
        >
          {/* Reassuring calm header */}
          <div className="text-center">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E0F2FE] text-[#0284C7] ring-4 ring-[#F0F9FF]"
            >
              <CheckCircle2 className="h-7 w-7" />
            </motion.div>

            <h1 className="text-3xl font-extrabold text-[#0F172A] sm:text-4xl">
              You&apos;ve taken the first step.
            </h1>
            <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[#475569] sm:text-base">
              Your approved support requests are ready. You can now follow their progress privately, without having to explain your situation all over again.
            </p>
          </div>

          {/* Ticket & Credential Card */}
          <div className="mt-8 space-y-4 rounded-2xl border border-[#E2E8F0] bg-[#F0F9FF]/60 p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E8F0] pb-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                  Private support ticket
                </p>
                <p className="mt-0.5 text-2xl font-extrabold tracking-tight text-[#0F172A]">
                  {ticket.ticketId}
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(ticket.ticketId, 'ticket')}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#BAE6FD] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0284C7] transition hover:bg-[#E0F2FE]"
              >
                {copiedField === 'ticket' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy ticket ID
                  </>
                )}
              </button>
            </div>

            {/* Identity status */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-medium text-[#475569]">Identity status</span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800 ring-1 ring-emerald-200">
                <Lock className="h-3.5 w-3.5" />
                Identity not disclosed
              </span>
            </div>

            {/* Simulated Private Access Credential */}
            <div className="rounded-2xl border border-[#BAE6FD] bg-white p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <KeyRound className="h-4 w-4 text-[#0284C7]" />
                  <div>
                    <p className="text-xs font-semibold text-[#0F172A]">
                      Private access credential (Prototype simulation)
                    </p>
                    <p className="font-mono text-sm font-bold tracking-wider text-[#0284C7]">
                      {ticket.accessCredential}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(ticket.accessCredential, 'credential')}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-xs font-semibold text-[#475569] transition hover:border-[#BAE6FD] hover:text-[#0284C7]"
                >
                  {copiedField === 'credential' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy key
                    </>
                  )}
                </button>
              </div>
              <p className="mt-2 text-[11px] leading-relaxed text-[#64748B]">
                Generated locally using your browser&apos;s cryptographically secure random generator (<code className="text-[#0F172A]">crypto.getRandomValues</code>). This is a simulated demonstration credential, not an implemented production authentication system.
              </p>
            </div>
          </div>

          {/* Summary of approved departments */}
          <div className="mt-6">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
              Approved departments notified ({ticket.approvedDepartments.length})
            </h2>
            <div className="mt-3 space-y-2">
              {ticket.approvedDepartments.map((dept) => (
                <div
                  key={dept.key}
                  className="flex items-center justify-between rounded-2xl border border-[#E2E8F0] bg-white px-4 py-3"
                >
                  <div className="flex items-center gap-2.5">
                    <ShieldCheck className="h-4 w-4 text-[#0284C7]" />
                    <span className="text-sm font-semibold text-[#0F172A]">
                      {dept.name}
                    </span>
                  </div>
                  <span className="rounded-full bg-[#F0F9FF] px-2.5 py-0.5 text-[11px] font-medium text-[#0284C7]">
                    {dept.referralCode}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* CTAs */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <button
              type="button"
              onClick={() => navigateTo('passport')}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0284C7] px-7 py-3.5 text-sm font-semibold text-white shadow-soft transition hover:bg-[#0369A1]"
            >
              View my support journey
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => navigateTo('landing')}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#E2E8F0] bg-white px-6 py-3.5 text-sm font-semibold text-[#475569] transition hover:border-[#BAE6FD] hover:text-[#0284C7]"
            >
              <Home className="h-4 w-4" />
              Return to home
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
