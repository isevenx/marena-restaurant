'use client';

import { Text, useLabels } from 'fimo-next/client';
import { useState, type FormEvent } from 'react';

import * as HomePageClient from '@/schemas/HomePage.client';
import type { HomePage, SerializedHomePage } from '@/schemas/HomePage.client';

type Props = { home: SerializedHomePage<HomePage> };

const PARTY_SIZES = [1, 2, 3, 4, 5, 6];

/**
 * Demo booking flow carried over from the prototype. Nothing is submitted:
 * MARENA is fictional and the form says so on the page.
 */
export function Reservation({ home: serialized }: Props) {
  const home = HomePageClient.hydrate<HomePage>(serialized);
  const { t } = useLabels();
  const times = home.reserveTimes.map((item) => String(item.time));
  const seats = home.seatingOptions.map((item) => String(item.name));

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [party, setParty] = useState(2);
  const [date, setDate] = useState(() => new Date(Date.now() + 86400000 * 3).toISOString().slice(0, 10));
  const [time, setTime] = useState(() => (times.includes('7:15') ? '7:15' : (times[0] ?? '')));
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [seat, setSeat] = useState(() => seats[0] ?? '');
  const [error, setError] = useState<'name' | 'email' | null>(null);
  const [code, setCode] = useState('');
  const today = new Date().toISOString().slice(0, 10);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (name.trim().length < 2) return setError('name');
    if (!/^\S+@\S+\.\S+$/.test(email)) return setError('email');
    setError(null);
    setCode(`DEMO-${Math.random().toString(36).slice(2, 6).toUpperCase()}`);
    setStep(3);
  };

  const reset = () => {
    setStep(1);
    setName('');
    setEmail('');
    setError(null);
  };

  const pretty = new Date(`${date}T12:00`).toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });
  const guests = party === 1 ? String(t('reserve.guest')) : String(t('reserve.guests'));
  const field =
    'w-full border-0 border-b border-input bg-transparent py-3 text-lg outline-none transition-colors focus:border-primary';
  const steps = [t('reserve.stepTable'), t('reserve.stepDetails'), t('reserve.stepHeld')];

  return (
    <div
      className="rounded-sm border border-border bg-card p-6 shadow-[0_30px_80px_-40px_hsl(192_45%_13%/0.45)] md:p-10"
      aria-live="polite"
    >
      <ol className="eyebrow mb-8 flex list-none gap-6 p-0 text-muted-foreground" aria-label={String(t('reserve.progress'))}>
        {steps.map((label, i) => (
          <li key={i} className={i + 1 <= step ? 'text-primary' : ''} aria-current={i + 1 === step ? 'step' : undefined}>
            0{i + 1} <Text value={label} as="span" />
          </li>
        ))}
      </ol>

      {step === 1 ? (
        <div className="space-y-8">
          <fieldset className="m-0 border-0 p-0">
            <legend className="eyebrow mb-3 p-0 text-muted-foreground">
              <Text value={t('reserve.guestsLegend')} as="span" />
            </legend>
            <div className="flex flex-wrap gap-2">
              {PARTY_SIZES.map((n) => (
                <button
                  key={n}
                  type="button"
                  aria-pressed={party === n}
                  onClick={() => setParty(n)}
                  className={`h-12 w-12 cursor-pointer rounded-full border text-sm transition-all ${
                    party === n
                      ? 'scale-105 border-primary bg-primary text-primary-foreground'
                      : 'border-border bg-transparent hover:border-primary'
                  }`}
                >
                  {n}
                </button>
              ))}
            </div>
          </fieldset>
          <label className="block">
            <Text value={t('reserve.date')} as="span" className="eyebrow text-muted-foreground" />
            <input type="date" min={today} value={date} onChange={(e) => setDate(e.target.value)} className={field} />
          </label>
          <fieldset className="m-0 border-0 p-0">
            <legend className="eyebrow mb-3 p-0 text-muted-foreground">
              <Text value={t('reserve.time')} as="span" />
            </legend>
            <div className="grid grid-cols-4 gap-2 sm:grid-cols-7">
              {home.reserveTimes.map((item) => {
                const value = String(item.time);
                return (
                  <button
                    key={item._key}
                    type="button"
                    aria-pressed={time === value}
                    onClick={() => setTime(value)}
                    className={`cursor-pointer rounded-full border py-2 font-mono text-xs transition-colors ${
                      time === value
                        ? 'border-secondary bg-secondary text-secondary-foreground'
                        : 'border-border bg-transparent hover:border-secondary'
                    }`}
                  >
                    <Text value={item.time} as="span" />
                  </button>
                );
              })}
            </div>
          </fieldset>
          <button
            type="button"
            onClick={() => setStep(2)}
            disabled={!date}
            className="group inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border-0 bg-primary py-4 text-sm font-medium text-primary-foreground transition-transform hover:scale-[1.02] disabled:opacity-50"
          >
            <Text value={t('reserve.continue')} as="span" />
            <span aria-hidden className="transition-transform group-hover:translate-x-1">
              &rarr;
            </span>
          </button>
        </div>
      ) : null}

      {step === 2 ? (
        <form onSubmit={submit} className="space-y-7" noValidate>
          <p className="display text-2xl">
            {party} {guests}, {pretty} {String(t('reserve.at'))} {time} {String(t('reserve.pm'))}
          </p>
          <label className="block">
            <Text value={t('reserve.name')} as="span" className="eyebrow text-muted-foreground" />
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={field}
              autoComplete="name"
              aria-invalid={error === 'name'}
              aria-describedby={error === 'name' ? 'reserve-error' : undefined}
            />
          </label>
          <label className="block">
            <Text value={t('reserve.email')} as="span" className="eyebrow text-muted-foreground" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={field}
              autoComplete="email"
              aria-invalid={error === 'email'}
              aria-describedby={error === 'email' ? 'reserve-error' : undefined}
            />
          </label>
          <fieldset className="m-0 border-0 p-0">
            <legend className="eyebrow mb-3 p-0 text-muted-foreground">
              <Text value={t('reserve.seating')} as="span" />
            </legend>
            <div className="flex flex-wrap gap-2">
              {home.seatingOptions.map((item) => {
                const value = String(item.name);
                return (
                  <button
                    key={item._key}
                    type="button"
                    aria-pressed={seat === value}
                    onClick={() => setSeat(value)}
                    className={`cursor-pointer rounded-full border px-4 py-2 text-sm transition-colors ${
                      seat === value
                        ? 'border-primary bg-primary/10 text-primary'
                        : 'border-border bg-transparent hover:border-primary'
                    }`}
                  >
                    <Text value={item.name} as="span" />
                  </button>
                );
              })}
            </div>
          </fieldset>
          {error ? (
            <p id="reserve-error" role="alert" className="text-sm text-destructive">
              <Text value={error === 'name' ? t('reserve.errorName') : t('reserve.errorEmail')} as="span" />
            </p>
          ) : null}
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="cursor-pointer rounded-full border border-border bg-transparent px-6 py-4 text-sm hover:border-foreground"
            >
              <Text value={t('reserve.back')} as="span" />
            </button>
            <button
              type="submit"
              className="flex-1 cursor-pointer rounded-full border-0 bg-primary py-4 text-sm font-medium text-primary-foreground transition-transform hover:scale-[1.02]"
            >
              <Text value={t('reserve.submit')} as="span" />
            </button>
          </div>
          <Text value={t('reserve.formNote')} as="p" className="text-xs text-muted-foreground" />
        </form>
      ) : null}

      {step === 3 ? (
        <div className="text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary text-2xl text-primary-foreground">
            &#10003;
          </div>
          <p className="eyebrow mt-6 text-primary">
            <Text value={t('reserve.holdCode')} as="span" /> {code}
          </p>
          <p className="display mt-3 text-3xl">
            {String(t('reserve.seeYou'))} {time}, {name.split(' ')[0]}.
          </p>
          <p className="mt-3 text-muted-foreground">
            {pretty} &middot; {party} {guests} &middot; {seat}
          </p>
          <Text
            value={t('reserve.confirmNote')}
            as="p"
            className="mx-auto mt-6 max-w-sm rounded-md bg-muted p-3 text-xs text-muted-foreground"
          />
          <button type="button" onClick={reset} className="link-u mt-8 cursor-pointer border-0 bg-transparent text-sm text-current">
            <Text value={t('reserve.reset')} as="span" />
          </button>
        </div>
      ) : null}
    </div>
  );
}
