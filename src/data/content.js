// ============================================================
// SHANTHI AKULA — Site content
// All biographical details, testimonials and links are drawn
// from Shanthi's existing public website (transformwithshanthi.vercel.app).
// Programme descriptions are intentionally non-specific: no
// certifications, durations, prices, results or guarantees are claimed.
// ============================================================

export const booking = {
  calendlyUrl:
    'https://calendly.com/shanthi-studio-discovery-call-with-life-coach-regression-therapist',
  email: 'adpsanthi.akula@gmail.com',
  instagram: {
    url: 'https://www.instagram.com/shanthi_akula_/',
    handle: '@shanthi_akula_',
  },
};

export const brand = {
  name: 'Shanthi Akula',
  monogram: 'SA',
  tagline: 'Transformation begins when you reconnect with yourself.',
  roles: [
    'Hypnotherapist',
    'Past Life Regression Therapist',
    'Life Mastery Coach',
    'Narcissistic Abuse Recovery Expert',
  ],
  credentials: [
    'Globally Accredited Therapist',
    'Hypnotherapist',
    'Past Life Regression Therapist',
    'Life Mastery Coach',
    'Narcissistic Abuse Recovery Expert',
  ],
};

export const navLinks = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About Shanthi', href: '#about', id: 'about' },
  { label: 'Therapies & Programmes', href: '#programmes', id: 'programmes', mega: true },
  { label: 'My Approach', href: '#approach', id: 'approach' },
  { label: 'Testimonials', href: '#testimonials', id: 'testimonials' },
  { label: 'Group Sessions', href: '#groups', id: 'groups' },
  { label: 'FAQs', href: '/discover-your-path#faq', id: 'faqs' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export const sectionIds = ['home', 'philosophy', 'about', 'programmes', 'approach', 'testimonials', 'groups', 'contact'];

// ---------- Programmes ----------
// `image` = card image, `heroImage` = modal banner, `thumb` = mega-menu thumbnail
export const programmes = [
  {
    id: 'inner-child-healing',
    order: '01',
    name: 'Inner Child Healing',
    eyebrow: 'The Journey Inward',
    featured: true,
    chip: 'Start Here',
    cardDescription:
      'A gentle homecoming to the part of you that learned to survive — and still longs to feel safe, seen and whole.',
    image: '/images/nature/forest-sunrays.webp',
    heroImage: '/images/nature/forest-sunrays.webp',
    thumb: '/images/nature/forest-sunrays.webp',
    megaDescription: 'Return to the parts of you that still wait to be heard.',
    lead: 'Before you learned who you had to become, you were simply yourself. This is where that self is welcomed back.',
    body: [
      'Many of the patterns that shape our present — the fear of being too much, the habit of shrinking, the relationships that echo old hurts — began long before we had words for them. Inner child healing offers a safe way to turn toward those earlier experiences, not to relive them, but to finally give them the care they were asking for.',
      'Working together through conversation, guided reflection and carefully held regression-style practice, the work moves at the pace you choose. The aim is not to fix you — you were never broken. It is to release what you have carried alone, and to let a steadier, freer sense of self take its place.',
    ],
    offers: [
      'Understanding the emotional patterns that began in childhood',
      'A safe, guided return to the experiences that shaped you',
      'Releasing old beliefs carried quietly into adulthood',
      'Rebuilding trust with your own needs and feelings',
      'Closing the inner gap between who you are and who you are becoming',
    ],
    note: 'This programme is offered as a compassionate, trauma-aware accompaniment — not a substitute for medical or emergency care.',
  },
  {
    id: 'life-mastery-coaching',
    order: '02',
    name: 'Life Mastery Coaching',
    eyebrow: 'Bespoke Coaching',
    chip: null,
    cardDescription:
      'Clarity of purpose, honest goals and a life that finally feels like your own — built one deliberate step at a time.',
    image: '/images/nature/lake-teal.webp',
    heroImage: '/images/nature/lake-teal.webp',
    thumb: '/images/nature/lake-teal.webp',
    megaDescription: 'Purpose, direction and a life led on your own terms.',
    lead: 'A transformative path toward your fullest potential — purpose, goals, relationships and well-being, guided toward a life that feels harmonious and truly yours.',
    body: [
      'Life mastery is not about doing more. It is about knowing what matters to you, and learning to move through life with intention rather than autopilot. Coaching here is warm and direct — a partnership of honest conversations, clear perspective and practical steps that fit your real life.',
      'Whether you are standing at a crossroads, rebuilding after a hard season, or simply ready for a more deliberate chapter, the work is shaped entirely around you: your values, your pace, your definition of a life well lived.',
    ],
    offers: [
      'Discovering and sharpening your sense of purpose',
      'Setting goals that honour your values, not just your obligations',
      'Building steadier relationships — with others and with yourself',
      'Habits, routines and practices that support lasting growth',
      'Navigating transitions with confidence and clarity',
    ],
    note: 'Sessions are shaped around your situation — the areas above are places we may begin, not a fixed curriculum.',
  },
  {
    id: 'past-life-regression',
    order: '03',
    name: 'Past Life Regression Therapy',
    eyebrow: 'Exploratory Therapy',
    chip: null,
    cardDescription:
      'A contemplative journey across time — exploring the deeper roots of who you are, held with quiet, non-judgmental care.',
    image: '/images/nature/canyon-river.webp',
    heroImage: '/images/nature/glacier.webp',
    thumb: '/images/nature/canyon-river.webp',
    megaDescription: 'A contemplative journey toward deeper self-understanding.',
    lead: 'Journey across time: explore the depths of who you are through guided regression, with thoughtful, non-judgmental support.',
    body: [
      'Past Life Regression is a guided, deeply relaxed journey into the imagery and memories that surface in the quiet of your own mind. Whatever arises is met with curiosity and respect — not dogma. For many people, the experience becomes a powerful way to hold present questions in a wider, more compassionate frame.',
      'You remain in control throughout. Shanthi moves gently, explaining each step, and there is always space to pause, reflect and share. Whatever you carry in — a curiosity about recurring patterns, a persistent question, or simply a wish to understand yourself more deeply — this work meets you there.',
    ],
    offers: [
      'A guided, deeply relaxed exploration of the inner landscape',
      'Fresh perspective on recurring patterns and life themes',
      'A calm, non-dogmatic space for curiosity and reflection',
      'Gentle integration of insights into your present life',
      'A deeply personal experience at your own comfort level',
    ],
    note: 'Regression is an exploratory, experiential practice. It is offered with care and is not presented as a medical treatment.',
  },
  {
    id: 'narcissistic-abuse-recovery',
    order: '04',
    name: 'Narcissistic Abuse Recovery',
    eyebrow: 'Recovery & Rebuild',
    chip: null,
    cardDescription:
      'A compassionate, step-by-step path to recognising, releasing and rising beyond narcissistic relationships — with strength and clarity.',
    image: '/images/nature/ocean-sunrise.webp',
    heroImage: '/images/nature/ocean-sunrise.webp',
    thumb: '/images/nature/ocean-sunrise.webp',
    megaDescription: 'Recognise, recover and rebuild after narcissistic abuse.',
    lead: 'You cannot change what happened. You can change what happens next. This work is about coming home to yourself after emotional manipulation — and learning to stay.',
    body: [
      'Narcissistic abuse is disorienting by design. Gaslighting, triangulation and subtle manipulation can leave you doubting your own memory, your judgement and your worth. Shanthi understands this terrain from the inside — this is the work her own healing journey prepared her for.',
      'Recovery here is structured yet deeply human: understanding what happened without self-blame, rebuilding trust in your own perceptions, developing boundaries that hold, and restoring the sense of self that was worn down. It is a path walked with someone who knows the road.',
    ],
    offers: [
      'Making sense of gaslighting, manipulation and emotional abuse',
      'Rebuilding trust in your own perceptions and judgement',
      'Learning boundaries that protect your peace',
      'Releasing self-doubt, guilt and self-blame',
      'Restoring confidence, identity and a sense of agency',
    ],
    note: 'If you are in an unsafe or abusive situation, please prioritise your safety and reach out to local support services alongside this work.',
  },
  {
    id: 'hypnotherapy',
    order: '05',
    name: 'Hypnotherapy',
    eyebrow: 'Guided Relaxation',
    chip: null,
    cardDescription:
      'Focused, trance-like states of deep relaxation that quiet the noise and reconnect you with your own inner resources.',
    image: '/images/nature/lake-dock.webp',
    heroImage: '/images/nature/lake-dock.webp',
    thumb: '/images/nature/lake-dock.webp',
    megaDescription: 'Deep relaxation that supports change from within.',
    lead: 'A focused, trance-like state of deep relaxation, used supportively to access inner resources and support change from within.',
    body: [
      'Hypnotherapy works with the natural rhythm of the mind — the borderland between wakefulness and rest, where attention softens and the deeper layers of experience become easier to reach. In that quiet state, long-held tension can loosen and new perspectives can take root.',
      'Shanthi offers hypnotherapy as part of an integrated therapeutic toolkit: always with your consent, always at your pace. It is a space to breathe, to step back from the noise, and to let the mind do what it does best — settle, see clearly, and heal.',
    ],
    offers: [
      'Deep, guided relaxation of body and mind',
      'Stepping back from stress and mental noise',
      'Accessing your own calm and inner resources',
      'Supporting confidence, focus and emotional steadiness',
      'A safe, consensual, carefully held experience',
    ],
    note: 'Hypnotherapy sessions begin with a conversation — nothing is done without your understanding and consent.',
  },
  {
    id: 'manifestation-life-vision',
    order: '06',
    name: 'Manifestation & Life Vision',
    eyebrow: 'Relationships · Career · Health',
    chip: null,
    cardDescription:
      'A focused manifestation practice for the areas that matter most — relationships, career and health — held with clarity, structure and grounded, steady action.',
    image: '/images/nature/sunrise-field.webp',
    heroImage: '/images/nature/sunrise-field.webp',
    thumb: '/images/nature/sunrise-field.webp',
    megaDescription: 'Manifestation support for relationships, career, health and the life you are building.',
    lead: 'Manifestation is not wishful thinking — it is the practice of knowing what you are building, and letting your inner world and your daily choices move in the same direction.',
    body: [
      'Desire becomes direction when it is named clearly. This programme begins by mapping what you genuinely want across the areas of your life — the relationships you want to nurture, the career and purpose you are moving toward, and the health and well-being that holds it all — and then shaping a practice that keeps those visions alive in everyday life.',
      'Through guided reflection, subconscious reprogramming and gentle accountability, the work stays grounded and personal. There are no grand promises here — only a clear mirror, honest questions, and steady companionship as you move toward a life that already feels like yours.',
    ],
    offers: [
      'Relationships — cultivating connections that feel honest, warm and reciprocal',
      'Career & Purpose — clarifying direction, confidence and aligned professional growth',
      'Health & Well-being — supporting vitality, balance and a kinder relationship with your body',
      'Vision & Focus — turning scattered wishes into clear, steady intentions',
      'Aligned Action — small, sustainable steps that match the life you are building',
    ],
    note: 'This programme is offered as a personal-development practice and accompaniment — not a substitute for medical, legal or financial advice.',
  },
];

// ---------- Philosophy pillars (Section C) ----------
export const pillars = [
  {
    num: '01',
    title: 'Return',
    text: 'Stepping back from the noise of becoming, to remember who you already are.',
  },
  {
    num: '02',
    title: 'Release',
    text: 'Meeting old wounds with compassion, so they no longer decide how you live.',
  },
  {
    num: '03',
    title: 'Rebuild',
    text: 'Gathering your strength, your voice and your values into a steadier self.',
  },
  {
    num: '04',
    title: 'Rise',
    text: 'Living forward — with clarity, confidence and purpose that is genuinely yours.',
  },
];

// ---------- Approach (Section F) — from Shanthi's published approach ----------
export const approachTherapies = [
  {
    num: '01',
    title: 'Rational Emotive Behavioural Therapy',
    text: 'A practical, present-focused approach that explores how our beliefs and thinking shape our emotional and behavioural responses — helping you challenge unhelpful patterns and choose more rational, empowering ones.',
  },
  {
    num: '02',
    title: 'Neo-Freudian / Psychodynamic Therapy',
    text: 'An exploration of the deeper layers of the mind — early experiences, unconscious patterns and relationships — to understand how the past continues to shape present feelings and choices.',
  },
  {
    num: '03',
    title: 'Acceptance & Commitment Therapy',
    text: 'A mindfulness-based approach that supports psychological flexibility — learning to accept difficult feelings while committing to values-driven action, so you can move toward the life that matters to you.',
  },
  {
    num: '04',
    title: 'Trauma-Informed Care',
    text: 'A framework that recognises the widespread impact of trauma and builds sessions around safety, choice and collaboration — ensuring you always move at a pace that feels right for you.',
  },
];

// ---------- Testimonials (real, published on transformwithshanthi.vercel.app) ----------
export const testimonials = [
  {
    name: 'SmithA Pallavi',
    location: 'Vizag',
    initials: 'SP',
    context: 'Healing & self-worth',
    text: "A short review won't do her justice because Shanthi worked an absolute miracle in my life. I was abandoned by my family which caused my severe trauma and I lost all hope with the world before meeting Shanthi. It felt freeing to finally meet someone connected to my heart who understood my traumatic past but more importantly showed so much care in my healing journey, even during the multitude of times I gave up. To be honest if it wasn't for Shanthi, I wouldn't be the girl I am today, living the life that I've always wanted and free from the weight that depression and anxiety had on me. I can't stop thinking about the moments when I had NO ONE but Shanthi always made sure that I was safe. Shanthi you truly are doing virtuous work and I can't thank you enough for playing such a pivotal role in the freedom I have today.",
  },
  {
    name: 'Vijaya Kumar',
    location: 'Pondicherry',
    initials: 'VK',
    context: 'Narcissistic abuse recovery',
    pill: 'Boundaries with a narcissistic family dynamic',
    text: 'I am immensely grateful for the invaluable support I received from Shanthi while navigating complex property issues with my narcissistic brother. The challenges seemed insurmountable, and the emotional toll was overwhelming, but she provided a steady anchor throughout the process. The guidance and strategies offered by her were not only effective but tailored to my specific situation. She equipped me with the tools needed to set boundaries, communicate assertively, and protect my well-being amidst the challenging circumstances.',
  },
  {
    name: 'Yalla Sita',
    location: 'Kakinada',
    initials: 'YS',
    context: 'Grief & bereavement',
    text: 'I cannot express enough gratitude for the compassionate and healing support I received from my therapist during a challenging time. Losing my husband during the COVID pandemic left me overwhelmed with grief and uncertainty. Shanthi provided a safe space for me to express my emotions and navigate the complexities of bereavement. With a gentle and empathetic approach, she guided me through the grieving process, offering valuable insights and coping strategies. The sessions not only helped me understand my emotions but also provided a roadmap for moving forward. I felt heard, understood, and supported every step of the way.',
  },
];

// ---------- Clarity call ----------
export const clarityPoints = [
  '30 minutes · Free · No obligation',
  'A judgement-free space to talk about where you are',
  'Clarity on which path may serve you best',
  'A calm first step — nothing more is expected',
];

// ---------- Group experiences (Workshops · Groups · Community) ----------
// Faithful to the public group-experiences page: the themes are invitations
// that are still being shaped — no dates, prices or outcomes are claimed.
export const groupExperiences = {
  eyebrow: 'Workshops · Groups · Community',
  title: 'You don’t have to walk this journey *alone.*',
  lede:
    'Meaningful transformation can also happen in a shared space. Discover thoughtfully guided group experiences designed to help you explore, learn and grow together.',
  note: 'A welcoming, accessible way to explore personal growth — in good company.',
  cta: 'Explore Group Experiences',
  caption: 'There is room for you in the circle.',
  image: '/images/nature/ocean-sunrise.webp',
  topics: [
    { num: '01', title: 'Inner Child Healing' },
    { num: '02', title: 'Narcissistic Abuse Recovery' },
    { num: '03', title: 'Generational Trauma Exploration' },
    { num: '04', title: 'Manifestation and Life Vision' },
  ],
  modal: {
    kicker: 'Gathering in circle · Growing together',
    title: 'There is room for you in the circle.',
    intro:
      'Thoughtfully guided group experiences can offer space to explore, learn and grow alongside others — at a pace that feels right for you.',
    subhead: 'Explore what’s taking shape.',
    body:
      'These group themes are an invitation to discover what may feel meaningful to you. Each experience is being considered with care; sharing interest here does not reserve a place or commit you to take part.',
    listTitle: 'Themes Taking Shape',
    note:
      'Group experiences are in development. Details and availability will be shared when an offering is ready.',
    footNote:
      'This is not a booking — registering interest does not reserve a place or commit you to take part.',
    interestSubject: 'Group experiences — registering my interest',
  },
};

// ---------- About / story modal ----------
export const about = {
  intro:
    'A joyful being, a seeker of truth, an explorer. I love delving into the mysteries of the universe — and despite life placing me in both extremely joyful and deeply challenging situations, I always look for the lesson, the light, and the way forward.',
  story: [
    'I worked as an IT professional for about six years before transitioning to a career that my life experiences had been preparing me for since childhood. I was raised in an abusive, dysfunctional family — a reality I subconsciously overlooked until I met my therapist.',
    'It was through therapy that I understood why I attracted similar kinds of dysfunctional relationships in adulthood — a direct effect of my unhealed emotional wounds and the trauma inflicted during my upbringing.',
    'Despite hitting rock bottom, I found the strength to stand up for myself and took every possible step to transform my life — from a breakdown individual to a breakthrough coach. Today, I stand as a testament to the transformative power of healing and self-love.',
  ],
  recovery: [
    'As someone who once grappled with the insidious web of gaslighting, triangulation and manipulation within my own family, I intimately understand the challenge of breaking free from toxic bonds.',
    'My journey began when I confronted the painful truth and sought help. Armed with knowledge and resilience, I undertook the challenging process of healing, setting boundaries and rebuilding my sense of self.',
    'Embracing the light within, I made the decision to move from being a Quality Assurance specialist in the IT industry to becoming a Quality Assurance Therapist — so I could walk with others through the maze of narcissistic abuse, and spare them the journey I had to walk alone.',
  ],
  quote:
    "I can't make your problems disappear. But I can facilitate you in creating the life you desire from the most authentic and honest parts of you. I can show you how to find the road back to you.",
};
