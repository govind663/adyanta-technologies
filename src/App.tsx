
import {
  BrowserRouter as Router,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";

import { AiChatbot } from "@/components/common/AiChatbot";
import { BackToTop } from "@/components/common/BackToTop";
import { Footer } from "@/components/common/Footer";
import { Header } from "@/components/common/Header";
import IntersectObserver from "@/components/common/IntersectObserver";
import { PageViewTracker } from "@/components/common/PageViewTracker";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";

import SEOManager from "@/components/seo/SEOManager";

import { Toaster } from "@/components/ui/sonner";

import { routes } from "./routes";

/**
 * Determines whether the current route belongs to the admin panel.
 *
 * Admin pages use a separate layout without public website components.
 */
function isAdminPath(pathname: string): boolean {
  return pathname === "/admin" || pathname.startsWith("/admin/");
}

/**
 * Main application content.
 *
 * This component must remain inside BrowserRouter because it uses
 * React Router's useLocation hook.
 */
function AppContent() {
  const { pathname } = useLocation();

  const isAdminRoute = isAdminPath(pathname);

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      {/* ===================================================== */}
      {/* CENTRALIZED SEO MANAGER */}
      {/* ===================================================== */}

      {/*
        SEOManager is mounted exactly once.

        Responsibilities:
        - Dynamic page title and meta description
        - Canonical URL management
        - Robots and indexing directives
        - Open Graph metadata
        - Twitter metadata
        - Centralized structured data (JSON-LD)
        - Route-based SEO metadata resolution

        Keep this component inside BrowserRouter because it
        uses the current route location.

        Do not render StructuredData separately here because
        SEOManager already includes it.
      */}
      <SEOManager />

      {/* ===================================================== */}
      {/* ANALYTICS AND PAGE TRACKING */}
      {/* ===================================================== */}

      <PageViewTracker />

      {/* ===================================================== */}
      {/* GLOBAL INTERSECTION OBSERVER */}
      {/* ===================================================== */}

      <IntersectObserver />

      {/* ===================================================== */}
      {/* PUBLIC WEBSITE HEADER */}
      {/* ===================================================== */}

      {!isAdminRoute && <Header />}

      {/* ===================================================== */}
      {/* MAIN PAGE CONTENT */}
      {/* ===================================================== */}

      <main
        id="main-content"
        className="flex-grow"
        tabIndex={-1}
        aria-label="Main content"
      >
        <Routes>
          {routes.map(({ path, name, element }) => (
            <Route
              key={`${path}-${name}`}
              path={path}
              element={element}
            />
          ))}
        </Routes>
      </main>

      {/* ===================================================== */}
      {/* PUBLIC WEBSITE FOOTER AND FLOATING ACTIONS */}
      {/* ===================================================== */}

      {!isAdminRoute && (
        <>
          <Footer />
          <WhatsAppButton />
          <AiChatbot />
          <BackToTop />
        </>
      )}

      {/* ===================================================== */}
      {/* GLOBAL TOAST NOTIFICATIONS */}
      {/* ===================================================== */}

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

/**
 * Root application component.
 *
 * BrowserRouter wraps AppContent so all child components can
 * access React Router navigation and location context.
 */
export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
