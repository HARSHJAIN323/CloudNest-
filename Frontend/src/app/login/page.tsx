'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle
} from '@/components/ui/card';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const router = useRouter();
  const { login } = useAuth();

  // 🔹 OAuth logic untouched
  useEffect(() => {
    const handleOAuthCallback = async () => {
      const hash = window.location.hash;
      if (!hash) return;

      const hashParams = new URLSearchParams(hash.substring(1));
      const accessToken = hashParams.get('access_token');
      const refreshToken = hashParams.get('refresh_token');

      if (accessToken) {
        setIsLoading(true);
        try {
          localStorage.setItem('access_token', accessToken);
          if (refreshToken) {
            localStorage.setItem('refresh_token', refreshToken);
          }

          const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/me`, {
            headers: {
              Authorization: `Bearer ${accessToken}`
            }
          });

          if (!res.ok) throw new Error('Failed to fetch user info');

          const data = await res.json();
          localStorage.setItem('user', JSON.stringify(data.user));

          await login();

          toast.success('Welcome!', {
            description: 'Successfully signed in'
          });

          window.location.hash = '';
          router.push('/dashboard');
        } catch (error: any) {
          toast.error('Authentication Error', {
            description: error.message
          });
          setIsLoading(false);
        }
      }
    };

    handleOAuthCallback();
  }, [router, login]);

  // 🔹 Login logic untouched
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
        credentials: 'include'
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.error || 'Login failed');

      if (data.access_token) {
        localStorage.setItem('access_token', data.access_token);
      }

      await login();

      toast.success('Welcome back!', {
        description: 'Logged in successfully'
      });

      router.push('/dashboard');
    } catch (err: any) {
      setError(err.message);
      toast.error('Login failed', { description: err.message });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-950 dark:to-gray-900 p-4">
      
      <Card className="w-full max-w-md shadow-2xl rounded-2xl border-0 bg-white/80 backdrop-blur-lg dark:bg-gray-900/70">
        
        <CardHeader className="space-y-2 text-center">
          <CardTitle className="text-3xl font-bold tracking-tight">
            Welcome Back 👋
          </CardTitle>
          <CardDescription>
            Sign in to continue to your dashboard
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">

            <Input
              placeholder="Email address"
              type="email"
              disabled={isLoading}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-11 rounded-lg"
            />

            <Input
              placeholder="Password"
              type="password"
              disabled={isLoading}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="h-11 rounded-lg"
            />

            {error && (
              <p className="text-sm text-red-500 text-center">{error}</p>
            )}

            <div className="flex justify-end">
              <Link
                href="/forgot-password"
                className="text-sm text-primary hover:underline"
              >
                Forgot password?
              </Link>
            </div>

            <Button
              className="w-full h-11 rounded-lg text-base"
              disabled={isLoading}
            >
              {isLoading && (
                <span className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-b-transparent" />
              )}
              Sign In
            </Button>
          </form>
        </CardContent>

        <CardFooter>
          <p className="text-sm text-muted-foreground text-center w-full">
            Don’t have an account?{' '}
            <Link href="/register" className="underline hover:text-primary">
              Sign up
            </Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}