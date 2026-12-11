import React from 'react';
import { ChevronLeft, ChevronRight, Check } from 'lucide-react';

function getVisiblePages(currentPage, totalPages) {
  if (totalPages <= 5) {
    return Array.from({ length: totalPages }, (_, idx) => idx + 1);
  }
  const pages = new Set([1, totalPages, currentPage]);
  if (currentPage > 1) pages.add(currentPage - 1);
  if (currentPage < totalPages) pages.add(currentPage + 1);

  const sorted = Array.from(pages).sort((a, b) => a - b);
  const result = [];
  for (let i = 0; i < sorted.length; i += 1) {
    if (i > 0 && sorted[i] - sorted[i - 1] > 1) {
      result.push(`ellipsis-${sorted[i - 1]}`);
    }
    result.push(sorted[i]);
  }
  return result;
}

/**
 * Accessible, touch-friendly pagination bar designed for mobile and compact lists.
 */
export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  itemLabel = 'Item',
  pageStatuses = [],
  className = '',
}) {
  if (totalPages <= 1) return null;

  const visiblePages = getVisiblePages(currentPage, totalPages);

  return (
    <nav
      aria-label={`${itemLabel} pagination`}
      className={`flex flex-col gap-3 rounded-2xl border border-[#E2E8F0] bg-white px-4 py-3 shadow-sm sm:flex-row sm:items-center sm:justify-between ${className}`}
    >
      <p className="text-center text-xs font-medium text-[#64748B] sm:text-left">
        {itemLabel}{' '}
        <span className="font-bold text-[#0F172A]">{currentPage}</span> of{' '}
        <span className="font-bold text-[#0F172A]">{totalPages}</span>
      </p>

      <div className="flex items-center justify-between gap-2 sm:justify-end">
        <button
          type="button"
          onClick={() => onPageChange(Math.max(1, currentPage - 1))}
          disabled={currentPage === 1}
          aria-label={`Previous ${itemLabel.toLowerCase()}`}
          className={`inline-flex min-h-[38px] items-center gap-1 rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
            currentPage === 1
              ? 'cursor-not-allowed border-[#E2E8F0] bg-slate-50 text-slate-400'
              : 'border-[#BAE6FD] bg-[#F0F9FF] text-[#0284C7] hover:bg-[#E0F2FE]'
          }`}
        >
          <ChevronLeft className="h-3.5 w-3.5" />
          <span>Prev</span>
        </button>

        <div className="flex items-center gap-1.5" role="list">
          {visiblePages.map((entry) => {
            if (typeof entry === 'string') {
              return (
                <span key={entry} className="px-1 text-xs font-semibold text-[#94A3B8]">
                  &hellip;
                </span>
              );
            }
            const page = entry;
            const isActive = page === currentPage;
            const status = pageStatuses[page - 1];
            const isApproved = status === 'approved';

            return (
              <button
                key={page}
                type="button"
                onClick={() => onPageChange(page)}
                aria-label={`${itemLabel} ${page}`}
                aria-current={isActive ? 'page' : undefined}
                className={`relative inline-flex h-9 min-w-[36px] items-center justify-center rounded-full px-2.5 text-xs font-semibold transition ${
                  isActive
                    ? 'bg-[#0284C7] text-white shadow-sm ring-2 ring-[#E0F2FE]'
                    : isApproved
                    ? 'border border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                    : 'border border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] hover:border-[#BAE6FD] hover:text-[#0284C7]'
                }`}
              >
                <span>{page}</span>
                {isApproved && !isActive && (
                  <Check className="ml-0.5 h-3 w-3 text-emerald-600" />
                )}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
          disabled={currentPage === totalPages}
          aria-label={`Next ${itemLabel.toLowerCase()}`}
          className={`inline-flex min-h-[38px] items-center gap-1 rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
            currentPage === totalPages
              ? 'cursor-not-allowed border-[#E2E8F0] bg-slate-50 text-slate-400'
              : 'border-[#BAE6FD] bg-[#F0F9FF] text-[#0284C7] hover:bg-[#E0F2FE]'
          }`}
        >
          <span>Next</span>
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </nav>
  );
}
