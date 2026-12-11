import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  Lock,
  ArrowRight,
  LifeBuoy,
  Check,
  Shield,
  Loader2,
} from 'lucide-react';
import { StepIndicator } from '../components/StepIndicator';
import {
  CONCERN_OPTIONS,
  DEMO_EXAMPLE_TEXT,
  SUPPORT_PREFERENCES,
} from '../data/contextEngine';
import { useTrustBridge } from '../context/TrustBridgeContext';

const PROCESSING_STEPS = [
  'Understanding your concerns...',
  'Finding relevant support services...',
  'Preparing your private review...',
];

export function IntakePage() {
  const {
    selectedConcerns,
    toggleConcern,
    setSelectedConcerns,
    disclosureText,
    setDisclosureText,
    supportPreference,
    setSupportPreference,
    runContextSeparation,
    setUrgentHelpOpen,
  } = useTrustBridge();

  const [isProcessing, setIsProcessing] = useState(false);
  const [processingIndex, setProcessingIndex] = useState(0);
  const [validationNote, setValidationNote] = useState('');

  useEffect(() => {
    if (!isProcessing) return undefined;

    const timer1 = setTimeout(() => setProcessingIndex(1), 650);
    const timer2 = setTimeout(() => setProcessingIndex(2), 1300);
    const timer3 = setTimeout(() => {
      setIsProcessing(false);
      setProcessingIndex(0);
      runContextSeparation();
    }, 1950);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, [isProcessing, runContextSeparation]);

  const handleTryExample = () => {
    setDisclosureText(DEMO_EXAMPLE_TEXT);
    setSelectedConcerns([
      'Financial concerns',
      'Academic difficulties',
      'Personal wellbeing',
      'Family circumstances',
    ]);
    setSupportPreference('Finding the right department.');
    setValidationNote('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!disclosureText.trim() && selectedConcerns.length === 0) {
      setValidationNote(
        'Please share a brief note or select at least one concern area — or click "Try an example" above.'
      );
      return;
    }
    setValidationNote('');
    setProcessingIndex(0);
    setIsProcessing(true);
  };

  return (
    <div className="min-h-[82vh] bg-gradient-to-b from-[#F0F9FF]/60 via-white to-white py-10 sm:py-14">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <StepIndicator activeStep="describe" />

        <AnimatePresence mode="wait">
          {isProcessing ? (
            <motion.div
              key="processing-state"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="mx-auto my-12 max-w-lg rounded-3xl border border-[#BAE6FD] bg-white p-8 text-center shadow-card sm:p-10"
            >
              <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E0F2FE] text-[#0284C7]">
                <Loader2 className="h-7 w-7 animate-spin" />
              </div>
              <h2 className="text-xl font-bold text-[#0F172A]">
                Preparing your private review
              </h2>
              <p className="mt-1.5 text-sm text-[#475569]">
                Simulated locally in your browser — nothing has been sent anywhere.
              </p>

              <div className="mt-7 space-y-3 text-left">
                {PROCESSING_STEPS.map((label, idx) => {
                  const isDone = idx < processingIndex;
                  const isActive = idx === processingIndex;
                  return (
                    <div
                      key={label}
                      className={`flex items-center gap-3 rounded-2xl border px-4 py-3 text-sm transition-all ${
                        isActive
                          ? 'border-[#BAE6FD] bg-[#F0F9FF] font-semibold text-[#0F172A]'
                          : isDone
                          ? 'border-emerald-200 bg-emerald-50/50 text-emerald-900'
                          : 'border-[#E2E8F0] bg-white text-[#94A3B8]'
                      }`}
                    >
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-xs ${
                          isDone
                            ? 'bg-emerald-500 text-white'
                            : isActive
                            ? 'bg-[#0284C7] text-white'
                            : 'bg-[#E2E8F0] text-[#64748B]'
                        }`}
                      >
                        {isDone ? <Check className="h-3 w-3" /> : idx + 1}
                      </span>
                      <span>{label}</span>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          ) : (
            <motion.form
              key="intake-form"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              onSubmit={handleSubmit}
              className="space-y-8"
            >
              {/* Heading */}
              <div className="text-center">
                <h1 className="text-3xl font-extrabold text-[#0F172A] sm:text-4xl">
                  What&apos;s been on your mind?
                </h1>
                <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-[#475569]">
                  Take your time. You can describe your situation in your own words, and you don&apos;t need to share your name or roll number right now.
                </p>
              </div>

              {/* Writing & selection card */}
              <div className="rounded-3xl border border-[#E2E8F0] bg-white p-6 shadow-card sm:p-8">
                {/* Optional concern selection */}
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label className="text-sm font-semibold text-[#0F172A]">
                      What areas does this touch?{' '}
                      <span className="font-normal text-[#64748B]">(Optional)</span>
                    </label>
                    <button
                      type="button"
                      onClick={handleTryExample}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#BAE6FD] bg-[#F0F9FF] px-3.5 py-1.5 text-xs font-semibold text-[#0284C7] transition hover:bg-[#E0F2FE]"
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      Try an example
                    </button>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {CONCERN_OPTIONS.map((concern) => {
                      const active = selectedConcerns.includes(concern);
                      return (
                        <button
                          key={concern}
                          type="button"
                          onClick={() => {
                            toggleConcern(concern);
                            setValidationNote('');
                          }}
                          className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition sm:text-sm ${
                            active
                              ? 'bg-[#0284C7] text-white shadow-sm'
                              : 'border border-[#BAE6FD]/80 bg-[#F0F9FF] text-[#0F172A] hover:bg-[#E0F2FE]'
                          }`}
                        >
                          {active && <Check className="h-3.5 w-3.5" />}
                          {concern}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Main natural-language input */}
                <div className="mt-7">
                  <label
                    htmlFor="student-disclosure-input"
                    className="block text-sm font-semibold text-[#0F172A]"
                  >
                    Tell us in your own words
                  </label>
                  <textarea
                    id="student-disclosure-input"
                    rows={6}
                    value={disclosureText}
                    onChange={(e) => {
                      setDisclosureText(e.target.value);
                      if (validationNote) setValidationNote('');
                    }}
                    placeholder="Tell us what's happening, how it's affecting you, or what kind of help you feel you need..."
                    className="mt-2.5 w-full resize-y rounded-2xl border border-[#E2E8F0] bg-[#F0F9FF]/30 p-4 text-sm leading-relaxed text-[#0F172A] placeholder-[#94A3B8] transition focus:border-[#0284C7] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#E0F2FE] sm:text-base"
                  />
                  <div className="mt-2.5 flex items-start gap-2 text-xs text-[#64748B]">
                    <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0284C7]" />
                    <span>
                      Share only what you feel comfortable sharing. You&apos;ll be able to review everything before any referral is submitted.
                    </span>
                  </div>
                </div>

                {/* Optional support preference */}
                <div className="mt-7 border-t border-[#E2E8F0] pt-6">
                  <p className="text-sm font-semibold text-[#0F172A]">
                    What would help you right now?{' '}
                    <span className="font-normal text-[#64748B]">(Optional)</span>
                  </p>
                  <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                    {SUPPORT_PREFERENCES.map((pref) => {
                      const active = supportPreference === pref;
                      return (
                        <button
                          key={pref}
                          type="button"
                          onClick={() => setSupportPreference(active ? '' : pref)}
                          className={`flex items-center justify-between rounded-2xl border px-4 py-2.5 text-left text-xs font-medium transition sm:text-sm ${
                            active
                              ? 'border-[#0284C7] bg-[#E0F2FE]/70 text-[#0F172A]'
                              : 'border-[#E2E8F0] bg-white text-[#475569] hover:border-[#BAE6FD] hover:bg-[#F0F9FF]/50'
                          }`}
                        >
                          <span>{pref}</span>
                          <span
                            className={`h-4 w-4 rounded-full border flex items-center justify-center ${
                              active
                                ? 'border-[#0284C7] bg-[#0284C7] text-white'
                                : 'border-[#CBD5E1]'
                            }`}
                          >
                            {active && <Check className="h-2.5 w-2.5" />}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Unobtrusive privacy explanation */}
                <div className="mt-7 rounded-2xl border border-[#BAE6FD]/80 bg-[#F0F9FF]/80 p-4">
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white text-[#0284C7] ring-1 ring-[#BAE6FD]">
                      <Shield className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#0284C7]">
                        What happens next?
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#475569] sm:text-[13px]">
                        Your description will be analyzed to identify possible support options. You will see exactly what each department could receive before deciding whether to share it. In this demonstration prototype, processing is simulated locally in your browser.
                      </p>
                    </div>
                  </div>
                </div>

                {validationNote && (
                  <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-2.5 text-xs font-medium text-amber-900">
                    {validationNote}
                  </p>
                )}

                {/* Submit button & urgent help link */}
                <div className="mt-7 flex flex-col items-center justify-between gap-4 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => setUrgentHelpOpen(true)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#64748B] underline decoration-[#CBD5E1] underline-offset-4 transition hover:text-[#0284C7]"
                  >
                    <LifeBuoy className="h-3.5 w-3.5" />
                    Need urgent human assistance? (Prototype notice)
                  </button>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0284C7] px-7 py-3.5 text-sm font-semibold text-white shadow-soft transition hover:bg-[#0369A1] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] focus-visible:ring-offset-2 sm:w-auto sm:text-base"
                  >
                    Find my support options
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
