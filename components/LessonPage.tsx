import Image from 'next/image';
import Link from 'next/link';

export interface LessonPageProps {
  eyebrow: string;
  title: string;
  titleItalic?: string;
  subtitle: string;
  heroImage: string;
  heroImageAlt: string;
  bodyTitle: string;
  bodyParagraphs: string[];
  whatWeCover: { title: string; copy: string }[];
  howItWorks?: { step: string; title: string; copy: string }[];
  pricing?: { duration: string; price: string }[];
  finalTitle: string;
  finalTitleItalic?: string;
}

export default function LessonPage({
  eyebrow,
  title,
  titleItalic,
  subtitle,
  heroImage,
  heroImageAlt,
  bodyTitle,
  bodyParagraphs,
  whatWeCover,
  howItWorks,
  pricing,
  finalTitle,
  finalTitleItalic,
}: LessonPageProps) {
  return (
    <>
      {/* ========= HERO ========= */}
      <section className="relative bg-ivory grain-overlay overflow-hidden">
        <div className="max-w-wide mx-auto px-6 lg:px-10 pt-12 lg:pt-20 pb-16 lg:pb-24">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-end">
            <div className="lg:col-span-7">
              <div className="reveal divider-brass mb-8">{eyebrow}</div>
              <h1 className="reveal font-display text-display-xl font-medium leading-[0.95] mb-8">
                {title}
                {titleItalic && (
                  <>
                    {' '}
                    <span className="italic text-brass">{titleItalic}</span>
                  </>
                )}
              </h1>
              <p
                className="reveal font-body text-lg lg:text-xl text-ink/75 leading-relaxed max-w-xl"
                style={{ transitionDelay: '120ms' }}
              >
                {subtitle}
              </p>
            </div>
            <div className="reveal lg:col-span-5 relative aspect-[4/5] overflow-hidden">
              <Image
                src={heroImage}
                alt={heroImageAlt}
                fill
                className="object-cover"
                priority
                sizes="(min-width: 1024px) 40vw, 100vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ========= BODY ========= */}
      <section className="bg-ivory py-20 lg:py-28">
        <div className="max-w-wide mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-20">
            <div className="lg:col-span-5">
              <h2 className="reveal font-display text-display-md font-medium leading-[1.05] lg:sticky lg:top-32">
                {bodyTitle}
              </h2>
            </div>
            <div className="lg:col-span-7 space-y-6">
              {bodyParagraphs.map((p, i) => (
                <p
                  key={i}
                  className={`reveal font-body text-lg leading-relaxed text-ink/80 ${
                    i === 0 ? 'drop-cap' : ''
                  }`}
                  style={{ transitionDelay: `${i * 60}ms` }}
                  dangerouslySetInnerHTML={{ __html: p }}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ========= WHAT WE COVER ========= */}
      <section className="bg-ink text-ivory py-20 lg:py-28 grain-overlay">
        <div className="max-w-wide mx-auto px-6 lg:px-10">
          <div className="reveal mb-16">
            <div className="divider-brass mb-6 text-brass">Curriculum</div>
            <h2 className="font-display text-display-lg font-medium leading-[1.05]">
              What we cover.
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-x-12 gap-y-10">
            {whatWeCover.map((item, i) => (
              <div key={item.title} className="reveal flex gap-6" style={{ transitionDelay: `${i * 60}ms` }}>
                <div className="font-display text-3xl text-brass leading-none pt-1">
                  {String(i + 1).padStart(2, '0')}
                </div>
                <div>
                  <h3 className="font-display text-2xl font-medium mb-3">{item.title}</h3>
                  <p className="font-body text-ivory/75 leading-relaxed">{item.copy}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========= HOW IT WORKS ========= */}
      {howItWorks && (
        <section className="bg-ivory py-20 lg:py-28">
          <div className="max-w-wide mx-auto px-6 lg:px-10">
            <div className="reveal mb-16">
              <div className="divider-brass mb-6">Getting Started</div>
              <h2 className="font-display text-display-lg font-medium leading-[1.05]">
                How it works.
              </h2>
            </div>
            <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
              {howItWorks.map((s, i) => (
                <div
                  key={i}
                  className="reveal border-t-2 border-brass pt-6"
                  style={{ transitionDelay: `${i * 80}ms` }}
                >
                  <div className="font-display text-5xl text-brass leading-none mb-4">{s.step}</div>
                  <h3 className="font-display text-2xl font-medium mb-3">{s.title}</h3>
                  <p className="font-body text-ink/70 leading-relaxed">{s.copy}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ========= PRICING ========= */}
      {pricing && (
        <section id="pricing" className="bg-ivory py-20 lg:py-28 border-t border-ink/10">
          <div className="max-w-container mx-auto px-6 lg:px-10">
            <div className="reveal text-center mb-16">
              <div className="divider-brass mb-6 justify-center">Investment</div>
              <h2 className="font-display text-display-lg font-medium leading-[1.05]">Pricing.</h2>
              <p className="font-body text-ink/65 mt-4 max-w-md mx-auto">
                Your first trial lesson is always free. Packages are discounted.
              </p>
            </div>
            <div className="grid sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
              {pricing.map((p) => (
                <div key={p.duration} className="reveal border border-ink/15 p-8 text-center bg-ivory">
                  <div className="font-ui text-[11px] uppercase tracking-[0.22em] text-ink/60 mb-3">
                    {p.duration}
                  </div>
                  <div className="font-display text-4xl font-medium text-ink">{p.price}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ========= FINAL CTA ========= */}
      <section className="bg-ink text-ivory py-24 lg:py-32">
        <div className="max-w-wide mx-auto px-6 lg:px-10 text-center">
          <h2 className="reveal font-display text-display-xl font-medium leading-[0.95] mb-10 max-w-3xl mx-auto">
            {finalTitle}
            {finalTitleItalic && (
              <>
                <br />
                <span className="italic text-brass">{finalTitleItalic}</span>
              </>
            )}
          </h2>
          <div className="reveal flex flex-col sm:flex-row gap-4 justify-center" style={{ transitionDelay: '120ms' }}>
            <Link
              href="/book"
              className="btn-primary bg-brass border-brass !text-ink hover:bg-ivory hover:border-ivory"
            >
              Book Your Free Trial
            </Link>
            <a
              href="tel:+12086206175"
              className="btn-secondary !border-ivory !text-ivory hover:!bg-ivory hover:!text-ink"
            >
              Call · 208.620.6175
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
