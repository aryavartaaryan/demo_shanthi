/**
 * Your Life Transformer Friend — demonstration conversation engine.
 *
 * UI-first: responses are rule-based simulations drawn from the site's
 * approved content. The contract is deliberately AI-shaped — swap
 * `getReply` for a real model call that returns the same CompanionReply
 * shape and the whole experience keeps working:
 *
 *   type CompanionReply = {
 *     text: string,
 *     cards?: Array<{ kind: 'programme', id: string } | { kind: 'link', label: string, href: string }>,
 *     cta?: boolean,          // show the clarity-call conversion block
 *     quick?: string[],       // follow-up starter suggestions
 *     more?: boolean,         // offer the compact 'More questions' menu
 *   }
 */

import { programmes } from '../data/content';

export const COMPANION_NAME = 'Pranav';
export const COMPANION_ROLE = 'Your Life Transformer Friend';

export const STARTERS = [
  { id: 'understand-self', label: 'I want to understand myself better.' },
  { id: 'inner-child', label: 'I am interested in Inner Child Healing.' },
  { id: 'relationships', label: 'I am experiencing relationship challenges.' },
  { id: 'hypnotherapy', label: 'I want to understand hypnotherapy.' },
  { id: 'regression', label: 'I want to explore Past Life Regression.' },
  { id: 'find-programme', label: 'Help me discover the right programme.' },
  { id: 'speak-shanthi', label: 'I want to speak with Shanthi.' },
];

export const TOPICS = [
  { id: 'about', label: 'About Shanthi', note: 'Her story and her approach', href: '#about' },
  { id: 'programmes', label: 'Therapies & Programmes', note: 'Six paths of transformation', href: '#programmes' },
  { id: 'assessment', label: 'Discover Your Path', note: 'A guided self-discovery assessment', href: '/discover-your-path' },
  { id: 'faq', label: 'Frequently Asked Questions', note: 'Honest answers, gently given', href: '/discover-your-path#faq' },
  { id: 'clarity', label: 'Free Clarity Call', note: 'A warm, no-pressure conversation', href: '#contact' },
  { id: 'groups', label: 'Group Experiences', note: 'Workshops and shared circles', href: '#groups' },
];

export const MORE_GROUPS = [
  {
    label: 'What’s on your mind?',
    items: [
      'I am feeling very low or depressed.',
      'I can’t find a good partner.',
      'Toxic people are affecting my life.',
      'I am struggling with my career.',
      'I can’t sleep at night.',
      'Overthinking is exhausting me.',
      'I have lost my confidence.',
      'I feel stuck in life.',
      'Stress and anxiety are overwhelming me.',
      'Family conflicts are draining me.',
      'I feel lonely even among people.',
      'I want to rebuild after a difficult breakup.',
    ],
  },
  {
    label: 'Explore Shanthi’s work',
    items: [
      'I want to understand hypnotherapy.',
      'I want to explore Past Life Regression.',
      'Help me discover the right programme.',
      'I want to speak with Shanthi.',
    ],
  },
  {
    label: 'Where are you joining from?',
    items: ['I am Indian', 'I am from outside India'],
  },
];

const prog = (id) => programmes.find((p) => p.id === id);

