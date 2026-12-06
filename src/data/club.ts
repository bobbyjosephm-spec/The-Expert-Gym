import {CLUB_MEDIA} from './media';

/**
 * Central editable club configuration.
 * Update address, phone, WhatsApp, opening hours, and membership pricing here.
 */
export const CLUB_INFO = {
  name: 'The Expert Gym',
  monogram: 'EG',
  tagline: 'Stronger Every Day. Beyond Every Limit.',
  city: 'Ludhiana',
  region: 'Punjab, India',
  addressLine1: 'SCO 42–43, Chandigarh Road, Sector 39',
  addressLine2: 'Jamalpur, Ludhiana, Punjab 141010',
  fullAddress: 'SCO 42–43, Chandigarh Road, Sector 39, Jamalpur, Ludhiana, Punjab 141010',
  coordinates: '30.9010° N, 75.8990° E',
  phoneDisplay: '+91 98150 00142',
  phoneHref: 'tel:+919815000142',
  whatsappNumber: '919815000142',
  email: 'concierge@theexpertgym.in',
  instagramUrl: 'https://instagram.com/theexpertgymludhiana',
  facebookUrl: 'https://facebook.com/theexpertgymludhiana',
  hoursNote: 'Illustrative demo hours — confirm holiday timings at reception.',
  hours: [
    {days: 'Monday – Saturday', time: '05:00 AM – 10:30 PM'},
    {days: 'Sunday', time: '06:30 AM – 02:00 PM'},
  ],
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${CLUB_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export interface ClubStat {
  label: string;
  value: number;
  suffix: string;
  context: string;
}

export const ILLUSTRATIVE_CLUB_STATS: ClubStat[] = [
  {label: 'Members Trained', value: 1450, suffix: '+', context: 'Illustrative cumulative cohort'},
  {label: 'Structured Programmes', value: 12, suffix: '', context: 'Beginner to Elite tracks'},
  {label: 'Certified Coaches', value: 8, suffix: '', context: 'Floor & 1-on-1 specialists'},
  {label: 'Years of Coaching Depth', value: 11, suffix: '+', context: 'Combined leadership pedigree'},
  {label: 'Avg. Weekly Sessions', value: 4.3, suffix: '', context: 'Illustrative member cadence'},
];

export interface TrainingZone {
  id: string;
  number: string;
  name: string;
  shortSpec: string;
  description: string;
  equipmentHighlights: string[];
  image: string;
  imagePosition?: string;
  programmeCategory: string;
}

export const TRAINING_ZONES: TrainingZone[] = [
  {
    id: 'strength-weight',
    number: '01',
    name: 'Strength & Weight Training',
    shortSpec: '8 Calibrated Power Racks · Stiff Olympic Bars',
    description:
      'Vulcanised deadlift platforms, competition-spec racks, and calibrated steel plates arranged with generous floor spacing.',
    equipmentHighlights: ['Competition Power Racks', '20kg & 15kg Steel Barbells', 'Calibrated Iron Plates'],
    image: CLUB_MEDIA.heroNight,
    programmeCategory: 'Strength Training',
  },
  {
    id: 'bodybuilding',
    number: '02',
    name: 'Bodybuilding',
    shortSpec: 'Plate-Loaded Leverage · 2.5–60kg Dumbbells',
    description:
      'Biomechanical isolation stations, dual cable towers, and heavy dumbbell runs built for deliberate muscular hypertrophy.',
    equipmentHighlights: ['Plate-Loaded Presses & Rows', 'Full Dumbbell Run to 60kg', 'Precision Cable Stacks'],
    image: CLUB_MEDIA.strengthAthlete,
    programmeCategory: 'Muscle Building',
  },
  {
    id: 'functional',
    number: '03',
    name: 'Functional Training',
    shortSpec: '20m Performance Turf · Prowler Sleds',
    description:
      'Dedicated sprint and sled turf equipped with competition kettlebells, landmine stations, and battle ropes.',
    equipmentHighlights: ['20m Weighted Sled Turf', 'Cast-Iron Kettlebells', 'Gymnastic Rings & Rigs'],
    image: CLUB_MEDIA.functionalZone,
    programmeCategory: 'Functional Fitness',
  },
  {
    id: 'cardio-endurance',
    number: '04',
    name: 'Cardio & Endurance',
    shortSpec: 'Concept2 RowErgs · Curved Treadmills',
    description:
      'Low-impact aerobic and anaerobic conditioning machinery chosen for real athletic output rather than distracted screens.',
    equipmentHighlights: ['Concept2 RowErgs & SkiErgs', 'Assault AirBikes', 'Non-Motorised Slat Treadmills'],
    image: CLUB_MEDIA.functionalZone,
    imagePosition: 'object-right',
    programmeCategory: 'Cardio',
  },
  {
    id: 'personal-training',
    number: '05',
    name: 'Personal Training',
    shortSpec: 'Private Coaching Bays · Movement Audits',
    description:
      'Quiet 1-on-1 coaching stations with written session tracking, form review, and scheduled biometric assessments.',
    equipmentHighlights: ['Reserved Coaching Racks', 'Postural Assessment Kit', 'Individual Progress Logs'],
    image: CLUB_MEDIA.coachingSession,
    programmeCategory: 'Personal Training',
  },
  {
    id: 'group-fitness',
    number: '06',
    name: 'Group Fitness',
    shortSpec: 'Strict 8-Athlete Cap · Coach-Led Squads',
    description:
      'High-accountability small-group strength and conditioning blocks scheduled for early morning and evening cohorts.',
    equipmentHighlights: ['Dedicated Squad Rig', 'Synchronised Pacing Timers', 'Scaled Load Stations'],
    image: CLUB_MEDIA.heroDay,
    programmeCategory: 'Group Training',
  },
  {
    id: 'mobility-recovery',
    number: '07',
    name: 'Mobility & Recovery',
    shortSpec: 'Stall Bars · Joint Restoration & Breathwork',
    description:
      'A calm architectural zone dedicated to thoracic decompression, loaded stretching, and post-session nervous-system reset.',
    equipmentHighlights: ['Swedish Stall Bars', 'Slant Boards & Cork Blocks', 'Guided Mobility Props'],
    image: CLUB_MEDIA.heroDay,
    imagePosition: 'object-right',
    programmeCategory: 'Mobility & Recovery',
  },
];

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortSummary: string;
  description: string;
  whoItIsFor: string;
  trainingApproach: string;
  expectedCommitment: string;
  image: string;
  featuredOnServicesPage: boolean;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'personal-training',
    number: '01',
    title: 'Personal Training',
    shortSummary: 'Dedicated 1-on-1 coaching tailored to your schedule, biomechanics, and strength goals.',
    description:
      'Every repetition is observed, adjusted, and logged. Our private coaching service removes guesswork so you focus entirely on execution while your coach manages periodisation, injury mitigation, and progression.',
    whoItIsFor:
      'Working professionals, complete beginners seeking confidence, and experienced lifters targeting specific strength or physique milestones.',
    trainingApproach:
      'Begins with a 45-minute joint mobility and movement baseline, followed by 4-week progressive training blocks reviewed against measurable performance markers.',
    expectedCommitment: '3 to 4 coached sessions per week (60 minutes each) plus daily habit alignment.',
    image: CLUB_MEDIA.coachingSession,
    featuredOnServicesPage: true,
  },
  {
    id: 'strength-conditioning',
    number: '02',
    title: 'Strength & Conditioning',
    shortSummary: 'Barbell force production paired with intelligent aerobic and anaerobic capacity work.',
    description:
      'We train real strength that carries over outside the gym walls. Heavy compound lifts build structural resilience, while calibrated conditioning sharpens stamina without sacrificing lean tissue.',
    whoItIsFor:
      'Athletes, strength enthusiasts, and members who want a capable, resilient body rather than hollow fatigue.',
    trainingApproach:
      'Block-periodised barbell progressions paired with Zone-2 aerobic work and sled-based metabolic finishers.',
    expectedCommitment: '4 to 5 sessions per week (60–75 minutes) across 12-week cycles.',
    image: CLUB_MEDIA.strengthAthlete,
    featuredOnServicesPage: true,
  },
  {
    id: 'weight-management',
    number: '03',
    title: 'Weight Management',
    shortSummary: 'Sustainable body-composition coaching anchored in resistance training and realistic Indian nutrition.',
    description:
      'Long-term fat loss requires protecting muscle mass and building repeatable eating patterns. We design realistic calorie and protein frameworks compatible with North Indian home kitchens and busy workweeks.',
    whoItIsFor:
      'Men and women seeking structured, sustainable fat reduction without crash diets or rebound cycles.',
    trainingApproach:
      'Three to four progressive resistance sessions weekly, practical meal structure guidance, daily movement floors, and bi-weekly measurements.',
    expectedCommitment: 'Minimum 12 to 16 weeks of consistent attendance and honest nutrition logging.',
    image: CLUB_MEDIA.functionalZone,
    featuredOnServicesPage: true,
  },
  {
    id: 'muscle-building',
    number: '04',
    title: 'Muscle Building & Bodybuilding',
    shortSummary: 'Deliberate hypertrophy splits prioritising mechanical tension, symmetry, and recovery.',
    description:
      'From foundational mass building to refined physique proportioning, our hypertrophy methodology emphasises full-range execution, progressive load tracking, and intelligent weekly set volumes.',
    whoItIsFor:
      'Intermediate and advanced lifters focused on muscular size, proportion, and disciplined training structure.',
    trainingApproach:
      'Custom upper/lower or push-pull-legs architecture utilising calibrated barbells, heavy dumbbells, and leverage machines.',
    expectedCommitment: '4 to 5 sessions per week with disciplined sleep and protein intake.',
    image: CLUB_MEDIA.heroNight,
    featuredOnServicesPage: true,
  },
  {
    id: 'body-transformation',
    number: '05',
    title: 'Body Transformation',
    shortSummary: 'Structured 16-week accountability combining coaching, nutrition audits, and progressive training.',
    description:
      'A high-accountability engagement uniting personal training oversight, regular body-composition tracking, and step-by-step lifestyle structure built to hold long after Week 16.',
    whoItIsFor:
      'Individuals ready to commit fully to a measurable physical and lifestyle reset.',
    trainingApproach:
      'Phased strength progression, structured conditioning, weekly coach reviews, and adaptive calorie planning.',
    expectedCommitment: '16 consecutive weeks · 4 to 5 training days per week.',
    image: CLUB_MEDIA.coachingSession,
    featuredOnServicesPage: false,
  },
  {
    id: 'functional-fitness',
    number: '06',
    title: 'Functional Fitness',
    shortSummary: 'Multi-planar strength, sled work, loaded carries, and real-world athletic work capacity.',
    description:
      'Built on our 20-metre turf floor, functional conditioning develops core stiffness, grip endurance, explosive hip drive, and effortless movement across every plane.',
    whoItIsFor:
      'Hybrid athletes, recreational sports players, and members seeking dynamic, athletic training.',
    trainingApproach:
      'Kettlebell ballistics, prowler sled drives, ergometer intervals, and unilateral strength work.',
    expectedCommitment: '3 to 4 sessions per week (50–60 minutes).',
    image: CLUB_MEDIA.functionalZone,
    featuredOnServicesPage: true,
  },
  {
    id: 'group-training',
    number: '07',
    title: 'Group Training',
    shortSummary: 'Coach-led small-group performance squads strictly capped at eight athletes.',
    description:
      'Experience the discipline of team energy without sacrificing individual technique. Every small-group squad follows a progressive monthly training cycle rather than random workouts.',
    whoItIsFor:
      'Members who thrive on scheduled morning or evening cohort energy and shared accountability.',
    trainingApproach:
      'Capped 8-person sessions pairing compound strength blocks with structured conditioning finishers.',
    expectedCommitment: '3 to 4 fixed weekly squad sessions.',
    image: CLUB_MEDIA.heroDay,
    featuredOnServicesPage: true,
  },
  {
    id: 'fitness-assessment',
    number: '08',
    title: 'Fitness Assessment',
    shortSummary: 'Comprehensive baseline movement screening, strength ratios, and aerobic profiling.',
    description:
      'Before writing a programme, we measure. Assessments map joint range of motion, postural asymmetries, baseline strength benchmarks, and resting recovery habits.',
    whoItIsFor: 'Every incoming member and existing athletes beginning a new 12-week training block.',
    trainingApproach: '45-minute 1-on-1 floor diagnostic with written baseline report.',
    expectedCommitment: 'Single 45-minute appointment, repeated every 8–12 weeks.',
    image: CLUB_MEDIA.coachingSession,
    featuredOnServicesPage: false,
  },
  {
    id: 'nutrition-guidance',
    number: '09',
    title: 'Nutrition Guidance',
    shortSummary: 'Evidence-based macronutrient and meal-timing education rooted in everyday Punjabi cuisine.',
    description:
      'Practical nutrition education built around dal, paneer, eggs, lean meats, seasonal produce, and disciplined portion awareness — never unsustainable fad rules.',
    whoItIsFor: 'Members pairing club training with structured fat-loss, lean-gain, or performance goals.',
    trainingApproach: 'Calorie/protein calibration, weekly habit reviews, and realistic eating-out strategies.',
    expectedCommitment: 'Bi-weekly 20-minute review alongside daily meal awareness.',
    image: CLUB_MEDIA.heroDay,
    featuredOnServicesPage: false,
  },
  {
    id: 'mobility-recovery',
    number: '10',
    title: 'Sports Performance & Recovery',
    shortSummary: 'Explosive force development alongside end-range mobility and active nervous-system recovery.',
    description:
      'Performance is only as strong as your ability to recover. We combine athletic power work with structured joint mobility, thoracic decompression, and breath-led down-regulation.',
    whoItIsFor:
      'Competitive athletes, heavy lifters managing joint load, and executives relieving daily physical tension.',
    trainingApproach:
      'Isometric end-range mobility, controlled articular rotations, plyometric force prep, and recovery protocols.',
    expectedCommitment: '2 to 3 focused 45-minute sessions per week.',
    image: CLUB_MEDIA.heroDay,
    featuredOnServicesPage: true,
  },
];

