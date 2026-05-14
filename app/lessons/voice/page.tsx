import type { Metadata } from 'next';
import LessonPage from '@/components/LessonPage';

export const metadata: Metadata = {
  title: 'Voice Lessons San Diego — Belle Canto, Pop, Theater & More',
  description:
    'Belle Canto vocal training in San Diego or online. Beginner through advanced singers. Protect your voice and build a sound that lasts decades.',
};

export default function VoicePage() {
  return (
    <LessonPage
      eyebrow="Lessons"
      title="Voice Lessons —"
      titleItalic="a voice that lasts a lifetime."
      subtitle="Whether you have never sung outside the shower or you have been performing for years, we will meet you where you are and build the voice you actually want."
      heroImage="/images/fred-waring-choir-large.png"
      heroImageAlt="Fred Waring's Pennsylvanians choir performing"
      bodyTitle="Belle Canto is the foundation. Everything else is built on top."
      bodyParagraphs={[
        'We teach the pure Belle Canto method — the same foundation used by opera singers, Broadway veterans, and the touring vocalists you have heard your whole life. It is the technique that keeps your voice strong, your range open, and your tone clear for forty, fifty, sixty years of singing.',
        'Dave is a voice major with a half-century of performance and teaching experience. Cathi minored in voice during her piano degree and serves as Dave&apos;s coach. Together they teach beginners through advanced students in person across San Diego County or online anywhere.',
        'Bring the music you love — pop, classical, musical theater, jazz, gospel, country. We teach the technique. You bring the songs.',
      ]}
      whatWeCover={[
        {
          title: 'Breath & Support',
          copy: 'The mechanics that make every other skill possible. Diaphragmatic engagement, sustained phrases, and the breath stamina to make it through the third verse.',
        },
        {
          title: 'Tone & Resonance',
          copy: 'Finding your true voice — not a copy of someone else&apos;s. Resonance placement, register transitions, and the warmth that makes a voice unmistakably yours.',
        },
        {
          title: 'Repertoire',
          copy: 'Pop, classical, musical theater, jazz, gospel, country — bring what you love. We will build a working catalog of songs that show off your strengths.',
        },
        {
          title: 'Performance',
          copy: 'Microphone technique, stage presence, and how to handle nerves on the night that counts. Performance is a skill. We teach it.',
        },
      ]}
      howItWorks={[
        {
          step: '01',
          title: 'Book a free trial.',
          copy: 'Thirty minutes. No obligation. No payment information needed.',
        },
        {
          step: '02',
          title: 'We build your plan.',
          copy: 'Based on your goals, your voice today, and how much time you have to practice each week.',
        },
        {
          step: '03',
          title: 'You start lessons.',
          copy: 'Weekly or twice weekly. In person, in-home, or online. Plus recitals three or four times a year.',
        },
      ]}
      pricing={[
        { duration: '30 Minutes', price: '$[XX]' },
        { duration: '45 Minutes', price: '$[XX]' },
        { duration: '60 Minutes', price: '$[XX]' },
      ]}
      finalTitle="Ready to hear what your voice"
      finalTitleItalic="can really do?"
    />
  );
}
