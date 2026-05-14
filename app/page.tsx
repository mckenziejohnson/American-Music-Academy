import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  return (
    <>
      {/* ========= HERO ========= */}
      <section className="relative bg-ivory overflow-hidden grain-overlay">
        <div className="max-w-wide mx-auto px-6 lg:px-10 pt-12 lg:pt-20 pb-20 lg:pb-32">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-end">
            {/* Left — headline */}
            <div className="lg:col-span-7 relative z-10">
              <div className="reveal">
                <div className="divider-brass mb-8">San Diego · Online &amp; In-Person</div>
              </div>

              <h1 className="reveal font-display text-display-xl font-medium text-ink mb-8">
                Music lessons,{' '}
                <span className="italic font-normal text-brass">
                  taught by people who&apos;ve done it.
                </span>
              </h1>

              <p
                className="reveal font-body text-lg lg:text-xl text-ink/75 leading-relaxed max-w-xl mb-10"
                style={{ transitionDelay: '120ms' }}
              >
                Private voice, instrument, and acting instruction from two career musicians
                who&apos;ve spent fifty years on stages, in studios, and at pianos — now teaching
                students of every age across San Diego County and online.
              </p>

              <div
                className="reveal flex flex-col sm:flex-row gap-4 items-start"
                style={{ transitionDelay: '240ms' }}
              >
                <Link href="/book" className="btn-primary">
                  Book a Free Trial Lesson
                </Link>
                <a href="tel:+12086206175" className="btn-ghost">
                  Or call · 208.620.6175
                </a>
              </div>
            </div>

            {/* Right — historical hero image, asymmetric overlap */}
            <div className="lg:col-span-5 relative">
              <div className="reveal relative aspect-[4/5] lg:aspect-[4/5] overflow-hidden">
                <Image
                  src="/images/new-christy-minstrels-stage.png"
                  alt="The New Christy Minstrels onstage, with David Moyer (second from left) as Music Director, c. 1980"
                  fill
                  className="object-cover animate-slow-pan"
                  priority
                  sizes="(min-width: 1024px) 40vw, 100vw"
                />
                {/* Caption overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-ink/85 via-ink/40 to-transparent">
                  <div className="font-ui text-[10px] uppercase tracking-[0.22em] text-brass mb-1">
                    Archive · c. 1980
                  </div>
                  <div className="font-display italic text-ivory text-base lg:text-lg leading-snug">
                    David Moyer (second from left), Music Director of The New Christy Minstrels.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========= TRUST STRIP ========= */}
      <section className="bg-ink text-ivory border-y border-brass/30">
        <div className="max-w-wide mx-auto px-6 lg:px-10 py-8 lg:py-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {[
              ['50+', 'Years private teaching'],
              ['1,000+', 'Performances by your teachers'],
              ['3–4', 'Student recitals every year'],
              ['All ages', 'From age 2 to 92'],
            ].map(([stat, label]) => (
              <div key={label} className="flex flex-col">
                <div className="font-display text-4xl lg:text-5xl font-medium text-brass leading-none mb-2">
                  {stat}
                </div>
                <div className="font-ui text-[11px] uppercase tracking-[0.18em] text-ivory/70">
                  {label}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 pt-8 border-t border-ivory/15 text-center">
            <p className="font-ui text-[11px] uppercase tracking-[0.22em] text-ivory/60">
              The New Christy Minstrels · Fred Waring&apos;s Pennsylvanians · B.A. Piano Performance
              · Opening for Bob Hope, The Osmonds &amp; The Kingston Trio
            </p>
          </div>
        </div>
      </section>

      {/* ========= LESSONS ========= */}
      <section className="bg-ivory py-24 lg:py-32 grain-overlay">
        <div className="max-w-wide mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-12 gap-10 mb-16 lg:mb-20 items-end">
            <div className="lg:col-span-7">
              <div className="reveal divider-brass mb-6">What we teach</div>
              <h2 className="reveal font-display text-display-lg font-medium leading-[1.05]">
                Three disciplines. <br />
                <span className="italic text-brass">One studio.</span>
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="reveal font-body text-lg text-ink/70 leading-relaxed">
                Whether you&apos;ve never sung outside the shower, you&apos;re returning to piano
                after a thirty-year break, or you&apos;ve got an audition next Thursday — there is
                a lesson here for you.
              </p>
            </div>
          </div>

          {/* Lesson cards */}
          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {[
              {
                num: '01',
                title: 'Voice',
                tag: 'Belle Canto · Pop · Theater',
                copy: 'Singing and spoken word for every level. We teach Belle Canto — the technique that protects your voice and lets you perform for decades, not years.',
                img: '/images/fred-waring-choir-large.png',
                imgAlt: "Fred Waring's Pennsylvanians choir, c. 1974",
                href: '/lessons/voice',
              },
              {
                num: '02',
                title: 'Instruments',
                tag: '12 instruments · All levels',
                copy: 'Piano, guitar, flute, and bass through advanced. Mandolin, trumpet, saxophone, clarinet, ukulele, and more from beginner through intermediate. Theory included.',
                img: '/images/dave-teaching-kids.png',
                imgAlt: 'Dave teaching keyboard to a group of children',
                href: '/lessons/instruments',
              },
              {
                num: '03',
                title: 'Acting',
                tag: 'Stage · Screen · Audition',
                copy: 'Speech, presence, audition technique, and on-camera performance — taught by an instructor with credits in theater, television, radio, and film.',
                img: '/images/disney-concert-hall.png',
                imgAlt: 'Walt Disney Concert Hall, Los Angeles',
                href: '/lessons/acting',
              },
            ].map((card, idx) => (
              <Link
                key={card.title}
                href={card.href}
                className="reveal group relative bg-ink text-ivory overflow-hidden flex flex-col"
                style={{ transitionDelay: `${idx * 80}ms` }}
              >
                <div className="relative aspect-[5/4] overflow-hidden">
                  <Image
                    src={card.img}
                    alt={card.imgAlt}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(min-width: 768px) 33vw, 100vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" />
                  <div className="absolute top-6 left-6 font-display text-5xl font-medium text-brass/80">
                    {card.num}
                  </div>
                </div>
                <div className="p-7 lg:p-8 flex-1 flex flex-col">
                  <div className="font-ui text-[10px] uppercase tracking-[0.22em] text-brass mb-3">
                    {card.tag}
                  </div>
                  <h3 className="font-display text-3xl lg:text-4xl font-medium mb-4">
                    {card.title}
                  </h3>
                  <p className="font-body text-ivory/75 leading-relaxed mb-6 flex-1">{card.copy}</p>
                  <div className="font-ui text-[12px] uppercase tracking-[0.18em] text-brass group-hover:text-ivory transition-colors flex items-center gap-2">
                    Explore lessons
                    <span className="transition-transform group-hover:translate-x-1">→</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ========= WHY US — editorial split rows ========= */}
      <section className="bg-ink text-ivory py-24 lg:py-32 grain-overlay">
        <div className="max-w-wide mx-auto px-6 lg:px-10">
          <div className="reveal max-w-3xl mb-20">
            <div className="divider-brass mb-6 text-brass">Why Families Choose AMA</div>
            <h2 className="font-display text-display-lg font-medium leading-[1.05]">
              Real performers.{' '}
              <span className="italic text-brass">Patient teachers.</span> One student at a time.
            </h2>
          </div>

          <div className="space-y-20 lg:space-y-32">
            {/* Row 1 — image left */}
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
              <div className="reveal lg:col-span-5 relative aspect-[4/5] lg:aspect-[3/4]">
                <Image
                  src="/images/new-christy-puyallup-1980.png"
                  alt="David Moyer being interviewed during a New Christy Minstrels appearance, Puyallup 1980"
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 40vw, 100vw"
                />
                <div className="absolute -bottom-3 -right-3 bg-brass text-ink px-4 py-2 font-ui text-[10px] uppercase tracking-[0.22em] font-bold">
                  Puyallup · 1980
                </div>
              </div>
              <div className="reveal lg:col-span-7">
                <div className="font-ui text-[11px] uppercase tracking-[0.22em] text-brass mb-4">
                  01 · Heritage
                </div>
                <h3 className="font-display text-display-md font-medium mb-6 leading-[1.05]">
                  Taught by people who&apos;ve actually done it.
                </h3>
                <p className="font-body text-lg text-ivory/80 leading-relaxed">
                  Dave Moyer led <em className="text-brass not-italic">The New Christy Minstrels</em>{' '}
                  and toured as a soloist with{' '}
                  <em className="text-brass not-italic">Fred Waring&apos;s Pennsylvanians</em> —
                  sharing stages with Bob Hope, the Osmonds, the Kingston Trio, and the Lettermen.
                  Cathi Mangione-Moyer studied under a Juilliard-trained pianist, earned her B.A.
                  in Piano Performance, and has been teaching since she was sixteen. Your lesson is
                  shaped by what they&apos;ve learned on real stages — not just in classrooms.
                </p>
              </div>
            </div>

            {/* Row 2 — image right */}
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
              <div className="reveal lg:col-span-7 lg:order-1 order-2">
                <div className="font-ui text-[11px] uppercase tracking-[0.22em] text-brass mb-4">
                  02 · Method
                </div>
                <h3 className="font-display text-display-md font-medium mb-6 leading-[1.05]">
                  A lesson built around you — not a script.
                </h3>
                <p className="font-body text-lg text-ivory/80 leading-relaxed">
                  We don&apos;t run students through a one-size-fits-all method book. Every lesson
                  is private. Every plan is custom. Every student moves at the pace that keeps
                  them progressing without burning out — and every student leaves understanding
                  the music, not just repeating it.
                </p>
              </div>
              <div className="reveal lg:col-span-5 lg:order-2 order-1 relative aspect-[4/5] lg:aspect-[3/4]">
                <Image
                  src="/images/dave-teaching-kids.png"
                  alt="Dave Moyer teaching young students at the keyboard"
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 40vw, 100vw"
                />
                <div className="absolute -bottom-3 -left-3 bg-brass text-ink px-4 py-2 font-ui text-[10px] uppercase tracking-[0.22em] font-bold">
                  Private · Custom
                </div>
              </div>
            </div>

            {/* Row 3 — image left */}
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
              <div className="reveal lg:col-span-5 relative aspect-[4/5] lg:aspect-[3/4]">
                <Image
                  src="/images/fred-waring-choir-large.png"
                  alt="Fred Waring's Pennsylvanians choir performing, mid-1970s"
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 40vw, 100vw"
                />
                <div className="absolute -bottom-3 -right-3 bg-brass text-ink px-4 py-2 font-ui text-[10px] uppercase tracking-[0.22em] font-bold">
                  Recital · Annually
                </div>
              </div>
              <div className="reveal lg:col-span-7">
                <div className="font-ui text-[11px] uppercase tracking-[0.22em] text-brass mb-4">
                  03 · Performance
                </div>
                <h3 className="font-display text-display-md font-medium mb-6 leading-[1.05]">
                  A real reason to practice.
                </h3>
                <p className="font-body text-lg text-ivory/80 leading-relaxed">
                  Three to four full recitals a year give our students a stage, an audience, and a
                  deadline that motivates the hours in between. It is the difference between
                  learning music and{' '}
                  <em className="text-brass not-italic">becoming a musician.</em>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========= SAVE YOUR VOICE — feature banner ========= */}
      <section className="bg-ivory py-24 lg:py-32">
        <div className="max-w-wide mx-auto px-6 lg:px-10">
          <div className="reveal relative overflow-hidden">
            <div className="grid lg:grid-cols-12">
              <div className="lg:col-span-6 relative aspect-[4/3] lg:aspect-auto lg:min-h-[520px]">
                <Image
                  src="/images/save-your-voice-large.png"
                  alt="Save Your Voice — a vocal course in the Belle Canto tradition"
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 50vw, 100vw"
                />
              </div>
              <div className="lg:col-span-6 bg-wine text-ivory p-10 lg:p-16 flex flex-col justify-center">
                <div className="divider-brass mb-6 text-brass">Digital Course · Self-Paced</div>
                <h2 className="font-display text-display-lg font-medium leading-[1] mb-6">
                  Don&apos;t ruin your voice.
                </h2>
                <p className="font-body text-lg text-ivory/85 leading-relaxed mb-8">
                  Most singers learn habits in their first few years that quietly damage their
                  instrument for life. <em className="text-brass not-italic">Save Your Voice</em>{' '}
                  teaches the pure Belle Canto method — the technique opera singers and professional
                  vocalists use to perform for forty or fifty years without losing range or tone.
                </p>
                <Link
                  href="/save-your-voice"
                  className="btn-primary bg-brass border-brass !text-ink hover:bg-ivory hover:border-ivory self-start"
                >
                  Learn About the Course
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========= TESTIMONIALS ========= */}
      <section className="bg-ivory pt-0 pb-24 lg:pb-32 grain-overlay">
        <div className="max-w-wide mx-auto px-6 lg:px-10">
          <div className="reveal max-w-3xl mb-16">
            <div className="divider-brass mb-6">From Our Students</div>
            <h2 className="font-display text-display-lg font-medium leading-[1.05]">
              In their own words.
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {[
              {
                quote:
                  'After one year of lessons with Cathi, our son Esteban performed his first full piano recital. We did not believe it was possible.',
                name: 'The Mejia Family',
                detail: 'Piano · San Diego',
              },
              {
                quote:
                  'I came in convinced I could not sing. Dave taught me Belle Canto and I performed in front of two hundred people six months later.',
                name: 'Add a Student Name',
                detail: 'Voice · [Placeholder]',
              },
              {
                quote:
                  'My daughter looks forward to every lesson. She is learning music — but she is also learning what it means to work at something she loves.',
                name: 'Add a Parent Name',
                detail: 'Voice · [Placeholder]',
              },
            ].map((t, i) => (
              <figure
                key={i}
                className="reveal bg-ink/3 border border-ink/10 p-8 lg:p-10 flex flex-col"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className="font-display text-5xl text-brass leading-none mb-4">&ldquo;</div>
                <blockquote className="font-display italic text-xl lg:text-2xl leading-snug text-ink mb-8 flex-1">
                  {t.quote}
                </blockquote>
                <figcaption>
                  <div className="font-ui uppercase tracking-[0.16em] text-[11px] font-bold text-ink">
                    {t.name}
                  </div>
                  <div className="font-ui text-[11px] uppercase tracking-[0.18em] text-ink/55 mt-1">
                    {t.detail}
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ========= MEET THE TEACHERS ========= */}
      <section className="bg-ivory py-24 lg:py-32">
        <div className="max-w-wide mx-auto px-6 lg:px-10">
          <div className="reveal max-w-3xl mb-16">
            <div className="divider-brass mb-6">Your Teachers</div>
            <h2 className="font-display text-display-lg font-medium leading-[1.05]">
              Meet Dave &amp; Cathi.
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-10 lg:gap-16">
            {/* Dave */}
            <article className="reveal group">
              <div className="relative aspect-[4/5] mb-6 overflow-hidden">
                <Image
                  src="/images/dave-portrait.png"
                  alt="Portrait of David Moyer"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(min-width: 768px) 50vw, 100vw"
                />
              </div>
              <div className="font-ui text-[10px] uppercase tracking-[0.22em] text-brass mb-2">
                Co-Director · Voice &amp; Multi-Instrumental
              </div>
              <h3 className="font-display text-3xl lg:text-4xl font-medium mb-4">David Moyer</h3>
              <p className="font-body text-ink/75 leading-relaxed mb-6">
                Career performer, 50+ years teaching. Former Music Director of The New Christy
                Minstrels and soloist with Fred Waring&apos;s Pennsylvanians. Teaches voice, guitar,
                piano, flute, bass, brass, and acting.
              </p>
              <Link href="/about#dave" className="btn-ghost">
                Read Dave&apos;s Story →
              </Link>
            </article>

            {/* Cathi */}
            <article className="reveal group" style={{ transitionDelay: '120ms' }}>
              <div className="relative aspect-[4/5] mb-6 overflow-hidden">
                <Image
                  src="/images/cathi-portrait.png"
                  alt="Portrait of Cathi Mangione-Moyer"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(min-width: 768px) 50vw, 100vw"
                />
              </div>
              <div className="font-ui text-[10px] uppercase tracking-[0.22em] text-brass mb-2">
                Co-Director · Piano &amp; Voice
              </div>
              <h3 className="font-display text-3xl lg:text-4xl font-medium mb-4">
                Cathi Mangione-Moyer
              </h3>
              <p className="font-body text-ink/75 leading-relaxed mb-6">
                Classically trained pianist with a B.A. in Piano Performance. Began at age two and a
                half, teaching since sixteen. Scholarship recipient at Fort George Wright College of
                Fine Arts.
              </p>
              <Link href="/about#cathi" className="btn-ghost">
                Read Cathi&apos;s Story →
              </Link>
            </article>
          </div>
        </div>
      </section>

      {/* ========= FINAL CTA ========= */}
      <section className="relative bg-ink text-ivory overflow-hidden">
        <div className="absolute inset-0 opacity-25">
          <Image
            src="/images/new-christy-minstrels-stage.png"
            alt=""
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/60" />
        </div>
        <div className="relative max-w-wide mx-auto px-6 lg:px-10 py-24 lg:py-40">
          <div className="reveal max-w-3xl">
            <div className="divider-brass mb-6 text-brass">Begin</div>
            <h2 className="font-display text-display-xl font-medium leading-[0.95] mb-8">
              Try a lesson. <br />
              <span className="italic text-brass">See if we&apos;re the right fit.</span>
            </h2>
            <p className="font-body text-xl text-ivory/80 leading-relaxed mb-10 max-w-xl">
              Your first lesson is free, and there is no obligation to continue. We will talk about
              what you want to play or sing, listen to where you are now, and show you what is
              possible.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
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
        </div>
      </section>
    </>
  );
}
