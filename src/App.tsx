import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import IntersectObserver from '@/components/common/IntersectObserver';
import { Toaster } from '@/components/ui/sonner';
import { Header } from '@/components/common/Header';
import { Footer } from '@/components/common/Footer';
import { PageViewTracker } from '@/components/common/PageViewTracker';
import { WhatsAppButton } from '@/components/common/WhatsAppButton';
import { AiChatbot } from '@/components/common/AiChatbot';
import { BackToTop } from '@/components/common/BackToTop';
import { routes } from './routes';

const AppContent: React.FC = () => {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');

  return (
    <div className="flex flex-col min-h-screen">
      <PageViewTracker />
      <IntersectObserver />

      {/* Render Public Header on non-admin routes */}
      {!isAdmin && <Header />}

      <main className="flex-grow">
        <Routes>
          {routes.map((route, index) => (
            <Route
              key={index}
              path={route.path}
              element={route.element}
            />
          ))}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      {/* Render Public Footer, WhatsApp, and AI Chatbot on non-admin routes */}
      {!isAdmin && (
        <>
          <Footer />
          <WhatsAppButton />
          <AiChatbot />
          <BackToTop />
        </>
      )}

      <Toaster position="top-right" richColors />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <AppContent />
    </Router>
  );
};

export default App;
