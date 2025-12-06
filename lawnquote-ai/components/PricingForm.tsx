"use client";

import { ChangeEvent, FormEvent, useState } from 'react';
import { Input } from './Input';
import { Button } from './Button';

type PricingValues = {
  businessName: string;
  baseFee: string;
  pricePerSqM: string;
  difficultyMultiplierOvergrown: string;
  difficultyMultiplierObstructed: string;
};

type Props = {
  initialValues: PricingValues;
};

export function PricingForm({ initialValues }: Props) {
  const [form, setForm] = useState<PricingValues>(initialValues);
  const [status, setStatus] = useState<'idle' | 'saving'>('idle');
  const [message, setMessage] = useState('');

  const handleChange = (key: keyof PricingValues) =>
    (event: ChangeEvent<HTMLInputElement>) => {
      setForm((prev) => ({ ...prev, [key]: event.target.value }));
    };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setStatus('saving');
    setMessage('');

    const response = await fetch('/api/contractor/pricing', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        businessName: form.businessName,
        baseFee: Number(form.baseFee),
        pricePerSqM: Number(form.pricePerSqM),
        difficultyMultiplierOvergrown: Number(
          form.difficultyMultiplierOvergrown,
        ),
        difficultyMultiplierObstructed: Number(form.difficultyMultiplierObstructed),
      }),
    });

    const payload = await response.json();

    if (!response.ok) {
      setMessage(payload.error ?? 'Failed to save.');
      setStatus('idle');
      return;
    }

    setMessage('Pricing updated successfully.');
    setStatus('idle');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="text-sm font-medium text-gray-700">Business name</label>
        <Input value={form.businessName} onChange={handleChange('businessName')} required />
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className="text-sm font-medium text-gray-700">Base fee (£)</label>
          <Input
            type="number"
            step="0.01"
            value={form.baseFee}
            onChange={handleChange('baseFee')}
            required
          />
        </div>
        <div>
          <label className="text-sm font-medium text-gray-700">Price per m² (£)</label>
          <Input
            type="number"
            step="0.01"
            value={form.pricePerSqM}
            onChange={handleChange('pricePerSqM')}
            required
          />
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className="text-sm font-medium text-gray-700">Overgrown multiplier</label>
          <Input
            type="number"
            step="0.05"
            value={form.difficultyMultiplierOvergrown}
            onChange={handleChange('difficultyMultiplierOvergrown')}
            required
          />
        </div>
        <div>
          <label className="text-sm font-medium text-gray-700">Obstructed multiplier</label>
          <Input
            type="number"
            step="0.05"
            value={form.difficultyMultiplierObstructed}
            onChange={handleChange('difficultyMultiplierObstructed')}
            required
          />
        </div>
      </div>
      {message ? <p className="text-sm text-gray-600">{message}</p> : null}
      <Button type="submit" disabled={status === 'saving'}>
        {status === 'saving' ? 'Saving...' : 'Save pricing rules'}
      </Button>
    </form>
  );
}
