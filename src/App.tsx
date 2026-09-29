import { BrowserRouter as Router, Route, Routes, useLocation } from "react-router-dom";

import { AiChatbot } from "@/components/common/AiChatbot";
import { BackToTop } from "@/components/common/BackToTop";
import { Footer } from "@/components/common/Footer";
import IntersectObserver from "@/components/common/IntersectObserver";
import { Header } from "@/components/common/Header";
import { PageViewTracker } from "@/components/common/PageViewTracker";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";
import { Toaster } from "@/components/ui/sonner";

import { routes } from "./routes";

function AppContent() {
  const location = useLocation();
  const isAdminRoute = location.pathname === "/admin" ||
    location.pathname.startsWith("/admin/");

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <PageViewTracker />
      <IntersectObserver />

      {!isAdminRoute && <Header />}

      <main
        id="main-content"
        className="flex-grow"
        tabIndex={-1}
      >
        <Routes>
          {routes.map((route) => (
            <Route
              key={`${route.path}-${route.name}`}
              path={route.path}
              element={route.element}
            />
          ))}
        </Routes>
      </main>

      {!isAdminRoute && (
        <>
          <Footer />
          <WhatsAppButton />
          <AiChatbot />
          <BackToTop />
        </>
      )}

      <Toaster
        position="top-right"
        richColors
        closeButton
        toastOptions={{
          duration: 5000,
        }}
      />
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}