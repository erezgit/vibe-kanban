// hooks/auth/useSupabaseAuth.ts
// Supabase authentication hook for My Jarvis integration
// This is SEPARATE from VK's internal auth - it's just a login gate

import { useEffect, useState } from 'react';
import { User, Session } from '@supabase/supabase-js';
import { supabase, isSupabaseConfigured } from '../../lib/supabase';

export interface SupabaseAuthState {
  user: User | null;
  session: Session | null;
  flyAppUrl: string | null;
  loading: boolean;
  isAuthenticated: boolean;
  error: string | null;
}

export function useSupabaseAuth(): SupabaseAuthState {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [flyAppUrl, setFlyAppUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // If Supabase is not configured, skip auth entirely
    // This allows VK to work without auth in development
    if (!isSupabaseConfigured()) {
      console.log('[SupabaseAuth] Supabase not configured, skipping auth');
      setLoading(false);
      return;
    }

    // Get initial session
    supabase.auth.getSession().then(({ data: { session }, error }) => {
      if (error) {
        console.error('[SupabaseAuth] Error getting session:', error);
        setError(error.message);
        setLoading(false);
        return;
      }

      setSession(session);
      setUser(session?.user ?? null);

      if (session?.user) {
        fetchFlyAppUrl(session.user.id);
      } else {
        setLoading(false);
      }
    });

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setUser(session?.user ?? null);
      setError(null);

      if (session?.user) {
        fetchFlyAppUrl(session.user.id);
      } else {
        setFlyAppUrl(null);
        setLoading(false);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  async function fetchFlyAppUrl(userId: string) {
    try {
      // Query user_instances table directly
      // Note: RLS must be configured to allow users to read their own instance
      const { data, error } = await supabase
        .from('user_instances')
        .select('fly_app_url, status')
        .eq('user_id', userId)
        .eq('status', 'active')
        .single();

      if (error) {
        // No instance found is not an error - user just hasn't been provisioned yet
        if (error.code === 'PGRST116') {
          console.log('[SupabaseAuth] No active instance found for user');
          setFlyAppUrl(null);
        } else {
          console.error('[SupabaseAuth] Error fetching fly_app_url:', error);
          setError('Failed to fetch your Jarvis instance');
        }
      } else if (data?.fly_app_url) {
        console.log('[SupabaseAuth] Found fly_app_url:', data.fly_app_url);
        setFlyAppUrl(data.fly_app_url);
      }
    } catch (err) {
      console.error('[SupabaseAuth] Network error:', err);
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return {
    user,
    session,
    flyAppUrl,
    loading,
    isAuthenticated: !!session,
    error,
  };
}

// Sign in with email and password
export async function signInWithEmail(
  email: string,
  password: string
): Promise<{ success: boolean; error?: string }> {
  try {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      return { success: false, error: error.message };
    }

    return { success: true };
  } catch (err) {
    return { success: false, error: 'Network error. Please try again.' };
  }
}

// Sign out
export async function signOut(): Promise<void> {
  await supabase.auth.signOut();
}
