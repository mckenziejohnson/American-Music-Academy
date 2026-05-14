import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'About Dave & Cathi Moyer — American Music Academy',
  description:
    'Two career musicians, one San Diego studio. The New Christy Minstrels, Fred Waring\'s Pennsylvanians, classically trained piano — all in one teaching team.',
};

const daveCareer = [
  {
    year: '1980–1983',
    title: 'Music Director, The New Christy Minstrels',
    detail:
      'Leader and Music Director, opening for Bob Hope, the Osmonds, Phyllis Diller, the Kingston Trio, the Lettermen, the Ink Spots, and the Platters.',
  },
  {
    year: '1974–1975',
    title: "Soloist, Fred Waring's Pennsylvanians",
    detail:
      'Vocal soloist and instrumentalist (guitar, bass, flute). Solo on "For It Was Mary" recorded on the Song of America album that plays at the Statue of Paul Revere.',
  },
  {
    year: '1976–1978',
    title: 'National School Assemblies',
    detail:
      'Performed over 1,000 K-12 programs across the United States. Named #1 act out of 65 nationally in 1977.',
  },
  {
    year: '1974',
    title: "Expo '74, Spokane",
    detail:
      'Directed, arranged, and wrote the parts for the Campfire Girls of America Choir and Orchestra — performed for President and Mrs. Reagan.',
  },
  {
    year: '1984–Present',
    title: 'Recording & Touring',
    detail:
      'Holiday concerts with Cathi. Studio albums including The Second Edition, Sentimental Journey, and Proud to Be an American.',
  },
];

const cathiCareer = [
  {
    year: 'Age 2.5',
    title: 'First time at the piano',
    detail: 'Began playing after listening to her mother. Early lessons with Lois Hammerstrom.',
  },
  {
    year: '1964',
    title: 'Studies with Sigrid Grinius',
    detail: 'Trained under a graduate of Tanglewood and Juilliard. Won the Zonta Club Award for the State of Washington in 1968.',
  },
  {
    year: '1968',
    title: 'Full scholarship — Fort George Wright College of Fine Arts',
    detail: 'Continued under Grinius and voice teacher Sister Marietta Coyle. Five years of college music study.',
  },
  {
    year: 'B.A.',
    title: 'Piano Performance',
    detail: 'Eastern Washington State. Repertoire: Bach, Mozart, Beethoven, Debussy, Chopin, Liszt, Prokofiev.',
  },
  {
    year: 'Age 16',
    title: 'First students',
    detail: 'Began teaching piano in high school. Has not stopped since.',
  },
  {
    year: '2008',
    title: 'San Diego',
    detail: 'Moved the studio with Dave from Coeur d\'Alene, Idaho to San Diego. Continues teaching piano and voice today.',
  },
];

