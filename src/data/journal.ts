import {CLUB_MEDIA} from './media';

export type JournalCategory =
  | 'Training'
  | 'Nutrition'
  | 'Recovery'
  | 'Fitness Science'
  | 'Lifestyle'
  | 'Motivation';

export const JOURNAL_CATEGORIES: JournalCategory[] = [
  'Training',
  'Nutrition',
  'Recovery',
  'Fitness Science',
  'Lifestyle',
  'Motivation',
];

export interface JournalArticle {
  slug: string;
  title: string;
  subtitle: string;
  category: JournalCategory;
  readingTime: string;
  publishedDate: string;
  author: {
    name: string;
    role: string;
  };
  image: string;
  featured?: boolean;
  summary: string;
  pullQuote: string;
  sections: Array<{
    heading: string;
    paragraphs: string[];
  }>;
  keyTakeaways: string[];
}

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    slug: 'progressive-overload-without-ego',
    title: 'Progressive Overload Without Ego: How Real Strength Accumulates',
    subtitle: 'Why adding 2.5 kilograms cleanly beats chasing exhausted failure every session.',
    category: 'Training',
    readingTime: '6 min read',
    publishedDate: 'November 2026',
    author: {
      name: 'Vikramjit Singh Gill',
      role: 'Head of Strength & Club Director',
    },
    image: CLUB_MEDIA.strengthAthlete,
    featured: true,
    summary:
      'Most lifters stall not because they lack intensity, but because they confuse soreness and exhaustion with structured progression. Here is how disciplined lifters build strength year after year.',
    pullQuote:
      'Strength is not tested every Monday. It is quietly built over twelve unremarkable, precisely executed weeks.',
    sections: [
      {
        heading: 'The Myth of Constant Exhaustion',
        paragraphs: [
          'Walk onto almost any commercial gym floor and you will see lifters measuring workout quality by how drenched their shirt is or how sore their legs feel the next morning. Yet muscle and nervous-system adaptation respond to mechanical tension and repeatable volume — not chaos.',
          'When every working set collapses into breakdown form, fatigue outruns adaptation. Within four weeks, joints ache, bar speed slows, and progress flattens.',
        ],
      },
      {
        heading: 'Training in the Productive Window (RIR 1–3)',
        paragraphs: [
          'Leaving one to three controlled repetitions in reserve on primary compound lifts allows you to sustain crisp bar paths, accumulate higher quality weekly volume, and recover cleanly before your next session.',
          'Reserve true near-maximal efforts for planned intensification weeks or safe single-joint movements where technical breakdown carries minimal joint risk.',
        ],
      },
      {
        heading: 'The Logbook Is Non-Negotiable',
        paragraphs: [
          'Memory flatters us. A written ledger does not. Record every working set, load, rep count, and perceived effort. Adding a single clean repetition at the same weight, tightening your eccentric tempo, or adding 2.5 kg to the bar with identical bar speed are all legitimate victories.',
        ],
      },
    ],
    keyTakeaways: [
      'Prioritise technical repeatability before adding plates to the barbell.',
      'Keep most primary compound sets at 1–3 reps in reserve to manage systemic fatigue.',
      'Track loads, reps, and rest periods in a written ledger every session.',
    ],
  },
  {
    slug: 'protein-structure-for-punjabi-kitchens',
    title: 'Practical Protein & Recovery for Everyday Punjabi Kitchens',
    subtitle: 'Building athletic nutrition around dal, paneer, curd, eggs, and seasonal food without rigid gimmicks.',
    category: 'Nutrition',
    readingTime: '5 min read',
    publishedDate: 'October 2026',
    author: {
      name: 'Meher Kaur Sandhu',
      role: 'Senior Personal Training & Recomposition Coach',
    },
    image: CLUB_MEDIA.coachingSession,
    summary:
      'Nutrition plans fail when they fight your household kitchen. A practical look at hitting daily protein, managing meal density, and fuelling strength sessions in Ludhiana.',
    pullQuote:
      'The strongest nutrition plan is the one you can still follow cleanly during a busy workweek and a family wedding season.',
    sections: [
      {
        heading: 'Anchor Every Meal Around Protein First',
        paragraphs: [
          'Traditional North Indian meals are rich in flavour and comforting carbohydrates, yet often light on bioavailable protein. Before adjusting rotis or rice, ensure each main meal carries a clear protein anchor: whole eggs and egg whites, low-fat paneer, Greek-style hung curd, soya chunks, grilled chicken, or whey isolate when schedules run tight.',
          'Targeting roughly 1.4 to 1.8 grams of protein per kilogram of lean target bodyweight supports tissue repair and naturally steadies evening hunger.',
        ],
      },
      {
        heading: 'Fuel the Training Window',
        paragraphs: [
          'Arriving at an 06:00 AM barbell session completely depleted rarely yields high force output. Even a small pre-session serving — a banana with black coffee or a light slice of sourdough toast — sharpens focus and protects session quality.',
          'Follow training within two hours with a balanced meal pairing 30–40g of protein with digestible carbohydrates to replenish muscle glycogen.',
        ],
      },
      {
        heading: 'Honest Oil & Portion Awareness',
        paragraphs: [
          'Most unexplained fat-loss plateaus come down to invisible cooking fats and late-night grazing rather than carbohydrates themselves. Measuring cooking ghee and oil lightly for two weeks builds lasting visual calibration without permanent obsession.',
        ],
      },
    ],
    keyTakeaways: [
      'Build every plate around a clear 25–40g protein anchor first.',
      'Use familiar household ingredients so adherence lasts beyond a 30-day sprint.',
      'Pair hydration and electrolytes with Punjab summer training sessions.',
    ],
  },
  {
    slug: 'discipline-beats-intensity-long-term',
    title: 'Why Boring Consistency Outperforms Every 30-Day Challenge',
    subtitle: 'How showing up four days a week for two years quietly transforms physique and mindset.',
    category: 'Motivation',
    readingTime: '4 min read',
    publishedDate: 'October 2026',
    author: {
      name: 'Harpreet Singh Bains',
      role: 'Onboarding & Mobility Coach',
    },
    image: CLUB_MEDIA.heroNight,
    summary:
      'Short-term intensity looks impressive on social media, yet lasting physical change belongs exclusively to people who build quiet, repeatable weekly habits.',
    pullQuote:
      'A modest session executed on a tiring Thursday is worth more than the perfect routine postponed until Monday.',
    sections: [
      {
        heading: 'Lower the Floor, Not the Standard',
        paragraphs: [
          'High-performing professionals often treat fitness as all-or-nothing: either a heroic 90-minute session or skipping the week altogether. Instead, define a non-negotiable minimum floor — even 35 focused minutes of your primary lifts keeps the habit loop unbroken.',
        ],
      },
      {
        heading: 'Environment Shapes Behaviour',
        paragraphs: [
          'Willpower fades after ten hours of decisions. Walking into a quiet, organised, purpose-built club where your rack is ready and your coach knows your numbers removes friction before the first warm-up set begins.',
        ],
      },
    ],
    keyTakeaways: [
      'Protect your weekly training appointments with the same respect as client meetings.',
      'Keep a 35-minute minimum viable workout ready for travel or high-stress days.',
      'Measure consistency across quarters, never isolated days.',
    ],
  },
  {
    slug: 'sleep-nervous-system-recovery',
    title: 'The Quiet Half of Training: Sleep, Deloads & CNS Recovery',
    subtitle: 'Understanding why muscle and strength grow between sessions rather than under the bar.',
    category: 'Recovery',
    readingTime: '5 min read',
    publishedDate: 'September 2026',
    author: {
      name: 'Kabir Malhotra',
      role: 'Athletic Conditioning & Turf Lead',
    },
    image: CLUB_MEDIA.heroDay,
    summary:
      'Training is only the signal; recovery is the construction phase. Learn how to spot accumulating fatigue early and structure effective deload weeks.',
    pullQuote:
      'You do not grow stronger during the heavy set — you grow stronger from the heavy set you successfully recover from.',
    sections: [
      {
        heading: 'Recognising Hidden Fatigue',
        paragraphs: [
          'Declining grip strength, elevated morning resting heart rate, persistent irritability, and warm-up weights feeling unusually heavy are early indicators that central recovery is lagging behind training load.',
        ],
      },
      {
        heading: 'Scheduled Deloads Keep Momentum Alive',
        paragraphs: [
          'Every six to eight weeks of hard progression, cut working set volume by 40% while keeping bar speed sharp. Lifters who take proactive deloads routinely return stronger the following week while avoiding nagging tendon flare-ups.',
        ],
      },
    ],
    keyTakeaways: [
      'Aim for 7 to 8 hours of consistent sleep to protect hormonal and neural recovery.',
      'Use 5 minutes of slow nasal breathing post-session to shift out of fight-or-flight.',
      'Plan a deliberate deload week before joint fatigue forces an unplanned layoff.',
    ],
  },
  {
    slug: 'zone-2-conditioning-for-strength-athletes',
    title: 'Why Strength Athletes Need a Zone-2 Aerobic Engine',
    subtitle: 'The science of between-set recovery, capillary density, and heart-rate efficiency.',
    category: 'Fitness Science',
    readingTime: '6 min read',
    publishedDate: 'August 2026',
    author: {
      name: 'Kabir Malhotra',
      role: 'Athletic Conditioning & Turf Lead',
    },
    image: CLUB_MEDIA.functionalZone,
    summary:
      'Cardio does not kill strength gains when dosed intelligently. Here is how two weekly Zone-2 ergometer sessions actually elevate heavy barbell performance.',
    pullQuote:
      'A deeper aerobic base shortens rest between heavy sets and keeps technique sharp in the final quarter of every session.',
    sections: [
      {
        heading: 'The Recovery Engine Between Sets',
        paragraphs: [
          'While a heavy set of five squats relies on anaerobic phosphocreatine energy, replenishing that system during your two-minute rest period is predominantly an aerobic process. Better aerobic fitness means fresher reps on Set 4 and Set 5.',
        ],
      },
      {
        heading: 'Choosing Low-Impact Modalities',
        paragraphs: [
          'Rowing ergometers, sled drags, and brisk incline walks elevate heart rate into the productive 65–75% maximum range without the eccentric pounding that interferes with lower-body strength adaptation.',
        ],
      },
    ],
    keyTakeaways: [
      'Add two 30–40 minute Zone-2 sessions weekly separate from heavy leg days.',
      'Maintain conversational nasal breathing so intensity stays genuinely aerobic.',
    ],
  },
  {
    slug: 'building-the-0500-training-ritual',
    title: 'The 05:00 AM Ritual: Structuring Executive Health in a Busy City',
    subtitle: 'How Ludhiana founders and professionals protect their training before the phone begins ringing.',
    category: 'Lifestyle',
    readingTime: '4 min read',
    publishedDate: 'July 2026',
    author: {
      name: 'Meher Kaur Sandhu',
      role: 'Senior Personal Training & Recomposition Coach',
    },
    image: CLUB_MEDIA.heroDay,
    summary:
      'Evening emergencies derail the best intentions. Moving strength sessions to the first hour of the morning creates calm mental clarity that compounds across business and family life.',
    pullQuote:
      'Win the first hour under the bar, and the remaining fifteen hours of the day feel measurably lighter.',
    sections: [
      {
        heading: 'Eliminate Morning Friction the Night Before',
        paragraphs: [
          'Prepare training attire, water bottle, and session plan before sleep. When the alarm sounds at 04:40 AM, no decisions should remain — only execution.',
        ],
      },
      {
        heading: 'Respecting Spine Hydration Early in the Morning',
        paragraphs: [
          'Give your spine 30 to 45 minutes upright before loading maximal flexion or heavy deadlifts. Our early-morning warm-ups sequence brisk ergometer movement, core bracing, and progressive ramp sets so joints reach peak readiness safely.',
        ],
      },
    ],
    keyTakeaways: [
      'Anchor bedtime first — early training is sustained by evening discipline.',
      'Extend warm-ups by 5 minutes for 05:00–06:30 AM sessions to prepare cold joints.',
    ],
  },
];

export function getArticleBySlug(slug: string): JournalArticle | undefined {
  return JOURNAL_ARTICLES.find((a) => a.slug === slug);
}
