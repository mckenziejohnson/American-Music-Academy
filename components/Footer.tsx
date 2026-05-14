import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="bg-ink text-ivory mt-32">
      <div className="max-w-wide mx-auto px-6 lg:px-10 pt-20 pb-10">
        {/* Top — large mark + tagline */}
        <div className="grid lg:grid-cols-12 gap-12 mb-16 pb-16 border-b border-ivory/15">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-4 mb-6">
              <Image
                src="/images/logo.png"
                alt=""
                width={56}
                height={56}
                className="w-14 h-14 object-contain bg-ivory/95 p-1.5 rounded-sm"
              />
              <div>
                <div className="font-display text-xl font-semibold">American Music Academy</div>
                <div className="font-ui text-[10px] uppercase tracking-[0.22em] text-brass mt-1">
                  Voice · Instrument · Acting
                </div>
              </div>
            </div>
            <p className="font-display text-2xl lg:text-3xl leading-snug text-ivory/90 max-w-md">
              A family-run studio with{' '}
              <span className="italic text-brass">fifty years</span> on stages, in studios, and at
              pianos.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8 lg:gap-6 font-ui text-sm">
            <div>
              <div className="text-brass uppercase tracking-[0.18em] text-[11px] font-bold mb-4">
                Lessons
              </div>
              <ul className="space-y-2.5 text-ivory/75">
                <li><Link href="/lessons/voice" className="hover:text-brass">Voice</Link></li>
                <li><Link href="/lessons/instruments" className="hover:text-brass">Instruments</Link></li>
                <li><Link href="/lessons/acting" className="hover:text-brass">Acting</Link></li>
                <li><Link href="/save-your-voice" className="hover:text-brass">Save Your Voice</Link></li>
              </ul>
            </div>
            <div>
              <div className="text-brass uppercase tracking-[0.18em] text-[11px] font-bold mb-4">
                Studio
              </div>
              <ul className="space-y-2.5 text-ivory/75">
                <li><Link href="/about" className="hover:text-brass">About Dave &amp; Cathi</Link></li>
                <li><Link href="/stories" className="hover:text-brass">Stories</Link></li>
                <li><Link href="/book" className="hover:text-brass">Book a Lesson</Link></li>
              </ul>
            </div>
            <div>
              <div className="text-brass uppercase tracking-[0.18em] text-[11px] font-bold mb-4">
                Contact
              </div>
              <ul className="space-y-2.5 text-ivory/75">
                <li>
                  <a href="tel:+12086206175" className="hover:text-brass">
                    208 · 620 · 6175
                  </a>
                </li>
                <li>
                  <a href="mailto:hello@americanmusicacademy.com" className="hover:text-brass">
                    hello@americanmusicacademy.com
                  </a>
                </li>
                <li className="text-ivory/55 text-xs leading-relaxed pt-2">
                  Serving San Diego County
                  <br />
                  In-person &amp; online worldwide
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom strip */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-ui text-[11px] uppercase tracking-[0.18em] text-ivory/50">
          <div>© {new Date().getFullYear()} American Music Academy. All rights reserved.</div>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-brass">Privacy</Link>
            <Link href="/book" className="hover:text-brass">Book a Lesson</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