const FLOWS = {
  greeting: {
    text:
      'Hi, I am Pranav — your Life Transformer Friend. Every journey back to yourself begins with one honest question — and a friend who’s glad you asked. Let me help you explore Shanthi’s approach, therapies and programmes, or find your next gentle step. So — what’s stirring in your heart today?',
    quick: STARTERS.slice(0, 3).map((s) => s.label),
    more: true,
  },

  'understand-self': {
    text:
      'Wanting to understand yourself more deeply is a quietly courageous place to begin. Many people arrive carrying questions — about patterns that repeat, feelings that seem to come from nowhere, or a sense that something wants to shift.\n\nShanthi’s work begins exactly there: with curiosity rather than judgement. If you’d like a structured place to start, the Discover Your Path assessment offers a series of gentle questions that reflect your answers back to you as personal observations — never diagnoses, simply mirrors.',
    cards: [
      { kind: 'link', label: 'Begin the self-discovery assessment', href: '/discover-your-path' },
      { kind: 'link', label: 'Meet Shanthi and her approach', href: '#about' },
    ],
    cta: true,
    quick: ['Help me discover the right programme.', 'I want to understand hypnotherapy.'],
  },

  'inner-child': {
    text:
      'Inner Child Healing is a gentle homecoming — a return to the parts of you that learned to survive, and that still long to feel safe, seen and whole. Many of the patterns shaping our present — the fear of being too much, the habit of shrinking, relationships that echo old hurts — began long before we had words for them.\n\nThrough conversation, guided reflection and carefully held practice, the work moves entirely at your pace. The aim is never to fix you; it is to give those earlier experiences the care they were asking for.',
    cards: [
      { kind: 'programme', id: 'inner-child-healing' },
      { kind: 'link', label: 'Read the Inner Child Healing FAQ', href: '/discover-your-path#faq' },
    ],
    cta: true,
    quick: ['I want to understand hypnotherapy.', 'I want to speak with Shanthi.'],
  },

  relationships: {
    text:
      'Thank you for trusting me with that. Relationship patterns — repeating dynamics, difficulty with boundaries, giving more than you receive — can carry real weight, and naming them honestly is already a form of care.\n\nShanthi offers two paths that often speak to this terrain: Narcissistic Abuse Recovery, for recognising, releasing and rebuilding after difficult relationships, and Inner Child Healing, for the older roots these patterns sometimes grow from. Neither is about blame — both are about reclaiming your voice and your sense of self.',
    cards: [
      { kind: 'programme', id: 'narcissistic-abuse-recovery' },
      { kind: 'programme', id: 'inner-child-healing' },
    ],
    cta: true,
    quick: ['Help me discover the right programme.', 'I want to speak with Shanthi.'],
  },

  hypnotherapy: {
    text:
      'Hypnotherapy is a focused, trance-like state of deep relaxation — nothing like the myths suggest. You remain aware and in control throughout; most people simply feel noticeably calmer and more inwardly focused. It helps quieten the noise of everyday thinking so you can reconnect with your own inner resources.\n\nShanthi uses it as one supportive thread within her wider therapeutic work, always with your understanding and consent. It may be worth exploring if stress, self-doubt or a wish for inner calm feel familiar.',
    cards: [
      { kind: 'programme', id: 'hypnotherapy' },
      { kind: 'link', label: 'Common questions about hypnotherapy', href: '/discover-your-path#faq' },
    ],
    cta: true,
    quick: ['I want to explore Past Life Regression.', 'I want to speak with Shanthi.'],
  },

  regression: {
    text:
      'Past Life Regression is a guided, deeply relaxed journey into the imagery and impressions that surface in the quiet of your own mind. Whatever arises is met with curiosity and respect — never dogma. For many people it becomes a powerful way to hold present questions in a wider, more compassionate frame.\n\nIt tends to suit those who feel curious about recurring patterns, unexplained emotional themes, or a sense that their story began before they remember. It is exploratory by nature — and always led by you.',
    cards: [
      { kind: 'programme', id: 'past-life-regression' },
      { kind: 'link', label: 'Explore the regression FAQ', href: '/discover-your-path#faq' },
    ],
    cta: true,
    quick: ['Help me discover the right programme.', 'I want to understand hypnotherapy.'],
  },

  'find-programme': {
    text:
      'I’d be glad to help you find your bearings. There are six pathways — Inner Child Healing, Life Mastery Coaching, Past Life Regression, Narcissistic Abuse Recovery, Hypnotherapy and Manifestation & Life Vision — and the right one depends entirely on where you stand today.\n\nThe gentlest way to narrow it down is the Discover Your Path assessment: a short, private series of questions that reflects possible patterns back to you and suggests which programmes may be worth exploring. Of course, a free clarity call with Shanthi herself is the warmest place to decide — a conversation, never a sales appointment.',
    cards: [
      { kind: 'link', label: 'Take the self-discovery assessment', href: '/discover-your-path' },
      { kind: 'link', label: 'Browse all programmes', href: '#programmes' },
    ],
    cta: true,
    quick: ['I want to understand myself better.', 'I want to speak with Shanthi.'],
  },

  'speak-shanthi': {
    text:
      'It would be a pleasure to arrange. Shanthi invites every curious visitor to a complimentary clarity call — a warm, unhurried conversation where you can share what you’re looking for, ask anything you like, and explore whether working together feels right.\n\nThere’s no obligation of any kind. Some people arrive with a clear question; others simply want to be heard. Both are perfectly welcome.',
    cards: [{ kind: 'link', label: 'Book your free clarity call', href: '#contact' }],
    cta: true,
    quick: ['Help me discover the right programme.', 'I want to understand myself better.'],
  },

  about: {
    text:
      'Shanthi Akula is a therapist, hypnotherapist, past life regression therapist, life mastery coach and narcissistic abuse recovery support practitioner. Her approach is warm, honest and deeply personal — shaped by her own journey from a career in IT to the work she was always meant to do.\n\nWhat defines her practice is the belief that healing is not about erasing pain, but about transforming it into strength, purpose and a kinder relationship with yourself.',
    cards: [{ kind: 'link', label: 'Read Shanthi’s story', href: '#about' }],
    cta: true,
    quick: ['Help me discover the right programme.', 'I want to speak with Shanthi.'],
  },

  booking: {
    text:
      'A free clarity call is the simplest first step — a complimentary, no-pressure conversation with Shanthi where you can share where you are, ask questions, and get a clearer sense of which path might suit you.\n\nIt’s a conversation, not a sales appointment, and there’s no obligation to purchase anything. If you’d rather explore quietly first, the self-discovery assessment and the FAQ are always here for you.',
    cards: [
      { kind: 'link', label: 'Book your free clarity call', href: '#contact' },
      { kind: 'link', label: 'Explore the FAQ', href: '/discover-your-path#faq' },
    ],
    cta: true,
    quick: ['Help me discover the right programme.'],
  },

  assessment: {
    text:
      'The Discover Your Path experience begins with a private, guided assessment — around eighteen gentle questions across six themes, from emotional wellbeing to personal transformation. Nothing is stored or sent anywhere, and every question may be skipped.\n\nYour answers are reflected back as a personal observation: possible patterns worth exploring, questions to sit with, and programmes that may be relevant — clearly framed as self-reflection, never diagnosis.',
    cards: [{ kind: 'link', label: 'Begin your self-discovery journey', href: '/discover-your-path' }],
    quick: ['Help me discover the right programme.', 'I want to speak with Shanthi.'],
  },

  faq: {
    text:
      'The FAQ covers Shanthi’s approach, hypnotherapy, past life regression, inner child healing, life mastery coaching, recovery support, sessions and clarity calls — honest answers, gently given. Wherever a detail still awaits Shanthi’s confirmation, it is clearly marked rather than invented.',
    cards: [{ kind: 'link', label: 'Browse the questions', href: '/discover-your-path#faq' }],
    quick: ['I want to understand hypnotherapy.', 'I want to speak with Shanthi.'],
  },

  programme_match: {
    text:
      'Of course. The programmes each meet a different place in the journey:\n\n• Inner Child Healing — for patterns rooted in earlier experiences.\n• Life Mastery Coaching — for clarity, direction and momentum.\n• Past Life Regression — for curiosity about the deeper roots of who you are.\n• Narcissistic Abuse Recovery — for rebuilding after difficult relationships.\n• Hypnotherapy — for stress, self-doubt and a wish for inner calm.\n\nIf you’d like a considered suggestion, the assessment reflects which of these may fit you best.',
    cards: [
      { kind: 'link', label: 'Take the assessment', href: '/discover-your-path' },
      { kind: 'link', label: 'Browse all programmes', href: '#programmes' },
    ],
    cta: true,
    quick: ['I want to understand myself better.', 'I want to speak with Shanthi.'],
  },

  'low-mood': {
    text:
      'Thank you for telling me that — it took courage, and I’m genuinely glad you did. When everything feels heavy or colourless, even naming it out loud matters.\n\nI’m a demonstration companion, so I can’t offer clinical support — but please hear this: if things ever feel unbearable, reaching out to a qualified professional or a trusted person near you is an act of strength, never weakness. Whenever you’re ready, Shanthi’s work offers gentle, self-paced support — and her clarity call is a quiet place to simply be heard.',
    cards: [
      { kind: 'link', label: 'Begin the self-discovery assessment', href: '/discover-your-path' },
    ],
    cta: true,
    quick: ['I want to speak with Shanthi.', 'I want to understand myself better.'],
  },

  partner: {
    text:
      'That longing is deeply human — wanting a partner who truly fits, and feeling weary of waiting or trying. Often the search says less about your worth, and more about old patterns: what felt familiar, who felt like home, the parts of us still asking to be chosen.\n\nShanthi’s Inner Child Healing and Life Mastery Coaching both work on this ground — not to hurry love along, but to help you meet it from a fuller, steadier place.',
    cards: [
      { kind: 'programme', id: 'inner-child-healing' },
      { kind: 'programme', id: 'life-mastery-coaching' },
    ],
    cta: true,
    quick: ['I want to understand myself better.', 'I want to speak with Shanthi.'],
  },

  'toxic-people': {
    text:
      'I hear you — carrying other people’s negativity can quietly wear a person down. Wanting distance from it isn’t selfish; it’s self-preservation.\n\nThis is precisely the terrain of Shanthi’s Narcissistic Abuse Recovery work: recognising manipulative dynamics, rebuilding boundaries, and finding your own voice again — at a pace that never rushes you.',
    cards: [
      { kind: 'programme', id: 'narcissistic-abuse-recovery' },
      { kind: 'link', label: 'Read the recovery FAQ', href: '/discover-your-path#faq' },
    ],
    cta: true,
    quick: ['I am experiencing relationship challenges.', 'I want to speak with Shanthi.'],
  },

  career: {
    text:
      'Career struggles touch everything — identity, security, the feeling of moving forward. Being stuck or stretched there is exhausting, and it rarely means you lack talent; more often, something deeper is asking for a different direction.\n\nShanthi’s Life Mastery Coaching is built for exactly this kind of crossroads — clarity, direction and gentle momentum — and the Discover Your Path assessment is a soft place to start sorting signal from noise.',
    cards: [
      { kind: 'programme', id: 'life-mastery-coaching' },
      { kind: 'link', label: 'Take the self-discovery assessment', href: '/discover-your-path' },
    ],
    cta: true,
    quick: ['I feel stuck in life.', 'I want to speak with Shanthi.'],
  },

  sleep: {
    text:
      'Nights can be the loudest hours, can’t they — a tired body with a mind that won’t settle. While I can’t offer medical guidance, gentle things often help: a slower wind-down, less light before bed, and kinder thoughts to fall asleep to.\n\nUnderneath it all, sleeplessness often points to something asking for attention in the day. Shanthi’s hypnotherapy work is one route people use to quieten that inner noise.',
    cards: [{ kind: 'programme', id: 'hypnotherapy' }],
    cta: true,
    quick: ['Overthinking is exhausting me.', 'I want to speak with Shanthi.'],
  },

  overthinking: {
    text:
      'Overthinking is exhausting — the same thoughts circling until you’re drained. It is rarely a flaw in you; it’s a mind trying very hard to keep you safe.\n\nHypnotherapy and inner-child work are two of the gentlest ways people learn to turn that volume down — not to silence your mind, but to help it trust that it can rest.',
    cards: [
      { kind: 'programme', id: 'hypnotherapy' },
      { kind: 'programme', id: 'inner-child-healing' },
    ],
    cta: true,
    quick: ['I can’t sleep at night.', 'I want to speak with Shanthi.'],
  },

  confidence: {
    text:
      'Losing confidence can feel like misplacing something vital you once had — but it isn’t gone, only buried under experiences that shook your sense of worth.\n\nMuch of this traces back to earlier chapters — learning, somewhere along the way, that you were “too much” or “not enough”. Inner Child Healing and Life Mastery Coaching both work at exactly this depth: rebuilding the way you speak to yourself.',
    cards: [
      { kind: 'programme', id: 'inner-child-healing' },
      { kind: 'programme', id: 'life-mastery-coaching' },
    ],
    cta: true,
    quick: ['I want to understand myself better.', 'I want to speak with Shanthi.'],
  },

  stuck: {
    text:
      'Feeling stuck is its own kind of fatigue — days moving while you stand still. It’s often a sign that an old chapter has ended before the next one has a name.\n\nThe Discover Your Path assessment was made for moments like this: a quiet set of questions that reflects back what might be asking for change — and a clarity call with Shanthi if you’d like a human voice beside you.',
    cards: [{ kind: 'link', label: 'Begin your self-discovery journey', href: '/discover-your-path' }],
    cta: true,
    quick: ['I am struggling with my career.', 'I want to speak with Shanthi.'],
  },

  india: {
    text:
      'How lovely — there’s a special ease in finding this close to home. Shanthi’s work grows from Indian soil, with group experiences in places like Vizag, Pondicherry and Kakinada, and the free clarity call is the warmest way to begin — a conversation where you can ask anything, including how sessions work, directly.\n\nWhat would you like to explore in the meantime?',
    cards: [{ kind: 'link', label: 'Book your free clarity call', href: '#contact' }],
    cta: true,
    quick: ['Help me discover the right programme.', 'I want to speak with Shanthi.'],
  },

  international: {
    text:
      'Welcome — how wonderful that this journey has crossed borders to reach here. Shanthi welcomes enquiries from outside India too, and the free clarity call is the easiest place to explore how working together could fit your location and timings.\n\nI’d never want to guess practical details on your behalf — session formats and scheduling are best confirmed with Shanthi herself. In the meantime, I’m very glad you’re here.',
    cards: [{ kind: 'link', label: 'Book your free clarity call', href: '#contact' }],
    cta: true,
    quick: ['Help me discover the right programme.', 'I want to speak with Shanthi.'],
  },

  wellbeing: {
    text:
      'It sounds like things have been heavy lately — and you deserve support that meets that gently. While I can’t offer clinical guidance, I can share that Shanthi’s work is paced entirely around safety, choice and collaboration, so nothing ever moves faster than you choose.\n\nMany people begin with the self-discovery assessment — a private way to notice what’s asking for attention — or simply with a quiet conversation with Shanthi herself.',
    cards: [
      { kind: 'link', label: 'Begin the self-discovery assessment', href: '/discover-your-path' },
    ],
    cta: true,
    quick: ['I want to speak with Shanthi.', 'Help me discover the right programme.'],
  },

  thanks: {
    text:
      'You’re very welcome — it’s a privilege to walk alongside you, even in this small way. Whenever a question surfaces, I’ll be here. And if you’d ever like a human presence, Shanthi’s free clarity call is only ever one click away.',
    quick: ['I want to speak with Shanthi.'],
  },

  fallback: {
    text:
      'Thank you for sharing that. I want to honour it with a considered answer rather than a quick one — and while I’m only a demonstration companion for now, there are a few gentle places we could explore together.',
    cards: [
      { kind: 'link', label: 'Discover Your Path assessment', href: '/discover-your-path' },
      { kind: 'link', label: 'Frequently asked questions', href: '/discover-your-path#faq' },
      { kind: 'link', label: 'Meet Shanthi', href: '#about' },
    ],
    cta: true,
    quick: STARTERS.slice(0, 3).map((s) => s.label),
    more: true,
  },
};

