/**
 * Discover Your Path — FAQ content.
 *
 * Demo-honesty: nothing here invents prices, durations, qualifications or
 * guarantees. Where a fact needs Shanthi's confirmation before publication,
 * the answer carries a [To be confirmed with Shanthi] marker that renders as
 * a styled review note.
 */

export const FAQ_CATEGORIES = [
  { id: 'about', label: 'About Shanthi' },
  { id: 'hypnotherapy', label: 'Hypnotherapy' },
  { id: 'regression', label: 'Past Life Regression' },
  { id: 'inner-child', label: 'Inner Child Healing' },
  { id: 'mastery', label: 'Life Mastery Coaching' },
  { id: 'recovery', label: 'Narcissistic Abuse Recovery' },
  { id: 'sessions', label: 'Sessions & Appointments' },
  { id: 'clarity', label: 'Free Clarity Calls' },
];

const TBC = '[[To be confirmed with Shanthi before publication.]]';

export const FAQS = [
  /* — About Shanthi — */
  {
    category: 'about',
    q: 'Who is Shanthi Akula?',
    a: 'Shanthi Akula is a therapist, hypnotherapist, past life regression therapist, life mastery coach and narcissistic abuse recovery support practitioner. Her approach is warm, honest and deeply personal — shaped by her own journey from a career in IT to the work she was always meant to do.',
  },
  {
    category: 'about',
    q: 'What is Shanthi’s professional approach?',
    a: 'Her work is compassionate, trauma-aware and paced entirely around you. Sessions blend conversation, guided reflection and carefully held therapeutic practice, with the belief that healing is not about erasing pain but about transforming it into strength, purpose and a kinder relationship with yourself.',
  },
  {
    category: 'about',
    q: 'Who can benefit from her work?',
    a: 'People navigating emotional overwhelm, relationship difficulties, self-doubt, life transitions, the echoes of childhood experiences, or simply a wish to understand themselves more deeply. You do not need a crisis to begin — curiosity is enough.',
    cta: true,
  },

  /* — Hypnotherapy — */
  {
    category: 'hypnotherapy',
    q: 'What is hypnotherapy?',
    a: 'Hypnotherapy is a focused, trance-like state of deep relaxation that quietens the noise of everyday thinking and helps you reconnect with your own inner resources. It is used supportively, with your consent, as part of an integrated therapeutic toolkit.',
  },
  {
    category: 'hypnotherapy',
    q: 'What happens during a hypnotherapy session?',
    a: 'A session begins with a conversation about what you would like support with. Shanthi then guides you into a calm, focused state using gentle attention and breath. Nothing is ever done without your understanding and consent. ' + TBC,
  },
  {
    category: 'hypnotherapy',
    q: 'Will I remain aware during hypnosis?',
    a: 'Yes. Hypnosis is not sleep or unconsciousness — most people remain aware of their surroundings throughout, while feeling noticeably calmer and more inwardly focused. You stay in control, and you can pause or stop at any time.',
  },

  /* — Past Life Regression — */
  {
    category: 'regression',
    q: 'What is Past Life Regression Therapy?',
    a: 'Past Life Regression is a guided, deeply relaxed journey into the imagery and memories that surface in the quiet of your own mind. Whatever arises is met with curiosity and respect — not dogma. For many people it becomes a powerful way to hold present questions in a wider, more compassionate frame.',
  },
  {
    category: 'regression',
    q: 'What happens during a session?',
    a: 'After a grounding conversation, Shanthi gently guides you into deep relaxation, where symbolic scenes or impressions may surface. You remain aware, and everything is explored at your pace. ' + TBC,
  },
  {
    category: 'regression',
    q: 'Who might consider exploring this approach?',
    a: 'People who feel curious about recurring patterns, unexplained emotional themes, or a sense that their story began before they remember. It is exploratory by nature and is not a substitute for medical or psychological care.',
  },

  /* — Inner Child Healing — */
  {
    category: 'inner-child',
    q: 'What is Inner Child Healing?',
    a: 'A gentle homecoming to the part of you that learned to survive — and still longs to feel safe, seen and whole. The work turns toward earlier experiences not to relive them, but to finally offer them the care they were asking for.',
  },
  {
    category: 'inner-child',
    q: 'Why do childhood experiences matter in personal growth?',
    a: 'Many patterns that shape our present — the fear of being too much, the habit of shrinking, relationships that echo old hurts — began long before we had words for them. Understanding them with kindness loosens their hold, so a steadier sense of self can take its place.',
  },
  {
    category: 'inner-child',
    q: 'What happens during an Inner Child Healing session?',
    a: 'Through conversation, guided reflection and carefully held regression-style practice, the work moves at the pace you choose. The aim is never to fix you — you were never broken. ' + TBC,
    cta: true,
  },

  /* — Life Mastery Coaching — */
  {
    category: 'mastery',
    q: 'What is Life Mastery Coaching?',
    a: 'Clarity of purpose, honest goals and a life that finally feels like your own — built one deliberate step at a time. Coaching with Shanthi is warm and direct: a space to think clearly, decide bravely and move forward with structure.',
  },
  {
    category: 'mastery',
    q: 'What areas of life can coaching explore?',
    a: 'Purpose and direction, confidence and decision-making, transitions and stuck points, relationships and boundaries, and the everyday architecture of a life that feels fulfilling to live. The focus is set by what matters most to you.',
    cta: true,
  },

  /* — Narcissistic Abuse Recovery — */
  {
    category: 'recovery',
    q: 'What is narcissistic abuse recovery support?',
    a: 'A compassionate, step-by-step path to recognising, releasing and rising beyond narcissistic relationships — with strength and clarity. The work honours how confusing and isolating these dynamics can be, and rebuilds trust in your own perceptions.',
  },
  {
    category: 'recovery',
    q: 'Can I seek support after a difficult relationship?',
    a: 'Yes — whether the relationship is recent or long over, and whether or not you are still in contact. Recovery is not about blame; it is about reclaiming your boundaries, your voice and your sense of self.',
  },

  /* — Sessions & Appointments — */
  {
    category: 'sessions',
    q: 'Are sessions available online?',
    a: TBC,
  },
  {
    category: 'sessions',
    q: 'How can I book an appointment?',
    a: 'The simplest first step is a free clarity call — a warm, no-pressure conversation where you can share what you are looking for and explore whether working together feels right. ' + TBC,
    cta: true,
  },
  {
    category: 'sessions',
    q: 'What should I expect during my first session?',
    a: 'Your first session is unhurried. You will be listened to, not assessed. Together you will explore what brought you here, what you hope for, and agree a pace that feels safe. ' + TBC,
  },

  /* — Free Clarity Calls — */
  {
    category: 'clarity',
    q: 'What is a free clarity call?',
    a: 'A complimentary conversation with Shanthi — a chance to be heard, ask questions, and get a clearer sense of which path might suit you. It is a conversation, not a sales appointment.',
  },
  {
    category: 'clarity',
    q: 'Is there any obligation to purchase a programme?',
    a: 'None at all. The clarity call exists to help you find clarity — including the possibility that now is not the moment. Whatever you decide, the conversation itself is yours to keep.',
  },
  {
    category: 'clarity',
    q: 'How do I schedule my conversation with Shanthi?',
    a: 'Use any “Book a Free Clarity Call” button on this site to choose a time. If you would rather write first, you can also reach out by email — whatever feels easiest.',
    cta: true,
  },
];
