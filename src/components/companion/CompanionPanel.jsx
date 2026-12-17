import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useCompanion } from './CompanionContext';
import MoreQuestions from './MoreQuestions';
import { CompanionFace } from './CompanionLauncher';
import { STARTERS } from '../../lib/companion';
import { programmes, booking } from '../../data/content';
import { goSection, navigate } from '../../lib/router';
import { EASE } from '../../lib/motion';
import { ArrowRight } from '../ui/Icons';

function CardRow({ cards, onOpenProgramme }) {
  if (!cards?.length) return null;
  return (
    <div className="comp-cards">
      {cards.map((c, i) =>
        c.kind === 'programme' ? (
          <ProgrammeMiniCard key={`${c.id}-${i}`} id={c.id} onOpenProgramme={onOpenProgramme} />
        ) : (
          <button
            key={`${c.href}-${i}`}
            type="button"
            className="comp-linkcard"
            onClick={(e) => goSection(e, c.href)}
          >
            <span>{c.label}</span>
            <ArrowRight size={13} />
          </button>
        )
      )}
    </div>
  );
}

function ProgrammeMiniCard({ id, onOpenProgramme }) {
  const p = programmes.find((x) => x.id === id);
  if (!p) return null;
  return (
    <button type="button" className="comp-progcard" onClick={() => onOpenProgramme(id)}>
      <img src={p.thumb} alt="" loading="lazy" />
      <span className="comp-progcard__body">
        <strong>{p.name}</strong>
        <em>{p.megaDescription}</em>
        <span className="comp-progcard__cta">
          Explore Programme <ArrowRight size={12} />
        </span>
      </span>
    </button>
  );
}

function ConversionBlock({ onBook }) {
  return (
    <div className="comp-cta">
      <p>Would you like to explore this further with Shanthi?</p>
      <div className="comp-cta__row">
        <button className="btn btn--dark btn--sm" type="button" onClick={onBook}>
          Book a Free Clarity Call
          <span className="btn__arrow" aria-hidden="true"><ArrowRight size={13} /></span>
        </button>
        <button
          className="comp-cta__ghost"
          type="button"
          onClick={(e) => goSection(e, '#programmes')}
        >
          Explore Programmes
        </button>
      </div>
    </div>
  );
}

function TypingBubble() {
  return (
    <motion.div
      className="comp-msg comp-msg--bot"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35, ease: EASE }}
    >
      <CompanionFace size={30} className="comp-msg__avatar" />
      <div className="comp-bubble comp-bubble--typing" aria-label="Companion is typing">
        <i /><i /><i />
      </div>
    </motion.div>
  );
}

/**
 * The conversation surface. `variant="panel"` floats bottom-left;
 * `variant="page"` embeds on /chat with a taller stage.
 */
