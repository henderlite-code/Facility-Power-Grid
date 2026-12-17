import { StationConfig } from './types';

export const STATIONS: StationConfig[] = [
  {
    id: 1,
    codeChar: 'K',
    requiredCode: null,
    worldX: 480,
    shortName: 'KE vs. PE',
    fullTitle: 'Station 1 — Kinetic & Potential Energy',
    solTag: 'STATION 01 • VA SOL PS.5A',
    subtitle: 'Identify whether each lab system primarily stores Potential Energy (PE) or exhibits Kinetic Energy (KE).',
  },
  {
    id: 2,
    codeChar: '8',
    requiredCode: 'K',
    worldX: 1040,
    shortName: 'KE Calculation',
    fullTitle: 'Station 2 — Kinetic Energy Calculation',
    solTag: 'STATION 02 • VA SOL PS.5A',
    subtitle: 'Use the kinetic energy formula KE = ½ × m × v² to compute exact energy output in Joules (J) and analyze speed effects.',
  },
  {
    id: 3,
    codeChar: 'T',
    requiredCode: '8',
    worldX: 1600,
    shortName: 'Transformations',
    fullTitle: 'Station 3 — Energy Transformations',
    solTag: 'STATION 03 • VA SOL PS.5B',
    subtitle: 'Match each lab device to the correct energy transformation pathway.',
  },
  {
    id: 4,
    codeChar: 'C',
    requiredCode: 'T',
    worldX: 2160,
    shortName: 'Conservation',
    fullTitle: 'Station 4 — Law of Conservation of Energy',
    solTag: 'STATION 04 • VA SOL PS.5B',
    subtitle: 'Apply conservation of energy in mechanical systems where Total Energy = PE + KE.',
  },
  {
    id: 5,
    codeChar: '9',
    requiredCode: 'C',
    worldX: 2720,
    shortName: 'Energy Transfer',
    fullTitle: 'Station 5 — Facility Power Transfer Chain',
    solTag: 'STATION 05 • VA SOL PS.5C',
    subtitle: 'Trace the facility power transfer chain and identify how thermal and radiant energy transfer through matter and space!',
  },
  {
    id: 6,
    codeChar: 'X',
    requiredCode: '9',
    worldX: 3280,
    shortName: 'Thermal Mini-Quiz',
    fullTitle: 'Station 6 — Transformations & Thermal Transfer Mini-Quiz',
    solTag: 'STATION 06 • VA SOL PS.5B–C',
    subtitle: 'Master conduction, convection, radiation, and energy transformations in this final mini-quiz to ignite the Master Power Core!',
  },
];

export interface VocabTerm {
  term: string;
  tag: string;
  definition: string;
  example: string;
}

