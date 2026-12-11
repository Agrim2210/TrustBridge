import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Wallet,
  BookOpen,
  HeartHandshake,
  Home,
  Shield,
  Lock,
  ShieldCheck,
  BellRing,
  Clock,
  Eye,
  CheckCircle2,
  X,
  UserCheck,
  SlidersHorizontal,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { StepIndicator } from '../components/StepIndicator';
import { Pagination } from '../components/Pagination';
import { useIsMobile } from '../hooks/useIsMobile';
import { useTrustBridge } from '../context/TrustBridgeContext';

const ICON_MAP = {
  Wallet,
  BookOpen,
  HeartHandshake,
  Home,
  Shield,
};

export function SupportPassportPage() {
  const {
    ticket,
    passportRequests,
    withheldReferralsCount,
    timelineEvents,
    identityRequestStatus,
    sharedIdentityDetails,
    futureSharingPermissions,
    activePerspective,
    setActivePerspective,
    approveIdentityDisclosure,
    declineIdentityDisclosure,
    toggleFutureSharing,
    navigateTo,
  } = useTrustBridge();

  const isMobile = useIsMobile(768);
  const [activeTab, setActiveTab] = useState('requests'); // 'requests' | 'privacy' | 'timeline'
  const [requestsPage, setRequestsPage] = useState(1);
  const [privacyPage, setPrivacyPage] = useState(1);
  const [timelinePage, setTimelinePage] = useState(1);
  const [identityModalOpen, setIdentityModalOpen] = useState(false);
  const [detailRequest, setDetailRequest] = useState(null);
  const [studentNameInput, setStudentNameInput] = useState('Aarav Mehta');
  const [rollNumberInput, setRollNumberInput] = useState('2024CS108');

  const requestsPerPage = isMobile ? 1 : passportRequests.length || 1;
  const totalRequestsPages = Math.max(1, Math.ceil(passportRequests.length / requestsPerPage));
  const safeRequestsPage = Math.min(requestsPage, totalRequestsPages);
  const visibleRequests = isMobile
    ? passportRequests.slice(
        (safeRequestsPage - 1) * requestsPerPage,
        safeRequestsPage * requestsPerPage
      )
    : passportRequests;

  const privacyPerPage = isMobile ? 1 : passportRequests.length || 1;
  const totalPrivacyPages = Math.max(1, Math.ceil(passportRequests.length / privacyPerPage));
  const safePrivacyPage = Math.min(privacyPage, totalPrivacyPages);
  const visiblePrivacyRequests = isMobile
    ? passportRequests.slice(
        (safePrivacyPage - 1) * privacyPerPage,
        safePrivacyPage * privacyPerPage
      )
    : passportRequests;

  const timelinePerPage = isMobile ? 4 : 6;
  const totalTimelinePages = Math.max(1, Math.ceil(timelineEvents.length / timelinePerPage));
  const safeTimelinePage = Math.min(timelinePage, totalTimelinePages);
  const visibleTimelineEvents = timelineEvents.slice(
    (safeTimelinePage - 1) * timelinePerPage,
    safeTimelinePage * timelinePerPage
  );

  if (!ticket) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <p className="text-base text-[#475569]">
          Create a private ticket first to view your Support Passport.
        </p>
        <button
          type="button"
          onClick={() => navigateTo('intake')}
          className="mt-4 rounded-full bg-[#0284C7] px-6 py-2.5 text-sm font-semibold text-white"
        >
          Go to private intake
        </button>
      </div>
    );
  }

  const awaitingActionCount =
    identityRequestStatus === 'pending' &&
    passportRequests.some((r) => r.departmentKey === 'finance')
      ? 1
      : 0;
  const resolvedCount = passportRequests.filter((r) => r.resolved).length;
  const disclosedDepartments = passportRequests.filter((r) => r.identityDisclosed);
  const overallIdentityLabel =
    disclosedDepartments.length === 0
      ? 'Not disclosed'
      : `Shared with ${disclosedDepartments.map((d) => d.shortName).join(', ')} only`;

  const selectedDeptPerspective =
    activePerspective === 'student'
      ? null
      : passportRequests.find((r) => r.departmentKey === activePerspective);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F0F9FF]/60 via-white to-white py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <StepIndicator activeStep="track" />

        {/* Header + Optional Department Perspective Switch */}
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E0F2FE] px-3 py-1 text-xs font-semibold text-[#0284C7]">
              <ShieldCheck className="h-3.5 w-3.5" />
              Transparent Support Passport
            </span>
            <h1 className="mt-2.5 text-3xl font-extrabold text-[#0F172A] sm:text-4xl">
              Your support journey
            </h1>
            <p className="mt-1.5 text-base text-[#475569]">
              Everything happening with your requests, in one private place.
            </p>
          </div>

          {/* Unobtrusive Prototype Perspective Switch */}
          <div className="rounded-2xl border border-[#BAE6FD] bg-white p-3 shadow-sm">
            <div className="flex items-center gap-2 text-[11px] font-semibold text-[#0284C7]">
              <Eye className="h-3.5 w-3.5" />
              <span>Prototype view switch (demo only)</span>
            </div>
            <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setActivePerspective('student')}
                className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                  activePerspective === 'student'
                    ? 'bg-[#0284C7] text-white'
                    : 'bg-[#F0F9FF] text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                Student Passport
              </button>
              {passportRequests.map((req) => (
                <button
                  key={req.departmentKey}
                  type="button"
                  onClick={() => setActivePerspective(req.departmentKey)}
                  className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                    activePerspective === req.departmentKey
                      ? 'bg-[#0F172A] text-white'
                      : 'bg-[#F8FAFC] text-[#475569] ring-1 ring-[#E2E8F0] hover:bg-[#F0F9FF]'
                  }`}
                >
                  {req.shortName} view
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* If a Department Perspective is selected, show the isolated Department View */}
        {selectedDeptPerspective ? (
          <motion.section
            key={`dept-view-${selectedDeptPerspective.departmentKey}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 rounded-3xl border border-[#BAE6FD] bg-white p-6 shadow-card sm:p-8"
          >
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E2E8F0] pb-5">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                  Simulated Department Perspective — Not real authentication
                </span>
                <h2 className="mt-2.5 text-2xl font-bold text-[#0F172A]">
                  What {selectedDeptPerspective.departmentName} sees
                </h2>
                <p className="mt-1 text-sm text-[#475569]">
                  Referral ID:{' '}
                  <span className="font-mono font-semibold text-[#0F172A]">
                    {selectedDeptPerspective.referralCode}
                  </span>{' '}
                  · Linked Ticket: {ticket.ticketId}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActivePerspective('student')}
                className="rounded-full border border-[#BAE6FD] bg-[#F0F9FF] px-4 py-2 text-xs font-semibold text-[#0284C7] hover:bg-[#E0F2FE]"
              >
                Return to Student Passport
              </button>
            </div>

            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <div className="space-y-4">
                <div className="rounded-2xl border border-[#BAE6FD] bg-[#F0F9FF]/60 p-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#0284C7]">
                    Approved Context Capsule received
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#0F172A]">
                    &ldquo;{selectedDeptPerspective.approvedCapsuleText}&rdquo;
                  </p>
                </div>

                <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                    Current department status
                  </p>
                  <p className="mt-1.5 text-sm font-semibold text-[#0F172A]">
                    {selectedDeptPerspective.status}
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                    Student identity visibility
                  </p>
                  {selectedDeptPerspective.identityDisclosed ? (
                    <div className="mt-2.5 space-y-1.5 rounded-xl bg-emerald-50 p-3.5 text-sm text-emerald-950 ring-1 ring-emerald-200">
                      <p className="font-semibold">Explicitly authorized by student:</p>
                      <p>Name: {sharedIdentityDetails.studentName}</p>
                      <p>Roll Number: {sharedIdentityDetails.rollNumber}</p>
                    </div>
                  ) : (
                    <div className="mt-2.5 flex items-start gap-2.5 rounded-xl bg-[#F0F9FF] p-3.5 text-xs text-[#0F172A] ring-1 ring-[#BAE6FD]">
                      <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[#0284C7]" />
                      <div>
                        <p className="font-semibold">Identity not disclosed</p>
                        <p className="mt-0.5 text-[#475569]">
                          This department can reply via referral ID{' '}
                          {selectedDeptPerspective.referralCode} without knowing the student&apos;s name or roll number.
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.section>
        ) : (
          <>
            {/* Summary Overview Strip */}
            <section className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-sm">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                  Private ticket ID
                </p>
                <p className="mt-1 text-lg font-extrabold text-[#0F172A]">{ticket.ticketId}</p>
              </div>

              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-sm">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                  Approved referrals
                </p>
                <p className="mt-1 text-lg font-extrabold text-[#0284C7]">
                  {passportRequests.length}
                </p>
              </div>

              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-sm">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                  Awaiting action
                </p>
                <p className="mt-1 text-lg font-extrabold text-[#0F172A]">
                  {awaitingActionCount}
                </p>
              </div>

              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-sm">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                  Requests resolved
                </p>
                <p className="mt-1 text-lg font-extrabold text-[#0F172A]">{resolvedCount}</p>
              </div>

              <div className="col-span-2 rounded-2xl border border-[#BAE6FD] bg-[#F0F9FF]/70 p-4 shadow-sm sm:col-span-1">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0284C7]">
                  Identity disclosure
                </p>
                <p className="mt-1 text-xs font-bold leading-snug text-[#0F172A] sm:text-sm">
                  {overallIdentityLabel}
                </p>
              </div>
            </section>

            {/* Progressive Identity Disclosure Notification Card */}
            {passportRequests.some((r) => r.departmentKey === 'finance') &&
              identityRequestStatus === 'pending' && (
                <motion.section
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-6 rounded-3xl border border-[#BAE6FD] bg-gradient-to-r from-[#F0F9FF] via-white to-[#F0F9FF] p-5 shadow-soft sm:p-6"
                >
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-start gap-3.5">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#0284C7] text-white">
                        <BellRing className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h2 className="text-base font-bold text-[#0F172A]">
                            Additional information requested
                          </h2>
                          <span className="rounded-full bg-[#E0F2FE] px-2.5 py-0.5 text-[11px] font-semibold text-[#0284C7]">
                            Progressive disclosure
                          </span>
                        </div>
                        <p className="mt-1 text-sm text-[#475569]">
                          &ldquo;To proceed with a formal semester fee extension request, Student Financial Services needs to verify your student registration.&rdquo;
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setIdentityModalOpen(true)}
                      className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#0284C7] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0369A1]"
                    >
                      Review identity request
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </motion.section>
              )}

            {identityRequestStatus === 'declined' && (
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] px-5 py-3.5 text-xs text-[#475569]">
                <div className="flex items-center gap-2">
                  <Lock className="h-4 w-4 text-[#0284C7]" />
                  <span>
                    Your identity remains undisclosed. General financial guidance can continue, though formal fee extension processing may require verification later.
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setIdentityModalOpen(true)}
                  className="font-semibold text-[#0284C7] hover:underline"
                >
                  Revisit request
                </button>
              </div>
            )}

            {/* Tabs */}
            <div className="mt-8 border-b border-[#E2E8F0]">
              <nav className="-mb-px flex gap-6 overflow-x-auto" aria-label="Support Passport sections">
                {[
                  { id: 'requests', label: 'My Requests', count: passportRequests.length },
                  { id: 'privacy', label: 'Privacy & Sharing' },
                  { id: 'timeline', label: 'Activity Timeline', count: timelineEvents.length },
                ].map((tab) => {
                  const active = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`inline-flex items-center gap-2 whitespace-nowrap border-b-2 pb-3.5 text-sm font-semibold transition ${
                        active
                          ? 'border-[#0284C7] text-[#0284C7]'
                          : 'border-transparent text-[#64748B] hover:text-[#0F172A]'
                      }`}
                    >
                      <span>{tab.label}</span>
                      {typeof tab.count === 'number' && (
                        <span
                          className={`rounded-full px-2 py-0.5 text-[11px] ${
                            active
                              ? 'bg-[#E0F2FE] text-[#0284C7]'
                              : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {tab.count}
                        </span>
                      )}
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Tab Content */}
            <div className="mt-7">
              {activeTab === 'requests' && (
                <div className="space-y-4">
                  <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                    {visibleRequests.map((req) => {
                    const Icon = ICON_MAP[req.iconName] || Shield;
                    const isFinancePending =
                      req.departmentKey === 'finance' && identityRequestStatus === 'pending';

                    return (
                      <article
                        key={req.id}
                        className="flex flex-col justify-between rounded-3xl border border-[#E2E8F0] bg-white p-6 shadow-sm transition hover:border-[#BAE6FD] hover:shadow-soft"
                      >
                        <div>
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex items-center gap-3">
                              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#E0F2FE] text-[#0284C7]">
                                <Icon className="h-5 w-5" />
                              </div>
                              <div>
                                <h3 className="text-base font-bold text-[#0F172A]">
                                  {req.departmentName}
                                </h3>
                                <p className="font-mono text-[11px] text-[#64748B]">
                                  {req.referralCode}
                                </p>
                              </div>
                            </div>
                          </div>

                          <div className="mt-4 flex flex-wrap items-center gap-2">
                            <span
                              className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                                isFinancePending
                                  ? 'bg-amber-50 text-amber-800 ring-1 ring-amber-200'
                                  : req.identityDisclosed
                                  ? 'bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200'
                                  : 'bg-[#F0F9FF] text-[#0284C7] ring-1 ring-[#BAE6FD]'
                              }`}
                            >
                              {req.status}
                            </span>

                            <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-700">
                              <Lock className="h-3 w-3" />
                              {req.identityDisclosed
                                ? 'Identity shared (this dept only)'
                                : 'Identity not disclosed'}
                            </span>
                          </div>

                          <div className="mt-4 rounded-2xl bg-[#F8FAFC] p-3.5 ring-1 ring-[#E2E8F0]/80">
                            <p className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                              Approved Context Capsule
                            </p>
                            <p className="mt-1 line-clamp-3 text-xs leading-relaxed text-[#0F172A]">
                              &ldquo;{req.approvedCapsuleText}&rdquo;
                            </p>
                          </div>

                          <div className="mt-4 space-y-2.5 text-xs">
                            <div>
                              <p className="font-semibold text-[#0F172A]">Latest response</p>
                              <p className="mt-0.5 leading-relaxed text-[#475569]">
                                {req.latestResponse}
                              </p>
                            </div>
                            <div>
                              <p className="font-semibold text-[#0F172A]">Expected next step</p>
                              <p className="mt-0.5 leading-relaxed text-[#475569]">
                                {req.nextStep}
                              </p>
                            </div>
                          </div>
                        </div>

                        <div className="mt-5 flex items-center justify-between gap-2 border-t border-[#E2E8F0] pt-4">
                          <button
                            type="button"
                            onClick={() => setDetailRequest(req)}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0284C7] hover:underline"
                          >
                            View details
                            <ArrowRight className="h-3.5 w-3.5" />
                          </button>

                          {isFinancePending && (
                            <button
                              type="button"
                              onClick={() => setIdentityModalOpen(true)}
                              className="rounded-full bg-[#0284C7] px-3 py-1.5 text-[11px] font-semibold text-white hover:bg-[#0369A1]"
                            >
                              Respond
                            </button>
                          )}
                        </div>
                      </article>
                    );
                  })}
                  </div>

                  {isMobile && (
                    <Pagination
                      currentPage={safeRequestsPage}
                      totalPages={totalRequestsPages}
                      onPageChange={setRequestsPage}
                      itemLabel="Request"
                    />
                  )}
                </div>
              )}

              {activeTab === 'privacy' && (
                <div className="space-y-5">
                  <div className="rounded-2xl border border-[#BAE6FD] bg-[#F0F9FF]/70 p-4 text-xs leading-relaxed text-[#475569] sm:text-sm">
                    <div className="flex items-start gap-2.5">
                      <SlidersHorizontal className="mt-0.5 h-4 w-4 shrink-0 text-[#0284C7]" />
                      <div>
                        <p className="font-semibold text-[#0F172A]">
                          Transparent sharing ledger
                        </p>
                        <p className="mt-0.5">
                          Below is the exact boundary of what each approved department can see. You can pause future sharing permissions at any time — note that withdrawing future permission stops new updates from being shared, though it does not necessarily undo information already disclosed in the initial Context Capsule.
                        </p>
                      </div>
                    </div>
                  </div>

                  {withheldReferralsCount > 0 && (
                    <div className="rounded-2xl border border-[#E2E8F0] bg-white px-5 py-3.5 text-xs text-[#475569]">
                      <span className="font-semibold text-[#0F172A]">
                        {withheldReferralsCount} unapproved referral
                        {withheldReferralsCount > 1 ? 's' : ''} kept private:
                      </span>{' '}
                      Referrals you did not approve were never submitted or shared.
                    </div>
                  )}

                  <div className="space-y-4">
                    {visiblePrivacyRequests.map((req) => {
                      const futureEnabled = Boolean(
                        futureSharingPermissions[req.departmentKey]
                      );

                      return (
                        <div
                          key={req.id}
                          className="rounded-3xl border border-[#E2E8F0] bg-white p-6 shadow-sm"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E8F0] pb-4">
                            <div>
                              <h3 className="text-lg font-bold text-[#0F172A]">
                                {req.departmentName}
                              </h3>
                              <p className="text-xs text-[#64748B]">
                                Referral ID: {req.referralCode}
                              </p>
                            </div>
                            <span
                              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                                req.identityDisclosed
                                  ? 'bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200'
                                  : 'bg-[#F0F9FF] text-[#0284C7] ring-1 ring-[#BAE6FD]'
                              }`}
                            >
                              <Lock className="h-3.5 w-3.5" />
                              {req.identityDisclosed
                                ? `Identity disclosed (${sharedIdentityDetails.studentName})`
                                : 'Identity not disclosed'}
                            </span>
                          </div>

                          <div className="mt-4 grid gap-4 md:grid-cols-2">
                            <div className="rounded-2xl bg-[#F0F9FF]/50 p-4 ring-1 ring-[#E2E8F0]">
                              <p className="text-xs font-bold text-[#0F172A]">
                                Authorized Context Capsule
                              </p>
                              <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">
                                &ldquo;{req.approvedCapsuleText}&rdquo;
                              </p>
                            </div>

                            <div className="rounded-2xl bg-[#F8FAFC] p-4 ring-1 ring-[#E2E8F0]">
                              <p className="text-xs font-bold text-[#0F172A]">
                                Information withheld from this department
                              </p>
                              <ul className="mt-1.5 space-y-1">
                                {req.withheldItems.map((w) => (
                                  <li
                                    key={w}
                                    className="flex items-start gap-2 text-xs text-[#475569]"
                                  >
                                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#94A3B8]" />
                                    <span>{w}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>

                          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#E2E8F0] pt-4">
                            <div>
                              <p className="text-xs font-semibold text-[#0F172A]">
                                Manage future sharing
                              </p>
                              <p className="text-[11px] text-[#64748B]">
                                {futureEnabled
                                  ? 'This department can exchange follow-up guidance updates through your private ticket.'
                                  : 'Future sharing paused. No new details will be transmitted to this department.'}
                              </p>
                            </div>

                            <button
                              type="button"
                              role="switch"
                              aria-checked={futureEnabled}
                              onClick={() => toggleFutureSharing(req.departmentKey)}
                              className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                                futureEnabled
                                  ? 'bg-[#0284C7] text-white'
                                  : 'border border-[#E2E8F0] bg-slate-100 text-slate-700 hover:bg-slate-200'
                              }`}
                            >
                              {futureEnabled
                                ? 'Future updates allowed'
                                : 'Future sharing paused'}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {isMobile && (
                    <Pagination
                      currentPage={safePrivacyPage}
                      totalPages={totalPrivacyPages}
                      onPageChange={setPrivacyPage}
                      itemLabel="Department"
                    />
                  )}
                </div>
              )}

              {activeTab === 'timeline' && (
                <div className="rounded-3xl border border-[#E2E8F0] bg-white p-6 shadow-sm sm:p-8">
                  <h2 className="text-lg font-bold text-[#0F172A]">
                    Chronological support log
                  </h2>
                  <p className="mt-1 text-xs text-[#64748B]">
                    Every disclosure, view, and status change is recorded transparently for you.
                  </p>

                  <ol className="mt-6 space-y-5 border-l-2 border-[#E0F2FE] pl-5">
                    {visibleTimelineEvents.map((evt) => (
                      <li key={evt.id} className="relative">
                        <span
                          className={`absolute -left-[27px] top-1 flex h-3.5 w-3.5 items-center justify-center rounded-full ring-4 ring-white ${
                            evt.tone === 'green'
                              ? 'bg-emerald-500'
                              : evt.tone === 'amber'
                              ? 'bg-amber-500'
                              : evt.tone === 'blue'
                              ? 'bg-[#0284C7]'
                              : 'bg-slate-400'
                          }`}
                        />
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center gap-1 text-xs font-medium text-[#64748B]">
                            <Clock className="h-3 w-3" />
                            {evt.time}
                          </span>
                          <span className="rounded-full bg-[#F0F9FF] px-2.5 py-0.5 text-[11px] font-semibold text-[#0284C7]">
                            {evt.department}
                          </span>
                        </div>
                        <p className="mt-1 text-sm font-bold text-[#0F172A]">{evt.title}</p>
                        <p className="mt-0.5 text-xs leading-relaxed text-[#475569]">
                          {evt.description}
                        </p>
                      </li>
                    ))}
                  </ol>

                  <Pagination
                    currentPage={safeTimelinePage}
                    totalPages={totalTimelinePages}
                    onPageChange={setTimelinePage}
                    itemLabel="Page"
                    className="mt-6"
                  />
                </div>
              )}
            </div>
          </>
        )}
      </div>

      {/* Progressive Identity Disclosure Modal */}
      <AnimatePresence>
        {identityModalOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="identity-modal-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIdentityModalOpen(false)}
              className="fixed inset-0 bg-slate-900/35 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              className="relative z-10 max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-[#BAE6FD] bg-white p-6 shadow-xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#E0F2FE] text-[#0284C7]">
                    <UserCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 id="identity-modal-title" className="text-lg font-bold text-[#0F172A]">
                      Review Identity Request
                    </h2>
                    <p className="text-xs text-[#64748B]">
                      Progressive identity disclosure — scoped to one department only
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setIdentityModalOpen(false)}
                  className="rounded-xl p-1.5 text-[#64748B] hover:bg-[#F0F9FF] hover:text-[#0F172A]"
                  aria-label="Close identity request modal"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-5 space-y-3 rounded-2xl border border-[#E2E8F0] bg-[#F0F9FF]/60 p-4 text-xs sm:text-sm">
                <div>
                  <span className="font-bold text-[#0F172A]">Department requesting identity: </span>
                  <span className="text-[#0284C7] font-semibold">Student Financial Services</span>
                </div>
                <div>
                  <span className="font-bold text-[#0F172A]">Reason for the request: </span>
                  <span className="text-[#475569]">
                    To verify student registration before issuing a formal semester fee payment extension.
                  </span>
                </div>
                <div>
                  <span className="font-bold text-[#0F172A]">Information requested: </span>
                  <span className="text-[#475569]">Student name and university roll number.</span>
                </div>
                <div>
                  <span className="font-bold text-[#0F172A]">Purpose of the disclosure: </span>
                  <span className="text-[#475569]">
                    Matched strictly to your fee ledger account. Not shared with Academic Support, professors, or parents.
                  </span>
                </div>
                <div className="rounded-xl bg-white p-3 text-xs text-[#475569] ring-1 ring-[#E2E8F0]">
                  <span className="font-bold text-[#0F172A]">If you decline: </span>
                  General fee guidance and payment policy options can still continue privately, though formal deadline extension processing requires registration verification.
                </div>
              </div>

              {/* Fictional demo fields */}
              <div className="mt-5 space-y-3">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                    Fictional demonstration details
                  </p>
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#0284C7]">
                    <Sparkles className="h-3 w-3" />
                    Demo only — not saved
                  </span>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="demo-student-name"
                      className="block text-xs font-semibold text-[#0F172A]"
                    >
                      Student name
                    </label>
                    <input
                      id="demo-student-name"
                      type="text"
                      value={studentNameInput}
                      onChange={(e) => setStudentNameInput(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-[#E2E8F0] px-3 py-2 text-sm text-[#0F172A] focus:border-[#0284C7] focus:outline-none focus:ring-2 focus:ring-[#E0F2FE]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="demo-roll-number"
                      className="block text-xs font-semibold text-[#0F172A]"
                    >
                      University roll number
                    </label>
                    <input
                      id="demo-roll-number"
                      type="text"
                      value={rollNumberInput}
                      onChange={(e) => setRollNumberInput(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-[#E2E8F0] px-3 py-2 text-sm text-[#0F172A] focus:border-[#0284C7] focus:outline-none focus:ring-2 focus:ring-[#E0F2FE]"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => {
                    declineIdentityDisclosure();
                    setIdentityModalOpen(false);
                  }}
                  className="rounded-full border border-[#E2E8F0] bg-white px-5 py-2.5 text-sm font-semibold text-[#475569] transition hover:bg-slate-50"
                >
                  Not right now
                </button>
                <button
                  type="button"
                  onClick={() => {
                    approveIdentityDisclosure({
                      studentName: studentNameInput,
                      rollNumber: rollNumberInput,
                    });
                    setIdentityModalOpen(false);
                  }}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#0284C7] px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0369A1]"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  Approve sharing with Finance
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Request Details Modal */}
      <AnimatePresence>
        {detailRequest && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="detail-modal-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDetailRequest(null)}
              className="fixed inset-0 bg-slate-900/35 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              className="relative z-10 w-full max-w-lg rounded-3xl border border-[#E2E8F0] bg-white p-6 shadow-xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-xs font-semibold text-[#0284C7]">
                    {detailRequest.referralCode}
                  </p>
                  <h2 id="detail-modal-title" className="text-xl font-bold text-[#0F172A]">
                    {detailRequest.departmentName}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setDetailRequest(null)}
                  className="rounded-xl p-1.5 text-[#64748B] hover:bg-[#F0F9FF]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-5 space-y-4 text-sm">
                <div className="rounded-2xl bg-[#F0F9FF]/70 p-4 ring-1 ring-[#BAE6FD]">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#0284C7]">
                    Shared Context Capsule
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#0F172A]">
                    &ldquo;{detailRequest.approvedCapsuleText}&rdquo;
                  </p>
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                    Latest department response
                  </p>
                  <p className="mt-1 text-sm text-[#0F172A]">
                    {detailRequest.latestResponse}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                    Expected next step
                  </p>
                  <p className="mt-1 text-sm text-[#475569]">{detailRequest.nextStep}</p>
                </div>
              </div>

              <div className="mt-6 flex justify-end">
                <button
                  type="button"
                  onClick={() => setDetailRequest(null)}
                  className="rounded-full bg-[#0284C7] px-5 py-2 text-sm font-semibold text-white hover:bg-[#0369A1]"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
