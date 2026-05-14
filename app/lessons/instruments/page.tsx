import type { Metadata } from 'next';
import LessonPage from '@/components/LessonPage';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'Piano, Guitar & Flute Lessons — San Diego County',
  description:
    'One-on-one instrument lessons in San Diego County. Piano, guitar, flute, bass, and 8 more — music reading and theory included in every lesson.',
};

const instruments = [
  { name: 'Piano', tier: 'specialty' },
  { name: 'Guitar', tier: 'specialty' },
  { name: 'Flute', tier: 'specialty' },
  { name: 'Bass', tier: 'specialty' },
  { name: 'Mandolin', tier: 'extended' },
  { name: 'Trumpet', tier: 'extended' },
  { name: 'Saxophone', tier: 'extended' },
  { name: 'Clarinet', tier: 'extended' },
  { name: 'Ukulele', tier: 'extended' },
  { name: 'Recorder', tier: 'extended' },
  { name: 'Music Theory', tier: 'extended' },
  { name: 'Composition', tier: 'extended' },
];

export default function InstrumentsPage() {
  return (
    <>
      <LessonPage
        eyebrow="Lessons"
        title="Instrument lessons —"
        titleItalic="from your first note to your first solo."
        subtitle="Twelve instruments. Twelve disciplines. One private student at a time. Music reading and theory included with every lesson, every level."
        heroImage="/images/dave-teaching-kids.png"
        heroImageAlt="Dave teaching keyboard to a group of children"
        bodyTitle="Repeating a song is not the same as understanding music."
        bodyParagraphs={[
          'We teach piano, guitar, flute, and bass at every level — beginner through advanced. On other instruments — mandolin, trumpet, saxophone, clarinet, ukulele, recorder — we take students from the very beginning through intermediate, then help you find the right specialist when it is time.',
          'Every lesson includes music reading. Every student learns enough theory to understand what they are playing and why. That is the difference between a student who can repeat a song and a musician who can pick up any piece and make sense of it.',
        ]}
        whatWeCover={[
          {
            title: 'Technique',
            copy: 'Hand position, posture, breath, embouchure — the physical fundamentals that make every other skill possible. Done right from the start.',
          },
          {
            title: 'Reading Music',
            copy: 'You will not graduate from American Music Academy unable to read a score. Sheet music is the universal language of musicians. We teach it.',
          },
          {
            title: 'Theory',
            copy: 'Why does that chord follow that chord? Why does this key feel different from that one? Theory makes sense of music — and makes you a better player.',
          },
          {
            title: 'Repertoire',
            copy: 'Classical, jazz, pop, folk, sacred — bring the music that pulls you in. We will build a working catalog you can actually perform.',
          },
        ]}
        finalTitle="Pick up an instrument."
        finalTitleItalic="We will do the rest."
      />

      {/* Instruments grid — inserted between body and the standard lesson template */}
      <section className="bg-ivory border-t border-ink/10 py-20 lg:py-28">
        <div className="max-w-wide mx-auto px-6 lg:px-10">
          <div className="reveal mb-12">
            <div className="divider-brass mb-6">What We Teach</div>
            <h2 className="font-display text-display-md font-medium leading-[1.05] max-w-3xl">
              Twelve instruments. Two specialists.{' '}
              <span className="italic text-brass">One student at a time.</span>
            </h2>
          </div>

          <div className="mb-10">
            <div className="font-ui text-[11px] uppercase tracking-[0.22em] text-brass mb-5">
              Beginner through advanced
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {instruments.filter(i => i.tier === 'specialty').map((inst, idx) => (
                <div
                  key={inst.name}
                  className="reveal border border-ink p-6 text-center bg-ink text-ivory hover:bg-brass hover:border-brass hover:text-ink transition-colors duration-300"
                  style={{ transitionDelay: `${idx * 50}ms` }}
                >
                  <div className="font-display text-2xl font-medium">{inst.name}</div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="font-ui text-[11px] uppercase tracking-[0.22em] text-brass mb-5">
              Beginner through intermediate
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {instruments.filter(i => i.tier === 'extended').map((inst, idx) => (
                <div
                  key={inst.name}
                  className="reveal border border-ink/30 p-6 text-center hover:border-brass hover:bg-brass/5 transition-colors duration-300"
                  style={{ transitionDelay: `${idx * 50}ms` }}
                >
                  <div className="font-display text-xl font-medium text-ink">{inst.name}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
