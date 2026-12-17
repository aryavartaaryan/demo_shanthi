import { motion, useReducedMotion } from 'framer-motion';
import Reveal from '../components/ui/Reveal';
import CompanionPanel from '../components/companion/CompanionPanel';
import { CompanionFace } from '../components/companion/CompanionLauncher';
import { useCompanion } from '../components/companion/CompanionContext';
import { TOPICS, STARTERS } from '../lib/companion';
import { goSection } from '../lib/router';
import { EASE } from '../lib/motion';
import { ArrowRight } from '../components/ui/Icons';

/**
 * /chat — the premium conversational home.
 * Every Journey Begins With a Conversation.
 */
export default function CompanionChat({ onBook, onOpenProgramme }) {
  const reduce = useReducedMotion();
  const { sendStarter } = useCompanion();

  return (
    <div className="chat-page">
      <section className="chat-hero" aria-label="Your Life Transformer Companion">
        <div className="chat-hero__ornament" aria-hidden="true">
          <CompanionFace size={120} className="comp-face--frame" />
        </div>
        <div className="container chat-hero__inner">
          <Reveal>
            <span className="eyebrow">Pranav · Your Life Transformer Companion</span>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="chat-hero__title">
              Every Journey Begins <em>With a Conversation.</em>
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="chat-hero__lede">
              Explore your questions, discover possible pathways and learn more about the
              support available through Shanthi Akula.
            </p>
          </Reveal>
          <Reveal delay={0.28}>
            <p className="chat-hero__note">
              A private, unhurried space — simulated demonstration responses for now, with a
              a fully live Pranav on the horizon. Your words stay in this session only.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="chat-body">
        <div className="container chat-body__grid">
          {/* Left rail — discovery */}
          <div className="chat-rail">
            <Reveal className="chat-rail__block">
              <h2>Where would you like to begin?</h2>
              <div className="chat-topics">
                {TOPICS.map((t, i) => (
                  <motion.button
                    key={t.id}
                    type="button"
                    className="chat-topic"
                    onClick={(e) => goSection(e, t.href)}
                    initial={reduce ? false : { opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ delay: i * 0.07, duration: 0.55, ease: EASE }}
                  >
                    <strong>{t.label}</strong>
                    <em>{t.note}</em>
                    <span className="chat-topic__arrow" aria-hidden="true"><ArrowRight size={13} /></span>
                  </motion.button>
                ))}
              </div>
            </Reveal>

            <Reveal className="chat-rail__block" delay={0.12}>
              <h2>Or start with a question</h2>
              <div className="chat-startlist">
                {STARTERS.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    className="chat-startlist__item"
                    onClick={() => {
                      sendStarter(s.label);
                      document.querySelector('.chat-stage')?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
                    }}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </Reveal>

            <Reveal className="chat-rail__block chat-rail__book" delay={0.18}>
              <h2>Prefer a human conversation?</h2>
              <p>
                Shanthi invites every curious visitor to a complimentary clarity call —
                warm, unhurried and without obligation.
              </p>
              <button className="btn btn--dark" type="button" onClick={onBook}>
                Book a Free Clarity Call
                <span className="btn__arrow" aria-hidden="true"><ArrowRight size={14} /></span>
              </button>
            </Reveal>
          </div>

          {/* Right — the conversation */}
          <Reveal className="chat-stage" variant="scale" duration={1.05}>
            <CompanionPanel variant="page" onBook={onBook} onOpenProgramme={onOpenProgramme} />
          </Reveal>
        </div>
      </section>
    </div>
  );
}
