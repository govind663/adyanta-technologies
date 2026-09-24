import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { storageService } from '@/services/storageService';

export const PageViewTracker: React.FC = () => {
  const location = useLocation();

  useEffect(() => {
    // Scroll to top on navigation
    window.scrollTo({ top: 0, behavior: 'smooth' });
    // Record pageview
    storageService.recordPageview(location.pathname);
  }, [location.pathname]);

  return null;
};
