import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Student & Studio Stories',
  description:
    'Recital highlights, alumni news, and the occasional dispatch from the road. From the American Music Academy studio.',
};

// Placeholder posts — replace with real CMS or MD content when ready
const stories = [
  {
    title: 'Mr. Doodles teaches at Pre School',
    date: 'January 13, 2024',
    excerpt: 'A visit to a local preschool — and what happens when very young children meet a very seasoned teacher.',
    image: '/images/dave-teaching-kids.png',
    href: '#',
  },
  {
    title: "Fred Waring's Pennsylvanians",
    date: 'January 9, 2024',
    excerpt: 'Looking back at the tour with Fred Waring — and the song that still plays at the Statue of Paul Revere.',
    image: '/images/fred-waring-choir-large.png',
    href: '#',
  },
  {
    title: 'Esteban Mejia, after one year of piano',
    date: 'December 2, 2023',
    excerpt: "Cathi's student Esteban gives his first recital — twelve months after his first lesson.",
    image: '/images/dave-teaching-kids.png',
    href: '#',
  },
  {
    title: 'The first group of Christys I was in',
    date: 'November 2023',
    excerpt: "Dave on the early years of The New Christy Minstrels — the lineup, the road, and what he learned.",
    image: '/images/new-christy-minstrels-stage.png',
    href: '#',
  },
  {
    title: 'Interview — The New Christy Minstrels',
    date: 'October 2023',
    excerpt: 'A 1980 radio interview with the band on a stop in Puyallup, Washington.',
    image: '/images/new-christy-puyallup-1980.png',
    href: '#',
  },
];

export default function StoriesPage() {
  return (
    <>
      <section className="bg-ivory grain-overlay py-16 lg:py-24">
        <div className="max-w-wide mx-auto px-6 lg:px-10">
          <div className="reveal divider-brass mb-8">Stories</div>
          <h1 className="reveal font-display text-display-xl font-medium leading-[0.95] max-w-4xl">
            Recital highlights, alumni news,{' '}
            <span className="italic text-brass">and dispatches from the road.</span>
          </h1>
        </div>
      </section>

      <section className="bg-ivory pb-24 lg:pb-32">
        <div className="max-w-wide mx-auto px-6 lg:px-10">
          {/* Featured */}
          {stories[0] && (
            <Link href={stories[0].href} className="reveal group block mb-20">
              <div className="grid lg:grid-cols-12 gap-8 lg:gap-16 items-center">
                <div className="lg:col-span-7 relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={stories[0].image}
                    alt={stories[0].title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(min-width: 1024px) 55vw, 100vw"
                  />
                </div>
                <div className="lg:col-span-5">
                  <div className="font-ui text-[11px] uppercase tracking-[0.22em] text-brass mb-4">
                    Featured · {stories[0].date}
                  </div>
                  <h2 className="font-display text-display-md font-medium leading-[1.05] mb-4 group-hover:text-brass transition-colors">
                    {stories[0].title}
                  </h2>
                  <p className="font-body text-lg text-ink/70 leading-relaxed mb-6">
                    {stories[0].excerpt}
                  </p>
                  <div className="font-ui text-[11px] uppercase tracking-[0.22em] font-bold border-b border-ink inline-block pb-1 group-hover:text-brass group-hover:border-brass transition-colors">
                    Read story →
                  </div>
                </div>
              </div>
            </Link>
          )}

          {/* Grid of remaining */}
          <div className="grid md:grid-cols-2 gap-10 lg:gap-16">
            {stories.slice(1).map((story, i) => (
              <Link
                href={story.href}
                key={i}
                className="reveal group block"
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                <div className="relative aspect-[4/3] overflow-hidden mb-6">
                  <Image
                    src={story.image}
                    alt={story.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(min-width: 768px) 45vw, 100vw"
                  />
                </div>
                <div className="font-ui text-[11px] uppercase tracking-[0.22em] text-brass mb-3">
                  {story.date}
                </div>
                <h3 className="font-display text-2xl lg:text-3xl font-medium leading-tight mb-3 group-hover:text-brass transition-colors">
                  {story.title}
                </h3>
                <p className="font-body text-ink/65 leading-relaxed">{story.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
