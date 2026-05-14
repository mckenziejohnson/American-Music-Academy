import type { Metadata } from 'next';
import LessonPage from '@/components/LessonPage';

export const metadata: Metadata = {
  title: 'Acting Lessons San Diego — Stage, Screen & Auditions',
  description:
    'Private acting instruction in San Diego. Speech, audition technique, on-camera and stage performance. Taught by a working performer.',
};

export default function ActingPage() {
  return (
    <LessonPage
      eyebrow="Lessons"
      title="Acting lessons —"
      titleItalic="walk in nervous. Walk out cast."
      subtitle="Speech, presence, and the technical skills that turn a nervous reader into a working performer."
      heroImage="/images/disney-concert-hall.png"
      heroImageAlt="Walt Disney Concert Hall, Los Angeles"
      bodyTitle="Taught by someone who has been on the other side of the audition."
      bodyParagraphs={[
        'Dave Moyer minored in acting and has performed across theater, television, radio, online productions, and film — including a role in <em>Why Should I Lie</em> opposite Treat Williams. He has spent decades watching what works on stage and what falls flat, and he teaches the technical craft that lets you control the difference.',
        'Whether you are preparing for your first school play, sharpening your audition tape, or finally chasing the career you put off, lessons are private and built around the role you are working on right now.',
      ]}
      whatWeCover={[
        {
          title: 'Speech & Diction',
          copy: 'Projection, articulation, and the vocal habits that read clearly to the back row or the camera. The voice you walk in with is rarely the voice that books.',
        },
        {
          title: 'Visual Presentation',
          copy: 'Posture, gesture, and stage movement that supports the line instead of fighting it. What your body says before your mouth opens.',
        },
        {
          title: 'Audition Technique',
          copy: 'Cold reads, prepared monologues, callbacks, self-tapes — how to be the one they remember. The craft of the audition is different from the craft of performance.',
        },
        {
          title: 'Performance',
          copy: 'Building a character, holding a scene, and recovering when something goes wrong. The skills that separate working actors from talented amateurs.',
        },
      ]}
      finalTitle="Walk in nervous."
      finalTitleItalic="Walk out cast."
    />
  );
}
