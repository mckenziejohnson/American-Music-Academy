'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useState } from 'react';

const navItems = [
  { label: 'Voice', href: '/lessons/voice' },
  { label: 'Instruments', href: '/lessons/instruments' },
  { label: 'Acting', href: '/lessons/acting' },
  { label: 'Save Your Voice', href: '/save-your-voice' },
  { label: 'About', href: '/about' },
  { label: 'Stories', href: '/stories' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Announcement bar */}
      <div className="bg-ink text-ivory text-[11px] tracking-[0.18em] uppercase font-ui">
        <div className="max-w-wide mx-auto px-6 py-2 flex items-center justify-center gap-2 sm:gap-4 text-center">
          <span className="hidden sm:inline-block w-1.5 h-1.5 bg-brass rounded-full" />
          <span>Now booking · First trial lesson is free</span>
          <span className="hidden sm:inline-block opacity-50">|</span>
          <a href="tel:+12086206175" className="hidden sm:inline link-underline">
            208 · 620 · 6175
          </a>
        </div>
      </div>

      <header
        className={`sticky top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-ivory/95 backdrop-blur border-b border-ink/10'
            : 'bg-ivory border-b border-transparent'
        }`}
      >
        <div className="max-w-wide mx-auto px-6 lg:px-10">
          <div className="flex items-center justify-between h-20 lg:h-24">
            {/* Logo + wordmark */}
            <Link href="/" className="flex items-center gap-3 group">
              <Image
                src="/images/logo.png"
                alt="American Music Academy"
                width={48}
                height={48}
                className="w-10 h-10 lg:w-12 lg:h-12 object-contain"
                priority
              />
              <div className="leading-tight">
                <div className="font-display text-[15px] lg:text-[17px] font-semibold text-ink tracking-tight">
                  American Music Academy
                </div>
                <div className="font-ui text-[10px] uppercase tracking-[0.22em] text-ink/60 mt-0.5">
                  Est. 2008 · San Diego
                </div>
              </div>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-7 font-ui text-[13px] uppercase tracking-[0.14em] font-bold">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="link-underline text-ink/85 hover:text-ink transition-colors"
                >
                  {item.label}
                </Link>
              ))}
              <Link href="/book" className="btn-primary !py-3 !px-5 !text-[12px]">
                Book a Lesson
              </Link>
            </nav>

            {/* Mobile menu button */}
            <button
              onClick={() => setOpen(!open)}
              className="lg:hidden flex flex-col gap-1.5 p-2"
              aria-label="Toggle menu"
            >
              <span
                className={`block w-6 h-px bg-ink transition-transform ${
                  open ? 'rotate-45 translate-y-[7px]' : ''
                }`}
              />
              <span
                className={`block w-6 h-px bg-ink transition-opacity ${
                  open ? 'opacity-0' : ''
                }`}
              />
              <span
                className={`block w-6 h-px bg-ink transition-transform ${
                  open ? '-rotate-45 -translate-y-[7px]' : ''
                }`}
              />
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="lg:hidden bg-ivory border-t border-ink/10">
            <nav className="max-w-wide mx-auto px-6 py-6 flex flex-col gap-1 font-ui uppercase tracking-[0.14em] text-sm font-bold">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="py-3 border-b border-ink/10 text-ink/80 hover:text-brass"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/book"
                onClick={() => setOpen(false)}
                className="btn-primary mt-4 justify-center"
              >
                Book a Lesson
              </Link>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
