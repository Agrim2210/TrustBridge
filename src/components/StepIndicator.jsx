import React from 'react';
import { Check } from 'lucide-react';

const STEPS = [
  { key: 'describe', label: 'Describe' },
  { key: 'review', label: 'Review' },
  { key: 'connect', label: 'Connect' },
  { key: 'track', label: 'Track' },
];

export function StepIndicator({ activeStep = 'describe' }) {
  const activeIdx = Math.max(0, STEPS.findIndex((s) => s.key === activeStep));
  const currentStep = STEPS[activeIdx];

  return (
    <nav aria-label="Support journey progress" className="mb-8 flex items-center justify-center">
      {/* Compact non-wrapping mobile stepper */}
      <div className="w-full max-w-sm rounded-2xl border border-[#E2E8F0] bg-[#F0F9FF]/80 px-4 py-3 shadow-sm sm:hidden">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold text-[#0284C7]">
            Step {activeIdx + 1} of {STEPS.length}
          </span>
          <span className="font-bold text-[#0F172A]">{currentStep.label}</span>
        </div>
        <div className="mt-2 grid grid-cols-4 gap-1.5" aria-hidden="true">
          {STEPS.map((step, index) => (
            <div
              key={step.key}
              className={`h-1.5 rounded-full transition-colors ${
                index <= activeIdx ? 'bg-[#0284C7]' : 'bg-[#E2E8F0]'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Desktop & tablet full stepper */}
      <ol className="hidden sm:inline-flex items-center gap-2.5 rounded-full border border-[#E2E8F0] bg-[#F0F9FF]/70 px-4 py-1.5 shadow-sm">
        {STEPS.map((step, index) => {
          const isCompleted = index < activeIdx;
          const isCurrent = index === activeIdx;

          return (
            <React.Fragment key={step.key}>
              <li className="flex items-center gap-1.5">
                <span
                  className={`flex h-5 w-5 items-center justify-center rounded-full text-[11px] font-semibold transition-colors ${
                    isCompleted
                      ? 'bg-[#0284C7] text-white'
                      : isCurrent
                      ? 'bg-[#0284C7] text-white ring-4 ring-[#E0F2FE]'
                      : 'bg-white text-[#64748B] ring-1 ring-[#E2E8F0]'
                  }`}
                >
                  {isCompleted ? <Check className="h-3 w-3" /> : index + 1}
                </span>
                <span
                  className={`text-[13px] font-medium ${
                    isCurrent
                      ? 'font-semibold text-[#0F172A]'
                      : isCompleted
                      ? 'text-[#0284C7]'
                      : 'text-[#64748B]'
                  }`}
                >
                  {step.label}
                </span>
              </li>
              {index < STEPS.length - 1 && (
                <span aria-hidden="true" className="text-xs text-[#94A3B8]">
                  →
                </span>
              )}
            </React.Fragment>
          );
        })}
      </ol>
    </nav>
  );
}
