'use client';

import { useState } from 'react';
import Image from 'next/image';

const faqs = [
  {
    q: 'How old does my child need to be?',
    a: 'We have started piano students as young as two and a half. For most instruments and for voice, four to six is a comfortable starting age. We will tell you honestly during the trial if your child is ready or if waiting a year would help.',
  },
  {
    q: 'Do you teach adults?',
    a: 'Yes — a meaningful portion of our students are adults. There is no upper age limit, and beginning later in life is not a disadvantage we believe in.',
  },
  {
    q: 'Online or in person?',
    a: 'Both. We have been teaching online long enough to make it indistinguishable from in-person on most instruments. Voice and acting work equally well either way. In-person lessons happen in San Diego County.',
  },
  {
    q: 'What does it cost?',
    a: 'See pricing on each lesson page. The trial lesson itself is always free.',
  },
  {
    q: 'How often are recitals?',
    a: 'Three to four times a year. Participation is optional but encouraged — students who perform progress faster.',
  },
  {
    q: 'What if my child wants to quit?',
    a: 'We would rather have an honest conversation about it than collect another month of tuition. Sometimes a break helps; sometimes a different instrument is the answer; sometimes it is just not the right time. We will tell you what we see.',
  },
];

export default function BookPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // TODO: wire up to your form handler (Formspree, Resend, EmailJS, etc.)
    setSubmitted(true);
  }

  return (
    <>
      {/* HERO */}
      <section className="bg-ivory grain-overlay py-16 lg:py-20">
        <div className="max-w-wide mx-auto px-6 lg:px-10">
          <div className="reveal divider-brass mb-8">Begin</div>
          <h1 className="reveal font-display text-display-xl font-medium leading-[0.95] max-w-4xl">
            Book your free <span className="italic text-brass">trial lesson.</span>
          </h1>
          <p
            className="reveal font-body text-lg lg:text-xl text-ink/70 mt-8 max-w-2xl leading-relaxed"
            style={{ transitionDelay: '120ms' }}
          >
            Thirty minutes. No cost. No obligation to continue. We will talk about what you want to
            learn, listen to where you are, and figure out together whether we are the right fit.
          </p>
        </div>
      </section>

      {/* FORM + SIDEBAR */}
      <section className="bg-ivory pb-24">
        <div className="max-w-wide mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
            {/* Form */}
            <div className="lg:col-span-7">
              {submitted ? (
                <div className="reveal border-2 border-brass bg-brass/5 p-10 lg:p-14">
                  <div className="font-display text-4xl lg:text-5xl font-medium mb-4">
                    Thank you.
                  </div>
                  <p className="font-body text-lg text-ink/75 leading-relaxed mb-2">
                    We have received your request and will respond within one business day.
                  </p>
                  <p className="font-body text-ink/60 leading-relaxed">
                    If you would like to talk sooner, you can reach us at{' '}
                    <a href="tel:+12086206175" className="font-bold underline">208.620.6175</a>.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="reveal space-y-6 bg-ivory">
                  <Field label="Name" name="name" required />
                  <Field label="Email" name="email" type="email" required />
                  <Field label="Phone (optional)" name="phone" type="tel" />
                  <Field label="Student age (if not you)" name="age" />

                  <fieldset>
                    <legend className="block font-ui text-[11px] uppercase tracking-[0.22em] text-ink/70 font-bold mb-3">
                      Interested in
                    </legend>
                    <div className="grid grid-cols-2 gap-3">
                      {['Voice', 'Instrument', 'Acting', 'Not sure yet'].map((opt) => (
                        <label
                          key={opt}
                          className="flex items-center gap-3 cursor-pointer border border-ink/20 px-4 py-3 hover:border-ink transition-colors"
                        >
                          <input
                            type="checkbox"
                            name="interest"
                            value={opt}
                            className="accent-ink"
                          />
                          <span className="font-body text-sm text-ink/85">{opt}</span>
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  <div>
                    <label className="block font-ui text-[11px] uppercase tracking-[0.22em] text-ink/70 font-bold mb-2">
                      Anything we should know? (optional)
                    </label>
                    <textarea
                      name="notes"
                      rows={4}
                      className="w-full border border-ink/20 bg-ivory px-4 py-3 font-body text-ink focus:outline-none focus:border-ink transition-colors"
                    />
                  </div>

                  <button type="submit" className="btn-primary w-full justify-center">
                    Request My Free Trial
                  </button>

                  <p className="font-body text-sm text-ink/60 text-center pt-2">
                    Prefer to talk?{' '}
                    <a href="tel:+12086206175" className="font-bold underline">
                      Call or text 208.620.6175
                    </a>
                  </p>
                </form>
              )}
            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-5">
              <div className="reveal sticky top-32 space-y-8">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image
                    src="/images/dave-cathi-together.png"
                    alt="Dave and Cathi Moyer"
                    fill
                    className="object-cover"
                    sizes="(min-width: 1024px) 40vw, 100vw"
                  />
                </div>
                <div>
                  <div className="divider-brass mb-4">Studio</div>
                  <div className="font-display text-2xl font-medium mb-2">
                    American Music Academy
                  </div>
                  <p className="font-body text-ink/70 leading-relaxed mb-4">
                    Serving San Diego County and students online worldwide.
                  </p>
                  <div className="space-y-1 font-body text-ink">
                    <div>
                      <a href="tel:+12086206175" className="link-underline font-bold">
                        208.620.6175
                      </a>
                    </div>
                    <div>
                      <a
                        href="mailto:hello@americanmusicacademy.com"
                        className="link-underline"
                      >
                        hello@americanmusicacademy.com
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-ink text-ivory py-24 lg:py-32 grain-overlay">
        <div className="max-w-container mx-auto px-6 lg:px-10">
          <div className="reveal mb-16">
            <div className="divider-brass mb-6 text-brass">Common Questions</div>
            <h2 className="font-display text-display-lg font-medium leading-[1.05]">
              Before you book.
            </h2>
          </div>
          <div className="divide-y divide-ivory/15 border-y border-ivory/15">
            {faqs.map((faq, i) => (
              <FaqItem key={i} q={faq.q} a={faq.a} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function Field({
  label,
  name,
  type = 'text',
  required,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="block font-ui text-[11px] uppercase tracking-[0.22em] text-ink/70 font-bold mb-2"
      >
        {label} {required && <span className="text-wine">*</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        className="w-full border border-ink/20 bg-ivory px-4 py-3 font-body text-ink focus:outline-none focus:border-ink transition-colors"
      />
    </div>
  );
}

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="reveal">
      <button
        onClick={() => setOpen(!open)}
        className="w-full py-6 lg:py-8 flex items-start justify-between gap-6 text-left group"
      >
        <span className="font-display text-xl lg:text-2xl font-medium group-hover:text-brass transition-colors">
          {q}
        </span>
        <span
          className={`flex-shrink-0 font-display text-2xl text-brass transition-transform duration-300 ${
            open ? 'rotate-45' : ''
          }`}
        >
          +
        </span>
      </button>
      {open && (
        <div className="pb-6 lg:pb-8 pr-16 font-body text-ivory/80 leading-relaxed">{a}</div>
      )}
    </div>
  );
}
