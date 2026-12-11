import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ChevronDown,
  ChevronUp,
  Lock,
  EyeOff,
  Wallet,
  BookOpen,
  HeartHandshake,
  Home,
  Shield,
  Check,
  Trash2,
  RotateCcw,
  ArrowLeft,
  ArrowRight,
  Plus,
  Sparkles,
} from 'lucide-react';
import { StepIndicator } from '../components/StepIndicator';
import { Pagination } from '../components/Pagination';
import { useIsMobile } from '../hooks/useIsMobile';
import { DEPARTMENT_CATALOG, HIGHLIGHT_CATEGORIES } from '../data/contextEngine';
import { useTrustBridge } from '../context/TrustBridgeContext';

const ICON_MAP = {
  Wallet,
  BookOpen,
  HeartHandshake,
  Home,
  Shield,
};

export function ContextSeparationPage() {
  const {
    navigateTo,
    highlightSegments,
    capsules,
    updateCapsuleText,
    toggleCapsuleApproval,
    removeCapsule,
    restoreCapsule,
    changeCapsuleDepartment,
    addDepartmentCapsule,
    createPrivateTicket,
  } = useTrustBridge();

  const isMobile = useIsMobile(768);
  const [originalExpanded, setOriginalExpanded] = useState(true);
  const [addDeptOpen, setAddDeptOpen] = useState(false);
  const [capsulePage, setCapsulePage] = useState(1);
  const [showAllMobile, setShowAllMobile] = useState(false);

  const activeCapsules = capsules.filter((c) => !c.removed);
  const removedCapsules = capsules.filter((c) => c.removed);
  const approvedCount = activeCapsules.filter(
    (c) => c.approved && c.proposedText.trim().length > 0
  ).length;
  const totalCount = activeCapsules.length;

  const isMobilePaginated = isMobile && !showAllMobile && totalCount > 1;
  const totalCapsulePages = Math.max(1, totalCount);
  const safeCapsulePage = Math.min(capsulePage, totalCapsulePages);
  const visibleCapsules = isMobilePaginated
    ? activeCapsules.slice(safeCapsulePage - 1, safeCapsulePage)
    : activeCapsules;
  const capsulePageStatuses = activeCapsules.map((c) =>
    c.approved ? 'approved' : 'pending'
  );

  const availableToAdd = Object.values(DEPARTMENT_CATALOG).filter(
    (dept) => !activeCapsules.some((c) => c.departmentKey === dept.key)
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F0F9FF]/60 via-white to-white py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <StepIndicator activeStep="review" />

        {/* Page heading */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E0F2FE] px-3 py-1 text-xs font-semibold text-[#0284C7]">
            <Lock className="h-3.5 w-3.5" />
            Context Separation &amp; Student Consent
          </span>
          <h1 className="mt-3 text-3xl font-extrabold text-[#0F172A] sm:text-4xl">
            You decide what happens next.
          </h1>
          <p className="mt-3 text-base text-[#475569]">
            We&apos;ve identified a few support options based on what you shared.{' '}
            <span className="font-semibold text-[#0F172A]">
              Nothing has been sent to any department yet.
            </span>
          </p>
        </motion.div>

        {/* Section A — Original student disclosure */}
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          aria-labelledby="original-disclosure-heading"
          className="mt-10 rounded-3xl border border-[#BAE6FD] bg-white p-5 shadow-soft sm:p-7"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#F0F9FF] text-[#0284C7] ring-1 ring-[#BAE6FD]">
                <EyeOff className="h-5 w-5" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h2
                    id="original-disclosure-heading"
                    className="text-base font-bold text-[#0F172A] sm:text-lg"
                  >
                    Your original message — not forwarded
                  </h2>
                  <span className="rounded-full bg-[#F0F9FF] px-2.5 py-0.5 text-[11px] font-semibold text-[#0284C7] ring-1 ring-[#BAE6FD]">
                    Stays private with you
                  </span>
                </div>
                <p className="text-xs text-[#64748B]">
                  Simulated local separation shows which phrases informed each minimized capsule below.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setOriginalExpanded((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-[#F0F9FF]/50 px-3.5 py-1.5 text-xs font-semibold text-[#0F172A] transition hover:border-[#BAE6FD] hover:bg-[#E0F2FE]/60"
            >
              {originalExpanded ? (
                <>
                  Collapse message
                  <ChevronUp className="h-3.5 w-3.5" />
                </>
              ) : (
                <>
                  Show message
                  <ChevronDown className="h-3.5 w-3.5" />
                </>
              )}
            </button>
          </div>

          {originalExpanded && (
            <div className="mt-5 space-y-4">
              <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 text-sm leading-loose text-[#0F172A] sm:text-[15px]">
                {highlightSegments.map((seg, index) => {
                  if (!seg.category) {
                    return <span key={index}>{seg.text}</span>;
                  }
                  const style = HIGHLIGHT_CATEGORIES[seg.category];
                  return (
                    <span key={index} className={style?.textClass || ''}>
                      {seg.text}
                    </span>
                  );
                })}
              </div>

              {/* Highlight legend */}
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <span className="text-xs font-semibold text-[#64748B]">
                  Identified context legend:
                </span>
                {Object.values(HIGHLIGHT_CATEGORIES).map((cat) => (
                  <span
                    key={cat.id}
                    className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${cat.badgeClass}`}
                  >
                    {cat.label}
                  </span>
                ))}
              </div>
            </div>
          )}
        </motion.section>

        {/* Main grid: Section B Capsules + Live Sharing Summary */}
        <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Section B — Recommended departmental Context Capsules */}
          <div className="space-y-6 lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold text-[#0F172A]">
                  Recommended departmental Context Capsules
                </h2>
                <p className="text-sm text-[#475569]">
                  Review, edit, or remove any capsule. Approve only the departments you want to connect with.
                </p>
              </div>

              {availableToAdd.length > 0 && (
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setAddDeptOpen((v) => !v)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#BAE6FD] bg-white px-3.5 py-2 text-xs font-semibold text-[#0284C7] shadow-sm transition hover:bg-[#F0F9FF]"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add another department
                  </button>

                  {addDeptOpen && (
                    <div className="absolute right-0 z-20 mt-2 w-64 rounded-2xl border border-[#E2E8F0] bg-white p-2 shadow-card">
                      <p className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                        Add support service
                      </p>
                      {availableToAdd.map((dept) => (
                        <button
                          key={dept.key}
                          type="button"
                          onClick={() => {
                            addDepartmentCapsule(dept.key);
                            setAddDeptOpen(false);
                            setCapsulePage(totalCount + 1);
                          }}
                          className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-medium text-[#0F172A] hover:bg-[#F0F9FF] hover:text-[#0284C7]"
                        >
                          <span>{dept.name}</span>
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
              {isMobile && totalCount > 1 && (
                <div className="flex w-full items-center justify-between gap-2 sm:w-auto">
                  <span className="text-xs font-semibold text-[#0284C7]">
                    {showAllMobile
                      ? `Showing all ${totalCount} capsules`
                      : `Capsule ${safeCapsulePage} of ${totalCount}`}
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowAllMobile((v) => !v)}
                    className="rounded-full border border-[#E2E8F0] bg-white px-3 py-1 text-xs font-semibold text-[#475569] hover:border-[#BAE6FD] hover:text-[#0284C7]"
                  >
                    {showAllMobile ? 'Paginate view' : 'View all'}
                  </button>
                </div>
              )}
            </div>

            {isMobilePaginated && (
              <Pagination
                currentPage={safeCapsulePage}
                totalPages={totalCapsulePages}
                onPageChange={setCapsulePage}
                itemLabel="Capsule"
                pageStatuses={capsulePageStatuses}
              />
            )}

            {activeCapsules.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-[#BAE6FD] bg-[#F0F9FF]/60 p-8 text-center">
                <p className="text-sm font-semibold text-[#0F172A]">
                  All suggested referrals have been removed.
                </p>
                <p className="mt-1 text-xs text-[#475569]">
                  You can restore a removed referral below, add another department, or edit your original note.
                </p>
              </div>
            ) : (
              visibleCapsules.map((capsule, idx) => {
                const Icon = ICON_MAP[capsule.iconName] || Shield;
                const isModified = capsule.proposedText !== capsule.defaultProposedText;

                return (
                  <motion.article
                    key={capsule.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.06 * idx }}
                    className={`rounded-3xl border bg-white p-6 shadow-sm transition-all sm:p-7 ${
                      capsule.approved
                        ? 'border-[#0284C7] ring-2 ring-[#E0F2FE]'
                        : 'border-[#E2E8F0] hover:border-[#BAE6FD]'
                    }`}
                  >
                    {/* Card Header */}
                    <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E2E8F0] pb-4">
                      <div className="flex items-start gap-3.5">
                        <div
                          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${
                            capsule.approved
                              ? 'bg-[#0284C7] text-white'
                              : 'bg-[#E0F2FE] text-[#0284C7]'
                          }`}
                        >
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="text-lg font-bold text-[#0F172A]">
                              {capsule.departmentName}
                            </h3>
                            <span
                              className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                                capsule.approved
                                  ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200'
                                  : 'bg-slate-100 text-slate-600'
                              }`}
                            >
                              {capsule.approved ? 'Approved to share' : 'Awaiting your decision'}
                            </span>
                          </div>
                          <p className="mt-0.5 text-sm font-medium text-[#0284C7]">
                            Identified concern: {capsule.identifiedConcern}
                          </p>
                        </div>
                      </div>

                      {/* Switch alternative department */}
                      <div className="flex items-center gap-2">
                        <label className="sr-only" htmlFor={`dept-select-${capsule.id}`}>
                          Alternative department
                        </label>
                        <select
                          id={`dept-select-${capsule.id}`}
                          value={capsule.departmentKey}
                          onChange={(e) => changeCapsuleDepartment(capsule.id, e.target.value)}
                          className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1.5 text-xs font-medium text-[#475569] focus:border-[#0284C7] focus:outline-none"
                          title="Select an alternative department"
                        >
                          {Object.values(DEPARTMENT_CATALOG).map((dept) => (
                            <option key={dept.key} value={dept.key}>
                              Route to: {dept.shortName}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Editable Context Capsule */}
                    <div className="mt-5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <label
                          htmlFor={`capsule-text-${capsule.id}`}
                          className="text-xs font-bold uppercase tracking-wider text-[#0F172A]"
                        >
                          Proposed information to be shared (editable)
                        </label>
                        {isModified && (
                          <button
                            type="button"
                            onClick={() =>
                              updateCapsuleText(capsule.id, capsule.defaultProposedText)
                            }
                            className="inline-flex items-center gap-1 text-xs font-medium text-[#0284C7] hover:underline"
                          >
                            <RotateCcw className="h-3 w-3" />
                            Reset to suggested
                          </button>
                        )}
                      </div>
                      <textarea
                        id={`capsule-text-${capsule.id}`}
                        rows={3}
                        value={capsule.proposedText}
                        onChange={(e) => updateCapsuleText(capsule.id, e.target.value)}
                        className="mt-2 w-full rounded-2xl border border-[#BAE6FD] bg-[#F0F9FF]/30 p-3.5 text-sm leading-relaxed text-[#0F172A] transition focus:border-[#0284C7] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#E0F2FE]"
                      />
                      <p className="mt-1 text-[11px] text-[#64748B]">
                        Edit freely to remove unnecessary details or add context you want this department to know.
                      </p>
                    </div>

                    {/* Information intentionally withheld */}
                    <div className="mt-5">
                      <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                        <p className="flex items-center gap-1.5 text-xs font-bold text-[#0F172A]">
                          <EyeOff className="h-3.5 w-3.5 text-[#0284C7]" />
                          Information intentionally withheld
                        </p>
                        <ul className="mt-2 space-y-1.5">
                          {capsule.withheldItems.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-xs text-[#475569]"
                            >
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#94A3B8]" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Consent controls footer */}
                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#E2E8F0] pt-4">
                      <button
                        type="button"
                        onClick={() => removeCapsule(capsule.id)}
                        className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-[#64748B] transition hover:bg-rose-50 hover:text-rose-700"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Remove referral
                      </button>

                      {/* Deliberate Approval Toggle */}
                      <button
                        type="button"
                        role="switch"
                        aria-checked={capsule.approved}
                        onClick={() => toggleCapsuleApproval(capsule.id)}
                        className={`inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                          capsule.approved
                            ? 'bg-[#0284C7] text-white shadow-sm hover:bg-[#0369A1]'
                            : 'border border-[#BAE6FD] bg-[#F0F9FF] text-[#0F172A] hover:bg-[#E0F2FE]'
                        }`}
                      >
                        <span
                          className={`flex h-4 w-4 items-center justify-center rounded border ${
                            capsule.approved
                              ? 'border-white bg-white text-[#0284C7]'
                              : 'border-[#0284C7] bg-white'
                          }`}
                        >
                          {capsule.approved && <Check className="h-3 w-3 stroke-[3]" />}
                        </span>
                        {capsule.approved
                          ? `Approved for ${capsule.shortName}`
                          : `Approve sharing with ${capsule.shortName}`}
                      </button>
                    </div>
                  </motion.article>
                );
              })
            )}

            {isMobilePaginated && (
              <Pagination
                currentPage={safeCapsulePage}
                totalPages={totalCapsulePages}
                onPageChange={setCapsulePage}
                itemLabel="Capsule"
                pageStatuses={capsulePageStatuses}
              />
            )}

            {/* Removed referrals restore bar */}
            {removedCapsules.length > 0 && (
              <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                <p className="text-xs font-semibold text-[#475569]">
                  Removed referrals (will not be shared):
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {removedCapsules.map((cap) => (
                    <button
                      key={cap.id}
                      type="button"
                      onClick={() => restoreCapsule(cap.id)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-white px-3 py-1.5 text-xs font-medium text-[#475569] transition hover:border-[#BAE6FD] hover:text-[#0284C7]"
                    >
                      <RotateCcw className="h-3 w-3" />
                      Restore {cap.shortName}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Live sharing summary sidebar */}
          <aside className="lg:sticky lg:top-24 lg:col-span-4">
            <div className="rounded-3xl border border-[#BAE6FD] bg-white p-6 shadow-card">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0284C7]">
                <Sparkles className="h-4 w-4" />
                Live sharing summary
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#475569]">
                TrustBridge recommended these referrals, and you retain full control over final disclosures.
              </p>

              <dl className="mt-5 space-y-3 rounded-2xl bg-[#F0F9FF]/80 p-4 ring-1 ring-[#BAE6FD]/60">
                <div className="flex items-center justify-between text-sm">
                  <dt className="text-[#475569]">Departments approved</dt>
                  <dd className="font-bold text-[#0F172A]">
                    {approvedCount} of {totalCount}
                  </dd>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <dt className="text-[#475569]">Identity shared</dt>
                  <dd className="font-bold text-emerald-700">None</dd>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <dt className="text-[#475569]">Original message forwarded</dt>
                  <dd className="font-bold text-[#0284C7]">No</dd>
                </div>
              </dl>

              {approvedCount > 0 ? (
                <div className="mt-4 space-y-1.5">
                  <p className="text-xs font-semibold text-[#0F172A]">
                    Ready to receive minimized capsules:
                  </p>
                  {activeCapsules
                    .filter((c) => c.approved)
                    .map((c) => (
                      <div
                        key={c.id}
                        className="flex items-center gap-2 rounded-xl bg-emerald-50/70 px-3 py-1.5 text-xs font-medium text-emerald-900"
                      >
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                        {c.departmentName}
                      </div>
                    ))}
                </div>
              ) : (
                <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50/70 p-3 text-xs text-amber-900">
                  Approve at least one departmental Context Capsule on the left to create your private ticket.
                </p>
              )}

              <div className="mt-6 space-y-3">
                <button
                  type="button"
                  disabled={approvedCount === 0}
                  onClick={createPrivateTicket}
                  className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3.5 text-sm font-semibold transition ${
                    approvedCount > 0
                      ? 'bg-[#0284C7] text-white shadow-soft hover:bg-[#0369A1]'
                      : 'cursor-not-allowed bg-slate-200 text-slate-500'
                  }`}
                >
                  Confirm and create my private ticket
                  <ArrowRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={() => navigateTo('intake')}
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-[#E2E8F0] bg-white px-5 py-2.5 text-xs font-semibold text-[#475569] transition hover:border-[#BAE6FD] hover:text-[#0284C7]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Go back and edit my message
                </button>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
