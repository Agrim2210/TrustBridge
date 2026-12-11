import React from 'react';
import { ShieldCheck, RotateCcw } from 'lucide-react';
import { useTrustBridge } from '../context/TrustBridgeContext';

export function Footer() {
  const { resetDemo, setUrgentHelpOpen } = useTrustBridge();

  return (
    <footer className="border-t border-[#E2E8F0] bg-[#F0F9FF]/50">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl space-y-2">
            <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F172A]">
              <ShieldCheck className="h-4 w-4 text-[#0284C7]" />
              TrustBridge — ServiceNow Co-Innovation Day 2026 Prototype
            </div>
            <p className="text-sm text-[#475569]">
              <span className="font-medium text-[#0F172A]">
                Share your problem, not necessarily your identity.
              </span>{' '}
              Because seeking help should never become another problem a student has to solve.
            </p>
            <p className="text-xs text-[#64748B]">
              Demonstration prototype using fictional university services and simulated local processing. No disclosures are transmitted externally or saved to browser storage.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setUrgentHelpOpen(true)}
              className="rounded-full border border-[#E2E8F0] bg-white px-4 py-2 text-xs font-medium text-[#475569] transition hover:border-[#BAE6FD] hover:text-[#0284C7]"
            >
              Urgent support options
            </button>
            <button
              type="button"
              onClick={resetDemo}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#BAE6FD] bg-[#E0F2FE]/60 px-4 py-2 text-xs font-semibold text-[#0284C7] transition hover:bg-[#E0F2FE]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Restart demo
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
