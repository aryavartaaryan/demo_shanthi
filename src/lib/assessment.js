/**
 * Discover Your Path — self-discovery assessment.
 *
 * The data model is intentionally structured like an AI prompt/response
 * contract so a real model can be plugged in later:
 *   QUESTIONS  -> the interview script
 *   answers    -> { [questionId]: { optionLabels: string[], text: string } }
 *   buildReflection(answers) -> a ReflectionReport object
 *
 * The current builder is deterministic demonstration logic. Every report it
 * produces is labelled as demonstration content in the UI.
 */

export const CATEGORIES = [
  { id: 'emotional', letter: 'A', title: 'Emotional Wellbeing', note: 'How your inner weather has been feeling lately.' },
  { id: 'childhood', letter: 'B', title: 'Childhood Experiences', note: 'Gently, and only what you choose to revisit.' },
  { id: 'relationships', letter: 'C', title: 'Relationships', note: 'The patterns that show up between you and others.' },
  { id: 'confidence', letter: 'D', title: 'Self-Confidence', note: 'The voice that either lifts you or holds you back.' },
  { id: 'challenges', letter: 'E', title: 'Life Challenges', note: 'Where life feels heavy, stuck or unclear right now.' },
  { id: 'transformation', letter: 'F', title: 'Personal Transformation', note: 'What you are moving toward — not away from.' },
];

/* Option shorthand: [label, weights by programme id, theme tags] */
const O = (label, weight, tags, note) => ({ label, weight, tags, note });