export interface MembershipTier {
  id: string;
  name: string;
  billingPeriod: string;
  priceInr: number;
  effectiveMonthlyInr?: number;
  highlight?: boolean;
  summary: string;
  includes: string[];
  ctaLabel: string;
}

export const MEMBERSHIP_TIERS: MembershipTier[] = [
  {
    id: 'monthly',
    name: 'Monthly Membership',
    billingPeriod: 'per month',
    priceInr: 3500,
    summary: 'Full-floor access across all seven training zones with zero long-term lock-in.',
    includes: [
      'Unlimited access (05:00 AM – 10:30 PM)',
      'Initial 30-minute floor orientation',
      'Calibrated strength & conditioning zones',
      'Locker & shower amenities',
    ],
    ctaLabel: 'Enquire Monthly',
  },
  {
    id: 'quarterly',
    name: 'Quarterly Membership',
    billingPeriod: 'for 3 months',
    priceInr: 9200,
    effectiveMonthlyInr: 3067,
    summary: 'Ideal for completing a full 12-week strength, hypertrophy, or conditioning block.',
    includes: [
      'Full 7-zone club access',
      'Baseline movement & strength screening',
      '1 complimentary floor-coach programme setup',
      'Bi-monthly body composition check',
    ],
    ctaLabel: 'Enquire Quarterly',
  },
  {
    id: 'half-year',
    name: 'Half-Year Membership',
    billingPeriod: 'for 6 months',
    priceInr: 16500,
    effectiveMonthlyInr: 2750,
    summary: 'Two consecutive training seasons with periodic coach recalibration and freeze flexibility.',
    includes: [
      'Full 7-zone club access',
      '2 scheduled coach programme reviews',
      '14-day travel membership freeze',
      'Priority small-group booking',
    ],
    ctaLabel: 'Enquire Half-Year',
  },
  {
    id: 'annual',
    name: 'Annual Membership',
    billingPeriod: 'for 12 months',
    priceInr: 28000,
    effectiveMonthlyInr: 2333,
    highlight: true,
    summary: 'Our flagship club commitment for disciplined year-round training in Ludhiana.',
    includes: [
      'Full 7-zone club access all year',
      'Quarterly movement & strength audits',
      '30-day cumulative travel freeze',
      '2 guest trial passes for family or colleagues',
    ],
    ctaLabel: 'Enquire Annual',
  },
  {
    id: 'personal-training',
    name: 'Personal Training Membership',
    billingPeriod: 'per month · 16 sessions',
    priceInr: 18500,
    summary: 'All-access club membership paired with four dedicated 1-on-1 coached sessions weekly.',
    includes: [
      'Dedicated coach & custom written ledger',
      'Full club membership included',
      'Private rack reservation during sessions',
      'Practical nutrition & recovery review',
    ],
    ctaLabel: 'Book PT Consultation',
  },
  {
    id: 'transformation',
    name: 'Transformation Programme',
    billingPeriod: '16-week structured track',
    priceInr: 42000,
    summary: 'Complete 16-week body-recomposition track uniting coaching, nutrition structure, and accountability.',
    includes: [
      '48 coached sessions across 16 weeks',
      'Full club access included throughout',
      'Bi-weekly measurements & nutrition adjustments',
      'Graduation maintenance blueprint',
    ],
    ctaLabel: 'Apply for Transformation',
  },
];

