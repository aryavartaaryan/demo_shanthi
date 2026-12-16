import { pillars } from '../../data/content';
import Reveal from '../ui/Reveal';
import ScrollWords from '../ui/ScrollWords';
import ParallaxImg from '../ui/ParallaxImg';

export default function Philosophy() {
  return (
    <section id="philosophy" className="philosophy" aria-label="The philosophy behind Shanthi's work">
      {/* Panorama overlapping the hero */}
      <Reveal variant="scale" duration={1.3} amount={0.15} className="philosophy__panorama">
        <ParallaxImg
          src="/images/nature/mountains-dawn.webp"
          alt="Dawn breaking over snow-capped peaks rising above a sea of clouds"
          strength={3.6}
          position="50% 46%"
          loading="lazy"
        />
        <span className="philosophy__panorama-tag">The inner landscape</span>
      </Reveal>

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
