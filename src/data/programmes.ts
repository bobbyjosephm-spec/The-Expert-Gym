import {CLUB_MEDIA} from './media';

export type ExperienceLevel = 'Beginner' | 'Intermediate' | 'Advanced' | 'Elite';

export type ProgrammeCategory =
  | 'Strength Training'
  | 'Muscle Building'
  | 'Fat Loss'
  | 'Weight Training'
  | 'Cardio'
  | 'Functional Fitness'
  | 'Personal Training'
  | 'Group Training'
  | 'Beginner Fitness'
  | 'Advanced Performance'
  | 'Mobility & Recovery'
  | 'Body Transformation';

export type TrainingGoal =
  | 'Build Strength'
  | 'Gain Muscle'
  | 'Lose Fat'
  | 'Improve Conditioning'
  | 'Athletic Performance'
  | 'Mobility & Longevity'
  | 'Foundational Fitness';

export interface WeeklyScheduleItem {
  day: string;
  focus: string;
  keyWork: string;
  duration: string;
}

export interface Programme {
  id: string;
  slug: string;
  name: string;
  category: ProgrammeCategory;
  categories: ProgrammeCategory[];
  shortDescription: string;
  description: string;
  priceInr: number;
  billingCycle: string;
  durationWeeks: number;
  durationLabel: string;
  frequencyDays: number;
  frequencyLabel: string;
  sessionMinutes: number;
  level: ExperienceLevel;
  levelRank: 1 | 2 | 3 | 4;
  goals: TrainingGoal[];
  primaryGoal: TrainingGoal;
  muscleGroups: string[];
  equipment: string[];
  personalCoaching: boolean;
  coachingLabel: string;
  coachId: string;
  image: string;
  dayImage?: string;
  nightImage?: string;
  imagePosition?: string;
  gallery: Array<{src: string; alt: string; caption: string; mode?: 'day' | 'night'}>;
  objectives: string[];
  exerciseCategories: string[];
  weeklySchedule: WeeklyScheduleItem[];
  benefits: string[];
  safetyGuidance: string[];
  featured: boolean;
}

export const PROGRAMME_CATEGORIES: ProgrammeCategory[] = [
  'Strength Training',
  'Muscle Building',
  'Fat Loss',
  'Weight Training',
  'Cardio',
  'Functional Fitness',
  'Personal Training',
  'Group Training',
  'Beginner Fitness',
  'Advanced Performance',
  'Mobility & Recovery',
  'Body Transformation',
];

export const TRAINING_GOALS: TrainingGoal[] = [
  'Build Strength',
  'Gain Muscle',
  'Lose Fat',
  'Improve Conditioning',
  'Athletic Performance',
  'Mobility & Longevity',
  'Foundational Fitness',
];

export const EXPERIENCE_LEVELS: ExperienceLevel[] = [
  'Beginner',
  'Intermediate',
  'Advanced',
  'Elite',
];

