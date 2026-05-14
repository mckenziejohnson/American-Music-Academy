import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Save Your Voice — A Belle Canto Vocal Course',
  description:
    'A self-paced vocal course teaching the Belle Canto method. Protect your voice and sing for decades — not just years.',
};

export default function SaveYourVoicePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative bg-ink text-ivory overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/save-your-voice-large.png"
            alt=""
            fill
            className="object-cover opacity-30"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/40" />
        </div>
        <div className="relative max-w-wide mx-auto px-6 lg:px-10 pt-20 lg:pt-32 pb-24 lg:pb-40">
          <div className="max-w-3xl">
            <div className="reveal divider-brass mb-8 text-brass">Digital Course · Self-Paced</div>
            <h1 className="reveal font-display text-display-xl font-medium leading-[0.95] mb-8">
              Save Your Voice.
            </h1>
            <p
              className="reveal font-display text-2xl lg:text-3xl text-ivory/85 italic leading-snug mb-10 max-w-2xl"
              style={{ transitionDelay: '120ms' }}
            >
              The Belle Canto method that lets singers perform for forty years without losing
              range, tone, or health.
            </p>
            <div className="reveal" style={{ transitionDelay: '240ms' }}>
              <a
                href="https://ipn.mykajabi.com/offers/R8xf4QM4"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary bg-brass border-brass !text-ink hover:bg-ivory hover:border-ivory"
              >
                Get Instant Access
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* THE PROBLEM */}
      <section className="bg-ivory py-24 lg:py-32 grain-overlay">
        <div className="max-w-container mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-20">
            <div className="lg:col-span-5">
              <div className="reveal divider-brass mb-6">The Problem</div>
              <h2 className="reveal font-display text-display-lg font-medium leading-[1.05] lg:sticky lg:top-32">
                Most singers ruin their voice <span className="italic text-brass">before they know what hit them.</span>
              </h2>
            </div>
            <div className="lg:col-span-7 space-y-6">
              <p className="reveal font-body text-lg leading-relaxed text-ink/80 drop-cap">
                Pop technique, mimicry, pushing through colds, screaming on stage, untrained chest
                voice — the habits singers pick up in their first few years quietly damage the
                instrument they will need for the rest of their lives.
              </p>
              <p className="reveal font-body text-lg leading-relaxed text-ink/80" style={{ transitionDelay: '80ms' }}>
                By the time the symptoms show up — fatigue, lost upper range, vocal nodes,
                hoarseness that will not quit — the damage has been compounding for years. Most
                singers do not even realize what happened.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* THE METHOD */}
      <section className="bg-ink text-ivory py-24 lg:py-32 grain-overlay">
        <div className="max-w-container mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-20">
            <div className="lg:col-span-5">
              <div className="reveal divider-brass mb-6 text-brass">The Method</div>
              <h2 className="reveal font-display text-display-lg font-medium leading-[1.05] lg:sticky lg:top-32">
                Belle Canto <span className="italic text-brass">is the fix.</span>
              </h2>
            </div>
            <div className="lg:col-span-7 space-y-6">
              <p className="reveal font-body text-lg leading-relaxed text-ivory/85">
                Belle Canto — &ldquo;beautiful singing&rdquo; — is the foundation of operatic and
                classical vocal training, and the technique behind almost every vocalist whose
                career outlasts their twenties.
              </p>
              <p
                className="reveal font-body text-lg leading-relaxed text-ivory/85"
                style={{ transitionDelay: '80ms' }}
              >
                It is not a genre. It is the mechanics underneath every genre: breath, support,
                resonance, and the freedom to sing anything without straining anything.
              </p>
              <p
                className="reveal font-body text-lg leading-relaxed text-ivory/85"
                style={{ transitionDelay: '160ms' }}
              >
                This course teaches it the way Dave Moyer learned it — and the way he has been
                teaching it to his own students for fifty years.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-ivory py-24 lg:py-32 text-center">
        <div className="max-w-wide mx-auto px-6 lg:px-10">
          <h2 className="reveal font-display text-display-xl font-medium leading-[0.95] mb-10 max-w-3xl mx-auto">
            Sing for a lifetime. <br />
            <span className="italic text-brass">Not a season.</span>
          </h2>
          <div className="reveal flex flex-col sm:flex-row gap-4 justify-center" style={{ transitionDelay: '120ms' }}>
            <a
              href="https://ipn.mykajabi.com/offers/R8xf4QM4"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Get Instant Access
            </a>
            <Link href="/lessons/voice" className="btn-secondary">
              Prefer 1-on-1 Lessons?
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
