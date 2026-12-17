import Reveal from '../ui/Reveal';
import { ArrowRight } from '../ui/Icons';

/** Part 6 — the warm conversion moment closing both experiences. */
export default function DiscoverCta({ onBook, onProgrammes }) {
  return (
    <section className="dyp-close" aria-label="Begin a conversation">
      <div className="dyp-close__bg" aria-hidden="true">
        <img src="/images/nature/gratitude-meadow.webp" alt="" loading="lazy" />
        <div className="dyp-close__veil" />
      </div>
      <div className="container dyp-close__inner">
        <Reveal>
          <span className="eyebrow eyebrow--light">You Are Welcome Here</span>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="dyp-close__title">
            You Don’t Have to Navigate <em>Every Question</em> Alone.
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="dyp-close__lede">
            Understanding where you are is a meaningful beginning. If you’d like to explore
            your next steps, Shanthi invites you to connect through a complimentary clarity
            conversation.
          </p>
        </Reveal>
        <Reveal delay={0.3}>
          <div className="dyp-hero__cta">
            <button className="btn btn--light" type="button" onClick={onBook}>
              Book Your Free Clarity Call
              <span className="btn__arrow" aria-hidden="true"><ArrowRight size={15} /></span>
            </button>
            <button className="btn btn--ghost" type="button" onClick={onProgrammes}>
              Explore Shanthi’s Programmes
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
