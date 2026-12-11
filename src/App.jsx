import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { TrustBridgeProvider, useTrustBridge } from './context/TrustBridgeContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { UrgentHelpModal } from './components/UrgentHelpModal';
import { LandingPage } from './pages/LandingPage';
import { IntakePage } from './pages/IntakePage';
import { ContextSeparationPage } from './pages/ContextSeparationPage';
import { TicketCreatedPage } from './pages/TicketCreatedPage';
import { SupportPassportPage } from './pages/SupportPassportPage';

function AppShell() {
  const { currentPage } = useTrustBridge();

  const renderPage = () => {
    switch (currentPage) {
      case 'landing':
        return <LandingPage />;
      case 'intake':
        return <IntakePage />;
      case 'review':
        return <ContextSeparationPage />;
      case 'ticket':
        return <TicketCreatedPage />;
      case 'passport':
        return <SupportPassportPage />;
      default:
        return <LandingPage />;
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#475569]">
      <Navbar />
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
      <UrgentHelpModal />
    </div>
  );
}

export default function App() {
  return (
    <TrustBridgeProvider>
      <AppShell />
    </TrustBridgeProvider>
  );
}
