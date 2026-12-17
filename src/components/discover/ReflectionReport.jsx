import { motion } from 'framer-motion';
import Reveal from '../ui/Reveal';
import { ArrowRight } from '../ui/Icons';
import { programmes } from '../../data/content';
import { buildReflection } from '../../lib/assessment';

/**
 * Part 4 — the personalised demonstration reflection report.
 * Rendered from a structured report object so a real AI response can
 * replace the mock builder without touching this component.
 */
export default function ReflectionReport({ answers, onOpenProgramme, onBook, onRetake }) {
  const report = buildReflection(answers);

  return (
    <section className="dyp-report" id="reflection" aria-label="Your personal reflection">
      <div className="container dyp-report__inner">
        <Reveal className="dyp-report__head">
          <span className="eyebrow">Discover Your Path</span>
          <h2 className="dyp-report__title">
            Your Personal <em>Reflection</em>
          </h2>
          <p className="dyp-report__lede">
            A demonstration reflection shaped by the answers you selected — offered gently,
            as questions to sit with rather than conclusions to accept.
          </p>
          <p className="dyp-report__badge" role="note">
            ✦ Demonstration insight — generated from your selections for self-reflection
            only. A future AI-guided version will offer deeper, personalised observations.
          </p>
        </Reveal>

        {/* 1 — What You Shared */}
        <Reveal className="dyp-report__block">
          <h3 className="dyp-report__h"><span>01</span> What You Shared</h3>
          <div className="dyp-report__shared">
            {report.shared.map((s) => (
              <details key={s.category.id} className="dyp-shared" open={s.rows.some((r) => r.labels[0] !== 'Not answered')}>
                <summary>
                  <b>{s.category.letter}</b> · {s.category.title}
                </summary>
                <ul>
                  {s.rows.map((r) => (
                    <li key={r.prompt}>
                      <span className="dyp-shared__q">{r.prompt}</span>
                      <span className="dyp-shared__a">{r.labels.join(' · ')}</span>
                      {r.text && <span className="dyp-shared__t">“{r.text}”</span>}
                    </li>
                  ))}
                </ul>
              </details>
            ))}
          </div>
        </Reveal>

        {/* 2 — Patterns */}
        <Reveal className="dyp-report__block">
          <h3 className="dyp-report__h"><span>02</span> Patterns Worth Exploring</h3>
          <div className="dyp-report__cards">
            {report.patterns.map((p, i) => (
              <motion.p key={i} className="dyp-note" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ delay: i * 0.08, duration: 0.6 }}>
                {p}
              </motion.p>
            ))}
          </div>
          <p className="dyp-report__fine">
            These are possible patterns suggested by your selections — observations to
            reflect on, not established facts or causes.
          </p>
        </Reveal>

        {/* 3 — Areas for Reflection */}
        <Reveal className="dyp-report__block">
          <h3 className="dyp-report__h"><span>03</span> Areas for Reflection</h3>
          <ul className="dyp-reflect">
            {report.reflections.map((r, i) => (
              <li key={i}><em>{r}</em></li>
            ))}
          </ul>
        </Reveal>

        {/* 4 — Next Steps */}
        <Reveal className="dyp-report__block">
          <h3 className="dyp-report__h"><span>04</span> Suggested Next Steps</h3>
          <ul className="dyp-steps">
            {report.nextSteps.map((s, i) => (
              <li key={i}><span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>{s}</li>
            ))}
          </ul>
        </Reveal>

        {/* 5 — Recommended Programmes */}
        <Reveal className="dyp-report__block">
          <h3 className="dyp-report__h"><span>05</span> Recommended Shanthi Programmes</h3>
          <p className="dyp-report__fine">
            Chosen from your answers — the most relevant first. Nothing here is a
            prescription; each is simply worth exploring.
          </p>
          <div className="dyp-recos">
            {report.recommendations.map((r, i) => {
              const p = programmes.find((x) => x.id === r.id);
              if (!p) return null;
              return (
                <motion.article
                  key={r.id}
                  className="dyp-reco"
                  initial={{ opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ delay: i * 0.1, duration: 0.7 }}
                >
                  <div className="dyp-reco__media">
                    <img src={p.image} alt={p.name} loading="lazy" />
                    <span className="dyp-reco__rank">{i === 0 ? 'Most relevant' : `Also relevant · 0${i + 1}`}</span>
                  </div>
                  <div className="dyp-reco__body">
                    <h4>{p.name}</h4>
                    <p className="dyp-reco__why">{r.reason}</p>
                    <p className="dyp-reco__explore">
                      <strong>Why it may be worth exploring —</strong> it is paced, gentle
                      work that matches the themes you named, and it begins with a
                      conversation rather than a commitment.
                    </p>
                    <button className="btn btn--outline" type="button" onClick={() => onOpenProgramme(r.id)}>
                      Explore Programme
                      <span className="btn__arrow" aria-hidden="true"><ArrowRight size={14} /></span>
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </Reveal>

        <Reveal className="dyp-report__foot">
          <div>
            <h3>Would you like to talk this through?</h3>
            <p>
              A free clarity call is a warm, no-pressure conversation to explore what your
              reflection means for your next steps.
            </p>
          </div>
          <div className="dyp-report__foot-cta">
            <button className="btn btn--dark" type="button" onClick={onBook}>
              Book a Free Clarity Call
              <span className="btn__arrow" aria-hidden="true"><ArrowRight size={14} /></span>
            </button>
            <button className="dyp-q__skip" type="button" onClick={onRetake}>
              Retake the assessment
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
