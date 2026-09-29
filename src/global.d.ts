// global types

/**
 * Baidu Maps GL global type declarations.
 * Required when using Baidu Map GL APIs/components.
 */
/// <reference types="bmapgl" />

/**
 * Vite environment variables.
 */
interface ImportMetaEnv {
  readonly VITE_API_BASE_URL?: string;
  readonly VITE_SITE_URL?: string;
  readonly VITE_COMPANY_NAME?: string;
  readonly VITE_COMPANY_PHONE?: string;
  readonly VITE_COMPANY_EMAIL?: string;
  readonly VITE_COMPANY_ADDRESS?: string;
  readonly VITE_WHATSAPP_URL?: string;
  readonly VITE_WHATSAPP_NUMBER?: string;
  readonly VITE_ROBOTS_INDEX?: string;
  readonly VITE_ROBOTS_FOLLOW?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

/**
 * Global browser window extensions used by the application.
 */
interface Window {
  /**
   * Optional Google Analytics / gtag integration.
   */
  dataLayer?: unknown[];

  gtag?: (
    command: string,
    target: string,
    config?: Record<string, unknown>,
  ) => void;

  /**
   * Optional custom application events.
   */
  __ADYANTA__?: {
    initialized?: boolean;
    [key: string]: unknown;
  };
}

/**
 * Application-wide utility types.
 */
type Nullable<T> = T | null;

type Optional<T> = T | undefined;