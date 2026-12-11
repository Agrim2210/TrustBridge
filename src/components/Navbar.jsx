import React, { useState } from 'react';
import { Menu, X, ArrowRight, Ticket } from 'lucide-react';
import { Logo } from './Logo';
import { useTrustBridge } from '../context/TrustBridgeContext';

export function Navbar() {
  const { currentPage, navigateTo, ticket } = useTrustBridge();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSectionLink = (sectionId) => {
    setMobileOpen(false);
    if (currentPage === 'landing') {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      navigateTo('landing', sectionId);
    }
  };

  const handleGetStarted = () => {
    setMobileOpen(false);
    navigateTo('intake');
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E2E8F0]/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => {
            setMobileOpen(false);
            navigateTo('landing');
          }}
          className="text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] rounded-xl"
          aria-label="TrustBridge home"
        >
          <Logo />
        </button>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#475569]">
          <button
            type="button"
            onClick={() => handleSectionLink('how-it-works')}
            className="transition-colors hover:text-[#0284C7]"
          >
            How it works
          </button>
          <button
            type="button"
            onClick={() => handleSectionLink('your-privacy')}
            className="transition-colors hover:text-[#0284C7]"
          >
            Your privacy
          </button>
          <button
            type="button"
            onClick={() => handleSectionLink('support-services')}
            className="transition-colors hover:text-[#0284C7]"
          >
            Support services
          </button>

          {ticket && currentPage !== 'passport' && (
            <button
              type="button"
              onClick={() => navigateTo('passport')}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#F0F9FF] px-3.5 py-1.5 text-xs font-semibold text-[#0284C7] ring-1 ring-[#BAE6FD] transition hover:bg-[#E0F2FE]"
            >
              <Ticket className="h-3.5 w-3.5" />
              {ticket.ticketId}
            </button>
          )}

          <button
            type="button"
            onClick={handleGetStarted}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#0284C7] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0369A1] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] focus-visible:ring-offset-2"
          >
            Get started
            <ArrowRight className="h-4 w-4" />
          </button>
        </nav>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="inline-flex items-center justify-center rounded-xl p-2 text-[#475569] hover:bg-[#F0F9FF] hover:text-[#0F172A] md:hidden"
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-[#E2E8F0] bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3 text-sm font-medium text-[#475569]">
            <button
              type="button"
              onClick={() => handleSectionLink('how-it-works')}
              className="rounded-lg px-3 py-2 text-left hover:bg-[#F0F9FF] hover:text-[#0284C7]"
            >
              How it works
            </button>
            <button
              type="button"
              onClick={() => handleSectionLink('your-privacy')}
              className="rounded-lg px-3 py-2 text-left hover:bg-[#F0F9FF] hover:text-[#0284C7]"
            >
              Your privacy
            </button>
            <button
              type="button"
              onClick={() => handleSectionLink('support-services')}
              className="rounded-lg px-3 py-2 text-left hover:bg-[#F0F9FF] hover:text-[#0284C7]"
            >
              Support services
            </button>
            {ticket && (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  navigateTo('passport');
                }}
                className="inline-flex items-center gap-2 rounded-lg bg-[#F0F9FF] px-3 py-2 text-left font-semibold text-[#0284C7]"
              >
                <Ticket className="h-4 w-4" />
                Support Passport ({ticket.ticketId})
              </button>
            )}
            <button
              type="button"
              onClick={handleGetStarted}
              className="mt-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#0284C7] px-4 py-2.5 text-sm font-semibold text-white"
            >
              Get started
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
