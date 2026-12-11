import React from 'react';

export function Logo({ className = '' }) {
  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-[#E0F2FE] text-[#0284C7] shadow-sm ring-1 ring-[#BAE6FD]">
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* Minimal protective shield outline */}
          <path
            d="M12 2.75L4.75 5.75V11.2C4.75 15.85 7.84 19.98 12 21.25C16.16 19.98 19.25 15.85 19.25 11.2V5.75L12 2.75Z"
            stroke="#0284C7"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="#F0F9FF"
          />
          {/* Bridge arch connecting two supportive points */}
          <path
            d="M7.75 13.5C8.85 10.75 15.15 10.75 16.25 13.5"
            stroke="#0284C7"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <circle cx="8.25" cy="14.25" r="1.15" fill="#0284C7" />
          <circle cx="15.75" cy="14.25" r="1.15" fill="#0284C7" />
        </svg>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-lg font-bold tracking-tight text-[#0F172A]">
          TrustBridge
        </span>
        <span className="hidden sm:inline-flex items-center rounded-full bg-[#F0F9FF] px-2 py-0.5 text-[11px] font-medium text-[#0284C7] ring-1 ring-[#BAE6FD]">
          Prototype Demo
        </span>
      </div>
    </div>
  );
}
