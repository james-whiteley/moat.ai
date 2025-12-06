"use client";

import { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Input } from './Input';
import { Button } from './Button';

export function PostcodeForm() {
  const router = useRouter();
  const [postcode, setPostcode] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!postcode.trim()) {
      setError('Enter a postcode to continue.');
      return;
    }

    setError('');
    const query = new URLSearchParams({ postcode: postcode.trim() });
    router.push(`/quote?${query.toString()}`);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <label className="text-sm font-semibold text-gray-700">
        Postcode
      </label>
      <Input
        placeholder="e.g. SW1A 1AA"
        value={postcode}
        onChange={(event) => setPostcode(event.target.value)}
      />
      {error ? <p className="text-sm text-red-500">{error}</p> : null}
      <Button type="submit" className="w-full">
        Get instant estimate
      </Button>
    </form>
  );
}
