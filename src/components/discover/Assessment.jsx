import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import Reveal from '../ui/Reveal';
import { ArrowRight, Check } from '../ui/Icons';
import { CATEGORIES, QUESTIONS, TOTAL_QUESTIONS } from '../../lib/assessment';
import { EASE } from '../../lib/motion';

/**
 * Part 3 — guided multi-step questionnaire.
 * One question at a time; every question may be skipped.
 * onComplete(answers) hands the structured answers to the report builder.
 */
export default function Assessment({ onComplete }) {
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [dir, setDir] = useState(1);
  const [draftText, setDraftText] = useState('');

  const q = QUESTIONS[step];
  const category = useMemo(() => CATEGORIES.find((c) => c.id === q.category), [q]);
  const current = answers[q.id] || {};
  const selected = current.optionLabels || [];
  const progress = ((step + (selected.length || current.text ? 1 : 0)) / TOTAL_QUESTIONS) * 100;

  const commitText = () => {
    if (draftText.trim()) {
      setAnswers((a) => ({ ...a, [q.id]: { ...a[q.id], text: draftText.trim() } }));
    }
  };

  const toggle = (label) => {
    setAnswers((a) => {
      const prev = a[q.id]?.optionLabels || [];
      const multi = q.type === 'multi';
      const next = multi
        ? prev.includes(label)
          ? prev.filter((l) => l !== label)
          : [...prev, label]
        : [label];
      return { ...a, [q.id]: { ...a[q.id], optionLabels: next } };
    });
  };

  const goNext = () => {
    commitText();
    setDir(1);
    if (step + 1 >= TOTAL_QUESTIONS) {
      onComplete({ ...answers, [q.id]: { ...answers[q.id], text: draftText.trim() || answers[q.id]?.text } });
    } else {
      setDraftText('');
      setStep(step + 1);
    }
  };

  const goBack = () => {
    commitText();
    setDir(-1);
    setDraftText('');
    setStep(Math.max(0, step - 1));
  };

  const skip = () => {
    setAnswers((a) => ({ ...a, [q.id]: { ...a[q.id], skipped: true } }));
    setDir(1);
    if (step + 1 >= TOTAL_QUESTIONS) onComplete(answers);
    else {
      setDraftText('');
      setStep(step + 1);
    }
  };

  const anim = reduce
    ? {}
    : {
        initial: { opacity: 0, x: dir * 44 },
        animate: { opacity: 1, x: 0 },
        exit: { opacity: 0, x: dir * -30 },
        transition: { duration: 0.5, ease: EASE },
      };

  return (
    <section className="dyp-assess" id="assessment" aria-label="Self-discovery assessment">
      <div className="container dyp-assess__inner">
        <Reveal className="dyp-assess__head">
          <span className="eyebrow">Self-Discovery · Guided Reflection</span>
          <h2 className="dyp-assess__title">
            A Quiet Conversation <em>With Yourself</em>
          </h2>
          <p className="dyp-assess__lede">
            {TOTAL_QUESTIONS} gentle questions across six themes. There are no wrong answers,
            nothing is stored or sent anywhere, and you may skip anything you like.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="dyp-assess__frame">
          {/* Progress */}
          <div className="dyp-progress" role="progressbar" aria-valuemin={0} aria-valuemax={TOTAL_QUESTIONS} aria-valuenow={step + 1}>
            <div className="dyp-progress__meta">
              <span className="dyp-progress__cat">
                <b>{category.letter}</b> · {category.title}
              </span>
              <span className="dyp-progress__count">
                Question {step + 1} of {TOTAL_QUESTIONS}
              </span>
            </div>
            <div className="dyp-progress__track">
              <motion.span
                className="dyp-progress__fill"
                animate={{ width: `${Math.max(4, progress)}%` }}
                transition={{ duration: 0.6, ease: EASE }}
              />
            </div>
            <div className="dyp-progress__dots" aria-hidden="true">
              {QUESTIONS.map((qq, i) => (
                <span key={qq.id} className={`dyp-progress__dot${i === step ? ' is-now' : ''}${i < step ? ' is-done' : ''}`} />
              ))}
            </div>
          </div>

          {/* Question */}
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={q.id} className="dyp-q" {...anim}>
              <h3 className="dyp-q__prompt">{q.prompt}</h3>
              {q.helper && <p className="dyp-q__helper">{q.helper}</p>}

              {q.options?.length > 0 && (
                <div className={`dyp-q__options${q.type === 'multi' ? ' is-multi' : ''}`} role={q.type === 'multi' ? 'group' : 'radiogroup'}>
                  {q.options.map((opt) => {
                    const on = selected.includes(opt.label);
                    return (
                      <button
                        key={opt.label}
                        type="button"
                        role={q.type === 'multi' ? 'checkbox' : 'radio'}
                        aria-checked={on}
                        className={`dyp-opt${on ? ' is-on' : ''}`}
                        onClick={() => toggle(opt.label)}
                      >
                        <span className="dyp-opt__label">{opt.label}</span>
                        <span className="dyp-opt__mark" aria-hidden="true">
                          {on ? <Check size={13} /> : null}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}

              {q.text && (
                <label className="dyp-q__text">
                  <span>{q.text.label}</span>
                  <textarea
                    rows={3}
                    placeholder={q.text.placeholder}
                    value={draftText || current.text || ''}
                    onChange={(e) => setDraftText(e.target.value)}
                  />
                </label>
              )}

              <div className="dyp-q__controls">
                <button className="dyp-q__back" type="button" onClick={goBack} disabled={step === 0}>
                  ← Back
                </button>
                <button className="dyp-q__skip" type="button" onClick={skip}>
                  Skip this question
                </button>
                <button className="btn btn--dark dyp-q__next" type="button" onClick={goNext}>
                  {step + 1 >= TOTAL_QUESTIONS ? 'See My Reflection' : 'Continue'}
                  <span className="btn__arrow" aria-hidden="true"><ArrowRight size={14} /></span>
                </button>
              </div>
            </motion.div>
          </AnimatePresence>

          <p className="dyp-assess__disclaimer">
            This assessment is for self-reflection only. It is not a diagnostic tool, not a
            clinical assessment, and not a substitute for professional care.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
