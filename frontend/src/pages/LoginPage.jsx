import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FormField } from '../components/common/FormField';
import { Button } from '../components/common/Button';
import { Alert } from '../components/common/Alert';
import { Card } from '../components/common/Card';
import { ChevronDownIcon } from '../components/common/icons';

const DEMO_ACCOUNTS = [
  { username: 'manager', password: 'Passw0rd!', role: 'Manager' },
  { username: 'compliance', password: 'Passw0rd!', role: 'Compliance' },
  { username: 'itops', password: 'Passw0rd!', role: 'IT Ops' },
  { username: 'sponsor', password: 'Passw0rd!', role: 'Sponsor' },
];

export default function LoginPage() {
  const navigate = useNavigate();
  const { login, isAuthenticated, loading: authLoading } = useAuth();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [showDemo, setShowDemo] = useState(false);

  // Redirect if already authenticated
  useEffect(() => {
    if (!authLoading && isAuthenticated) {
      navigate('/', { replace: true });
    }
  }, [isAuthenticated, authLoading, navigate]);

  function validate() {
    const next = {};
    if (!username.trim()) {
      next.username = 'Username is required';
    }
    if (!password) {
      next.password = 'Password is required';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setApiError('');

    if (!validate()) return;

    setSubmitting(true);
    try {
      await login(username.trim(), password);
      navigate('/', { replace: true });
    } catch (err) {
      const message =
        err.response?.data?.message ||
        err.response?.data?.error ||
        'Login failed. Please check your credentials and try again.';
      setApiError(message);
    } finally {
      setSubmitting(false);
    }
  }

  function handleDemoFill(account) {
    setUsername(account.username);
    setPassword(account.password);
    setErrors({});
    setApiError('');
  }

  // Don't render the form while checking auth state
  if (authLoading) {
    return null;
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-neutral-50 px-4">
      <div className="w-full max-w-md">
        {/* Logo / Title */}
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-card bg-primary-600 shadow-card">
            <svg
              className="h-8 w-8 text-white"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"
              />
            </svg>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-neutral-900">
            AssetTrack
          </h1>
          <p className="mt-1 text-sm text-neutral-500">
            Sign in to your account
          </p>
        </div>

        {/* Login Card */}
        <Card className="p-6">
          <form onSubmit={handleSubmit} noValidate>
            {/* API Error */}
            {apiError && (
              <div className="mb-4">
                <Alert variant="error" dismissible onDismiss={() => setApiError('')}>
                  {apiError}
                </Alert>
              </div>
            )}

            <div className="flex flex-col gap-4">
              <FormField
                label="Username"
                name="username"
                type="text"
                value={username}
                onChange={(e) => {
                  setUsername(e.target.value);
                  if (errors.username) {
                    setErrors((prev) => ({ ...prev, username: undefined }));
                  }
                }}
                error={errors.username}
                required
                placeholder="Enter your username"
                disabled={submitting}
              />

              <FormField
                label="Password"
                name="password"
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errors.password) {
                    setErrors((prev) => ({ ...prev, password: undefined }));
                  }
                }}
                error={errors.password}
                required
                placeholder="Enter your password"
                disabled={submitting}
              />

              <Button
                type="submit"
                variant="primary"
                loading={submitting}
                disabled={submitting}
                className="mt-2 w-full"
              >
                {submitting ? 'Signing in…' : 'Sign In'}
              </Button>
            </div>
          </form>
        </Card>

        {/* Demo Credentials */}
        <div className="mt-4">
          <button
            type="button"
            onClick={() => setShowDemo((prev) => !prev)}
            className="flex w-full items-center justify-between rounded-lg border border-neutral-200 bg-white px-4 py-3 text-sm font-medium text-neutral-700 shadow-sm transition-colors duration-150 hover:bg-neutral-50 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
            aria-expanded={showDemo}
          >
            <span>Demo Credentials</span>
            <ChevronDownIcon
              className={`h-4 w-4 text-neutral-400 transition-transform duration-200 ${showDemo ? 'rotate-180' : ''}`}
            />
          </button>

          {showDemo && (
            <div className="mt-2 rounded-lg border border-neutral-200 bg-white p-4 shadow-sm">
              <p className="mb-3 text-xs text-neutral-500">
                Click an account to auto-fill the login form.
              </p>
              <div className="flex flex-col gap-2">
                {DEMO_ACCOUNTS.map((account) => (
                  <button
                    key={account.username}
                    type="button"
                    onClick={() => handleDemoFill(account)}
                    className="flex items-center justify-between rounded-md border border-neutral-100 bg-neutral-50 px-3 py-2 text-left text-sm transition-colors duration-150 hover:border-primary-200 hover:bg-primary-50 focus:outline-none focus:ring-2 focus:ring-primary-500"
                  >
                    <div>
                      <span className="font-medium text-neutral-900">
                        {account.username}
                      </span>
                      <span className="mx-2 text-neutral-300">/</span>
                      <span className="font-mono text-neutral-600">
                        {account.password}
                      </span>
                    </div>
                    <span className="ml-2 rounded-full bg-primary-100 px-2 py-0.5 text-xs font-medium text-primary-700">
                      {account.role}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
