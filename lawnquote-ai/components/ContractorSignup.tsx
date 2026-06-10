"use client";

import { FormEvent, useState } from 'react';
import { Input } from './Input';
import { Button } from './Button';

export function ContractorSignup() {
  const [businessName, setBusinessName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading'>('idle');

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setStatus('loading');
    setMessage('');

    try {
      const response = await fetch('/api/contractor/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, businessName }),
      });

      const payload = await response.json();

      if (!response.ok) {
        setMessage(payload.error ?? 'Unable to create account.');
        setStatus('idle');
        return;
      }

      setMessage(payload.message ?? 'Account created!');
      setBusinessName('');
      setEmail('');
      setPassword('');
    } catch {
      setMessage('Network error. Please try again.');
    } finally {
      setStatus('idle');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <Input
        placeholder="Business name"
        value={businessName}
        onChange={(event) => setBusinessName(event.target.value)}
        required
      />
      <Input
        type="email"
        placeholder="you@company.com"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        required
      />
      <Input
        type="password"
        placeholder="Choose a password"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
        required
      />
      {message ? <p className="text-sm text-gray-600">{message}</p> : null}
      <Button type="submit" className="w-full" disabled={status === 'loading'}>
        {status === 'loading' ? 'Creating account...' : 'Create contractor account'}
      </Button>
    </form>
  );
}