export interface TransformationStory {
  id: string;
  memberLabel: string;
  programmeCategory: string;
  duration: string;
  startingBaseline: string;
  observedOutcome: string;
  metrics: Array<{label: string; value: string}>;
  testimonial: string;
  beforeCaption: string;
  afterCaption: string;
  image: string;
}

export const TRANSFORMATION_STORIES: TransformationStory[] = [
  {
    id: 'case-01',
    memberLabel: 'Raghav K. · Illustrative Member Profile',
    programmeCategory: '16-Week Body Recomposition',
    duration: '16 Weeks · 4 Days/Week',
    startingBaseline: 'Desk-bound textile business owner, low stamina, inconsistent gym history.',
    observedOutcome: 'Built a steady 06:00 AM training routine, improved compound lift technique, and reduced waist circumference steadily.',
    metrics: [
      {label: 'Training Adherence', value: '94%'},
      {label: 'Waist Reduction (Illustrative)', value: '-8.5 cm'},
      {label: 'Deadlift Milestone (Illustrative)', value: '120 kg'},
    ],
    testimonial:
      'Having every workout written down and a coach expecting me at 6 AM changed everything. No drama, no crash dieting — just steady execution.',
    beforeCaption: 'Week 01 Baseline · Irregular routine & mobility stiffness',
    afterCaption: 'Week 16 Audit · Consistent strength cadence & improved posture',
    image: CLUB_MEDIA.strengthAthlete,
  },
  {
    id: 'case-02',
    memberLabel: 'Simran P. · Illustrative Member Profile',
    programmeCategory: 'Private Executive Coaching',
    duration: '24 Weeks · 3 Days/Week',
    startingBaseline: 'First-time barbell lifter looking to build upper-body strength and energy.',
    observedOutcome: 'Graduated from assisted movements to unassisted chin-ups, pain-free squats, and sustained afternoon energy.',
    metrics: [
      {label: 'Coached Sessions', value: '68'},
      {label: 'Goblet to Barbell Squat', value: '+35 kg'},
      {label: 'Weekly Consistency', value: '3 / 3 Days'},
    ],
    testimonial:
      'I never felt out of place on the weights floor. My coach explained the why behind every movement until lifting became second nature.',
    beforeCaption: 'Week 01 Baseline · Complete beginner to free weights',
    afterCaption: 'Week 24 Audit · Confident independent barbell execution',
    image: CLUB_MEDIA.coachingSession,
  },
  {
    id: 'case-03',
    memberLabel: 'Gaurav S. · Illustrative Member Profile',
    programmeCategory: 'Iron Foundation Strength',
    duration: '12 Weeks · 5 Days/Week',
    startingBaseline: 'Plateaued intermediate lifter training without structured load tracking.',
    observedOutcome: 'Cleaned up squat depth and bracing, adding structured volume while reducing shoulder irritation.',
    metrics: [
      {label: 'Completed Blocks', value: '3 Blocks'},
      {label: 'Back Squat Progression', value: '+22.5 kg'},
      {label: 'Missed Sessions', value: '2 Total'},
    ],
    testimonial:
      'Once I stopped chasing random fatigue and followed calibrated percentages, my numbers moved every single month.',
    beforeCaption: 'Week 01 Baseline · Unstructured high-fatigue splits',
    afterCaption: 'Week 12 Peak · Clean technical triples & pain-free pressing',
    image: CLUB_MEDIA.functionalZone,
  },
];

