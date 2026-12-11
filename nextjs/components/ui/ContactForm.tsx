'use client';

import { useState, type FormEvent } from 'react';

type Status = 'idle' | 'done' | 'error';

/**
 * The test ride form. It only checks name, phone and email and shows a line: nothing is sent anywhere yet.
 * To receive requests, post new FormData(form) to your endpoint (Formspree, a route handler on a server build,
 * your booking system) inside submit(), or remove the form.
 */
export default function ContactForm() {
  const [status, setStatus] = useState<Status>('idle');
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const field = (name: string) => form.elements.namedItem(name) as HTMLInputElement | null;
    const email = field('email');
    const ok = ['name', 'phone', 'email'].every(name => field(name)?.value.trim()) && !!email?.validity.valid;
    setStatus(ok ? 'done' : 'error');
  };
  return (
    <form data-8b-placeholder="form" className="ct__form m-tab" action="#" method="post" noValidate onSubmit={submit}>
      <h2 id="ct-title" className="m-text-2">Ride one this week.</h2>
      <p className="m-text">Thirty minutes on a quiet loop of the harbour with one of our riders. No deposit, helmets provided.</p>
      <div className="ct__row">
        <label className="m-field">
          <span className="m-field__label">Your name</span>
          <input className="m-field__control" name="name" type="text" autoComplete="name" required />
        </label>
        {" "}
        <label className="m-field">
          <span className="m-field__label">Phone</span>
          <input className="m-field__control" name="phone" type="tel" autoComplete="tel" required />
        </label>
      </div>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Email</span>
        <input className="m-field__control" name="email" type="email" autoComplete="email" required />
      </label>
      {" "}
      <div className="ct__row">
        <label className="m-field">
          <span className="m-field__label">Model</span>
          <select className="m-field__control" name="model">
            <option>Uno</option>
            <option>Nero</option>
            <option>Argento</option>
            <option>Not sure yet</option>
          </select>
        </label>
        {" "}
        <label className="m-field">
          <span className="m-field__label">Day</span>
          <input className="m-field__control" name="day" type="date" />
        </label>
      </div>
      {" "}
      <button className="m-btn" type="submit" disabled={status === 'done'}>
        <span className="m-btn__label">Book my ride</span>
        <span className="m-btn__icon" aria-hidden="true">
          <svg viewBox="0 0 20 20">
            <path d="M4 10h11M11 5l5 5-5 5" />
          </svg>
        </span>
      </button>
      {" "}
      <p className="ct__done m-text" role="status" hidden={status !== 'done'}>Thanks. We will text you within the hour to confirm your slot.</p>
      <p className="ct__error m-text-3" role="alert" hidden={status !== 'error'}>Please add your name, phone and a valid email so we can confirm.</p>
    </form>
  );
}