export const QUESTIONS = [
  /* — A · Emotional Wellbeing — */
  {
    id: 'a1',
    category: 'emotional',
    type: 'multi',
    prompt: 'What has been troubling you the most recently?',
    helper: 'Select everything that feels true. There is no right answer.',
    options: [
      O('Emotional challenges', { 'inner-child-healing': 2, hypnotherapy: 1 }, ['emotional-overwhelm'], 'emotional challenges'),
      O('Relationship difficulties', { 'narcissistic-abuse-recovery': 2, 'inner-child-healing': 1 }, ['relationships-hard'], 'relationship difficulties'),
      O('Childhood-related experiences', { 'inner-child-healing': 3 }, ['childhood-reflection'], 'childhood-related experiences'),
      O('Lack of confidence', { 'life-mastery-coaching': 2, hypnotherapy: 1 }, ['self-doubt'], 'a lack of confidence'),
      O('Stress and uncertainty', { 'life-mastery-coaching': 2, hypnotherapy: 2 }, ['stress'], 'stress and uncertainty'),
      O('Feeling disconnected from myself', { 'inner-child-healing': 2, 'past-life-regression': 1 }, ['disconnection'], 'feeling disconnected from yourself'),
      O('Something else', {}, ['open'], 'something else entirely'),
    ],
  },
  {
    id: 'a2',
    category: 'emotional',
    type: 'frequency',
    prompt: 'How often have you felt overwhelmed by your emotions lately?',
    options: [
      O('Very frequently', { 'inner-child-healing': 2, hypnotherapy: 2 }, ['emotional-overwhelm']),
      O('Sometimes', { hypnotherapy: 1 }, ['emotional-overwhelm']),
      O('Rarely', {}, ['steady']),
      O('Never', {}, ['steady']),
      O('Prefer not to answer', {}, ['skip']),
    ],
  },
  {
    id: 'a3',
    category: 'emotional',
    type: 'single',
    prompt: 'How easy is it for you to put your feelings into words?',
    helper: 'Some of us feel things deeply but find them hard to name — that is more common than you might think.',
    options: [
      O('Quite easy', {}, ['expression-open']),
      O('It varies from day to day', { 'inner-child-healing': 1 }, ['expression']),
      O('Difficult — my feelings tend to stay unspoken', { 'inner-child-healing': 2, hypnotherapy: 1 }, ['expression']),
      O('I tend to keep everything inside', { 'inner-child-healing': 2, hypnotherapy: 1 }, ['expression', 'emotional-overwhelm']),
      O('Prefer not to answer', {}, ['skip']),
    ],
    text: { label: 'Anything you would like to note for yourself?', placeholder: 'Optional — only if it feels right.' },
  },

  /* — B · Childhood Experiences — */
  {
    id: 'b1',
    category: 'childhood',
    type: 'single',
    prompt: 'Do you find yourself reflecting on childhood experiences that still shape how you feel today?',
    helper: 'You never need to share what happened — only whether these reflections feel present.',
    options: [
      O('Yes, quite often', { 'inner-child-healing': 3 }, ['childhood-reflection']),
      O('Sometimes', { 'inner-child-healing': 2 }, ['childhood-reflection']),
      O('Rarely', { 'inner-child-healing': 1 }, []),
      O('Not really', {}, []),
      O('Prefer not to answer', {}, ['skip']),
    ],
  },
  {
    id: 'b2',
    category: 'childhood',
    type: 'multi',
    prompt: 'Looking back, which of these feel familiar?',
    helper: 'Choose only what feels comfortable. Skip anything that does not.',
    options: [
      O('I often felt unheard', { 'inner-child-healing': 2 }, ['childhood-reflection', 'expression']),
      O('I learned to hide my feelings', { 'inner-child-healing': 2 }, ['expression', 'childhood-reflection']),
      O('I took on adult roles early', { 'inner-child-healing': 2 }, ['childhood-reflection', 'people-pleasing']),
      O('I felt deeply understood and supported', {}, ['steady']),
      O('My early memories feel distant or unclear', { 'past-life-regression': 1, 'inner-child-healing': 1 }, ['curiosity']),
      O('Prefer not to answer', {}, ['skip']),
    ],
  },
  {
    id: 'b3',
    category: 'childhood',
    type: 'text',
    prompt: 'Is there anything about your early years you would like to note for your own reflection?',
    helper: 'This stays on your screen only, and you can leave it blank.',
    text: { label: 'Your note', placeholder: 'Optional — share only what feels comfortable.' },
    options: [],
  },

  /* — C · Relationships — */
  {
    id: 'c1',
    category: 'relationships',
    type: 'frequency',
    prompt: 'Do you notice yourself repeating similar patterns in relationships?',
    options: [
      O('Very frequently', { 'narcissistic-abuse-recovery': 2, 'inner-child-healing': 2 }, ['patterns', 'relationships-hard']),
      O('Sometimes', { 'inner-child-healing': 1 }, ['patterns']),
      O('Rarely', {}, []),
      O('Never', {}, []),
      O('Prefer not to answer', {}, ['skip']),
    ],
  },
  {
    id: 'c2',
    category: 'relationships',
    type: 'multi',
    prompt: 'Which relationship experiences feel familiar to you?',
    options: [
      O('Difficulty saying no', { 'narcissistic-abuse-recovery': 1, 'life-mastery-coaching': 1 }, ['boundaries', 'people-pleasing']),
      O('Losing myself in relationships', { 'inner-child-healing': 2 }, ['boundaries', 'self-worth']),
      O('Attracting the same kind of dynamic', { 'narcissistic-abuse-recovery': 2 }, ['patterns', 'relationships-hard']),
      O('Struggling to trust', { 'narcissistic-abuse-recovery': 2, 'inner-child-healing': 1 }, ['trust', 'relationships-hard']),
      O('Giving more than I receive', { 'narcissistic-abuse-recovery': 1 }, ['people-pleasing', 'boundaries']),
      O('None of these feel true', {}, ['steady']),
      O('Prefer not to answer', {}, ['skip']),
    ],
  },
  {
    id: 'c3',
    category: 'relationships',
    type: 'single',
    prompt: 'How comfortable are you setting boundaries with people close to you?',
    options: [
      O('Very comfortable', {}, ['steady']),
      O('It depends on the person', { 'life-mastery-coaching': 1 }, ['boundaries']),
      O('Difficult — I often say yes when I mean no', { 'narcissistic-abuse-recovery': 2, 'life-mastery-coaching': 1 }, ['boundaries', 'people-pleasing']),
      O('Prefer not to answer', {}, ['skip']),
    ],
  },

  /* — D · Self-Confidence — */
  {
    id: 'd1',
    category: 'confidence',
    type: 'frequency',
    prompt: 'How often does self-doubt influence your decisions?',
    options: [
      O('Very frequently', { 'life-mastery-coaching': 2, hypnotherapy: 2 }, ['self-doubt']),
      O('Sometimes', { 'life-mastery-coaching': 1 }, ['self-doubt']),
      O('Rarely', {}, ['steady']),
      O('Never', {}, ['steady']),
      O('Prefer not to answer', {}, ['skip']),
    ],
  },
  {
    id: 'd2',
    category: 'confidence',
    type: 'multi',
    prompt: 'Where does your inner critic show up most?',
    options: [
      O('Work and achievement', { 'life-mastery-coaching': 2 }, ['self-doubt']),
      O('Relationships', { 'inner-child-healing': 1, 'narcissistic-abuse-recovery': 1 }, ['relationships-hard']),
      O('How I look after myself', { hypnotherapy: 1, 'inner-child-healing': 1 }, ['self-worth']),
      O('Big life decisions', { 'life-mastery-coaching': 2 }, ['self-doubt', 'clarity']),
      O('My creative expression', { 'life-mastery-coaching': 1 }, ['self-worth']),
      O('Prefer not to answer', {}, ['skip']),
    ],
  },
  {
    id: 'd3',
    category: 'confidence',
    type: 'single',
    prompt: 'How would you describe your sense of self-worth right now?',
    options: [
      O('Steady and kind', {}, ['steady']),
      O('Shaky, but growing', { 'inner-child-healing': 1, 'life-mastery-coaching': 1 }, ['self-worth']),
      O('Often dependent on others’ approval', { 'inner-child-healing': 2, 'narcissistic-abuse-recovery': 1 }, ['self-worth', 'people-pleasing']),
      O('Hard to put into words', { 'inner-child-healing': 2 }, ['self-worth', 'expression']),
      O('Prefer not to answer', {}, ['skip']),
    ],
  },

  /* — E · Life Challenges — */
  {
    id: 'e1',
    category: 'challenges',
    type: 'multi',
    prompt: 'Which of these feel present in your life right now?',
    options: [
      O('Stress that does not switch off', { hypnotherapy: 2, 'life-mastery-coaching': 1 }, ['stress']),
      O('A major life transition', { 'life-mastery-coaching': 2 }, ['transition']),
      O('Feeling stuck', { 'life-mastery-coaching': 2, 'past-life-regression': 1 }, ['stuck']),
      O('Wanting more clarity', { 'life-mastery-coaching': 2 }, ['clarity']),
      O('Difficulty moving forward', { 'life-mastery-coaching': 1, 'inner-child-healing': 1 }, ['stuck']),
      O('Prefer not to answer', {}, ['skip']),
    ],
  },
  {
    id: 'e2',
    category: 'challenges',
    type: 'frequency',
    prompt: 'How often do you feel disconnected from yourself — as if you are watching your own life from the outside?',
    options: [
      O('Very frequently', { 'inner-child-healing': 2, 'past-life-regression': 1 }, ['disconnection']),
      O('Sometimes', { 'inner-child-healing': 1 }, ['disconnection']),
      O('Rarely', {}, ['steady']),
      O('Never', {}, ['steady']),
      O('Prefer not to answer', {}, ['skip']),
    ],
  },
  {
    id: 'e3',
    category: 'challenges',
    type: 'single',
    prompt: 'If one area could shift first, which would it be?',
    options: [
      O('My emotional wellbeing', { 'inner-child-healing': 2, hypnotherapy: 1 }, ['emotional-overwhelm']),
      O('My relationships', { 'narcissistic-abuse-recovery': 2 }, ['relationships-hard']),
      O('My confidence', { 'life-mastery-coaching': 2, hypnotherapy: 1 }, ['self-doubt']),
      O('My sense of direction', { 'life-mastery-coaching': 2 }, ['clarity']),
      O('My relationship with my past', { 'inner-child-healing': 2, 'past-life-regression': 1 }, ['childhood-reflection']),
      O('Prefer not to answer', {}, ['skip']),
    ],
  },

  /* — F · Personal Transformation — */
  {
    id: 'f1',
    category: 'transformation',
    type: 'multi',
    prompt: 'What would you most like to experience in your life?',
    helper: 'Choose as many as speak to you.',
    options: [
      O('Emotional freedom', { 'inner-child-healing': 2, hypnotherapy: 1 }, ['emotional-overwhelm']),
      O('Stronger self-confidence', { 'life-mastery-coaching': 2 }, ['self-doubt']),
      O('Healthier relationships', { 'narcissistic-abuse-recovery': 2 }, ['relationships-hard']),
      O('Greater clarity', { 'life-mastery-coaching': 2 }, ['clarity']),
      O('Personal transformation', { 'past-life-regression': 1, 'life-mastery-coaching': 1 }, ['transformation']),
      O('Better understanding of myself', { 'past-life-regression': 2, 'inner-child-healing': 1 }, ['curiosity', 'transformation']),
    ],
    text: { label: 'Something else you long for?', placeholder: 'Optional — in your own words.' },
  },
  {
    id: 'f2',
    category: 'transformation',
    type: 'single',
    prompt: 'What does a fulfilling life mean to you right now?',
    options: [
      O('Peace within myself', { hypnotherapy: 1, 'inner-child-healing': 1 }, ['inner-calm']),
      O('Meaningful relationships', { 'narcissistic-abuse-recovery': 1 }, ['relationships-hard']),
      O('Purpose and growth', { 'life-mastery-coaching': 2 }, ['transformation']),
      O('Freedom to be myself', { 'inner-child-healing': 2 }, ['self-worth']),
      O('Stability and calm', { hypnotherapy: 2 }, ['stress', 'inner-calm']),
      O('Prefer not to answer', {}, ['skip']),
    ],
  },
  {
    id: 'f3',
    category: 'transformation',
    type: 'single',
    prompt: 'What kind of support are you looking for?',
    helper: 'This simply helps frame what follows — it is not a commitment.',
    options: [
      O('Gentle guidance', { 'inner-child-healing': 1 }, []),
      O('Deeper exploratory work', { 'past-life-regression': 2 }, ['curiosity']),
      O('Practical tools and structure', { 'life-mastery-coaching': 2 }, ['clarity']),
      O('A calm, listening space', { hypnotherapy: 2, 'inner-child-healing': 1 }, ['inner-calm']),
      O('Not sure yet', { 'life-mastery-coaching': 1 }, ['clarity']),
      O('Prefer not to answer', {}, ['skip']),
    ],
  },
];