export interface CoachProfile {
  id: string;
  name: string;
  role: string;
  specialisation: string;
  experience: string;
  certifications: string;
  bio: string;
  extendedNote: string;
  image: string;
  imagePosition?: string;
}

export const COACHES: CoachProfile[] = [
  {
    id: 'vikramjit-gill',
    name: 'Vikramjit Singh Gill',
    role: 'Head of Strength & Club Director',
    specialisation: 'Barbell Strength & Hypertrophy',
    experience: '12+ Years Coaching',
    certifications: 'CSCS (Placeholder) · Competitive Strength Specialist',
    bio: 'Leads programme architecture and strength standards at The Expert Gym. Focuses on clean barbell mechanics, long-term progression, and zero-ego discipline.',
    extendedNote: 'Specialises in intermediate-to-elite strength periodisation, squat/deadlift biomechanics, and competitive peaking.',
    image: CLUB_MEDIA.coachPortrait,
    imagePosition: 'object-top',
  },
  {
    id: 'meher-sandhu',
    name: 'Meher Kaur Sandhu',
    role: 'Senior Personal Training & Recomposition Coach',
    specialisation: '1-on-1 Coaching & Nutrition Habits',
    experience: '8+ Years Coaching',
    certifications: 'ACE CPT · Precision Nutrition Level 1 (Placeholder)',
    bio: 'Guides working professionals and women lifters through structured strength training and realistic Punjabi-kitchen nutrition planning.',
    extendedNote: 'Known for calm technical cueing, postpartum-safe strength return, and sustainable 16-week recomposition tracks.',
    image: CLUB_MEDIA.coachingSession,
    imagePosition: 'object-top',
  },
  {
    id: 'kabir-malhotra',
    name: 'Kabir Malhotra',
    role: 'Athletic Conditioning & Turf Lead',
    specialisation: 'Functional Conditioning & Sports Power',
    experience: '7+ Years Coaching',
    certifications: 'EXOS Performance Specialist (Placeholder) · Kettlebell L2',
    bio: 'Oversees the 20-metre turf bay and ergometer protocols, building aerobic engines and explosive power for competitive and recreational athletes.',
    extendedNote: 'Designs polarised endurance blocks, sled force protocols, and injury-prevention prep for field and racquet sports.',
    image: CLUB_MEDIA.strengthAthlete,
    imagePosition: 'object-top',
  },
  {
    id: 'harpreet-bains',
    name: 'Harpreet Singh Bains',
    role: 'Onboarding, Mobility & Small-Group Coach',
    specialisation: 'Beginner Foundations & Joint Longevity',
    experience: '6+ Years Coaching',
    certifications: 'FRC Mobility Specialist (Placeholder) · Rehab-Aware Strength',
    bio: 'Directs the First 8 Weeks onboarding pathway and Mobility & Recovery classes, helping new members build lasting movement confidence.',
    extendedNote: 'Focuses on thoracic and hip restoration, beginner barbell confidence, and capped 8-member performance squads.',
    image: CLUB_MEDIA.functionalZone,
    imagePosition: 'object-center',
  },
];