const RULES = [
  { id: 'international', words: ['outside india', 'outside of india', 'abroad', 'international', 'overseas', 'not in india', 'another country', 'different country', 'nri', 'foreign'] },
  { id: 'india', words: ['i am indian', 'i am from india', 'living in india', 'based in india', 'indian here'] },
  { id: 'low-mood', words: ['depress', 'feeling low', 'very low', 'low mood', 'hopeless', 'empty', 'numb', 'no energy', 'lost interest', 'unhappy', 'miserable', 'crying'] },
  { id: 'sleep', words: ['sleep', 'insomnia', 'awake at night', 'sleepless', 'nightmare', 'rest at night'] },
  { id: 'career', words: ['career', 'job', 'workplace', 'work pressure', 'work stress', 'profession', 'promotion', 'resign', 'fired', 'career change'] },
  { id: 'partner', words: ['good partner', 'find a partner', 'right partner', 'find love', 'soulmate', 'dating', 'still single', 'i am single'] },
  { id: 'toxic-people', words: ['toxic', 'narcissis', 'manipulat', 'gaslight', 'draining people', 'negative people', 'emotional abuse', 'verbal abuse', 'boundaries', 'boundary'] },
  { id: 'overthinking', words: ['overthink', 'racing thought', 'stop thinking', 'thoughts keep', 'mind wont stop', 'mind won’t stop'] },
  { id: 'confidence', words: ['confidence', 'self-esteem', 'self esteem', 'self-worth', 'self worth', 'not good enough', 'insecure', 'doubt myself'] },
  { id: 'stuck', words: ['stuck', 'stagnant', 'no direction', 'no purpose', 'aimless', 'what am i doing', 'meaningless'] },
  { id: 'understand-self', words: ['understand myself', 'know myself', 'self-discovery', 'self discovery', 'who am i', 'confused', 'lost', 'clarity about myself', 'better myself', 'personal growth', 'grow'] },
  { id: 'inner-child', words: ['inner child', 'inner-child', 'childhood', 'child healing', 'young', 'little one', 'early years', 'childhood-related'] },
  { id: 'relationships', words: ['relationship', 'partner', 'marriage', 'family', 'brother', 'sister', 'parents', 'divorce', 'breakup', 'love'] },
  { id: 'hypnotherapy', words: ['hypno', 'hypnosis', 'trance', 'subconscious', 'meditation-like', 'remain aware'] },
  { id: 'regression', words: ['past life', 'regression', 'reincarnation', 'previous life', 'past-life'] },
  { id: 'find-programme', words: ['which programme', 'right programme', 'programme for me', 'recommend', 'suggest', 'which therapy', 'options', 'what do you offer', 'services', 'programmes'] },
  { id: 'speak-shanthi', words: ['speak with shanthi', 'talk to shanthi', 'meet shanthi', 'call shanthi', 'human', 'real person', 'speak to someone', 'talk to someone'] },
  { id: 'about', words: ['who is shanthi', 'about shanthi', 'shanthi akula', 'her story', 'her approach', 'qualifications', 'experience with shanthi', 'about her'] },
  { id: 'booking', words: ['book', 'booking', 'appointment', 'session', 'sessions', 'schedule', 'free call', 'clarity call', 'consultation', 'price', 'cost', 'fees', 'charges', 'online'] },
  { id: 'assessment', words: ['assessment', 'discover your path', 'questionnaire', 'quiz', 'test', 'survey', 'self-discovery journey'] },
  { id: 'faq', words: ['faq', 'question', 'questions', 'answer', 'answers', 'doubt', 'doubts', 'wondering'] },
  { id: 'wellbeing', words: ['anxious', 'anxiety', 'stress', 'stressed', 'sad', 'overwhelmed', 'panic', 'fear', 'afraid', 'pain', 'hurt', 'trauma', 'grief', 'loss', 'lonely', 'alone', 'tired', 'struggling', 'suffering', 'heavy'] },
  { id: 'thanks', words: ['thank', 'thanks', 'grateful', 'appreciate'] },
  { id: 'greeting', words: ['hello', 'hi ', 'hey', 'good morning', 'good evening', 'namaste', 'hi!', 'hello!'] },
];

/**
 * Demonstration reply builder. Replace with a real AI call of the same shape.
 * @param {string} input
 * @returns {import('./companion').CompanionReply}
 */
export function getReply(input) {
  const q = (input || '').toLowerCase();
  if (!q.trim()) return FLOWS.fallback;

  for (const rule of RULES) {
    if (rule.words.some((w) => q.includes(w))) {
      return FLOWS[rule.id] || FLOWS.fallback;
    }
  }
  return FLOWS.fallback;
}

/** Starter label -> flow id (used by starter cards and quick replies). */
export function replyForStarter(label) {
  const s = STARTERS.find((x) => x.label === label);
  if (s && FLOWS[s.id]) return FLOWS[s.id];
  return getReply(label);
}

export { FLOWS };