export default function AboutPage() {
  return (
    <>
      {/* HERO */}
      <section className="bg-ivory grain-overlay py-16 lg:py-24">
        <div className="max-w-wide mx-auto px-6 lg:px-10">
          <div className="reveal divider-brass mb-8">About</div>
          <h1 className="reveal font-display text-display-xl font-medium leading-[0.95] max-w-5xl">
            Two careers in music.{' '}
            <span className="italic text-brass">One studio.</span> Yours.
          </h1>
          <p
            className="reveal font-body text-lg lg:text-xl text-ink/70 mt-8 max-w-2xl leading-relaxed"
            style={{ transitionDelay: '120ms' }}
          >
            Dave and Cathi Moyer have spent their lives on stages, in studios, and at pianos. Now
            they spend most of it teaching.
          </p>
        </div>
      </section>

      {/* DUAL PORTRAIT */}
      <section className="bg-ivory pb-20 lg:pb-28">
        <div className="max-w-wide mx-auto px-6 lg:px-10">
          <div className="reveal relative aspect-[16/9] lg:aspect-[21/9] overflow-hidden">
            <Image
              src="/images/dave-cathi-together.png"
              alt="Dave and Cathi Moyer together"
              fill
              className="object-cover"
              sizes="100vw"
              priority
            />
            <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-10 bg-gradient-to-t from-ink/80 to-transparent">
              <div className="font-display italic text-ivory text-lg lg:text-2xl max-w-2xl">
                &ldquo;After fifty years of teaching, we still describe it as the part of the job we
                love most.&rdquo;
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DAVE */}
      <section id="dave" className="bg-ink text-ivory py-24 lg:py-32 grain-overlay">
        <div className="max-w-wide mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 mb-16 lg:mb-20">
            <div className="reveal lg:col-span-5">
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src="/images/dave-portrait.png"
                  alt="Portrait of David Moyer"
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 40vw, 100vw"
                />
              </div>
            </div>
            <div className="lg:col-span-7">
              <div className="reveal font-ui text-[11px] uppercase tracking-[0.22em] text-brass mb-4">
                Co-Director · Voice &amp; Multi-Instrumental Instruction
              </div>
              <h2 className="reveal font-display text-display-lg font-medium leading-[1.05] mb-8">
                David Moyer
              </h2>
              <div className="space-y-6">
                <p className="reveal font-body text-lg leading-relaxed text-ivory/85 drop-cap">
                  Dave has been teaching privately for more than fifty years and performing for
                  longer than that. He is the kind of musician most students only meet through
                  liner notes.
                </p>
                <p className="reveal font-body text-lg leading-relaxed text-ivory/85" style={{ transitionDelay: '60ms' }}>
                  His teaching career runs in parallel: Director of Operations at American Music
                  Academy, Show Choir and Show Band instructor in North San Diego County since
                  2016, and Kids College instructor since 2013. He teaches voice, guitar, piano,
                  flute, mandolin, bass, trumpet, saxophone, clarinet, music theory, and acting.
                </p>
              </div>
            </div>
          </div>

          {/* Performance timeline */}
          <div className="reveal divider-brass mb-8 text-brass">Performance Career</div>
          <div className="space-y-0 max-w-4xl">
            {daveCareer.map((item, i) => (
              <div
                key={i}
                className="reveal grid grid-cols-12 gap-4 lg:gap-8 py-6 border-t border-ivory/15"
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                <div className="col-span-12 md:col-span-3 font-display text-2xl text-brass font-medium">
                  {item.year}
                </div>
                <div className="col-span-12 md:col-span-9">
                  <div className="font-display text-xl font-medium mb-2">{item.title}</div>
                  <p className="font-body text-ivory/70 leading-relaxed">{item.detail}</p>
                </div>
              </div>
            ))}
            <div className="reveal py-6 border-t border-ivory/15 grid grid-cols-12 gap-4 lg:gap-8">
              <div className="col-span-12 md:col-span-3 font-display text-2xl text-brass font-medium">
                Film
              </div>
              <div className="col-span-12 md:col-span-9">
                <div className="font-display text-xl font-medium mb-2">Why Should I Lie</div>
                <p className="font-body text-ivory/70 leading-relaxed">
                  Featured role, starring Treat Williams.
                </p>
              </div>
            </div>
          </div>

          {/* Recordings */}
          <div className="reveal mt-16">
            <div className="divider-brass mb-6 text-brass">Selected Recordings</div>
            <div className="grid sm:grid-cols-2 gap-x-12 gap-y-3 font-body text-ivory/80">
              <div>· <em>David Moyer Sings Christmas</em> (1970)</div>
              <div>· <em>The Ballad of Mt. St. Helens</em> (1980)</div>
              <div>· <em>The Second Edition</em> (1983)</div>
              <div>· <em>Sentimental Journey</em> with Cathi (1994)</div>
              <div>· <em>Proud to Be an American</em> with Cathi (2003)</div>
            </div>
          </div>
        </div>
      </section>

      {/* CATHI */}
      <section id="cathi" className="bg-ivory py-24 lg:py-32 grain-overlay">
        <div className="max-w-wide mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 mb-16 lg:mb-20">
            <div className="lg:col-span-7 lg:order-1 order-2">
              <div className="reveal font-ui text-[11px] uppercase tracking-[0.22em] text-brass mb-4">
                Co-Director · Piano &amp; Voice
              </div>
              <h2 className="reveal font-display text-display-lg font-medium leading-[1.05] mb-8">
                Cathi Mangione-Moyer
              </h2>
              <div className="space-y-6">
                <p className="reveal font-body text-lg leading-relaxed text-ink/80 drop-cap">
                  Cathi sat down at a piano at two and a half years old, after listening to her
                  mother play, and never really stood up. She has been teaching since she was
                  sixteen.
                </p>
                <p className="reveal font-body text-lg leading-relaxed text-ink/80" style={{ transitionDelay: '60ms' }}>
                  After early lessons with Lois Hammerstrom, Cathi studied with{' '}
                  <em>Sigrid Grinius</em> — a graduate of Tanglewood and Juilliard — and within
                  two years was winning classes at the Greater Spokane Music Festival.
                </p>
                <p className="reveal font-body text-lg leading-relaxed text-ink/80" style={{ transitionDelay: '120ms' }}>
                  Cathi coaches Dave&apos;s voice work and runs the piano studio. She and Dave hold
                  three to four student recitals every year — and, after fifty years of teaching
                  between them, still describe it as the part of the job they love most.
                </p>
              </div>
            </div>
            <div className="reveal lg:col-span-5 lg:order-2 order-1">
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src="/images/cathi-portrait.png"
                  alt="Portrait of Cathi Mangione-Moyer"
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 40vw, 100vw"
                />
              </div>
            </div>
          </div>

          {/* Cathi timeline */}
          <div className="reveal divider-brass mb-8">Career Path</div>
          <div className="space-y-0 max-w-4xl">
            {cathiCareer.map((item, i) => (
              <div
                key={i}
                className="reveal grid grid-cols-12 gap-4 lg:gap-8 py-6 border-t border-ink/15"
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                <div className="col-span-12 md:col-span-3 font-display text-2xl text-brass font-medium">
                  {item.year}
                </div>
                <div className="col-span-12 md:col-span-9">
                  <div className="font-display text-xl font-medium mb-2 text-ink">{item.title}</div>
                  <p className="font-body text-ink/70 leading-relaxed">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-wine text-ivory py-24 lg:py-32 text-center">
        <div className="max-w-wide mx-auto px-6 lg:px-10">
          <h2 className="reveal font-display text-display-xl font-medium leading-[0.95] mb-10 max-w-3xl mx-auto">
            Come work with us.
          </h2>
          <div className="reveal flex flex-col sm:flex-row gap-4 justify-center" style={{ transitionDelay: '120ms' }}>
            <Link
              href="/book"
              className="btn-primary bg-brass border-brass !text-ink hover:bg-ivory hover:border-ivory"
            >
              Book a Free Trial Lesson
            </Link>
            <a
              href="tel:+12086206175"
              className="btn-secondary !border-ivory !text-ivory hover:!bg-ivory hover:!text-wine"
            >
              Call · 208.620.6175
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
