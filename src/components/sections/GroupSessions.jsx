import { groupExperiences } from '../../data/content';
import Reveal from '../ui/Reveal';
import WordsReveal from '../ui/WordsReveal';
import ParallaxImg from '../ui/ParallaxImg';
import { ArrowRight } from '../ui/Icons';

/**
 * GroupSessions — Workshops · Groups · Community.
 * A quiet editorial band between Testimonials and the clarity-call close:
 * the shared-space invitation on the left, the four group themes as an
 * indexed list, and a brochure-cut photo card on the right. The deeper
 * circle copy lives in GroupSessionsModal (opened from the CTA).
 */
export default function GroupSessions({ onExplore, onBook }) {
  return (
    <section id="groups" className="groups section" aria-label="Group sessions and workshops">
      <div className="container">
        <div className="groups__head">
          <div>
            <Reveal>
              <span className="eyebrow">{groupExperiences.eyebrow}</span>
            </Reveal>
            <WordsReveal
              as="h2"
              className="display-2"
              text={groupExperiences.title}
              delay={0.08}
              stagger={0.045}
            />
          </div>
          <div className="groups__aside">
            <Reveal delay={0.14}>
              <p className="lede">{groupExperiences.lede}</p>
            </Reveal>
            <Reveal delay={0.22}>
              <p className="groups__note-line">{groupExperiences.note}</p>
            </Reveal>
          </div>
        </div>

        <div className="groups__grid">
          <div className="groups__list">
            {groupExperiences.topics.map((t, i) => (
              <Reveal key={t.num} delay={i * 0.08} y={22}>
                <button
                  className="group-row"
                  type="button"
                  onClick={onExplore}
                  aria-label={`Learn more about the ${t.title} group experience`}
                >
                  <span className="group-row__num" aria-hidden="true">
                    {t.num}
                  </span>
                  <span className="group-row__title">{t.title}</span>
                  <span className="group-row__arrow" aria-hidden="true">
                    <ArrowRight size={14} />
                  </span>
                </button>
              </Reveal>
            ))}
            <Reveal delay={0.36} className="groups__list-note">
              <span aria-hidden="true">✦</span>
              Themes are an invitation — each experience is being shaped with care.
            </Reveal>
          </div>

          <div className="groups__visual">
            <Reveal variant="clip" duration={1.25} className="groups__visual-clip">
              <ParallaxImg
                src={groupExperiences.image}
                alt="A soft sunrise over a calm ocean horizon"
                strength={3.2}
                position="50% 60%"
              />
              <span className="groups__visual-veil" aria-hidden="true" />
              <span className="groups__visual-caption">{groupExperiences.caption}</span>
            </Reveal>
            <span className="groups__visual-frame" aria-hidden="true" />
            <span className="groups__visual-index" aria-hidden="true">
              02 / In good company
            </span>
          </div>
        </div>

        <Reveal delay={0.12} className="groups__cta">
          <button className="btn btn--gold" type="button" onClick={onExplore}>
            {groupExperiences.cta}
            <span className="btn__arrow" aria-hidden="true">
              <ArrowRight size={15} />
            </span>
          </button>
          <button className="groups__cta-link" type="button" onClick={onBook}>
            Book a free clarity call
            <span aria-hidden="true">
              <ArrowRight size={13} />
            </span>
          </button>
        </Reveal>
      </div>
    </section>
  );
}
