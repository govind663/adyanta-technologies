
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';

import { toast } from 'sonner';
import { storageService } from '@/services/storageService';

/* =========================================================
   TYPES
========================================================= */

export interface AuthUser {
  id: number | string;
  name?: string;
  email: string;
  role?: string;
  status?: string | number | boolean;
  [key: string]: unknown;
}

export type Profile = AuthUser;

interface AuthContextType {
  user: AuthUser | null;
  profile: Profile | null;
  loading: boolean;

  signInWithUsername: (
    username: string,
    password: string,
  ) => Promise<{ error: Error | null }>;

  signUpWithUsername: (
    username: string,
    password: string,
  ) => Promise<{ error: Error | null }>;

  signOut: () => Promise<void>;
  refreshProfile: () => Promise<void>;
}

interface ApiData {
  user?: AuthUser;
  token?: string;
  access_token?: string;
  id?: number | string;
  email?: string;
  [key: string]: unknown;
}

interface ApiResponse {
  success?: boolean;
  message?: string;
  token?: string;
  access_token?: string;
  user?: AuthUser;
  data?: ApiData | null;
  errors?: Record<string, string[]>;
}

/* =========================================================
   CONFIGURATION
========================================================= */

const AuthContext = createContext<AuthContextType | undefined>(
  undefined,
);

const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || '/api/v1'
).replace(/\/+$/, '');

const TOKEN_KEY = 'adyanta_auth_token';

const LEGACY_TOKEN_KEYS = [
  'access_token',
  'auth_token',
  'token',
];

const LOGIN_PATH = '/admin/login';

/* =========================================================
   ERROR HELPERS
========================================================= */

function normalizeError(error: unknown): Error {
  if (error instanceof Error) {
    return error;
  }

  if (
    typeof error === 'object' &&
    error !== null &&
    'message' in error &&
    typeof error.message === 'string'
  ) {
    return new Error(error.message);
  }

  return new Error('An unexpected error occurred.');
}

function getApiErrorMessage(
  payload: ApiResponse,
  status: number,
): string {
  if (status === 419) {
    return (
      'Laravel returned a 419 CSRF error. ' +
      'Check your API route and middleware configuration.'
    );
  }

  if (payload.errors) {
    const firstError = Object.values(payload.errors)
      .flat()
      .find(Boolean);

    if (firstError) {
      return firstError;
    }
  }

  if (payload.message) {
    return payload.message;
  }

  if (status === 401) {
    return 'Invalid email or password, or your session has expired.';
  }

  if (status === 403) {
    return 'Your account does not have permission to access this page.';
  }

  if (status === 404) {
    return 'Authentication endpoint was not found. Please check the API URL.';
  }

  if (status === 422) {
    return 'Please check the email and password you entered.';
  }

  if (status === 429) {
    return 'Too many login attempts. Please try again later.';
  }

  if (status >= 500) {
    return 'Server error. Please check the Laravel logs.';
  }

  return `Request failed (${status}).`;
}

/* =========================================================
   TOKEN MANAGEMENT
========================================================= */

function getStoredToken(): string | null {
  try {
    return localStorage.getItem(TOKEN_KEY);
  } catch (error) {
    console.error('Unable to read authentication token:', error);
    return null;
  }
}

function saveToken(token: string): void {
  localStorage.setItem(TOKEN_KEY, token);
}

function clearToken(): void {
  try {
    for (const key of [TOKEN_KEY, ...LEGACY_TOKEN_KEYS]) {
      localStorage.removeItem(key);
    }
  } catch (error) {
    console.error(
      'Failed to clear stored auth tokens:',
      error,
    );
  }
}

/**
 * Clear cached admin display information and authentication tokens.
 */
function clearLocalAuthData(): void {
  clearToken();

  try {
    storageService.clearAdminAuth();
  } catch (error) {
    console.error(
      'Failed to clear cached admin information:',
      error,
    );
  }
}

/* =========================================================
   RESPONSE PARSING
========================================================= */

/**
 * Laravel login contract:
 *
 * POST /auth/login
 *
 * {
 *   "email": "admin@example.com",
 *   "password": "password"
 * }
 *
 * Email is trimmed and converted to lowercase.
 * No artificial username domain is appended.
 */
function normalizeLoginIdentifier(value: string): string {
  return value.trim().toLowerCase();
}

function getResponseUser(
  payload: ApiResponse,
): AuthUser | null {
  const directUser = payload.user;

  if (
    directUser &&
    directUser.id !== undefined &&
    typeof directUser.email === 'string'
  ) {
    return directUser;
  }

  const data = payload.data;

  if (!data || typeof data !== 'object') {
    return null;
  }

  const nestedUser = data.user;

  if (
    nestedUser &&
    nestedUser.id !== undefined &&
    typeof nestedUser.email === 'string'
  ) {
    return nestedUser;
  }

  if (
    data.id !== undefined &&
    typeof data.email === 'string'
  ) {
    return data as AuthUser;
  }

  return null;
}

