import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  UserCheck,
  Eye,
  SlidersHorizontal,
  Route,
  BookOpen,
  Wallet,
  Users,
  Home,
  CloudRain,
  Compass,
  PenLine,
  Sparkles,
  CheckSquare,
  Activity,
  ShieldCheck,
} from 'lucide-react';
import { HeroIllustration } from '../components/HeroIllustration';
import { Pagination } from '../components/Pagination';
import { useIsMobile } from '../hooks/useIsMobile';
import { useTrustBridge } from '../context/TrustBridgeContext';

const REASSURANCE_ITEMS = [
  {
    icon: UserCheck,
    text: 'No compulsory identity at the beginning.',
  },
  {
    icon: Eye,
    text: 'Review information before sharing.',
  },
  {
    icon: SlidersHorizontal,
    text: 'Choose who receives your information.',
  },
  {
    icon: Route,
    text: 'Track your support journey.',
  },
];

const CONCERNS_LIST = [
  {
    icon: BookOpen,
    title: 'Academic pressure.',
    description: 'Missed deadlines, falling behind in lectures, or trouble concentrating during exams.',
    tint: 'bg-sky-50 text-[#0284C7]',
  },
  {
    icon: Wallet,
    title: 'Financial difficulties.',
    description: 'Unexpected family expenses, semester fee worries, or needing payment flexibility.',
    tint: 'bg-emerald-50 text-emerald-700',
  },
  {
    icon: Users,
    title: 'Personal or family problems.',
    description: 'Home changes or private responsibilities you do not want broadcast across campus.',
    tint: 'bg-amber-50 text-amber-700',
  },
  {
    icon: Home,
    title: 'Hostel and campus concerns.',
    description: 'Roommate conflicts, accommodation challenges, or feeling unsettled where you live.',
    tint: 'bg-sky-50 text-[#0284C7]',
  },
  {
    icon: CloudRain,
    title: 'Feeling overwhelmed.',
    description: 'Carrying too much at once and simply wanting a quiet, private conversation.',
    tint: 'bg-violet-50 text-violet-700',
  },
  {
    icon: Compass,
    title: 'Not knowing who to approach.',
    description: 'Unsure which university office handles what — or afraid of being bounced around.',
    tint: 'bg-sky-50 text-[#0284C7]',
  },
];

const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    icon: PenLine,
    title: "Tell us what's happening.",
    description:
      'Write naturally in a calm space without entering your name, email, or roll number.',
  },
  {
    step: '02',
    icon: Sparkles,
    title: 'Discover the right support.',
    description:
      'Your note is separated into focused departmental Context Capsules instead of being forwarded as a whole.',
  },
  {
    step: '03',
    icon: CheckSquare,
    title: 'Choose what you want to share.',
    description:
      'Edit, trim, approve, or remove each department referral before anything leaves your screen.',
  },
  {
    step: '04',
    icon: Activity,
    title: 'Follow your support journey.',
    description:
      'Receive a private ticket to monitor responses and reveal your identity later only when needed.',
  },
];