export const TOTAL_QUESTIONS = QUESTIONS.length;

const THEME_COPY = {
  'emotional-overwhelm': {
    pattern: 'Emotional intensity surfaced more than once in your answers — feelings that arrive strongly and can be hard to set down.',
    reflect: 'When your emotions feel most intense, what do you usually ask of yourself in that moment?',
  },
  expression: {
    pattern: 'You shared that feelings can be difficult to name or voice. Many people carry a rich inner world that rarely gets spoken aloud.',
    reflect: 'If your unspoken feelings had a safe place to land, what might they say first?',
  },
  'childhood-reflection': {
    pattern: 'Earlier experiences appear as a meaningful thread in your reflections — not as a verdict on the past, but as context for the present.',
    reflect: 'What did the younger version of you most need to hear — and who says it now?',
  },
  patterns: {
    pattern: 'You recognised recurring patterns in your relationships — a sign of real self-awareness, and often the first step toward choosing differently.',
    reflect: 'Which of these patterns feels oldest, and which feels most ready to change?',
  },
  boundaries: {
    pattern: 'Boundaries came up as a living theme — the space between honouring others and honouring yourself.',
    reflect: 'Where in your life would a kind, clear “no” create room for a truer “yes”?',
  },
  'people-pleasing': {
    pattern: 'A tendency to give more than you receive appeared in your answers — generosity that may sometimes leave you unseen.',
    reflect: 'What are you afraid might happen if you let yourself come first?',
  },
  trust: {
    pattern: 'Trust showed up as tender ground in your relationships — something earned slowly and worth protecting.',
    reflect: 'What would it feel like to trust yourself first?',
  },
  'relationships-hard': {
    pattern: 'Relationships are carrying real weight for you right now. Naming that honestly is already a form of care.',
    reflect: 'What does the relationship you long for feel like — not look like?',
  },
  'self-doubt': {
    pattern: 'Self-doubt appears as a recurring voice in your decisions — quieter on some days, louder on others.',
    reflect: 'If self-doubt were a weather pattern rather than the truth, what would the forecast say this month?',
  },
  'self-worth': {
    pattern: 'Your sense of self-worth surfaced as something in motion — not fixed, and worth tending.',
    reflect: 'Whose voice do you hear when you feel “not enough” — and whose would you rather hear?',
  },
  stress: {
    pattern: 'Stress has been a frequent companion lately — the kind that follows you into quiet moments.',
    reflect: 'Where in your week does your nervous system get a true pause?',
  },
  stuck: {
    pattern: 'Feeling stuck or slowed down came through your answers — less a failure, more a sign something wants attention.',
    reflect: 'If being stuck had a message rather than a meaning, what would it be?',
  },
  clarity: {
    pattern: 'A wish for clarity runs through what you shared — wanting to see the next step, not the whole staircase.',
    reflect: 'What do you already know, but have not yet said out loud?',
  },
  transition: {
    pattern: 'You are moving through change. Transitions ask for patience with the in-between.',
    reflect: 'What are you leaving behind — and what are you walking toward?',
  },
  disconnection: {
    pattern: 'Moments of feeling disconnected from yourself appeared — a quiet signal that parts of you are asking for attention.',
    reflect: 'When did you last feel most like yourself?',
  },
  transformation: {
    pattern: 'A desire for genuine transformation runs through your answers — not quick fixes, but real change.',
    reflect: 'What would become possible if you trusted your own pace?',
  },
  curiosity: {
    pattern: 'Curiosity about your deeper story is present — a wish to understand yourself more fully.',
    reflect: 'What question about yourself are you most drawn to explore?',
  },
  'inner-calm': {
    pattern: 'Inner calm is something you are actively seeking — a steadier baseline beneath the noise.',
    reflect: 'What does your calmest day of the past year have in common?',
  },
  steady: {
    pattern: 'Several of your answers carry steadiness — resources and resilience are already part of your story.',
    reflect: 'Which of your strengths do you most want to carry into this next chapter?',
  },
};