export const PROGRAMMES: Programme[] = [
  {
    id: 'iron-foundation-strength',
    slug: 'iron-foundation-strength',
    name: 'Iron Foundation Strength',
    category: 'Strength Training',
    categories: ['Strength Training', 'Weight Training'],
    shortDescription:
      'Linear barbell progression built around the squat, press, hinge, and row with calibrated loading.',
    description:
      'Designed for lifters who want measurable, durable strength across every major movement pattern. Over twelve structured weeks, you progress through technical refinement, controlled volume accumulation, and heavy peak sets under floor-coach supervision.',
    priceInr: 7500,
    billingCycle: '12-week programme',
    durationWeeks: 12,
    durationLabel: '12 Weeks',
    frequencyDays: 5,
    frequencyLabel: '5 Days / Week',
    sessionMinutes: 60,
    level: 'Advanced',
    levelRank: 3,
    goals: ['Build Strength', 'Gain Muscle'],
    primaryGoal: 'Build Strength',
    muscleGroups: ['Posterior Chain', 'Quads & Glutes', 'Upper Back', 'Pressing Mechanics'],
    equipment: [
      'Competition Power Rack',
      'Calibrated 20kg Stiff Barbell',
      'Cast Iron Plates',
      'Weighted Dip Belt',
    ],
    personalCoaching: true,
    coachingLabel: 'Personal Trainer Available',
    coachId: 'vikramjit-gill',
    image: CLUB_MEDIA.strengthAthlete,
    dayImage: CLUB_MEDIA.heroDay,
    nightImage: CLUB_MEDIA.heroNight,
    imagePosition: 'object-center',
    gallery: [
      {
        src: CLUB_MEDIA.strengthAthlete,
        alt: 'Athlete setting up a heavy barbell deadlift on the strength platform',
        caption: 'Primary barbell hinge sessions on calibrated deadlift platforms.',
      },
      {
        src: CLUB_MEDIA.heroNight,
        alt: 'Evening lighting inside the main power rack floor at The Expert Gym',
        caption: 'Evening Strength Floor — focused recessed lighting for late sessions.',
        mode: 'night',
      },
      {
        src: CLUB_MEDIA.heroDay,
        alt: 'Daylight streaming across power racks at The Expert Gym Ludhiana',
        caption: 'Morning Strength Floor — natural light from 05:00 AM onwards.',
        mode: 'day',
      },
    ],
    objectives: [
      'Establish repeatable technical consistency on squat, bench press, and deadlift',
      'Increase relative strength through autoregulated RPE progression',
      'Eliminate unilateral imbalances using targeted accessory work',
      'Maintain joint health under progressive mechanical tension',
    ],
    exerciseCategories: [
      'Primary Barbell Compounds',
      'Pause & Tempo Strength Variants',
      'Heavy Row & Pull Mechanics',
      'Bracing & Trunk Stability',
    ],
    weeklySchedule: [
      {day: 'Mon', focus: 'Lower Force Production', keyWork: 'Back Squat, Romanian Deadlift, Split Squat', duration: '60 min'},
      {day: 'Tue', focus: 'Upper Horizontal Push / Pull', keyWork: 'Bench Press, Pendlay Row, Weighted Dips', duration: '60 min'},
      {day: 'Wed', focus: 'Active Mobility & Trunk', keyWork: 'Loaded Carries, Hip Capsule Work, Sled Drag', duration: '45 min'},
      {day: 'Thu', focus: 'Posterior Chain Peak', keyWork: 'Deadlift, Front Squat, Weighted Pull-Up', duration: '65 min'},
      {day: 'Fri', focus: 'Overhead & Upper Volume', keyWork: 'Strict Press, Incline DB Press, Chest-Supported Row', duration: '60 min'},
    ],
    benefits: [
      'Written weekly load prescriptions rather than guesswork',
      'Access to calibrated racks and dedicated lifting platforms',
      'Bi-weekly barbell velocity and technique audit',
    ],
    safetyGuidance: [
      'Minimum six months of prior barbell familiarity is recommended.',
      'Mandatory 10-minute joint warm-up and ramp sets before working loads.',
      'Inform your coach of any prior lumbar, knee, or shoulder injuries during intake.',
    ],
    featured: true,
  },
  {
    id: 'architect-hypertrophy',
    slug: 'architect-hypertrophy',
    name: 'Architect Hypertrophy Protocol',
    category: 'Muscle Building',
    categories: ['Muscle Building', 'Weight Training', 'Body Transformation'],
    shortDescription:
      'High-precision bodybuilding split pairing mechanical tension, strict tempo, and structured recovery.',
    description:
      'Built for lifters pursuing balanced muscular development and symmetry. Every mesocycle sequences compound anchors with joint-friendly isolation machines, strict eccentric control, and progressive volume tracking.',
    priceInr: 8200,
    billingCycle: '12-week programme',
    durationWeeks: 12,
    durationLabel: '12 Weeks',
    frequencyDays: 5,
    frequencyLabel: '5 Days / Week',
    sessionMinutes: 65,
    level: 'Intermediate',
    levelRank: 2,
    goals: ['Gain Muscle', 'Build Strength'],
    primaryGoal: 'Gain Muscle',
    muscleGroups: ['Full Upper Hypertrophy', 'Quads & Hamstrings', 'Back Thickness', 'Deltoids'],
    equipment: [
      'Plate-Loaded Leverage Machines',
      'Dual Adjustable Cable Stacks',
      'Competition Dumbbells (2.5–60kg)',
      'Olympic Barbells',
    ],
    personalCoaching: true,
    coachingLabel: 'Personal Trainer Available',
    coachId: 'vikramjit-gill',
    image: CLUB_MEDIA.heroNight,
    dayImage: CLUB_MEDIA.heroDay,
    nightImage: CLUB_MEDIA.heroNight,
    imagePosition: 'object-center',
    gallery: [
      {
        src: CLUB_MEDIA.heroNight,
        alt: 'Evening illumination across calibrated racks and hypertrophy equipment',
        caption: 'Precision hypertrophy stations with unobstructed sightlines.',
        mode: 'night',
      },
      {
        src: CLUB_MEDIA.heroDay,
        alt: 'Daylight architectural view of the main gym floor',
        caption: 'Morning daylight sessions across the main lifting hall.',
        mode: 'day',
      },
      {
        src: CLUB_MEDIA.strengthAthlete,
        alt: 'Strength athlete preparing heavy set in dark lighting',
        caption: 'Structured progressive overload tracked week over week.',
      },
    ],
    objectives: [
      'Accumulate clean hypertrophic stimulus across all major muscle groups',
      'Master controlled 3-second eccentrics and full range of motion',
      'Pair training output with realistic Indian protein-forward meal structure',
    ],
    exerciseCategories: [
      'Compound Anchor Lifts',
      'Lengthened-Partial Isolation',
      'Cable Tension Work',
      'Core & Posture Stabilisation',
    ],
    weeklySchedule: [
      {day: 'Mon', focus: 'Upper Push Emphasis', keyWork: 'Incline Barbell Press, Seated DB Press, Cable Fly', duration: '65 min'},
      {day: 'Tue', focus: 'Lower Quad Focus', keyWork: 'Hack Squat, Leg Press, Walking Lunges, Calves', duration: '65 min'},
      {day: 'Thu', focus: 'Upper Pull & Width', keyWork: 'Weighted Pull-Ups, Chest-Supported Row, Rear Delts', duration: '65 min'},
      {day: 'Fri', focus: 'Posterior & Glutes', keyWork: 'RDL, Seated Hamstring Curl, Hip Thrust', duration: '60 min'},
      {day: 'Sat', focus: 'Delts, Arms & Weak Points', keyWork: 'Lateral Raises, Preacher Curl, Overhead Extension', duration: '55 min'},
    ],
    benefits: [
      'Clear weekly set-volume ceilings to prevent overtraining',
      'Individualised exercise swaps for limb lengths and joint comfort',
      'Monthly body-composition and measurement check-ins',
    ],
    safetyGuidance: [
      'Prioritise controlled execution over momentum on every repetition.',
      'Schedule a mandatory deload week at Week 6 and Week 12.',
    ],
    featured: true,
  },
  {
    id: 'executive-1on1-coaching',
    slug: 'executive-1on1-coaching',
    name: 'Private Executive Coaching',
    category: 'Personal Training',
    categories: ['Personal Training', 'Body Transformation', 'Strength Training'],
    shortDescription:
      'Dedicated one-on-one coaching tailored around demanding work calendars, posture, and sustainable strength.',
    description:
      'Built for business owners, doctors, and working professionals across Ludhiana who demand precision without wasted minutes. Your dedicated coach manages every rep, load progression, travel workout contingency, and nutrition check-in.',
    priceInr: 18500,
    billingCycle: 'per month (16 sessions)',
    durationWeeks: 16,
    durationLabel: '16 Weeks',
    frequencyDays: 4,
    frequencyLabel: '4 Days / Week',
    sessionMinutes: 60,
    level: 'Intermediate',
    levelRank: 2,
    goals: ['Build Strength', 'Lose Fat', 'Mobility & Longevity'],
    primaryGoal: 'Build Strength',
    muscleGroups: ['Full Body', 'Core & Spine', 'Upper Back Posture', 'Lower Body'],
    equipment: [
      'Private Coaching Power Rack',
      'Functional Cable Tower',
      'Kettlebells & Dumbbells',
      'Mobility Assessment Tools',
    ],
    personalCoaching: true,
    coachingLabel: 'Dedicated 1-on-1 Coach Included',
    coachId: 'meher-sandhu',
    image: CLUB_MEDIA.coachingSession,
    dayImage: CLUB_MEDIA.heroDay,
    nightImage: CLUB_MEDIA.heroNight,
    imagePosition: 'object-top',
    gallery: [
      {
        src: CLUB_MEDIA.coachingSession,
        alt: 'Dedicated personal trainer observing barbell rack technique with client',
        caption: 'Every set logged and coached live in our private rack bay.',
      },
      {
        src: CLUB_MEDIA.heroDay,
        alt: 'Early morning daylight floor ready for executive sessions',
        caption: 'Priority 05:00 AM – 09:00 AM and evening booking slots.',
        mode: 'day',
      },
    ],
    objectives: [
      'Build measurable strength and stamina in four tightly run 60-minute hours per week',
      'Counteract desk-bound thoracic stiffness and hip tightness',
      'Establish realistic nutrition habits compatible with family and social dining',
    ],
    exerciseCategories: [
      'Movement Prep & Joint Centration',
      'Custom Compound Strength',
      'Metabolic Conditioning Finishers',
      'Guided Breathing & Down-Regulation',
    ],
    weeklySchedule: [
      {day: 'Mon', focus: 'Full-Body Strength A', keyWork: 'Goblet / Front Squat, DB Press, Cable Row', duration: '60 min'},
      {day: 'Tue', focus: 'Zone-2 & Mobility', keyWork: 'Ergometer Intervals, Thoracic & Hip Flow', duration: '45 min'},
      {day: 'Thu', focus: 'Full-Body Strength B', keyWork: 'Trap-Bar Deadlift, Landmine Press, Pull-Down', duration: '60 min'},
      {day: 'Sat', focus: 'Athletic Conditioning', keyWork: 'Sled Pushes, Kettlebell Swings, Core Circuit', duration: '55 min'},
    ],
    benefits: [
      'Zero planning burden — your training ledger is ready before you walk in',
      'Flexible rescheduling with 12-hour notice',
      'Monthly biometric review and travel-ready hotel routines',
    ],
    safetyGuidance: [
      'Starts with a 45-minute baseline posture and joint range assessment.',
      'All loads scale conservatively based on sleep, stress, and travel fatigue.',
    ],
    featured: true,
  },
  {
    id: 'metabolic-recomposition-16',
    slug: 'metabolic-recomposition-16',
    name: '16-Week Body Recomposition',
    category: 'Body Transformation',
    categories: ['Body Transformation', 'Fat Loss', 'Personal Training'],
    shortDescription:
      'Structured fat-loss and lean-tissue preservation uniting resistance training with practical nutrition coaching.',
    description:
      'Crash dieting strips muscle and stalls energy. This 16-week structured transformation protocol combines three-to-four progressive strength days, low-impact conditioning, daily step targets, and practical Punjabi-household meal frameworks.',
    priceInr: 14000,
    billingCycle: '16-week programme',
    durationWeeks: 16,
    durationLabel: '16 Weeks',
    frequencyDays: 5,
    frequencyLabel: '5 Days / Week',
    sessionMinutes: 55,
    level: 'Intermediate',
    levelRank: 2,
    goals: ['Lose Fat', 'Gain Muscle', 'Improve Conditioning'],
    primaryGoal: 'Lose Fat',
    muscleGroups: ['Full Body', 'Posterior Chain', 'Core', 'Cardiorespiratory'],
    equipment: [
      'Free Weights & Dumbbells',
      'Concept2 RowErg',
      'Prowler Sled',
      'Cable Machines',
    ],
    personalCoaching: true,
    coachingLabel: 'Nutrition & Coaching Included',
    coachId: 'meher-sandhu',
    image: CLUB_MEDIA.functionalZone,
    dayImage: CLUB_MEDIA.heroDay,
    nightImage: CLUB_MEDIA.heroNight,
    imagePosition: 'object-center',
    gallery: [
      {
        src: CLUB_MEDIA.functionalZone,
        alt: 'Athlete driving a weighted sled across dark turf with rowers nearby',
        caption: 'Metabolic turf work paired with resistance training.',
      },
      {
        src: CLUB_MEDIA.coachingSession,
        alt: 'Coach tracking lifting progress during structured session',
        caption: 'Bi-weekly progress audits and nutrition calibration.',
      },
    ],
    objectives: [
      'Retain strength and lean mass while operating in a sustainable calorie deficit',
      'Build repeatable weekly nutrition habits without extreme restrictions',
      'Improve aerobic work capacity and resting recovery markers',
    ],
    exerciseCategories: [
      'Full-Body Compound Resistance',
      'Density Supersets',
      'Low-Impact Ergometer Conditioning',
      'Daily Non-Exercise Activity Targets',
    ],
    weeklySchedule: [
      {day: 'Mon', focus: 'Upper Strength + Row', keyWork: 'Bench, Rows, 15-min Zone-2 RowErg', duration: '55 min'},
      {day: 'Tue', focus: 'Lower Strength', keyWork: 'Trap Bar Deadlift, Split Squats, Core', duration: '55 min'},
      {day: 'Wed', focus: 'Turf Conditioning', keyWork: 'Sled Push / Pull, Kettlebell Complexes', duration: '45 min'},
      {day: 'Fri', focus: 'Full-Body Density', keyWork: 'Incline DB, Pull-Ups, Leg Press Supersets', duration: '55 min'},
      {day: 'Sat', focus: 'Aerobic Base', keyWork: '45-min Mixed Ergometer Steady State', duration: '45 min'},
    ],
    benefits: [
      'Structured vegetarian and non-vegetarian Indian meal templates',
      'Honest, sustainable pacing — no detox teas or crash starvation',
      'Bi-weekly tape, strength, and habit compliance reviews',
    ],
    safetyGuidance: [
      'Rate of body-composition change varies by individual adherence, sleep, and starting baseline.',
      'Medical clearance recommended for unmanaged metabolic or cardiovascular conditions.',
    ],
    featured: true,
  },
  {
    id: 'beginner-strength-onboarding',
    slug: 'beginner-strength-onboarding',
    name: 'First 8 Weeks — Club Onboarding',
    category: 'Beginner Fitness',
    categories: ['Beginner Fitness', 'Weight Training', 'Strength Training'],
    shortDescription:
      'Calm, methodical introduction to free weights, machine mechanics, and confident gym habits.',
    description:
      'Entering a serious strength floor should feel welcoming, never intimidating. Over eight guided weeks, you learn every foundational hinge, squat, push, pull, and bracing pattern at a measured pace with zero ego.',
    priceInr: 4500,
    billingCycle: '8-week programme',
    durationWeeks: 8,
    durationLabel: '8 Weeks',
    frequencyDays: 3,
    frequencyLabel: '3 Days / Week',
    sessionMinutes: 50,
    level: 'Beginner',
    levelRank: 1,
    goals: ['Foundational Fitness', 'Build Strength', 'Mobility & Longevity'],
    primaryGoal: 'Foundational Fitness',
    muscleGroups: ['Full Body', 'Core Stability', 'Postural Back', 'Glutes & Legs'],
    equipment: [
      'Dumbbells & Kettlebells',
      'Selectorised Machines',
      'Assisted Chin / Dip Station',
      'Resistance Bands',
    ],
    personalCoaching: true,
    coachingLabel: 'Floor Coach Supervision Included',
    coachId: 'harpreet-bains',
    image: CLUB_MEDIA.heroDay,
    dayImage: CLUB_MEDIA.heroDay,
    nightImage: CLUB_MEDIA.heroNight,
    imagePosition: 'object-center',
    gallery: [
      {
        src: CLUB_MEDIA.heroDay,
        alt: 'Sunlit strength training hall at The Expert Gym Ludhiana',
        caption: 'Calm, structured learning environment during day or evening hours.',
        mode: 'day',
      },
      {
        src: CLUB_MEDIA.coachingSession,
        alt: 'Coach explaining barbell mechanics clearly to member',
        caption: 'Hands-on form cues from your first session.',
      },
    ],
    objectives: [
      'Build comfort with free weights, racks, and gym floor etiquette',
      'Master six core human movement patterns safely',
      'Establish a reliable 3-day weekly training rhythm',
    ],
    exerciseCategories: [
      'Movement Skill Drills',
      'Goblet & Dumbbell Foundations',
      'Machine-Guided Strength',
      'Beginner Cardio Base',
    ],
    weeklySchedule: [
      {day: 'Mon', focus: 'Pattern A — Squat & Push', keyWork: 'Goblet Squat, DB Floor Press, Lat Pulldown', duration: '50 min'},
      {day: 'Wed', focus: 'Pattern B — Hinge & Pull', keyWork: 'KB Deadlift, Seated Row, Overhead Press', duration: '50 min'},
      {day: 'Fri', focus: 'Pattern C — Unilateral & Core', keyWork: 'Step-Ups, Incline Push-Up, Deadbug & Plank', duration: '50 min'},
    ],
    benefits: [
      'Step-by-step exercise logbook provided on day one',
      'Zero pressure to lift heavy before form is automatic',
      'Smooth graduation path into Intermediate Strength or Hypertrophy',
    ],
    safetyGuidance: [
      'Ideal for complete beginners or those returning after 12+ months away from training.',
      'Mild muscular soreness during weeks 1–2 is normal; report any sharp joint discomfort immediately.',
    ],
    featured: true,
  },
  {
    id: 'elite-competition-prep',
    slug: 'elite-competition-prep',
    name: 'Elite Competition Peak',
    category: 'Advanced Performance',
    categories: ['Advanced Performance', 'Strength Training', 'Muscle Building'],
    shortDescription:
      'Periodised peak-performance cycle for competitive powerlifters, physique athletes, and serious strength specialists.',
    description:
      'Engineered for experienced athletes preparing for state/national strength meets or physique stages. Combines block periodisation, bar-speed regulation, peaking tapers, and strict recovery monitoring.',
    priceInr: 12500,
    billingCycle: '12-week cycle',
    durationWeeks: 12,
    durationLabel: '12 Weeks',
    frequencyDays: 6,
    frequencyLabel: '6 Days / Week',
    sessionMinutes: 85,
    level: 'Elite',
    levelRank: 4,
    goals: ['Athletic Performance', 'Build Strength', 'Gain Muscle'],
    primaryGoal: 'Athletic Performance',
    muscleGroups: ['Full Kinetic Chain', 'CNS Force Output', 'Competition Lifts'],
    equipment: [
      'Calibrated Competition Plates',
      'Stiff Power Bar & Deadlift Bar',
      'Competition Combo Rack',
      'Chalk & Lifting Platforms',
    ],
    personalCoaching: true,
    coachingLabel: 'Head Coach Oversight Included',
    coachId: 'vikramjit-gill',
    image: CLUB_MEDIA.strengthAthlete,
    dayImage: CLUB_MEDIA.heroDay,
    nightImage: CLUB_MEDIA.heroNight,
    imagePosition: 'object-center',
    gallery: [
      {
        src: CLUB_MEDIA.strengthAthlete,
        alt: 'Competitive lifter preparing maximum effort deadlift',
        caption: 'Dedicated calibrated plates and competition-width platforms.',
      },
      {
        src: CLUB_MEDIA.heroNight,
        alt: 'Moody evening lighting across powerlifting racks',
        caption: 'Uninterrupted heavy sessions with spotter support.',
        mode: 'night',
      },
    ],
    objectives: [
      'Execute a 3-block accumulation, intensification, and peaking taper',
      'Refine competition commands, depth, and lockout efficiency',
      'Manage central nervous system fatigue across high-intensity weeks',
    ],
    exerciseCategories: [
      'Competition Specific Lifts',
      'Sticking-Point Overload Variants',
      'Hypertrophy Weak-Link Builders',
      'CNS Recovery & Deload Protocols',
    ],
    weeklySchedule: [
      {day: 'Mon', focus: 'Competition Squat Primary', keyWork: 'Squat Singles + Back-Off Sets, Pause Squat', duration: '85 min'},
      {day: 'Tue', focus: 'Competition Bench Primary', keyWork: 'Paused Bench, Close-Grip, Heavy Back', duration: '80 min'},
      {day: 'Wed', focus: 'Secondary Pull & Accessories', keyWork: 'Deficit Pulls, Hamstrings, Trunk', duration: '75 min'},
      {day: 'Thu', focus: 'Secondary Squat & Bench', keyWork: 'Tempo Squat, Spoto Press, Delts', duration: '80 min'},
      {day: 'Fri', focus: 'Competition Deadlift Peak', keyWork: 'Deadlift Top Sets, Block Pulls, Rows', duration: '85 min'},
      {day: 'Sat', focus: 'Arms, Upper Back & Tissue Care', keyWork: 'Isolation Volume + Mobility Reset', duration: '65 min'},
    ],
    benefits: [
      'Direct programming oversight from Head Coach Vikramjit Gill',
      'Access to chalk, calibrated kilo plates, and competition benches',
      'Meet-day attempt selection strategy included',
    ],
    safetyGuidance: [
      'Prerequisite: 2+ years of consistent barbell training and verified movement competency.',
      'Strict adherence to prescribed sleep, hydration, and deload protocols is required.',
    ],
    featured: true,
  },
  {
    id: 'hybrid-turf-conditioning',
    slug: 'hybrid-turf-conditioning',
    name: 'Hybrid Turf & Sled Conditioning',
    category: 'Functional Fitness',
    categories: ['Functional Fitness', 'Cardio', 'Fat Loss'],
    shortDescription:
      'High-output athletic work combining prowler sleds, kettlebell ballistics, and ergometer intervals.',
    description:
      'Train the engine alongside the chassis. Built on our 20-metre turf track, this programme develops work capacity, explosive hip drive, rotational resilience, and real-world athletic stamina.',
    priceInr: 6800,
    billingCycle: '10-week programme',
    durationWeeks: 10,
    durationLabel: '10 Weeks',
    frequencyDays: 4,
    frequencyLabel: '4 Days / Week',
    sessionMinutes: 55,
    level: 'Advanced',
    levelRank: 3,
    goals: ['Improve Conditioning', 'Athletic Performance', 'Lose Fat'],
    primaryGoal: 'Improve Conditioning',
    muscleGroups: ['Legs & Hips', 'Core Anti-Rotation', 'Upper Pull', 'Aerobic System'],
    equipment: [
      '20m Performance Turf',
      'Weighted Prowler Sled',
      'Competition Kettlebells',
      'Concept2 RowErg & SkiErg',
    ],
    personalCoaching: true,
    coachingLabel: 'Small-Group or 1-on-1 Coaching',
    coachId: 'kabir-malhotra',
    image: CLUB_MEDIA.functionalZone,
    imagePosition: 'object-center',
    gallery: [
      {
        src: CLUB_MEDIA.functionalZone,
        alt: 'Prowler sled push on dark turf beside Concept2 ergometers',
        caption: '20-metre sled turf and calibrated Concept2 conditioning bay.',
      },
    ],
    objectives: [
      'Raise anaerobic threshold and lactate clearance under load',
      'Develop explosive sled drive and rotational core power',
      'Build durable conditioning without repetitive joint pounding',
    ],
    exerciseCategories: [
      'Heavy Sled Push & Drag',
      'Kettlebell Swings, Cleans & Carries',
      'Ergometer Threshold Intervals',
      'Multi-Planar Core Work',
    ],
    weeklySchedule: [
      {day: 'Mon', focus: 'Power & Heavy Sleds', keyWork: 'Heavy Sled Drive, Box Jumps, KB Clean & Press', duration: '55 min'},
      {day: 'Wed', focus: 'Threshold Ergometer', keyWork: 'Concept2 RowErg 4x1000m, Loaded Carries', duration: '55 min'},
      {day: 'Fri', focus: 'Mixed Modal Density', keyWork: 'EMOM Turf Shuttles, KB Swings, Pull-Ups', duration: '55 min'},
      {day: 'Sat', focus: 'Long Aerobic Engine', keyWork: 'Zone-2 Mixed Erg + Mobility Cooldown', duration: '60 min'},
    ],
    benefits: [
      'Noticeable carryover to racquet sports, cricket, running, and daily energy',
      'Heart-rate zone targets prevent mindless burnout',
    ],
    safetyGuidance: [
      'Athletes should be able to complete 20 minutes of continuous moderate aerobic work prior to entry.',
    ],
    featured: false,
  },
  {
    id: 'aerobic-engine-endurance',
    slug: 'aerobic-engine-endurance',
    name: 'Aerobic Engine & Heart-Rate Endurance',
    category: 'Cardio',
    categories: ['Cardio', 'Fat Loss', 'Beginner Fitness'],
    shortDescription:
      'Polarised Zone-2 and VO2-max endurance conditioning built around ergometers, treadmills, and heart-rate discipline.',
    description:
      'Move beyond random treadmill miles. This structured eight-week endurance track builds mitochondrial efficiency through disciplined Zone-2 steady state punctuated by targeted weekly threshold intervals.',
    priceInr: 5200,
    billingCycle: '8-week programme',
    durationWeeks: 8,
    durationLabel: '8 Weeks',
    frequencyDays: 4,
    frequencyLabel: '4 Days / Week',
    sessionMinutes: 45,
    level: 'Beginner',
    levelRank: 1,
    goals: ['Improve Conditioning', 'Lose Fat', 'Mobility & Longevity'],
    primaryGoal: 'Improve Conditioning',
    muscleGroups: ['Cardiovascular System', 'Lower Body Endurance', 'Diaphragmatic Control'],
    equipment: [
      'Concept2 RowErg',
      'Assault AirBike',
      'Curved Non-Motorised Treadmill',
      'Heart-Rate Telemetry Strap',
    ],
    personalCoaching: false,
    coachingLabel: 'Coach-Designed Plan + Check-Ins',
    coachId: 'kabir-malhotra',
    image: CLUB_MEDIA.functionalZone,
    imagePosition: 'object-right',
    gallery: [
      {
        src: CLUB_MEDIA.functionalZone,
        alt: 'Concept2 rowing ergometers aligned in the dark conditioning zone',
        caption: 'Dedicated ergometer lane for structured Zone-2 and interval testing.',
      },
    ],
    objectives: [
      'Lower resting heart rate and accelerate between-set recovery',
      'Build a repeatable 40-minute aerobic work base',
      'Support sustainable caloric expenditure without joint overuse',
    ],
    exerciseCategories: [
      'Zone-2 Nasal-Breathing Base',
      'VO2-Max Norwegian Intervals',
      'Ergometer Stroke Mechanics',
      'Lower-Limb Tissue Prep',
    ],
    weeklySchedule: [
      {day: 'Mon', focus: 'Zone-2 RowErg Base', keyWork: '40 min steady aerobic pace at 65–75% Max HR', duration: '45 min'},
      {day: 'Wed', focus: 'Threshold Intervals', keyWork: '4 x 4 min AirBike / Treadmill at 85% effort', duration: '45 min'},
      {day: 'Fri', focus: 'Mixed Erg Steady State', keyWork: '20 min Row + 20 min Incline Walk', duration: '45 min'},
      {day: 'Sun', focus: 'Long Recovery Flush', keyWork: '45 min conversational pace + calf & hip care', duration: '50 min'},
    ],
    benefits: [
      'Clear pace benchmarks tested at Week 1 and Week 8',
      'Low-impact equipment options ideal for heavier lifters',
    ],
    safetyGuidance: [
      'Consult a physician before high-intensity intervals if you have a history of hypertension or cardiac symptoms.',
    ],
    featured: false,
  },
  {
    id: 'small-group-iron-circuit',
    slug: 'small-group-iron-circuit',
    name: 'Small-Group Performance Squad',
    category: 'Group Training',
    categories: ['Group Training', 'Functional Fitness', 'Fat Loss'],
    shortDescription:
      'Capped at eight members per session. Coach-led strength circuits with disciplined pacing and team accountability.',
    description:
      'Unlike overcrowded 30-person classes, our Performance Squad caps strictly at eight athletes per coach. Every session blends a structured strength block with a timed conditioning finish so form never breaks under fatigue.',
    priceInr: 6200,
    billingCycle: 'per month',
    durationWeeks: 8,
    durationLabel: '8 Weeks',
    frequencyDays: 4,
    frequencyLabel: '4 Days / Week',
    sessionMinutes: 55,
    level: 'Intermediate',
    levelRank: 2,
    goals: ['Improve Conditioning', 'Lose Fat', 'Foundational Fitness'],
    primaryGoal: 'Improve Conditioning',
    muscleGroups: ['Full Body', 'Core', 'Upper Pull & Push', 'Legs'],
    equipment: [
      'Kettlebells & Dumbbells',
      'Landmine Attachments',
      'Sleds & Medicine Balls',
      'Rowing Ergometers',
    ],
    personalCoaching: true,
    coachingLabel: 'Coach-Led Small Group (Max 8)',
    coachId: 'harpreet-bains',
    image: CLUB_MEDIA.functionalZone,
    imagePosition: 'object-left',
    gallery: [
      {
        src: CLUB_MEDIA.functionalZone,
        alt: 'Athletes training together across turf and ergometer stations',
        caption: 'Strict 8-member cap ensures real coaching cues on every set.',
      },
      {
        src: CLUB_MEDIA.coachingSession,
        alt: 'Coach checking lifting posture during session',
        caption: 'Scaled load options so beginners and intermediates train side by side.',
      },
    ],
    objectives: [
      'Deliver consistent weekly accountability through fixed squad slots',
      'Combine strength progression with high-energy conditioning',
      'Keep movement quality strict inside a group setting',
    ],
    exerciseCategories: [
      'Dynamic Group Warm-Up',
      'Paired Strength Stations',
      'Team Ergometer & Turf Relays',
      'Guided Cooldown',
    ],
    weeklySchedule: [
      {day: 'Mon', focus: 'Lower Strength + Turf', keyWork: 'KB Front Squat, Sled Push, Core', duration: '55 min'},
      {day: 'Tue', focus: 'Upper Strength + Row', keyWork: 'DB Press, Pull-Ups, 500m Row Repeats', duration: '55 min'},
      {day: 'Thu', focus: 'Total Body Power', keyWork: 'Med-Ball Slams, Trap-Bar Pulls, Carries', duration: '55 min'},
      {day: 'Sat', focus: 'Saturday Engine Squad', keyWork: 'Partner Conditioning Medley', duration: '60 min'},
    ],
    benefits: [
      'Morning (06:30 AM) and Evening (07:00 PM) Ludhiana batches',
      'Built-in scaling tiers for every movement',
    ],
    safetyGuidance: [
      'Arrive 10 minutes early for the mandatory coach-led warm-up.',
    ],
    featured: false,
  },
  {
    id: 'mobility-joint-longevity',
    slug: 'mobility-joint-longevity',
    name: 'Mobility, Posture & Active Recovery',
    category: 'Mobility & Recovery',
    categories: ['Mobility & Recovery', 'Beginner Fitness'],
    shortDescription:
      'End-range joint strength, thoracic decompression, and nervous-system recovery for lifters and desk professionals.',
    description:
      'True flexibility is useless without active control. This restorative 6-week programme builds usable hip, shoulder, ankle, and spinal mobility using isometric end-range loading, controlled articular rotations, and breathwork.',
    priceInr: 4800,
    billingCycle: '6-week programme',
    durationWeeks: 6,
    durationLabel: '6 Weeks',
    frequencyDays: 3,
    frequencyLabel: '3 Days / Week',
    sessionMinutes: 45,
    level: 'Beginner',
    levelRank: 1,
    goals: ['Mobility & Longevity', 'Foundational Fitness'],
    primaryGoal: 'Mobility & Longevity',
    muscleGroups: ['Thoracic Spine', 'Hip Capsules', 'Shoulder Rotators', 'Ankle Dorsiflexion'],
    equipment: [
      'Stall Bars & Rings',
      'Mobility Dowels & Bands',
      'Cork Blocks & Slant Boards',
      'Light Kettlebells',
    ],
    personalCoaching: true,
    coachingLabel: 'Guided Recovery Specialist',
    coachId: 'harpreet-bains',
    image: CLUB_MEDIA.heroDay,
    imagePosition: 'object-right',
    gallery: [
      {
        src: CLUB_MEDIA.heroDay,
        alt: 'Calm sunlit studio corner for mobility and active recovery work',
        caption: 'Quiet daylight space dedicated to joint restoration and breathwork.',
        mode: 'day',
      },
    ],
    objectives: [
      'Restore overhead shoulder mechanics and deep squat hip clearance',
      'Alleviate stiffness accumulated from long driving and office hours',
      'Accelerate recovery between heavy barbell sessions',
    ],
    exerciseCategories: [
      'Controlled Articular Rotations (CARs)',
      'Loaded End-Range Stretching',
      'Scapular & Core Control',
      'Parasympathetic Breathwork',
    ],
    weeklySchedule: [
      {day: 'Tue', focus: 'Hips, Ankles & Squat Depth', keyWork: '90/90 PAILs/RAILs, Split-Squat ISO, Slant Work', duration: '45 min'},
      {day: 'Thu', focus: 'Thoracic & Shoulder Overhead', keyWork: 'Dead Hangs, Banded External Rotation, Wall Slides', duration: '45 min'},
      {day: 'Sun', focus: 'Full-Body Decompression', keyWork: 'Spinal Segmentation, Foam Work, Box Breathing', duration: '50 min'},
    ],
    benefits: [
      'Pairs seamlessly with any Strength or Hypertrophy track',
      'Take-home 10-minute morning desk routine included',
    ],
    safetyGuidance: [
      'This is an educational movement-conditioning track, not clinical physiotherapy for acute injury.',
    ],
    featured: false,
  },
  {
    id: 'fat-loss-precision-cut',
    slug: 'fat-loss-precision-cut',
    name: 'Precision Fat-Loss Conditioning',
    category: 'Fat Loss',
    categories: ['Fat Loss', 'Cardio', 'Weight Training'],
    shortDescription:
      'Ten-week disciplined fat-loss block preserving barbell strength while tightening conditioning output.',
    description:
      'Designed for intermediate lifters who already hold a base of muscle and want a lean, athletic physique without losing strength on the bar. Structured around four crisp resistance workouts and measured Zone-2 finishers.',
    priceInr: 7800,
    billingCycle: '10-week programme',
    durationWeeks: 10,
    durationLabel: '10 Weeks',
    frequencyDays: 5,
    frequencyLabel: '5 Days / Week',
    sessionMinutes: 55,
    level: 'Intermediate',
    levelRank: 2,
    goals: ['Lose Fat', 'Improve Conditioning'],
    primaryGoal: 'Lose Fat',
    muscleGroups: ['Full Body Retention', 'Core', 'Metabolic Conditioning'],
    equipment: [
      'Barbells & Dumbbells',
      'Cable Stacks',
      'Incline Treadmill & RowErg',
    ],
    personalCoaching: true,
    coachingLabel: 'Personal Trainer Optional',
    coachId: 'meher-sandhu',
    image: CLUB_MEDIA.coachingSession,
    imagePosition: 'object-center',
    gallery: [
      {
        src: CLUB_MEDIA.coachingSession,
        alt: 'Focused barbell training session during fat-loss block',
        caption: 'Strength retention remains the anchor throughout every fat-loss phase.',
      },
    ],
    objectives: [
      'Maintain compound strength benchmarks while steadily reducing body fat',
      'Eliminate guesswork with structured protein and step targets',
      'Prevent energy crashes through phased refeed planning',
    ],
    exerciseCategories: [
      'Strength Retention Compounds',
      'Antagonist Supersets',
      'Incline & Ergometer Finishers',
    ],
    weeklySchedule: [
      {day: 'Mon', focus: 'Upper Strength', keyWork: 'Bench, Row, Incline DB, 15m Walk', duration: '55 min'},
      {day: 'Tue', focus: 'Lower Strength', keyWork: 'Squat, RDL, Leg Curl, Abs', duration: '55 min'},
      {day: 'Thu', focus: 'Upper Metabolic', keyWork: 'OHP, Chin-Ups, Cable Supersets', duration: '50 min'},
      {day: 'Fri', focus: 'Lower Metabolic', keyWork: 'Bulgarian Split Squat, Sled Push, Calves', duration: '55 min'},
      {day: 'Sat', focus: 'Aerobic Output', keyWork: '40 min Zone-2 Ergometer', duration: '45 min'},
    ],
    benefits: [
      'Preserves hard-earned muscle density during calorie restriction',
      'Weekly coach check-in option to adjust volume and targets',
    ],
    safetyGuidance: [
      'Avoid stacking extreme caloric restriction on top of high-volume sessions.',
    ],
    featured: false,
  },
  {
    id: 'classic-weight-training',
    slug: 'classic-weight-training',
    name: 'Classic Iron Weight Training',
    category: 'Weight Training',
    categories: ['Weight Training', 'Muscle Building', 'Strength Training'],
    shortDescription:
      'Timeless four-day upper/lower iron discipline built for lifelong strength, posture, and physique density.',
    description:
      'No gimmicks, no circus movements. Four disciplined hours a week centred on free weights, progressive overload, and clean execution — built for members who want a sustainable training standard they can run all year.',
    priceInr: 5800,
    billingCycle: '12-week programme',
    durationWeeks: 12,
    durationLabel: '12 Weeks',
    frequencyDays: 4,
    frequencyLabel: '4 Days / Week',
    sessionMinutes: 60,
    level: 'Intermediate',
    levelRank: 2,
    goals: ['Build Strength', 'Gain Muscle', 'Foundational Fitness'],
    primaryGoal: 'Gain Muscle',
    muscleGroups: ['Upper Body', 'Lower Body', 'Back & Shoulders', 'Core'],
    equipment: [
      'Free Weights & Power Racks',
      'Adjustable Benches',
      'Dumbbells & Cable Stacks',
    ],
    personalCoaching: false,
    coachingLabel: 'Floor Coach Support Available',
    coachId: 'vikramjit-gill',
    image: CLUB_MEDIA.heroNight,
    dayImage: CLUB_MEDIA.heroDay,
    nightImage: CLUB_MEDIA.heroNight,
    imagePosition: 'object-left',
    gallery: [
      {
        src: CLUB_MEDIA.heroNight,
        alt: 'Evening weight training racks and calibrated barbells',
        caption: 'Classic upper/lower iron architecture built for year-round consistency.',
        mode: 'night',
      },
      {
        src: CLUB_MEDIA.heroDay,
        alt: 'Daylight gym floor with racks and benches',
        caption: 'Accessible morning through late evening seven days a week.',
        mode: 'day',
      },
    ],
    objectives: [
      'Deliver balanced upper and lower development in four sessions per week',
      'Track progressive load and rep PRs cleanly across 12 weeks',
      'Fit seamlessly around busy work and family routines',
    ],
    exerciseCategories: [
      'Barbell & Dumbbell Compounds',
      'Balanced Pull-to-Push Ratios',
      'Accessory Joint Care',
    ],
    weeklySchedule: [
      {day: 'Mon', focus: 'Upper A', keyWork: 'Barbell Bench, Bent-Over Row, DB Shoulder Press', duration: '60 min'},
      {day: 'Tue', focus: 'Lower A', keyWork: 'Back Squat, Romanian Deadlift, Hanging Leg Raise', duration: '60 min'},
      {day: 'Thu', focus: 'Upper B', keyWork: 'Weighted Pull-Ups, Incline DB Press, Face Pulls', duration: '60 min'},
      {day: 'Fri', focus: 'Lower B', keyWork: 'Trap-Bar Deadlift, Split Squats, Calf Raises', duration: '60 min'},
    ],
    benefits: [
      'Easy to track, repeat, and progress across entire training seasons',
      'Zero redundant junk volume',
    ],
    safetyGuidance: [
      'Use safety pins on racks during heavy squats and bench presses.',
    ],
    featured: false,
  },
  {
    id: 'sports-power-performance',
    slug: 'sports-power-performance',
    name: 'Athletic Speed & Force Lab',
    category: 'Advanced Performance',
    categories: ['Advanced Performance', 'Functional Fitness', 'Strength Training'],
    shortDescription:
      'Explosive power, sprint mechanics, and rotational force production for competitive athletes.',
    description:
      'Built for cricket, football, tennis, badminton, and combat-sport athletes across Punjab. Combines Olympic-lift derivatives, plyometric landings, sled acceleration, and injury-resilient tendon strengthening.',
    priceInr: 11200,
    billingCycle: '12-week cycle',
    durationWeeks: 12,
    durationLabel: '12 Weeks',
    frequencyDays: 5,
    frequencyLabel: '5 Days / Week',
    sessionMinutes: 75,
    level: 'Elite',
    levelRank: 4,
    goals: ['Athletic Performance', 'Build Strength', 'Improve Conditioning'],
    primaryGoal: 'Athletic Performance',
    muscleGroups: ['Fast-Twitch Lower Body', 'Rotational Core', 'Achilles & Hamstrings'],
    equipment: [
      'Olympic Weightlifting Bars & Bumpers',
      'Plyometric Boxes & Hurdles',
      'Sleds & Medicine Balls',
      'Nordic Hamstring Bench',
    ],
    personalCoaching: true,
    coachingLabel: 'Sports Performance Coach Included',
    coachId: 'kabir-malhotra',
    image: CLUB_MEDIA.strengthAthlete,
    imagePosition: 'object-top',
    gallery: [
      {
        src: CLUB_MEDIA.strengthAthlete,
        alt: 'Athlete performing heavy explosive pull on platform',
        caption: 'Force-velocity profiling and explosive barbell work.',
      },
      {
        src: CLUB_MEDIA.functionalZone,
        alt: 'Turf lane for sled acceleration and plyometric drills',
        caption: '20m turf acceleration and deceleration testing.',
      },
    ],
    objectives: [
      'Increase vertical jump, first-step acceleration, and rotational power',
      'Bulletproof hamstrings, groin, and knees against non-contact strains',
      'Align gym strength loads with in-season or off-season sport schedules',
    ],
    exerciseCategories: [
      'Plyometrics & Sprint Mechanics',
      'Trap-Bar Jumps & Clean Pulls',
      'Unilateral Force Absorption',
      'Tendon & Hamstring Eccentrics',
    ],
    weeklySchedule: [
      {day: 'Mon', focus: 'Acceleration & Lower Power', keyWork: 'Sled Sprints, Trap-Bar Jump, Front Squat', duration: '75 min'},
      {day: 'Tue', focus: 'Upper Rotational Power', keyWork: 'Med-Ball Throws, Landmine Press, Weighted Chin', duration: '70 min'},
      {day: 'Thu', focus: 'Max Force & Deceleration', keyWork: 'Heavy Trap-Bar, Nordic Curls, Lateral Bounds', duration: '75 min'},
      {day: 'Fri', focus: 'Repeat Sprint Capacity', keyWork: 'Turf Shuttles, Ergometer Bursts, Core', duration: '65 min'},
      {day: 'Sat', focus: 'Mobility & Joint Tissue', keyWork: 'Copenhagen Adductors, Ankle Stiffness, Recovery', duration: '50 min'},
    ],
    benefits: [
      'Objective jump and 10m sled-split progress benchmarks',
      'Coordinated around tournament calendars to avoid dead legs',
    ],
    safetyGuidance: [
      'Requires clean landing mechanics and baseline bilateral squat competency.',
    ],
    featured: false,
  },
];