export function LandingPage() {
  const { navigateTo, pendingScrollTarget, setPendingScrollTarget } = useTrustBridge();
  const isSmallMobile = useIsMobile(640);
  const [concernsPage, setConcernsPage] = useState(1);

  const concernsPerPage = isSmallMobile ? 3 : CONCERNS_LIST.length;
  const totalConcernPages = Math.max(1, Math.ceil(CONCERNS_LIST.length / concernsPerPage));
  const safeConcernsPage = Math.min(concernsPage, totalConcernPages);
  const visibleConcerns = isSmallMobile
    ? CONCERNS_LIST.slice(
        (safeConcernsPage - 1) * concernsPerPage,
        safeConcernsPage * concernsPerPage
      )
    : CONCERNS_LIST;

  useEffect(() => {
    if (pendingScrollTarget) {
      const el = document.getElementById(pendingScrollTarget);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth' });
        }, 80);
      }
      setPendingScrollTarget(null);
    }
  }, [pendingScrollTarget, setPendingScrollTarget]);

  const scrollToHowItWorks = () => {
    const el = document.getElementById('how-it-works');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-white">
      {/* Hero section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F0F9FF] via-[#F0F9FF]/40 to-white pb-16 pt-12 sm:pb-24 sm:pt-20">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6"
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#BAE6FD] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0284C7] shadow-sm">
              <span className="h-2 w-2 rounded-full bg-[#0284C7]" />
              A safer way to seek student support
            </div>

            <h1 className="text-3xl font-extrabold leading-[1.15] tracking-tight text-[#0F172A] sm:text-5xl">
              You deserve support, without giving up{' '}
              <span className="text-[#0284C7]">your privacy.</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#475569] sm:text-lg">
              Sometimes asking for help can feel harder than the problem itself. TrustBridge helps you reach the right university support services while keeping you in control of what you share.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => navigateTo('intake')}
                className="inline-flex items-center gap-2 rounded-full bg-[#0284C7] px-6 py-3.5 text-sm font-semibold text-white shadow-soft transition hover:bg-[#0369A1] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] focus-visible:ring-offset-2 sm:text-base"
              >
                Find support privately
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={scrollToHowItWorks}
                className="inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-white px-6 py-3.5 text-sm font-semibold text-[#0F172A] shadow-sm transition hover:border-[#BAE6FD] hover:bg-[#F0F9FF] sm:text-base"
              >
                See how it works
              </button>
            </div>

            <p className="mt-4 text-xs font-medium text-[#64748B] sm:text-sm">
              No account needed to get started. You decide what gets shared.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-6"
          >
            <HeroIllustration />
          </motion.div>
        </div>
      </section>

      {/* Privacy reassurance strip */}
      <section className="border-y border-[#E2E8F0] bg-[#F0F9FF]/60 py-6">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          {REASSURANCE_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.text}
                className="flex items-center gap-3 rounded-2xl bg-white/90 px-4 py-3 ring-1 ring-[#E2E8F0]/80"
              >
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#E0F2FE] text-[#0284C7]">
                  <Icon className="h-4 w-4" />
                </div>
                <span className="text-xs font-medium leading-snug text-[#0F172A] sm:text-[13px]">
                  {item.text}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Empathetic section */}
      <section id="support-services" className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-bold text-[#0F172A] sm:text-4xl">
              Whatever you&apos;re dealing with, you don&apos;t have to explain it to everyone.
            </h2>
            <p className="mt-4 text-base text-[#475569]">
              Life rarely fits neatly into one university department. Reach the right services without repeating personal details to people who don&apos;t need them.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visibleConcerns.map((concern) => {
              const Icon = concern.icon;
              return (
                <div
                  key={concern.title}
                  className="group rounded-3xl border border-[#E2E8F0] bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-[#BAE6FD] hover:shadow-soft"
                >
                  <div
                    className={`mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl ${concern.tint}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-semibold text-[#0F172A]">{concern.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                    {concern.description}
                  </p>
                </div>
              );
            })}
          </div>

          {isSmallMobile && (
            <Pagination
              currentPage={safeConcernsPage}
              totalPages={totalConcernPages}
              onPageChange={setConcernsPage}
              itemLabel="Page"
              className="mt-5"
            />
          )}
        </div>
      </section>

      {/* How TrustBridge works */}
      <section
        id="how-it-works"
        className="border-t border-[#E2E8F0] bg-gradient-to-b from-[#F0F9FF]/70 to-white py-16 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center rounded-full bg-[#E0F2FE] px-3 py-1 text-xs font-semibold text-[#0284C7]">
              How TrustBridge works
            </span>
            <h2 className="mt-3 text-2xl font-bold text-[#0F172A] sm:text-4xl">
              Support that respects boundaries at every step
            </h2>
            <p className="mt-3 text-base text-[#475569]">
              A calm, student-controlled path from sharing once to getting practical help.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {HOW_IT_WORKS_STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="relative flex flex-col rounded-3xl border border-[#E2E8F0] bg-white p-6 shadow-sm transition hover:border-[#BAE6FD] hover:shadow-soft"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E0F2FE] text-[#0284C7]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-xs font-bold tracking-wider text-[#94A3B8]">
                      STEP {item.step}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-[#0F172A]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Your privacy principle section */}
      <section id="your-privacy" className="py-12 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-[#BAE6FD] bg-[#F0F9FF] p-8 sm:p-10">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0284C7]">
                  <ShieldCheck className="h-4 w-4" />
                  Privacy-controlled intelligent routing
                </div>
                <h2 className="mt-2 text-2xl font-bold text-[#0F172A]">
                  Share your problem, not necessarily your identity.
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#475569] sm:text-base">
                  Instead of routing one sensitive message to everyone, TrustBridge prepares small, department-specific Context Capsules. You see every word, decide who hears what, and only share your student registration later when a specific service genuinely requires it.
                </p>
              </div>
              <div className="shrink-0">
                <button
                  type="button"
                  onClick={() => navigateTo('intake')}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#0284C7] shadow-sm ring-1 ring-[#BAE6FD] transition hover:bg-[#E0F2FE]"
                >
                  Try the interactive flow
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="pb-20 pt-8 sm:pb-24">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h2 className="text-2xl font-bold text-[#0F172A] sm:text-4xl">
            Take the first step whenever you&apos;re ready.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-base text-[#475569]">
            You don&apos;t need to have everything figured out. Start by telling us what&apos;s on your mind.
          </p>
          <div className="mt-7">
            <button
              type="button"
              onClick={() => navigateTo('intake')}
              className="inline-flex items-center gap-2 rounded-full bg-[#0284C7] px-7 py-3.5 text-base font-semibold text-white shadow-soft transition hover:bg-[#0369A1] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] focus-visible:ring-offset-2"
            >
              Start privately
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