export default function CompanionPanel({ variant = 'panel', onBook, onOpenProgramme }) {
  const { messages, typing, send, sendStarter, clear, setOpen } = useCompanion();
  const [draft, setDraft] = useState('');
  const reduce = useReducedMotion();
  const stageRef = useRef(null);
  const firstRender = useRef(true);
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  const toggleAudio = () => {
    if (!audioRef.current) {
      const a = new Audio(`${import.meta.env.BASE_URL}audio/pranav-welcome.mp3`);
      a.addEventListener('ended', () => setPlaying(false));
      audioRef.current = a;
    }
    const a = audioRef.current;
    if (a.paused) {
      a.play().then(() => setPlaying(true)).catch(() => {});
    } else {
      a.pause();
      setPlaying(false);
    }
  };

  useEffect(() => () => { if (audioRef.current) audioRef.current.pause(); }, []);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    // keep the welcome message in view on open; follow the flow afterwards
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    el.scrollTo({ top: el.scrollHeight, behavior: reduce ? 'auto' : 'smooth' });
  }, [messages, typing, reduce]);

  const submit = (e) => {
    e.preventDefault();
    if (!draft.trim()) return;
    send(draft);
    setDraft('');
  };

  return (
    <div className={`comp-panel comp-panel--${variant}`}>
      {/* Header */}
      <header className="comp-head">
        <CompanionFace size={38} className="comp-head__mark" />
        <div className="comp-head__id">
          <strong>Pranav</strong>
          <span>Your Life Transformer Friend</span>
        </div>
        <div className="comp-head__tools">
          <button type="button" className="comp-iconbtn" aria-label="Clear conversation" onClick={clear} title="Clear conversation">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M4 12a8 8 0 1 0 2.3-5.6M4 4v4h4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          {variant === 'panel' && (
            <button
              type="button"
              className="comp-iconbtn comp-iconbtn--expand"
              aria-label="Open full chat experience"
              title="Open full experience"
              onClick={() => {
                setOpen(false);
                navigate('/chat');
              }}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M9 4H4v5m11-5h5v5M9 20H4v-5m11 5h5v-5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          )}
          {variant === 'panel' && (
            <button type="button" className="comp-iconbtn comp-iconbtn--close" aria-label="Close conversation" onClick={() => setOpen(false)}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
              </svg>
            </button>
          )}
        </div>
      </header>

      {/* Conversation stage */}
      <div className="comp-stage" ref={stageRef}>
        <div className="comp-stage__inner">
          <AnimatePresence initial={false}>
            {messages.map((m) => (
              <motion.div
                key={m.id}
                className={`comp-msg ${m.role === 'user' ? 'comp-msg--user' : 'comp-msg--bot'}`}
                initial={reduce ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: EASE }}
              >
                {m.role !== 'user' && (
                  <CompanionFace size={30} className="comp-msg__avatar" />
                )}
                <div className={`comp-bubble ${m.role === 'user' ? 'comp-bubble--user' : ''}`}>
                  {m.text.split('\n\n').map((para, i) => (
                    <p key={i}>{para.split('\n').map((line, j) => (
                      <span key={j}>{line}{j < para.split('\n').length - 1 && <br />}</span>
                    ))}</p>
                  ))}
                  {m.showStarters && (
                    <button type="button" className="comp-audio" onClick={toggleAudio}>
                      <span className="comp-audio__icon" aria-hidden="true">
                        {playing ? (
                          <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>
                        ) : (
                          <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5z"/></svg>
                        )}
                      </span>
                      {playing ? 'Pause welcome' : 'Hear Pranav’s welcome'}
                    </button>
                  )}
                  <CardRow cards={m.cards} onOpenProgramme={onOpenProgramme} />
                  {m.cta && <ConversionBlock onBook={onBook} />}
                  {m.showStarters && (
                    <div className="comp-starters">
                      {STARTERS.slice(0, 3).map((s, i) => (
                        <motion.button
                          key={s.id}
                          type="button"
                          className="comp-starter"
                          onClick={() => sendStarter(s.label)}
                          initial={reduce ? false : { opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.15 + i * 0.07, duration: 0.45, ease: EASE }}
                        >
                          {s.label}
                          <ArrowRight size={12} />
                        </motion.button>
                      ))}
                    </div>
                  )}
                  {m.quick && (
                    <div className="comp-quick">
                      {m.quick.map((q) => (
                        <button key={q} type="button" onClick={() => sendStarter(q)}>
                          {q}
                        </button>
                      ))}
                    </div>
                  )}
                  {(m.showStarters || m.more) && <MoreQuestions onPick={sendStarter} />}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          <AnimatePresence>{typing && <TypingBubble key="typing" />}</AnimatePresence>
        </div>
      </div>

      {/* Composer */}
      <form className="comp-composer" onSubmit={submit}>
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Share what’s on your mind…"
          aria-label="Message Pranav, your Life Transformer Friend"
        />
        <button type="submit" className="comp-send" aria-label="Send message" disabled={!draft.trim()}>
          <ArrowRight size={16} />
        </button>
      </form>
      <p className="comp-fineprint">
        Simulated demonstration responses — never clinical advice. A live Pranav will
        replace this later. <button type="button" onClick={(e) => goSection(e, '/discover-your-path#faq')}>Explore the FAQ</button>
        {' · '}
        <button type="button" onClick={onBook}>Book a free clarity call</button>
      </p>
    </div>
  );
}