export interface ProgrammeFilterState {
  search: string;
  category: ProgrammeCategory | 'All';
  goal: TrainingGoal | 'All';
  level: ExperienceLevel | 'All';
  duration: 'All' | 'short' | 'medium' | 'long';
  frequency: 'All' | '3' | '4' | '5+';
  coachingOnly: boolean;
  savedOnly: boolean;
  sortBy: 'recommended' | 'price-asc' | 'price-desc' | 'duration-desc' | 'level-desc';
}

export const DEFAULT_PROGRAMME_FILTERS: ProgrammeFilterState = {
  search: '',
  category: 'All',
  goal: 'All',
  level: 'All',
  duration: 'All',
  frequency: 'All',
  coachingOnly: false,
  savedOnly: false,
  sortBy: 'recommended',
};

export function filterAndSortProgrammes(
  list: Programme[],
  filters: ProgrammeFilterState,
  savedIds: string[]
): Programme[] {
  const q = filters.search.trim().toLowerCase();

  const filtered = list.filter((p) => {
    if (filters.savedOnly && !savedIds.includes(p.id)) return false;
    if (filters.coachingOnly && !p.personalCoaching) return false;

    if (filters.category !== 'All' && !p.categories.includes(filters.category)) {
      return false;
    }

    if (filters.goal !== 'All' && !p.goals.includes(filters.goal)) {
      return false;
    }

    if (filters.level !== 'All' && p.level !== filters.level) {
      return false;
    }

    if (filters.duration === 'short' && p.durationWeeks > 8) return false;
    if (filters.duration === 'medium' && (p.durationWeeks < 9 || p.durationWeeks > 12)) return false;
    if (filters.duration === 'long' && p.durationWeeks < 13) return false;

    if (filters.frequency === '3' && p.frequencyDays !== 3) return false;
    if (filters.frequency === '4' && p.frequencyDays !== 4) return false;
    if (filters.frequency === '5+' && p.frequencyDays < 5) return false;

    if (q) {
      const haystack = [
        p.name,
        p.category,
        p.shortDescription,
        p.description,
        p.level,
        ...p.categories,
        ...p.goals,
        ...p.muscleGroups,
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(q)) return false;
    }

    return true;
  });

  const sorted = [...filtered];
  switch (filters.sortBy) {
    case 'price-asc':
      sorted.sort((a, b) => a.priceInr - b.priceInr);
      break;
    case 'price-desc':
      sorted.sort((a, b) => b.priceInr - a.priceInr);
      break;
    case 'duration-desc':
      sorted.sort((a, b) => b.durationWeeks - a.durationWeeks);
      break;
    case 'level-desc':
      sorted.sort((a, b) => b.levelRank - a.levelRank);
      break;
    case 'recommended':
    default:
      sorted.sort((a, b) => Number(b.featured) - Number(a.featured));
      break;
  }

  return sorted;
}

export function getProgrammeById(id: string): Programme | undefined {
  return PROGRAMMES.find((p) => p.id === id || p.slug === id);
}