function getResponseToken(
  payload: ApiResponse,
): string | null {
  if (
    typeof payload.token === 'string' &&
    payload.token.trim()
  ) {
    return payload.token;
  }

  if (
    typeof payload.access_token === 'string' &&
    payload.access_token.trim()
  ) {
    return payload.access_token;
  }

  const data = payload.data;

  if (!data || typeof data !== 'object') {
    return null;
  }

  if (
    typeof data.token === 'string' &&
    data.token.trim()
  ) {
    return data.token;
  }

  if (
    typeof data.access_token === 'string' &&
    data.access_token.trim()
  ) {
    return data.access_token;
  }

  return null;
}

/* =========================================================
   API REQUEST HELPER
========================================================= */

/**
 * Laravel API bearer-token authentication.
 *
 * Browser cookies are deliberately not sent.
 * Authorization header is sent only when a token is provided.
 */
async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {},
  token?: string | null,
): Promise<T> {
  const headers = new Headers(options.headers);

  headers.set('Accept', 'application/json');

  if (options.body) {
    headers.set('Content-Type', 'application/json');
  }

  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  const response = await fetch(
    `${API_BASE_URL}${endpoint}`,
    {
      ...options,
      headers,
      credentials: 'omit',
    },
  );

  const responseText = await response.text();

  let payload: ApiResponse = {};

  if (responseText) {
    try {
      const parsed: unknown = JSON.parse(responseText);

      if (
        typeof parsed === 'object' &&
        parsed !== null &&
        !Array.isArray(parsed)
      ) {
        payload = parsed as ApiResponse;
      }
    } catch {
      if (response.ok) {
        throw new Error(
          'The server returned an invalid JSON response.',
        );
      }
    }
  }

  if (!response.ok) {
    throw new Error(
      getApiErrorMessage(payload, response.status),
    );
  }

  return payload as T;
}

/* =========================================================
   VALIDATION
========================================================= */

function validateCredentials(
  email: string,
  password: string,
): Error | null {
  const normalizedEmail = email.trim();

  if (!normalizedEmail) {
    return new Error('Email address is required.');
  }

  if (/\s/.test(normalizedEmail)) {
    return new Error(
      'Email address cannot contain spaces.',
    );
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
    return new Error('Please enter a valid email address.');
  }

  if (!password) {
    return new Error('Password is required.');
  }

  return null;
}

/* =========================================================
   ADMIN AUTHORIZATION
========================================================= */

function isActiveUser(user: AuthUser): boolean {
  const status = user.status;

  if (
    status === undefined ||
    status === null ||
    status === ''
  ) {
    return true;
  }

  if (typeof status === 'boolean') {
    return status;
  }

  if (typeof status === 'number') {
    return status === 1;
  }

  return ['active', '1', 'enabled'].includes(
    String(status).trim().toLowerCase(),
  );
}

function canAccessAdmin(user: AuthUser): boolean {
  const role = String(user.role ?? '')
    .trim()
    .toLowerCase()
    .replace(/[\s_-]/g, '');

  return (
    ['admin', 'superadmin'].includes(role) &&
    isActiveUser(user)
  );
}

/* =========================================================
   FETCH PROFILE
========================================================= */

export async function getProfile(
  userId: string | number,
): Promise<Profile | null> {
  const token = getStoredToken();

  if (
    userId === undefined ||
    userId === null ||
    !token
  ) {
    return null;
  }

  try {
    const payload = await apiRequest<ApiResponse>(
      '/auth/me',
      { method: 'GET' },
      token,
    );

    const currentUser = getResponseUser(payload);

    if (
      !currentUser ||
      String(currentUser.id) !== String(userId)
    ) {
      return null;
    }

    return currentUser;
  } catch (error: unknown) {
    console.error(
      'Failed to fetch current user:',
      normalizeError(error),
    );

    return null;
  }
}

/* =========================================================
   AUTH PROVIDER
========================================================= */