export interface TestimonialItem {
  id: string;
  member: string;
  experience: string;
  programme: string;
  quote: string;
}

export const SAMPLE_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    member: 'Arjun M.',
    experience: '14 Months Member · Sample Testimonial',
    programme: 'Iron Foundation Strength',
    quote:
      'Every rack is maintained, every plate is where it belongs, and nobody wastes your time. Walking in at 5:30 AM sets the tone for my entire workday in Ludhiana.',
  },
  {
    id: 't2',
    member: 'Neha G.',
    experience: '9 Months Member · Sample Testimonial',
    programme: 'Private Executive Coaching',
    quote:
      'I joined intimidated by free weights. Six months later, strength training is the calmest, most focused hour of my week.',
  },
  {
    id: 't3',
    member: 'Harman D.',
    experience: '18 Months Member · Sample Testimonial',
    programme: 'Architect Hypertrophy Protocol',
    quote:
      'The evening lighting, the acoustics, the coaching accountability — it feels like a private athletic club rather than a crowded commercial gym.',
  },
  {
    id: 't4',
    member: 'Prabhjot S.',
    experience: '7 Months Member · Sample Testimonial',
    programme: 'Hybrid Turf & Sled Conditioning',
    quote:
      'My knee stiffness disappeared once we rebuilt my lower-body strength properly, and my endurance on the turf has never been higher.',
  },
];

export const CLUB_TIMELINE = [
  {
    year: '2019',
    title: 'The Blueprint',
    detail:
      'Founded with a single conviction: Ludhiana deserved a serious, uncluttered training floor built around real coaching rather than gimmicks.',
  },
  {
    year: '2021',
    title: 'Calibrated Strength Expansion',
    detail:
      'Introduced competition-spec power racks, deadlift platforms, and structured 12-week written strength and hypertrophy tracks.',
  },
  {
    year: '2023',
    title: 'Conditioning Turf & Private Coaching Suite',
    detail:
      'Added the 20-metre weighted sled lane, Concept2 ergometers, and dedicated assessment bays in Jamalpur.',
  },
  {
    year: '2026',
    title: 'The Performance Standard',
    detail:
      'Seven purpose-built training zones operating from 05:00 AM to 10:30 PM, supporting beginners, executives, and competitive lifters alike.',
  },
];