const NEXT_STEPS = [
  { themes: ['emotional-overwhelm', 'expression', 'disconnection'], step: 'Begin a simple feelings journal — two minutes a day, no polish required. Naming an emotion gently reduces its grip.' },
  { themes: ['childhood-reflection', 'self-worth'], step: 'Practice self-compassion breaks: when something hard arises, pause and ask what you needed then — and offer it to yourself now.' },
  { themes: ['boundaries', 'people-pleasing', 'relationships-hard', 'trust'], step: 'Try one small boundary this week that is kind to you and clear to others. Notice how it feels in your body.' },
  { themes: ['self-doubt', 'clarity', 'stuck', 'transition'], step: 'Write down three decisions you made well this year. Evidence softens the inner critic over time.' },
  { themes: ['stress', 'inner-calm'], step: 'Protect ten quiet minutes daily — breath, a walk without your phone, or a pause before sleep. Consistency matters more than duration.' },
  { themes: ['curiosity', 'transformation'], step: 'Keep a “noticing” note of recurring dreams, images or questions. Patterns often speak softly at first.' },
];

const PROGRAMME_ORDER = ['inner-child-healing', 'life-mastery-coaching', 'past-life-regression', 'narcissistic-abuse-recovery', 'hypnotherapy'];

const PROGRAMME_REASONS = {
  'inner-child-healing': 'Your reflections touch on early experiences, emotional patterns and the way old stories can echo into today. Inner Child Healing offers a gentle, paced way to meet those parts with care.',
  'life-mastery-coaching': 'You are looking for direction, structure and momentum. Life Mastery Coaching brings practical clarity to the questions you are carrying.',
  'past-life-regression': 'A sense of curiosity about the deeper roots of who you are runs through your answers. Past Life Regression is one exploratory way to hold those questions.',
  'narcissistic-abuse-recovery': 'You described relationship dynamics that left real marks — boundaries, trust and giving more than you received. Recovery support is paced around exactly these themes.',
  hypnotherapy: 'Stress, self-doubt and a wish for inner calm are present in what you shared. Hypnotherapy works with the quieter layers of the mind to support steadier ground.',
};

