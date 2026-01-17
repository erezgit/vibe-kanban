// pages/Login.tsx
// Supabase login page for My Jarvis
// This is the entry gate - after login, user gets their fly_app_url and VK works normally

import { useState, FormEvent } from 'react';
import { useSupabaseAuthContext } from '../contexts/SupabaseAuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Loader } from '@/components/ui/loader';

export function Login() {
  const { signIn, isLoggingIn } = useSupabaseAuthContext();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    const result = await signIn(email, password);
    if (!result.success && result.error) {
      setError(result.error);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-8">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
              <span className="text-xl">🤖</span>
            </div>
          </div>
          <h1 className="text-2xl font-bold text-foreground">
            Welcome to My Jarvis
          </h1>
          <p className="text-muted-foreground text-sm">
            Sign in to access your AI personal assistant
          </p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="h-11 bg-muted/50 border-border rounded-lg"
                autoComplete="email"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="h-11 bg-muted/50 border-border rounded-lg"
                autoComplete="current-password"
              />
            </div>
          </div>

          {error && (
            <div className="text-sm text-destructive bg-destructive/10 p-3 rounded-lg border border-destructive/20">
              {error}
            </div>
          )}

          <Button
            type="submit"
            className="w-full h-11 rounded-lg"
            disabled={isLoggingIn || !email || !password}
          >
            {isLoggingIn ? (
              <span className="flex items-center gap-2">
                <Loader size={16} />
                Signing in...
              </span>
            ) : (
              'Sign In'
            )}
          </Button>
        </form>

        {/* Footer */}
        <div className="text-center text-xs text-muted-foreground">
          <p>
            Don't have an account?{' '}
            <a
              href="https://myjarvis.ai/waitlist"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              Join the waitlist
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

// Loading screen while checking auth state
export function LoadingScreen() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="text-center space-y-4">
        <Loader size={32} />
        <p className="text-muted-foreground">Loading...</p>
      </div>
    </div>
  );
}

// Provisioning pending screen - user is authenticated but no Fly instance yet
export function ProvisioningPending() {
  const { signOut, user } = useSupabaseAuthContext();

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md text-center space-y-6">
        <div className="w-16 h-16 mx-auto rounded-full bg-primary/20 flex items-center justify-center">
          <span className="text-3xl">⏳</span>
        </div>

        <div className="space-y-2">
          <h1 className="text-xl font-semibold text-foreground">
            Your Jarvis is being prepared
          </h1>
          <p className="text-muted-foreground text-sm">
            Hi {user?.email}, your personal AI assistant is being set up.
            You'll receive an email when it's ready.
          </p>
        </div>

        <div className="bg-muted/30 rounded-lg p-4 text-left space-y-2">
          <p className="text-xs text-muted-foreground">
            <strong>What happens next?</strong>
          </p>
          <ul className="text-xs text-muted-foreground space-y-1">
            <li>• Your dedicated Jarvis instance is being provisioned</li>
            <li>• This usually takes 1-2 minutes</li>
            <li>• Refresh this page to check status</li>
          </ul>
        </div>

        <div className="flex gap-3 justify-center">
          <Button
            variant="outline"
            onClick={() => window.location.reload()}
            className="rounded-lg"
          >
            Refresh Status
          </Button>
          <Button
            variant="ghost"
            onClick={signOut}
            className="rounded-lg text-muted-foreground"
          >
            Sign Out
          </Button>
        </div>
      </div>
    </div>
  );
}
