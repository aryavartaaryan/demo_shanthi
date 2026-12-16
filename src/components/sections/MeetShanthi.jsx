import { brand } from '../../data/content';
import Reveal from '../ui/Reveal';
import ParallaxImg from '../ui/ParallaxImg';
import WordsReveal from '../ui/WordsReveal';
import { ArrowRight, Check } from '../ui/Icons';

export default function MeetShanthi({ onOpenStory, onBook }) {
  return (
    <section id="about" className="meet section" aria-label="Meet Shanthi">
      <div className="meet__glow" aria-hidden="true" />
      <div className="container">
        <div className="meet__grid">
          {/* Visual composition */}
          <div className="meet__visual">
            <div className="meet__collage">
              <Reveal variant="clip" duration={1.2} className="meet__main">
                <ParallaxImg
                  src="/images/photos/shanthi-studio.webp"
                  alt="Shanthi Akula in a navy blazer, smiling warmly in her studio"
                  strength={2.2}
                  position="50% 14%"
                />
              </Reveal>
              <Reveal variant="scale" duration={1} delay={0.25} className="meet__note">
                <ParallaxImg
                  src="/images/photos/shanthi-mountains.webp"
                  alt="Shanthi Akula outdoors in the hills, wearing sunglasses and smiling"
                  strength={2}
                  position="50% 30%"
                />
              </Reveal>
            </div>
            <Reveal delay={0.4} className="meet__badge">
              <Check size={18} />
              <span>
                <strong>From Breakdown to Breakthrough</strong>
                <span>Her own story, now her life's work</span>
              </span>
            </Reveal>
          </div>

          {/* Copy */}
          <div className="meet__content">
            <Reveal>
              <span className="eyebrow">Meet Shanthi</span>
            </Reveal>
            <WordsReveal
              as="h2"
              className="display-2"
              text="A joyful being. A seeker of truth. A *companion* on the way back."
              delay={0.08}
              stagger={0.045}
            />
            <div className="meet__intro">
              <Reveal delay={0.14}>
                <p className="lede">
                  Shanthi Akula is a globally accredited therapist, hypnotherapist, past life
                  regression therapist, life mastery coach and narcissistic abuse recovery
                  expert. Her approach is warm, honest and deeply personal — shaped by her own
                  journey from a career in IT to the work she was always meant to do.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <p className="lede">
                  She believes healing is not about erasing pain — it is about transforming it
                  into strength, purpose and a deeper, kinder relationship with yourself.
                </p>
              </Reveal>
            </div>

            <ul className="meet__roles" aria-label="Shanthi's professional roles">
              {brand.credentials.map((role, i) => (
                <Reveal as="li" key={role} className="meet__role" delay={0.08 * i} y={16}>
                  <i aria-hidden="true" />
                  {role}
                </Reveal>
              ))}
            </ul>

            <Reveal delay={0.15} className="meet__quote">
              <p>
                “I can't make your problems disappear — but I can walk with you as you create
                the life you desire, from the most authentic and honest parts of you.”
              </p>
              <cite>— Shanthi Akula</cite>
            </Reveal>

            <Reveal delay={0.2} className="meet__actions">
              <button className="link-line" onClick={onOpenStory} type="button">
                Read Her Full Story
                <span className="link-line__arrow" aria-hidden="true">
                  <ArrowRight size={14} />
                </span>
              </button>
              <button className="btn btn--outline btn--sm" onClick={onBook} type="button">
                Talk to Shanthi
              </button>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