export function AuthProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  const mountedRef = useRef(false);
  const requestVersionRef = useRef(0);

  /* -------------------------------------------------------
     CLEAR LOCAL SESSION
  ------------------------------------------------------- */

  const clearSession = useCallback(() => {
    // Invalidate pending profile requests.
    requestVersionRef.current += 1;

    clearLocalAuthData();

    setUser(null);
    setProfile(null);
    setLoading(false);
  }, []);

  /* -------------------------------------------------------
     REFRESH / VERIFY PROFILE
  ------------------------------------------------------- */

  const refreshProfile = useCallback(async (): Promise<void> => {
    const token = getStoredToken();

    if (!token) {
      if (mountedRef.current) {
        clearSession();
      }

      return;
    }

    const requestId = ++requestVersionRef.current;

    try {
      const payload = await apiRequest<ApiResponse>(
        '/auth/me',
        { method: 'GET' },
        token,
      );

      const currentUser = getResponseUser(payload);

      if (!currentUser) {
        throw new Error(
          'Laravel did not return a valid user from /auth/me.',
        );
      }

      if (
        !mountedRef.current ||
        requestId !== requestVersionRef.current
      ) {
        return;
      }

      if (!canAccessAdmin(currentUser)) {
        clearSession();

        toast.error(
          'This account does not have active admin access.',
        );

        return;
      }

      setUser(currentUser);
      setProfile(currentUser);
    } catch (error: unknown) {
      if (
        !mountedRef.current ||
        requestId !== requestVersionRef.current
      ) {
        return;
      }

      console.error(
        'Session verification failed:',
        normalizeError(error),
      );

      clearSession();
    }
  }, [clearSession]);

  /* -------------------------------------------------------
     INITIAL SESSION CHECK
  ------------------------------------------------------- */

  useEffect(() => {
    let cancelled = false;

    mountedRef.current = true;

    const initialize = async () => {
      try {
        await refreshProfile();
      } finally {
        if (!cancelled && mountedRef.current) {
          setLoading(false);
        }
      }
    };

    void initialize();

    return () => {
      cancelled = true;
      mountedRef.current = false;
      requestVersionRef.current += 1;
    };
  }, [refreshProfile]);

  /* -------------------------------------------------------
     SIGN IN
  ------------------------------------------------------- */

  const signInWithUsername = useCallback(
    async (
      username: string,
      password: string,
    ): Promise<{ error: Error | null }> => {
      const validationError = validateCredentials(
        username,
        password,
      );

      if (validationError) {
        return { error: validationError };
      }

      try {
        const email = normalizeLoginIdentifier(username);

        const payload = await apiRequest<ApiResponse>(
          '/auth/login',
          {
            method: 'POST',
            body: JSON.stringify({
              email,
              password,
            }),
          },
        );

        const token = getResponseToken(payload);
        const responseUser = getResponseUser(payload);

        if (!token || !responseUser) {
          throw new Error(
            'Login response is missing the token or user. ' +
            'Check Laravel AuthController response structure.',
          );
        }

        if (!canAccessAdmin(responseUser)) {
          try {
            await apiRequest<ApiResponse>(
              '/auth/logout',
              { method: 'POST' },
              token,
            );
          } catch (logoutError) {
            console.error(
              'Rejected account token cleanup failed:',
              normalizeError(logoutError),
            );
          }

          throw new Error(
            'This account does not have active admin access.',
          );
        }

        // Store the verified bearer token.
        saveToken(token);

        // Invalidate previous pending profile requests.
        requestVersionRef.current += 1;

        if (mountedRef.current) {
          setUser(responseUser);
          setProfile(responseUser);
          setLoading(false);
        }

        return { error: null };
      } catch (error: unknown) {
        const normalizedError = normalizeError(error);

        console.error(
          'Sign-in failed:',
          normalizedError,
        );

        return { error: normalizedError };
      }
    },
    [],
  );

  /* -------------------------------------------------------
     SIGN UP
  ------------------------------------------------------- */

  const signUpWithUsername = useCallback(
    async (
      _username: string,
      _password: string,
    ): Promise<{ error: Error | null }> => ({
      error: new Error(
        'Registration is disabled. Please contact your administrator.',
      ),
    }),
    [],
  );

  /* -------------------------------------------------------
     SIGN OUT
  ------------------------------------------------------- */

  const signOut = useCallback(async (): Promise<void> => {
    const token = getStoredToken();

    // Clear local session immediately.
    clearSession();

    /*
     * Best-effort backend token invalidation.
     * The login redirect does not wait for the API request.
     */
    if (token) {
      void apiRequest<ApiResponse>(
        '/auth/logout',
        {
          method: 'POST',
          keepalive: true,
        },
        token,
      ).catch((error: unknown) => {
        console.error(
          'Backend logout failed:',
          normalizeError(error),
        );
      });
    }

    // Navigate to the admin login page.
    window.location.replace(LOGIN_PATH);
  }, [clearSession]);

  /* -------------------------------------------------------
     CONTEXT VALUE
  ------------------------------------------------------- */

  const contextValue: AuthContextType = {
    user,
    profile,
    loading,
    signInWithUsername,
    signUpWithUsername,
    signOut,
    refreshProfile,
  };

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  );
}

/* =========================================================
   AUTH HOOK
========================================================= */

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);

  if (context === undefined) {
    throw new Error(
      'useAuth must be used within an AuthProvider.',
    );
  }

  return context;
}
