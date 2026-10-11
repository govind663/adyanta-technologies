import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';

import type {
  User,
  Session,
  AuthChangeEvent,
} from '@supabase/supabase-js';

import { toast } from 'sonner';

import { supabase } from '../db/supabase';
import type { Profile } from '../types/types';

interface AuthContextType {
  user: User | null;
  profile: Profile | null;
  loading: boolean;

  signInWithUsername: (
    username: string,
    password: string
  ) => Promise<{ error: Error | null }>;

  signUpWithUsername: (
    username: string,
    password: string
  ) => Promise<{ error: Error | null }>;

  signOut: () => Promise<void>;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(
  undefined
);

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

function usernameToEmail(username: string): string {
  return `${username.trim()}@miaoda.com`;
}

function validateCredentials(
  username: string,
  password: string
): Error | null {
  const normalizedUsername = username.trim();

  if (!normalizedUsername) {
    return new Error('Username is required.');
  }

  if (/\s/.test(normalizedUsername)) {
    return new Error('Username cannot contain spaces.');
  }

  if (!/^[a-zA-Z0-9_.-]+$/.test(normalizedUsername)) {
    return new Error(
      'Username can contain letters, numbers, dots, underscores, and hyphens only.'
    );
  }

  if (!password) {
    return new Error('Password is required.');
  }

  return null;
}

/**
 * Fetch a user's profile.
 */
export async function getProfile(
  userId: string
): Promise<Profile | null> {
  if (!userId) {
    return null;
  }

  try {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .maybeSingle();

    if (error) {
      console.error('Failed to fetch profile:', error);
      return null;
    }

    return data as Profile | null;
  } catch (error: unknown) {
    console.error(
      'Unexpected error while fetching profile:',
      error
    );

    return null;
  }
}

export function AuthProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  const mountedRef = useRef(false);
  const profileRequestRef = useRef(0);
  const authEventRef = useRef(0);

  /**
   * Load the latest profile and ignore outdated requests.
   */
  const loadProfile = useCallback(
    async (userId: string | null): Promise<void> => {
      const requestId = ++profileRequestRef.current;

      if (!userId) {
        if (mountedRef.current) {
          setProfile(null);
        }
        return;
      }

      const profileData = await getProfile(userId);

      if (
        !mountedRef.current ||
        requestId !== profileRequestRef.current
      ) {
        return;
      }

      setProfile(profileData);
    },
    []
  );

  /**
   * Refresh the current user and their profile.
   */
  const refreshProfile = useCallback(async (): Promise<void> => {
    try {
      const {
        data: { user: currentUser },
        error,
      } = await supabase.auth.getUser();

      if (error) {
        throw error;
      }

      if (!mountedRef.current) {
        return;
      }

      setUser(currentUser);
      await loadProfile(currentUser?.id ?? null);
    } catch (error: unknown) {
      const normalizedError = normalizeError(error);

      console.error('Failed to refresh profile:', normalizedError);

      if (mountedRef.current) {
        toast.error(normalizedError.message);
      }
    }
  }, [loadProfile]);

  /**
   * Initialize the session and subscribe to auth changes.
   */
  useEffect(() => {
    mountedRef.current = true;

    let active = true;
    const initialAuthEventVersion = authEventRef.current;

    const initializeAuth = async (): Promise<void> => {
      try {
        const {
          data: { session },
          error,
        } = await supabase.auth.getSession();

        if (error) {
          throw error;
        }

        if (!active || !mountedRef.current) {
          return;
        }

        // Avoid overwriting a newer auth event.
        if (authEventRef.current === initialAuthEventVersion) {
          const currentUser = session?.user ?? null;

          setUser(currentUser);
          await loadProfile(currentUser?.id ?? null);
        }
      } catch (error: unknown) {
        console.error(
          'Failed to initialize authentication:',
          normalizeError(error)
        );

        if (active && mountedRef.current) {
          setUser(null);
          setProfile(null);
          toast.error('Failed to initialize your session.');
        }
      } finally {
        if (active && mountedRef.current) {
          setLoading(false);
        }
      }
    };

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(
      (_event: AuthChangeEvent, session: Session | null) => {
        if (!active || !mountedRef.current) {
          return;
        }

        authEventRef.current += 1;

        const currentUser = session?.user ?? null;

        setUser(currentUser);

        if (!currentUser) {
          profileRequestRef.current += 1;
          setProfile(null);
          return;
        }

        // Defer profile fetching until the auth callback completes.
        Promise.resolve().then(() => {
          if (active && mountedRef.current) {
            void loadProfile(currentUser.id);
          }
        });
      }
    );

    void initializeAuth();

    return () => {
      active = false;
      mountedRef.current = false;
      profileRequestRef.current += 1;
      subscription.unsubscribe();
    };
  }, [loadProfile]);

  /**
   * Sign in with a username and password.
   */
  const signInWithUsername = useCallback(
    async (
      username: string,
      password: string
    ): Promise<{ error: Error | null }> => {
      const validationError = validateCredentials(
        username,
        password
      );

      if (validationError) {
        return { error: validationError };
      }

      try {
        const { error } = await supabase.auth.signInWithPassword({
          email: usernameToEmail(username),
          password,
        });

        if (error) {
          throw error;
        }

        return { error: null };
      } catch (error: unknown) {
        const normalizedError = normalizeError(error);

        console.error('Sign-in failed:', normalizedError);

        return { error: normalizedError };
      }
    },
    []
  );

  /**
   * Register with a username and password.
   */
  const signUpWithUsername = useCallback(
    async (
      username: string,
      password: string
    ): Promise<{ error: Error | null }> => {
      const validationError = validateCredentials(
        username,
        password
      );

      if (validationError) {
        return { error: validationError };
      }

      try {
        const { error } = await supabase.auth.signUp({
          email: usernameToEmail(username),
          password,
        });

        if (error) {
          throw error;
        }

        return { error: null };
      } catch (error: unknown) {
        const normalizedError = normalizeError(error);

        console.error('Sign-up failed:', normalizedError);

        return { error: normalizedError };
      }
    },
    []
  );

  /**
   * Sign out the current user.
   */
  const signOut = useCallback(async (): Promise<void> => {
    try {
      const { error } = await supabase.auth.signOut();

      if (error) {
        throw error;
      }

      profileRequestRef.current += 1;

      setUser(null);
      setProfile(null);
    } catch (error: unknown) {
      const normalizedError = normalizeError(error);

      console.error('Sign-out failed:', normalizedError);
      toast.error(normalizedError.message);
    }
  }, []);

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

/**
 * Access authentication context.
 */
export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);

  if (context === undefined) {
    throw new Error(
      'useAuth must be used within an AuthProvider.'
    );
  }

  return context;
}