/**
 * Build the demonstration reflection report.
 * Deterministic and rule-based — designed to be replaced by a real AI call
 * (keep the same report shape).
 */
export function buildReflection(answers) {
  const scores = Object.fromEntries(PROGRAMME_ORDER.map((id) => [id, 0]));
  const themeCounts = {};
  const shared = CATEGORIES.map((cat) => {
    const rows = QUESTIONS.filter((q) => q.category === cat.id).map((q) => {
      const a = answers[q.id];
      const labels = a?.optionLabels?.length ? a.optionLabels : a?.skipped ? ['Skipped'] : a ? ['—'] : ['Not answered'];
      return { prompt: q.prompt, labels, text: a?.text || '' };
    });
    return { category: cat, rows };
  });

  for (const q of QUESTIONS) {
    const a = answers[q.id];
    if (!a) continue;
    for (const opt of q.options || []) {
      if (!a.optionLabels?.includes(opt.label)) continue;
      for (const [pid, w] of Object.entries(opt.weight || {})) {
        if (pid in scores) scores[pid] += w;
      }
      for (const t of opt.tags || []) themeCounts[t] = (themeCounts[t] || 0) + 1;
    }
  }

  const themes = Object.entries(themeCounts)
    .filter(([t]) => t !== 'skip')
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4)
    .map(([t]) => t);

  const patterns = themes.map((t) => THEME_COPY[t]?.pattern).filter(Boolean).slice(0, 3);
  const reflections = themes.map((t) => THEME_COPY[t]?.reflect).filter(Boolean).slice(0, 3);
  const nextSteps = NEXT_STEPS.filter((s) => s.themes.some((t) => themes.includes(t))).slice(0, 4).map((s) => s.step);

  const recommendations = PROGRAMME_ORDER.map((id) => ({ id, score: scores[id] }))
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((r) => ({ id: r.id, reason: PROGRAMME_REASONS[r.id] }));

  return {
    kind: 'demonstration',
    shared,
    patterns: patterns.length ? patterns : [THEME_COPY.steady.pattern],
    reflections: reflections.length ? reflections : [THEME_COPY.steady.reflect],
    nextSteps: nextSteps.length ? nextSteps : ['Take a quiet moment this week to notice what feels most alive in you. Awareness itself is a beginning.'],
    recommendations,
  };
}