export const VOCAB_TERMS: VocabTerm[] = [
  {
    term: 'Kinetic Energy (KE)',
    tag: 'PS.5A',
    definition: 'The energy of motion. Any moving object has kinetic energy, which depends on its mass and velocity (KE = ½ × m × v²).',
    example: 'A rolling lab cart, spinning wind turbine, or flowing river.',
  },
  {
    term: 'Potential Energy (PE)',
    tag: 'PS.5A',
    definition: 'Stored energy based on an object’s position (height above the ground) or condition (stretched or compressed shape).',
    example: 'A coaster car paused at the top of a hill or a compressed steel spring.',
  },
  {
    term: 'Law of Conservation of Energy',
    tag: 'PS.5B',
    definition: 'Energy cannot be created or destroyed; it can only transform from one form to another or transfer between objects. Total energy stays constant.',
    example: 'On a frictionless track, as PE decreases going downhill, KE increases by the exact same amount.',
  },
  {
    term: 'Energy Transformation',
    tag: 'PS.5B',
    definition: 'The process of energy changing from one form into one or more different forms.',
    example: 'A solar panel transforms radiant (light) energy into electrical energy.',
  },
  {
    term: 'Energy Transfer',
    tag: 'PS.5C',
    definition: 'The movement of energy from one object, place, or system to another—such as thermal energy moving via conduction, convection, or radiation.',
    example: 'Heat moving from a hot boiler pipe directly into a metal turbine casing by conduction.',
  },
  {
    term: 'Mechanical Energy',
    tag: 'PS.5A–B',
    definition: 'The combined total of kinetic energy and potential energy in a moving or positioned system (Mechanical Energy = KE + PE).',
    example: 'A swinging pendulum or a spinning steam turbine.',
  },
  {
    term: 'Thermal Energy',
    tag: 'PS.5B–C',
    definition: 'The total kinetic energy of the constantly moving atoms and molecules inside a substance; often felt as heat.',
    example: 'Warmth produced by an electric toaster coil or friction on a track.',
  },
  {
    term: 'Chemical Energy',
    tag: 'PS.5B',
    definition: 'Potential energy stored inside the chemical bonds of matter, released when a chemical reaction occurs.',
    example: 'Energy stored inside batteries, fuel for a generator, or food.',
  },
  {
    term: 'Joule (J)',
    tag: 'PS.5A',
    definition: 'The standard SI metric unit used to measure all forms of energy and work.',
    example: 'A 4 kg cart moving at 3 m/s has 18 Joules (18 J) of kinetic energy.',
  },
];

export const STATION_1_SCENARIOS = [
  {
    id: 'coaster',
    label: 'Roller Coaster at Peak',
    desc: 'A test car is paused at the highest peak of the gravity track, 12 meters above the ground.',
    answer: 'PE' as const,
  },
  {
    id: 'cart',
    label: 'Rolling Lab Cart',
    desc: 'A 4 kg sensor cart is gliding rapidly along the frictionless air track at 5 m/s.',
    answer: 'KE' as const,
  },
  {
    id: 'spring',
    label: 'Compressed Coil Spring',
    desc: 'A heavy steel spring is tightly compressed and held stationary inside a launch clamp.',
    answer: 'PE' as const,
  },
  {
    id: 'band',
    label: 'Stretched Launch Band',
    desc: 'A thick elastic band is pulled back tightly across a launcher and held still before release.',
    answer: 'PE' as const,
  },
  {
    id: 'turbine',
    label: 'Spinning Wind Fan',
    desc: 'A laboratory turbine blade is spinning rapidly at 120 rotations per minute inside the wind tunnel.',
    answer: 'KE' as const,
  },
];

export const STATION_2_PROBLEMS = [
  {
    id: 'calc1',
    prompt: 'A lab cart has a mass (m) of 4 kg and moves at a velocity (v) of 3 m/s. What is its Kinetic Energy?',
    given: 'm = 4 kg  |  v = 3 m/s',
    options: ['12 J', '18 J', '24 J', '36 J'],
    answer: '18 J',
    explanation: 'Calc 1: KE = ½ × 4 kg × (3 m/s)² = 2 × 9 = 18 J.',
  },
  {
    id: 'calc2',
    prompt: 'A 2 kg flywheel test puck glides at a velocity (v) of 5 m/s. What is its Kinetic Energy?',
    given: 'm = 2 kg  |  v = 5 m/s',
    options: ['10 J', '20 J', '25 J', '50 J'],
    answer: '25 J',
    explanation: 'Calc 2: KE = ½ × 2 kg × (5 m/s)² = 1 × 25 = 25 J.',
  },
  {
    id: 'calc3',
    prompt: 'A 6 kg diagnostic rover rolls down the lab corridor at a velocity (v) of 2 m/s. What is its Kinetic Energy?',
    given: 'm = 6 kg  |  v = 2 m/s',
    options: ['6 J', '12 J', '24 J', '36 J'],
    answer: '12 J',
    explanation: 'Calc 3: KE = ½ × 6 kg × (2 m/s)² = 3 × 4 = 12 J.',
  },
  {
    id: 'calc4',
    prompt: 'A 4 kg sensor drone doubles its speed from 2 m/s to 4 m/s. What happens to its Kinetic Energy?',
    given: 'm = 4 kg  |  v: 2 m/s → 4 m/s (2× speed)',
    options: ['Stays the same', 'Doubles (2×)', 'Triples (3×)', 'Quadruples (4×)'],
    answer: 'Quadruples (4×)',
    explanation: 'Calc 4: Because velocity is squared (v²), doubling speed multiplies KE by 2² = 4× (from 8 J to 32 J)!',
  },
];

