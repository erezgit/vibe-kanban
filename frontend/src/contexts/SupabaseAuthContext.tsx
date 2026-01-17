// contexts/SupabaseAuthContext.tsx
// Supabase Authentication Context for My Jarvis integration
// This is SEPARATE from VK's internal auth system

import {
  createContext,
  useContext,
  ReactNode,
  useState,
  useCallback,
  useMemo,
} from 'react';
import {
  useSupabaseAuth,
  signInWithEmail,
  signOut as supabaseSignOut,
  SupabaseAuthState,
} from '../hooks/auth/useSupabaseAuth';
import { isSupabaseConfigured } from '../lib/supabase';

interface SupabaseAuthContextType extends SupabaseAuthState {
  // Auth actions
  signIn: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  signOut: () => Promise<void>;
  // Config state
  isConfigured: boolean;
  // Login state
  isLoggingIn: boolean;
}

const SupabaseAuthContext = createContext<SupabaseAuthContextType | undefined>(
  undefined
);

interface SupabaseAuthProviderProps {
  children: ReactNode;
}

export function SupabaseAuthProvider({ children }: SupabaseAuthProviderProps) {
  const authState = useSupabaseAuth();
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const isConfigured = isSupabaseConfigured();

  const signIn = useCallback(
    async (email: string, password: string) => {
      setIsLoggingIn(true);
      try {
        const result = await signInWithEmail(email, password);
        return result;
      } finally {
        setIsLoggingIn(false);
      }
    },
    []
  );

  const signOut = useCallback(async () => {
    await supabaseSignOut();
  }, []);

  const value = useMemo<SupabaseAuthContextType>(
    () => ({
      ...authState,
      signIn,
      signOut,
      isConfigured,
      isLoggingIn,
    }),
    [authState, signIn, signOut, isConfigured, isLoggingIn]
  );

  return (
    <SupabaseAuthContext.Provider value={value}>
      {children}
    </SupabaseAuthContext.Provider>
  );
}

export function useSupabaseAuthContext() {
  const context = useContext(SupabaseAuthContext);
  if (context === undefined) {
    throw new Error(
      'useSupabaseAuthContext must be used within a SupabaseAuthProvider'
    );
  }
  return context;
}
