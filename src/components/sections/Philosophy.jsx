import { pillars } from '../../data/content';
import Reveal from '../ui/Reveal';
import ScrollWords from '../ui/ScrollWords';
import ParallaxImg from '../ui/ParallaxImg';
import GratitudePanorama from '../ui/GratitudePanorama';

const GRATITUDE_COLLECTION = [
  {
    id: 'dawndust',
    src: '/images/nature/gratitude-dawndust.webp',
    alt: 'Layered rolling hills fading into warm dusty dawn gold',
    line: 'For the quiet that restores us.',
  },
  {
    id: 'valleymist',
    src: '/images/nature/gratitude-valleymist.webp',
    alt: 'Warm sunrise mist drifting over a quiet pine valley',
    line: 'For the softness of new mornings.',
  },
  {
    id: 'grasses',
    src: '/images/nature/gratitude-grasses.webp',
    alt: 'Tall golden grasses swaying in warm dusty sunset light',
    line: 'For courage that keeps returning.',
  },
  {
    id: 'leaves',
    src: '/images/nature/gratitude-leaves.webp',
    alt: 'Golden sunbeams streaming through autumn leaves',
    line: 'For the seasons that shape us.',
  },
];

export default function Philosophy() {
  return (
    <section id="philosophy" className="philosophy" aria-label="The philosophy behind Shanthi's work">
      {/* Gratitude panorama — one wide frame below the hero,
          sliding through nature imagery with a thank-you each */}
      <GratitudePanorama />

      {/* The Gratitude Collection — a living series of nature thank-yous */}
      <div className="gratitude__collection container">
        <Reveal variant="up" y={46} duration={1.05} className="gratitude__collection-head">
          <span className="eyebrow">The Gratitude Collection</span>
          <p className="gratitude__collection-lede">
            A living series of thank-yous — nature's quiet reminders of everything
            worth pausing for.
          </p>
        </Reveal>
        <div className="gratitude__series">
          {GRATITUDE_COLLECTION.map((c, i) => (
            <Reveal
              key={c.id}
              variant="up"
              y={56}
              duration={1.1}
              delay={i * 0.14}
              className={`gratitude__series-cell${i % 2 ? ' is-offset' : ''}`}
            >
              <figure>
                <div className="gratitude__series-media">
                  <ParallaxImg
                    src={c.src}
                    alt={c.alt}
                    strength={2}
                    position="50% 50%"
                    loading="lazy"
                  />
                </div>
                <figcaption>
                  <span className="gratitude__for">N° 0{i + 1} · Gratitude</span>
                  <span className="gratitude__series-line">{c.line}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="container">
        <div className="philosophy__head">
          <div>
            <Reveal>
              <span className="eyebrow">The Philosophy</span>
            </Reveal>
            <ScrollWords
              as="h2"
              className="philosophy__statement"
              text="Sometimes, the greatest *transformation* begins *within.*"
            />
          </div>
          <div className="philosophy__aside">
            <Reveal delay={0.1}>
              <p>
                Long before there is a plan, there is a pause — a quiet moment of honesty,
                where life as it is meets the life you sense is possible. That meeting point
                is where healing begins.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <p>
                Shanthi's work invites you to return to that place: to listen inward without
                judgement, to release what was never yours to carry, and to rebuild a
                relationship with yourself that feels like coming home.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="philosophy__imgs">
          <Reveal variant="clip" duration={1.2} className="philosophy__img philosophy__img--a">
            <ParallaxImg
              src="/images/nature/forest-path.webp"
              alt="A quiet forest path winding between tall trees"
              strength={3.2}
            />
            <figcaption>Every path starts inward.</figcaption>
          </Reveal>
          <Reveal variant="clip" duration={1.2} delay={0.12} className="philosophy__img philosophy__img--b">
            <ParallaxImg
              src="/images/nature/forest-stream.webp"
              alt="Clear water flowing over smooth stones in a green forest"
              strength={2.8}
            />
            <figcaption>Gentle water shapes the stone.</figcaption>
          </Reveal>
          <Reveal variant="clip" duration={1.2} delay={0.24} className="philosophy__img philosophy__img--c">
            <ParallaxImg
              src="/images/nature/lotus.webp"
              alt="A lotus opening above still water"
              strength={2.8}
            />
            <figcaption>Stillness blooms.</figcaption>
          </Reveal>
        </div>

        <div className="pillars" role="list">
          {pillars.map((p, i) => (
            <Reveal key={p.num} className="pillar" role="listitem" delay={i * 0.08} y={26}>
              <span className="pillar__num">{p.num}</span>
              <h3 className="pillar__title">{p.title}</h3>
              <p className="pillar__text">{p.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