export const STATION_3_DEVICES = [
  {
    id: 'solar',
    device: 'Photovoltaic Solar Panel',
    options: ['Radiant → Electrical', 'Thermal → Mechanical', 'Chemical → Nuclear'],
    answer: 'Radiant → Electrical',
  },
  {
    id: 'toaster',
    device: 'Electric Heating Coil (Toaster)',
    options: ['Mechanical → Sound', 'Electrical → Thermal', 'Radiant → Chemical'],
    answer: 'Electrical → Thermal',
  },
  {
    id: 'flashlight',
    device: 'Battery-Powered Flashlight',
    options: ['Chemical → Electrical → Radiant', 'Electrical → Mechanical → Sound', 'Thermal → Chemical → Radiant'],
    answer: 'Chemical → Electrical → Radiant',
  },
  {
    id: 'fan',
    device: 'Electric Ventilation Fan',
    options: ['Electrical → Mechanical', 'Chemical → Radiant', 'Thermal → Nuclear'],
    answer: 'Electrical → Mechanical',
  },
  {
    id: 'generator',
    device: 'Fuel-Powered Backup Generator',
    options: ['Radiant → Mechanical → Thermal', 'Chemical → Mechanical → Electrical', 'Electrical → Chemical → Sound'],
    answer: 'Chemical → Mechanical → Electrical',
  },
];

export const STATION_4_DATA = {
  principleQuestion:
    'In a closed system with no friction, what happens to total mechanical energy as a pendulum swings downward?',
  principleOptions: [
    'Total energy decreases as height drops.',
    'Energy is neither created nor destroyed; PE converts to KE while total energy stays constant.',
    'New kinetic energy is created out of nothing at the bottom.',
  ],
  principleAnswer:
    'Energy is neither created nor destroyed; PE converts to KE while total energy stays constant.',
  calcQuestion:
    'A closed-system test cart has Total Mechanical Energy = 100 J. At mid-slope, its Potential Energy (PE) is 35 J. What is its Kinetic Energy (KE)?',
  calcOptions: ['35 J', '50 J', '65 J', '135 J'],
  calcAnswer: '65 J',
  calc2Question:
    'Higher up on the same 100 J frictionless track, the cart’s Kinetic Energy (KE) is 20 J. What is its Potential Energy (PE) there?',
  calc2Options: ['20 J', '60 J', '80 J', '120 J'],
  calc2Answer: '80 J',
  frictionQuestion:
    'When friction slows down a real rolling cart on a lab track, why is energy STILL conserved?',
  frictionOptions: [
    'The kinetic energy disappears completely from the universe.',
    'Mechanical energy transforms into thermal (heat) and sound energy, so total energy stays the same.',
    'Friction destroys potential energy to cool down the track.',
  ],
  frictionAnswer:
    'Mechanical energy transforms into thermal (heat) and sound energy, so total energy stays the same.',
};

export interface TransferNode {
  id: string;
  title: string;
  role: string;
}

export const STATION_5_NODES: TransferNode[] = [
  { id: 'turbine', title: '1. Steam Turbine', role: 'Pressurized steam spins blades (Mechanical)' },
  { id: 'generator', title: '2. Generator', role: 'Spinning magnets induce current (Electrical)' },
  { id: 'transformer', title: '3. Transformer', role: 'Adjusts voltage for safe transmission' },
  { id: 'grid', title: '4. Facility Grid', role: 'Delivers electrical energy to lab terminals' },
];

