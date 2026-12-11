'use client';

import { useEffect, useRef, useState } from 'react';

type After = 'open' | 'close' | 'link' | null;

/** The top bar: hides on scroll down, shows again on scroll up or focus; the phone menu overlay opens and closes here. */
export default function NavBar() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const openButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const after = useRef<After>(null);

  const setMenu = (state: boolean) => {
    after.current = state ? 'open' : 'close';
    setOpen(state);
  };

  // Runs after the menu is rendered: stop or start the smooth wheel scrolling and move the focus.
  useEffect(() => {
    const what = after.current;
    after.current = null;
    if (what === 'open') { window.motionKit?.wheel?.stop(); closeButton.current?.focus(); }
    else if (what === 'close') { window.motionKit?.wheel?.start(); openButton.current?.focus(); }
    else if (what === 'link') window.motionKit?.wheel?.start();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setMenu(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => {
    let last = window.scrollY, travel = 0;
    const onScroll = () => {
      const y = window.scrollY, delta = y - last;
      last = y;
      if (y < 80) { setHidden(false); travel = 0; return; }
      if (Math.sign(delta) !== Math.sign(travel)) travel = 0;
      travel += delta;
      if (travel > 24) setHidden(true);
      else if (travel < -24) setHidden(false);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header id="nav" className={hidden ? 'nav is-hidden' : 'nav'} data-8b-section="navigation" onFocus={() => setHidden(false)}>
      <nav className="nav__bar" aria-label="Main">
        <ul className="nav__links">
          <li>
            <a className="m-link" href="#models">Models</a>
          </li>
          <li>
            <a className="m-link" href="#battery">Battery</a>
          </li>
          <li>
            <a className="m-link" href="#routes">Range</a>
          </li>
          <li>
            <a className="m-link" href="#service">Service</a>
          </li>
        </ul>
        {" "}
        <a className="nav__logo" href="#opening" aria-label="Arco, back to the top">
          {" "}
          <svg viewBox="0 0 34 34" aria-hidden="true">
            <rect width="34" height="34" rx="9" fill="var(--color-6)" />
            <path d="M8 27V17a9 9 0 0 1 9-9h0a9 9 0 0 1 9 9v10" fill="none" stroke="var(--color-3)" strokeWidth="3.4" strokeLinecap="round" />
            <path d="M14 27v-9a3 3 0 0 1 6 0v9" fill="none" stroke="var(--color-3)" strokeWidth="3.4" strokeLinecap="round" />
          </svg>
          {" "}
          <span>Arco.</span>
          {" "}
        </a>
        {" "}
        <div className="nav__actions">
          <a data-8b-placeholder="phone" className="m-btn-2 nav__call" href="tel:+441170000000">
            <span className="m-btn-2__label">Call us</span>
            <span className="m-btn-2__icon" aria-hidden="true">
              <svg viewBox="0 0 20 20">
                <path d="M5 3h3l1.5 4-2 1.5a10 10 0 0 0 4 4l1.5-2 4 1.5v3a2 2 0 0 1-2 2A14 14 0 0 1 3 5a2 2 0 0 1 2-2z" />
              </svg>
            </span>
          </a>
          {" "}
          <a className="m-btn" href="#contact">
            <span className="m-btn__label">Book a ride</span>
            <span className="m-btn__icon" aria-hidden="true">
              <svg viewBox="0 0 20 20">
                <path d="M4 10h11M11 5l5 5-5 5" />
              </svg>
            </span>
          </a>
          {" "}
          <button className="m-icon-2 nav__menu" type="button" aria-label="Open the menu" aria-expanded={open} aria-controls="menu" ref={openButton} onClick={() => setMenu(true)}>
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="M3 7h14M3 13h14" />
            </svg>
          </button>
        </div>
      </nav>
      <div id="menu" className="nav__overlay" hidden={!open} onClick={event => {
        if ((event.target as Element).closest('a')) { after.current = 'link'; setOpen(false); }
      }}>
        <div className="nav__overlay-top">
          <span className="nav__logo">Arco.</span>
          {" "}
          <button className="m-icon-2 nav__close" type="button" aria-label="Close the menu" ref={closeButton} onClick={() => setMenu(false)}>
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="M5 5l10 10M15 5 5 15" />
            </svg>
          </button>
        </div>
        <ul>
          <li>
            <a href="#models">Models</a>
          </li>
          <li>
            <a href="#battery">Battery</a>
          </li>
          <li>
            <a href="#routes">Range</a>
          </li>
          <li>
            <a href="#plans">Plans</a>
          </li>
          <li>
            <a href="#service">Service</a>
          </li>
          <li>
            <a href="#faq">Questions</a>
          </li>
          <li>
            <a data-8b-placeholder="phone" href="tel:+441170000000">Call +44 117 000 0000</a>
          </li>
        </ul>
        {" "}
        <a className="m-btn" href="#contact">
          <span className="m-btn__label">Book a test ride</span>
          <span className="m-btn__icon" aria-hidden="true">
            <svg viewBox="0 0 20 20">
              <path d="M4 10h11M11 5l5 5-5 5" />
            </svg>
          </span>
        </a>
      </div>
    </header>
  );
}
