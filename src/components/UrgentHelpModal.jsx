import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, PhoneCall, MessageSquareHeart, AlertCircle } from 'lucide-react';
import { useTrustBridge } from '../context/TrustBridgeContext';

export function UrgentHelpModal() {
  const { urgentHelpOpen, setUrgentHelpOpen } = useTrustBridge();

  return (
    <AnimatePresence>
      {urgentHelpOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="urgent-help-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setUrgentHelpOpen(false)}
            className="fixed inset-0 bg-slate-900/30 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 w-full max-w-lg rounded-3xl border border-[#E2E8F0] bg-white p-6 shadow-xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#E0F2FE] text-[#0284C7]">
                  <MessageSquareHeart className="h-5 w-5" />
                </div>
                <div>
                  <h2 id="urgent-help-title" className="text-lg font-bold text-[#0F172A]">
                    Immediate Human Support Options
                  </h2>
                  <p className="text-xs text-[#64748B]">
                    Direct campus &amp; crisis resources (Prototype illustration)
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setUrgentHelpOpen(false)}
                className="rounded-xl p-1.5 text-[#64748B] hover:bg-[#F0F9FF] hover:text-[#0F172A]"
                aria-label="Close urgent support modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 rounded-2xl border border-amber-200 bg-amber-50/70 p-4 text-sm text-amber-950">
              <div className="flex items-start gap-2.5">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                <p>
                  <strong>Prototype notice:</strong> TrustBridge is a demonstration prototype and is{' '}
                  <strong>not a monitored emergency service</strong>. If you or someone near you is in immediate danger, please contact local emergency services or campus security directly.
                </p>
              </div>
            </div>

            <div className="mt-5 space-y-3">
              <div className="rounded-2xl border border-[#E2E8F0] bg-[#F0F9FF]/60 p-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-[#0F172A]">
                    24/7 Campus Duty Counsellor (Illustrative)
                  </p>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0284C7]">
                    <PhoneCall className="h-3.5 w-3.5" />
                    Ext. 5500
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#475569]">
                  Speak directly with an on-call student support responder without submitting an online ticket first.
                </p>
              </div>

              <div className="rounded-2xl border border-[#E2E8F0] bg-[#F0F9FF]/60 p-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-[#0F172A]">
                    Campus Safety &amp; Medical Response (Illustrative)
                  </p>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0284C7]">
                    <PhoneCall className="h-3.5 w-3.5" />
                    Local 112 / 911
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#475569]">
                  For urgent physical safety, medical emergencies, or immediate in-person assistance on campus.
                </p>
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setUrgentHelpOpen(false)}
                className="rounded-full bg-[#0284C7] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0369A1]"
              >
                Return to TrustBridge
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
