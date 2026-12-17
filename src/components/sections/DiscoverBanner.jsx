import Reveal from '../ui/Reveal';
import { ArrowRight } from '../ui/Icons';
import { navigate } from '../../lib/router';

/** Part 1 — homepage entry point to the Discover Your Path experience. */
export default function DiscoverBanner() {
  return (
    <section className="disc-banner" id="discover" aria-label="Discover Your Path">
      <div className="container">
        <Reveal variant="scale" duration={1.2} amount={0.3} className="disc-banner__panel">
          <div className="disc-banner__art" aria-hidden="true">
            <img src="/images/nature/gratitude-sunbeams.webp" alt="" loading="lazy" />
          </div>
          <div className="disc-banner__copy">
            <span className="eyebrow eyebrow--light">Discover Your Path</span>
            <h2 className="disc-banner__title">
              Not Sure Where Your <em>Journey Begins?</em>
            </h2>
            <p className="disc-banner__lede">
              Sometimes, understanding what you’re experiencing is the first step towards
              meaningful transformation.
            </p>
            <div className="disc-banner__cta">
              <button className="btn btn--light" type="button" onClick={() => navigate('/discover-your-path')}>
                Discover Your Path
                <span className="btn__arrow" aria-hidden="true"><ArrowRight size={15} /></span>
              </button>
              <button className="btn btn--ghost" type="button" onClick={() => navigate('/discover-your-path#faq')}>
                Have Questions? Explore FAQs
                <span className="btn__arrow" aria-hidden="true"><ArrowRight size={14} /></span>
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
