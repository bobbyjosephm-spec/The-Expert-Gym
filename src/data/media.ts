/**
 * Central verified media manifest for The Expert Gym.
 * Replace these paths with real gym photography inside /src/assets/images/
 * when deploying with live club assets.
 */
export const CLUB_MEDIA = {
  heroDay: '/src/assets/images/hero_gym_day_1796494361122.jpg',
  heroNight: '/src/assets/images/hero_gym_night_1796494363047.jpg',
  strengthAthlete: '/src/assets/images/strength_athlete_training_1796494364192.jpg',
  coachingSession: '/src/assets/images/personal_coaching_session_1796494363511.jpg',
  functionalZone: '/src/assets/images/functional_conditioning_zone_1796494363163.jpg',
  coachPortrait: '/src/assets/images/coach_portrait_editorial_1796494364339.jpg',
} as const;

export interface GallerySlide {
  id: string;
  title: string;
  zone: string;
  caption: string;
  src: string;
  nightSrc?: string;
  spec: string;
}

export const CLUB_GALLERY: GallerySlide[] = [
  {
    id: 'main-strength-floor',
    title: 'Calibrated Strength Floor',
    zone: 'Zone 01 — Jamalpur Main Hall',
    caption:
      'Eight competition-grade power racks, knurled steel Olympic barbells, and vulcanised shock-absorbing lifting platforms engineered for focused progression.',
    src: CLUB_MEDIA.heroDay,
    nightSrc: CLUB_MEDIA.heroNight,
    spec: '4,200 SQ FT · CALIBRATED STEEL · DAY & EVENING LIGHTING',
  },
  {
    id: 'after-dark-training',
    title: 'After-Dark Iron Sanctum',
    zone: 'Zone 02 — Evening Performance Mode',
    caption:
      'After sunset, architectural brass strips and focused overhead pools isolate every platform so distraction drops away.',
    src: CLUB_MEDIA.heroNight,
    nightSrc: CLUB_MEDIA.heroDay,
    spec: 'OPEN UNTIL 10:30 PM · ACOUSTIC CONTROL · CLIMATE REGULATED',
  },
  {
    id: 'barbell-heavy-bay',
    title: 'Deadlift & Powerlifting Bay',
    zone: 'Zone 03 — Heavy Compound Platforms',
    caption:
      'Dedicated deadlift platforms with chalk stations, calibrated bumper and steel plates, and stiff power bars built for maximum-effort sets.',
    src: CLUB_MEDIA.strengthAthlete,
    spec: 'ELEIKO-SPEC PLATFORMS · CHALK PERMITTED · COMPETITION BARS',
  },
  {
    id: 'private-coaching-suite',
    title: 'Private Coaching & Assessment Suite',
    zone: 'Zone 04 — 1-on-1 Coaching',
    caption:
      'Structured one-on-one coaching with technical video feedback, biomechanical screening, and written session logs.',
    src: CLUB_MEDIA.coachingSession,
    spec: 'DEDICATED RACKS · MOVEMENT SCREENING · PROGRESS LOGGING',
  },
  {
    id: 'functional-turf-track',
    title: 'Conditioning Turf & Ergometer Lane',
    zone: 'Zone 05 — Functional & Endurance',
    caption:
      'Twenty-metre heavy-duty turf lane with competition prowler sleds, cast-iron kettlebells, and Concept2 RowErgs for metabolic work.',
    src: CLUB_MEDIA.functionalZone,
    spec: '20M SLED TURF · CONCEPT2 ERGS · COMPETITION KETTLEBELLS',
  },
];