export const STATION_5_DISPLAY_ORDER = ['transformer', 'turbine', 'grid', 'generator'];
export const STATION_5_CORRECT_ORDER = ['turbine', 'generator', 'transformer', 'grid'];

export const STATION_5_TRANSFER_QUESTIONS = [
  {
    id: 'conduction',
    prompt: 'How does thermal energy transfer from hot steam pipes directly into the touching metal turbine housing?',
    options: ['Conduction (direct contact)', 'Radiation (light waves)', 'Nuclear fission'],
    answer: 'Conduction (direct contact)',
    explanation: 'Conduction transfers thermal energy through direct particle-to-particle contact between touching objects.',
  },
  {
    id: 'radiation',
    prompt: 'Sunlight travels across empty space to charge the lab’s rooftop solar arrays. Which type of energy transfer moves energy without needing matter?',
    options: ['Conduction', 'Convection', 'Radiation'],
    answer: 'Radiation',
    explanation: 'Radiation transfers energy as electromagnetic waves and can travel through the vacuum of empty space.',
  },
];

export const STATION_6_MINI_QUIZ = [
  {
    id: 'q_conduction',
    prompt: 'A researcher touches a warm copper heat sink and thermal energy moves directly from the metal into their glove. Which thermal transfer is this?',
    options: ['Conduction', 'Convection', 'Radiation'],
    answer: 'Conduction',
    explanation: 'Q1: Conduction transfers thermal energy through direct particle-to-particle contact.',
  },
  {
    id: 'q_convection',
    prompt: 'Warm air rises from a lab heating vent while cooler air sinks to replace it, creating a circulating loop. Which thermal transfer is this?',
    options: ['Conduction', 'Convection', 'Radiation'],
    answer: 'Convection',
    explanation: 'Q2: Convection transfers thermal energy through the circular movement of warm and cool fluids (liquids or gases).',
  },
  {
    id: 'q_radiation',
    prompt: 'An infrared heat lamp warms a sample beaker across the lab bench without touching it or blowing air. Which thermal transfer is this?',
    options: ['Conduction', 'Convection', 'Radiation'],
    answer: 'Radiation',
    explanation: 'Q3: Radiation transfers thermal energy via electromagnetic waves without needing direct contact or a fluid.',
  },
  {
    id: 'q_transform',
    prompt: 'Falling water spins a hydroelectric turbine connected to a generator, slightly warming the metal bearings. Which energy transformation occurs?',
    options: [
      'Thermal → Chemical → Nuclear',
      'Potential → Kinetic → Electrical (+ Thermal)',
      'Sound → Radiant → Chemical',
    ],
    answer: 'Potential → Kinetic → Electrical (+ Thermal)',
    explanation: 'Q4: Elevated water (Potential) falls and spins blades (Kinetic) to generate Electricity, with friction producing a little Thermal energy.',
  },
];

export const CELEBRATION_CALLOUTS = [
  '⚡ POWER SURGE! NAILED IT!',
  '🚀 EUREKA! CIRCUIT ENERGIZED!',
  '✨ BRILLIANT SCIENCE! GRID BOOSTED!',
  '🔋 VOLTAGE MAXED! AWESOME WORK!',
  '🌟 LAB GENIUSES! CODE UNLOCKED!',
  '🏆 MASTER SCIENTISTS! CORE IGNITED!',
];

export function getAccessCodeDistractors(requiredCode: string): string[] {
  const pool = ['K', '8', 'T', 'C', '9', 'X', '4', 'E', 'P'];
  const result = [requiredCode];
  for (const ch of pool) {
    if (result.length >= 4) break;
    if (!result.includes(ch)) result.push(ch);
  }
  // Deterministic shuffle based on char code
  return result.sort((a, b) => ((a.charCodeAt(0) * 7) % 13) - ((b.charCodeAt(0) * 7) % 13));
}
