import { CONFIG, type BiomeId, type DayPhase } from './config';
import { createSeededRandom } from './utils';
import { groundHeightAt, type IslandWorldData } from './world';

export type AnimalCategory = 'day' | 'coastal' | 'night_predator' | 'strange';
export type AnimalBodyArchetype =
  | 'quadruped'
  | 'rabbit'
  | 'deer'
  | 'bird'
  | 'crab'
  | 'turtle'
  | 'fish'
  | 'serpent'
  | 'scorpion'
  | 'starfish'
  | 'golem'
  | 'butterfly'
  | 'stalker';

export interface AnimalSpeciesSpec {
  id: string;
  nameFa: string;
  category: AnimalCategory;
  archetype: AnimalBodyArchetype;
  habitatFa: string;
  homeBiome: BiomeId | 'beach' | 'ocean';
  speed: number;
  scale: number;
  primaryColor: number;
  secondaryColor: number;
  accentColor: number;
  flying?: boolean;
  aquatic?: boolean;
  amphibious?: boolean;
  fishable?: boolean;
  huntable?: boolean;
  meatYield?: number;
  huntDuration?: number;
  requiresSpear?: boolean;
}

export const ANIMAL_SPECIES: AnimalSpeciesSpec[] = [
  // 1-12: Daytime Island Wildlife (sleep or hide in bushes at night)
  {
    id: 'rabbit',
    nameFa: 'خرگوش جزیره',
    category: 'day',
    archetype: 'rabbit',
    habitatFa: 'چمنزار مرکزی',
    homeBiome: 'center',
    speed: 2.3,
    scale: 0.78,
    primaryColor: 0xf4ece1,
    secondaryColor: 0xffb3c1,
    accentColor: 0x3b2a20,
    huntable: true,
    meatYield: 1,
    huntDuration: 0.65,
    requiresSpear: false,
  },
  {
    id: 'deer',
    nameFa: 'آهوی خال‌دار',
    category: 'day',
    archetype: 'deer',
    habitatFa: 'جنگل میانی',
    homeBiome: 'center',
    speed: 2.6,
    scale: 1.15,
    primaryColor: 0xc97b3e,
    secondaryColor: 0xfff0d4,
    accentColor: 0x543118,
    huntable: true,
    meatYield: 2,
    huntDuration: 0.95,
    requiresSpear: true,
  },
  {
    id: 'fox',
    nameFa: 'روباه طلایی',
    category: 'day',
    archetype: 'quadruped',
    habitatFa: 'بیشه آفتابی',
    homeBiome: 'center',
    speed: 2.8,
    scale: 0.88,
    primaryColor: 0xeb6e24,
    secondaryColor: 0xfff7ea,
    accentColor: 0x2a1d17,
  },
  {
    id: 'boar',
    nameFa: 'گراز جنگلی',
    category: 'day',
    archetype: 'quadruped',
    habitatFa: 'جنگل انبوه',
    homeBiome: 'center',
    speed: 2.0,
    scale: 1.05,
    primaryColor: 0x6b4b3e,
    secondaryColor: 0x997362,
    accentColor: 0xf5ecd8,
    huntable: true,
    meatYield: 2,
    huntDuration: 1.0,
    requiresSpear: true,
  },
  {
    id: 'monkey',
    nameFa: 'میمون موزخوار',
    category: 'day',
    archetype: 'quadruped',
    habitatFa: 'درختان موز',
    homeBiome: 'center',
    speed: 2.7,
    scale: 0.85,
    primaryColor: 0x8f562e,
    secondaryColor: 0xf2c89b,
    accentColor: 0x3a2010,
  },
  {
    id: 'parrot',
    nameFa: 'طوطی رنگین‌کمان',
    category: 'day',
    archetype: 'bird',
    habitatFa: 'تاج درختان',
    homeBiome: 'center',
    speed: 3.4,
    scale: 0.8,
    primaryColor: 0xff3b47,
    secondaryColor: 0x26b5ff,
    accentColor: 0xffe042,
    flying: true,
  },
  {
    id: 'toucan',
    nameFa: 'توکان نوک‌بزرگ',
    category: 'day',
    archetype: 'bird',
    habitatFa: 'جنگل استوایی',
    homeBiome: 'center',
    speed: 3.1,
    scale: 0.86,
    primaryColor: 0x212936,
    secondaryColor: 0xff9f1c,
    accentColor: 0xfff566,
    flying: true,
  },
  {
    id: 'tortoise',
    nameFa: 'لاک‌پشت خشکی',
    category: 'day',
    archetype: 'turtle',
    habitatFa: 'چمنزار شرقی',
    homeBiome: 'center',
    speed: 0.85,
    scale: 0.92,
    primaryColor: 0x588c3a,
    secondaryColor: 0x9e743b,
    accentColor: 0xd6b569,
  },
  {
    id: 'squirrel',
    nameFa: 'سنجاب دم‌پشمالو',
    category: 'day',
    archetype: 'rabbit',
    habitatFa: 'کاجستان جزیره',
    homeBiome: 'center',
    speed: 2.9,
    scale: 0.65,
    primaryColor: 0xb85e28,
    secondaryColor: 0xf7dec2,
    accentColor: 0x3d2212,
    huntable: true,
    meatYield: 1,
    huntDuration: 0.6,
    requiresSpear: false,
  },
  {
    id: 'iguana',
    nameFa: 'ایگوانای سبز',
    category: 'day',
    archetype: 'serpent',
    habitatFa: 'تخته‌سنگ‌های گرم',
    homeBiome: 'center',
    speed: 1.65,
    scale: 0.85,
    primaryColor: 0x45c44f,
    secondaryColor: 0xa6f056,
    accentColor: 0x1d5c28,
    huntable: true,
    meatYield: 1,
    huntDuration: 0.72,
    requiresSpear: true,
  },
  {
    id: 'flamingo',
    nameFa: 'فلامینگوی صورتی',
    category: 'day',
    archetype: 'bird',
    habitatFa: 'حاشیه چشمه',
    homeBiome: 'spring',
    speed: 1.5,
    scale: 1.05,
    primaryColor: 0xff7096,
    secondaryColor: 0xffb3c6,
    accentColor: 0x241d21,
  },
  {
    id: 'butterfly',
    nameFa: 'پروانه سلطنتی',
    category: 'day',
    archetype: 'butterfly',
    habitatFa: 'گلزارهای وحشی',
    homeBiome: 'center',
    speed: 2.4,
    scale: 0.75,
    primaryColor: 0xff9914,
    secondaryColor: 0x2e1e14,
    accentColor: 0xfff5d6,
    flying: true,
  },
  {
    id: 'jungle_cobra',
    nameFa: 'مار کبرا طلایی',
    category: 'day',
    archetype: 'serpent',
    habitatFa: 'علفزار و سنگلاخ جزیره',
    homeBiome: 'center',
    speed: 2.15,
    scale: 1.02,
    primaryColor: 0xc28f27,
    secondaryColor: 0x3b2611,
    accentColor: 0xffe46b,
    huntable: true,
    meatYield: 1,
    huntDuration: 0.72,
    requiresSpear: false,
  },
  {
    id: 'island_python',
    nameFa: 'مار پیتون جنگل',
    category: 'day',
    archetype: 'serpent',
    habitatFa: 'جنگل استوایی مرطوب',
    homeBiome: 'center',
    speed: 1.75,
    scale: 1.15,
    primaryColor: 0x5c7f34,
    secondaryColor: 0x2f3b19,
    accentColor: 0xd9c26f,
    huntable: true,
    meatYield: 2,
    huntDuration: 0.8,
    requiresSpear: false,
  },
  {
    id: 'venomous_snake',
    nameFa: 'مار سمی افعی',
    category: 'day',
    archetype: 'serpent',
    habitatFa: 'سنگلاخ و بیشه‌زار جزیره',
    homeBiome: 'center',
    speed: 2.4,
    scale: 1.06,
    primaryColor: 0x2d8a3e,
    secondaryColor: 0x9ef01a,
    accentColor: 0xfff033,
    huntable: true,
    meatYield: 1,
    huntDuration: 0.72,
    requiresSpear: false,
  },

  // 13-18: Coastal & Marine Wildlife (crabs on big sandy beach, fish strictly offshore!)
  {
    id: 'red_crab',
    nameFa: 'خرچنگ قرمز ساحلی',
    category: 'coastal',
    archetype: 'crab',
    habitatFa: 'ماسه ساحل بزرگ',
    homeBiome: 'beach',
    speed: 1.75,
    scale: 0.9,
    primaryColor: 0xff4633,
    secondaryColor: 0xff8a61,
    accentColor: 0x1e293b,
    amphibious: true,
    huntable: true,
    meatYield: 1,
    huntDuration: 0.6,
    requiresSpear: false,
  },
  {
    id: 'hermit_crab',
    nameFa: 'خرچنگ گوشه‌گیر',
    category: 'coastal',
    archetype: 'crab',
    habitatFa: 'ساحل شنی مرطوب',
    homeBiome: 'beach',
    speed: 1.25,
    scale: 0.82,
    primaryColor: 0xe67c4c,
    secondaryColor: 0xffc4db,
    accentColor: 0x4a291a,
    amphibious: true,
  },
  {
    id: 'starfish',
    nameFa: 'ستاره دریایی مرجانی',
    category: 'coastal',
    archetype: 'starfish',
    habitatFa: 'لب آب ساحل',
    homeBiome: 'beach',
    speed: 0.2,
    scale: 0.85,
    primaryColor: 0xff6b52,
    secondaryColor: 0xffc76e,
    accentColor: 0xffeacc,
  },
  {
    id: 'sea_turtle',
    nameFa: 'لاک‌پشت دریایی',
    category: 'coastal',
    archetype: 'turtle',
    habitatFa: 'آب‌های کم‌عمق دریا',
    homeBiome: 'ocean',
    speed: 1.45,
    scale: 1.08,
    primaryColor: 0x2ea682,
    secondaryColor: 0x80d49f,
    accentColor: 0x1c5c4a,
    aquatic: true,
  },
  {
    id: 'coral_fish',
    nameFa: 'ماهی مرجانی',
    category: 'coastal',
    archetype: 'fish',
    habitatFa: 'دریای فیروزه‌ای',
    homeBiome: 'ocean',
    speed: 2.35,
    scale: 1.05,
    primaryColor: 0xff7a2e,
    secondaryColor: 0xfff2cc,
    accentColor: 0x1e293b,
    aquatic: true,
    fishable: true,
  },
  {
    id: 'golden_snapper',
    nameFa: 'ماهی طلایی دریا',
    category: 'coastal',
    archetype: 'fish',
    habitatFa: 'آب‌های عمیق‌تر',
    homeBiome: 'ocean',
    speed: 2.7,
    scale: 1.18,
    primaryColor: 0xffc824,
    secondaryColor: 0xfff59d,
    accentColor: 0xd9480f,
    aquatic: true,
    fishable: true,
  },

  // 19-25: Night Predators (emerge & hunt at night, hide/rest during day!)
  {
    id: 'night_wolf',
    nameFa: 'گرگ شب',
    category: 'night_predator',
    archetype: 'quadruped',
    habitatFa: 'شکارچی شبانه جنگل',
    homeBiome: 'center',
    speed: 3.35,
    scale: 1.12,
    primaryColor: 0x3f4759,
    secondaryColor: 0x76839c,
    accentColor: 0xffb703,
    huntable: true,
    meatYield: 2,
    huntDuration: 0.9,
    requiresSpear: true,
  },
  {
    id: 'black_panther',
    nameFa: 'پلنگ سیاه',
    category: 'night_predator',
    archetype: 'quadruped',
    habitatFa: 'سایه‌های شب جزیره',
    homeBiome: 'center',
    speed: 3.7,
    scale: 1.16,
    primaryColor: 0x20222e,
    secondaryColor: 0x383c52,
    accentColor: 0x52ff96,
    huntable: true,
    meatYield: 2,
    huntDuration: 0.95,
    requiresSpear: true,
  },
  {
    id: 'hyena',
    nameFa: 'کفتار شکارچی',
    category: 'night_predator',
    archetype: 'quadruped',
    habitatFa: 'حاشیه تپه‌ها در شب',
    homeBiome: 'center',
    speed: 3.15,
    scale: 1.04,
    primaryColor: 0x8a6d4b,
    secondaryColor: 0x3b2c1d,
    accentColor: 0xff5a36,
    huntable: true,
    meatYield: 2,
    huntDuration: 0.9,
    requiresSpear: true,
  },
  {
    id: 'night_viper',
    nameFa: 'مار افعی شب',
    category: 'night_predator',
    archetype: 'serpent',
    habitatFa: 'بوته‌زار شبانه',
    homeBiome: 'center',
    speed: 2.55,
    scale: 0.95,
    primaryColor: 0x432b5e,
    secondaryColor: 0xc74bff,
    accentColor: 0xffe047,
    huntable: true,
    meatYield: 1,
    huntDuration: 0.75,
    requiresSpear: true,
  },
  {
    id: 'giant_owl',
    nameFa: 'جغد شکارچی غول‌پیکر',
    category: 'night_predator',
    archetype: 'bird',
    habitatFa: 'آسمان شب جزیره',
    homeBiome: 'center',
    speed: 3.9,
    scale: 1.1,
    primaryColor: 0x4d3b32,
    secondaryColor: 0xc2ab93,
    accentColor: 0xffcc29,
    flying: true,
    huntable: true,
    meatYield: 1,
    huntDuration: 0.72,
  },
  {
    id: 'scorpion',
    nameFa: 'عقرب زهرآگین',
    category: 'night_predator',
    archetype: 'scorpion',
    habitatFa: 'ساحل و دامنه کوه در شب',
    homeBiome: 'beach',
    speed: 2.35,
    scale: 0.92,
    primaryColor: 0x2b1d2e,
    secondaryColor: 0xa62639,
    accentColor: 0xff6e40,
    huntable: true,
    meatYield: 1,
    huntDuration: 0.75,
    requiresSpear: true,
  },
  {
    id: 'vampire_bat',
    nameFa: 'خفاش شب‌گرد',
    category: 'night_predator',
    archetype: 'butterfly',
    habitatFa: 'غار و شب‌هنگام',
    homeBiome: 'center',
    speed: 4.1,
    scale: 0.95,
    primaryColor: 0x2d2238,
    secondaryColor: 0x5c3c6e,
    accentColor: 0xff3b5c,
    flying: true,
    huntable: true,
    meatYield: 1,
    huntDuration: 0.68,
  },

  // 26-32: Strange / Mythic Creatures in Weird Landmarks
  {
    id: 'lava_salamander',
    nameFa: 'سمندر گدازه',
    category: 'strange',
    archetype: 'serpent',
    habitatFa: 'قله آتشفشان',
    homeBiome: 'volcano',
    speed: 2.1,
    scale: 1.15,
    primaryColor: 0xd9381e,
    secondaryColor: 0xffb703,
    accentColor: 0xfff1a8,
  },
  {
    id: 'ember_phoenix',
    nameFa: 'ققنوس خاکستر',
    category: 'strange',
    archetype: 'bird',
    habitatFa: 'دهانه آتشفشان',
    homeBiome: 'volcano',
    speed: 3.2,
    scale: 1.25,
    primaryColor: 0xff5a1f,
    secondaryColor: 0xffd23f,
    accentColor: 0xfff7cc,
    flying: true,
  },
  {
    id: 'mushroom_stag',
    nameFa: 'گوزن قارچی شب‌تاب',
    category: 'strange',
    archetype: 'deer',
    habitatFa: 'جنگل قارچ‌ها',
    homeBiome: 'mushroom',
    speed: 2.0,
    scale: 1.28,
    primaryColor: 0x6a4be6,
    secondaryColor: 0x66f7ff,
    accentColor: 0xff66b3,
  },
  {
    id: 'spore_toad',
    nameFa: 'وزغ اسپور نورانی',
    category: 'strange',
    archetype: 'rabbit',
    habitatFa: 'جنگل قارچ‌ها',
    homeBiome: 'mushroom',
    speed: 1.5,
    scale: 1.1,
    primaryColor: 0xd13b6e,
    secondaryColor: 0x76f8ff,
    accentColor: 0xffe680,
  },
  {
    id: 'crystal_golem',
    nameFa: 'نگهبان بلورین',
    category: 'strange',
    archetype: 'golem',
    habitatFa: 'خرابه‌های باستانی',
    homeBiome: 'ruins',
    speed: 1.4,
    scale: 1.25,
    primaryColor: 0x3edbf0,
    secondaryColor: 0x9bf6ff,
    accentColor: 0xffd166,
  },
  {
    id: 'spirit_otter',
    nameFa: 'سمور روحانی چشمه',
    category: 'strange',
    archetype: 'quadruped',
    habitatFa: 'چشمه بلورین',
    homeBiome: 'spring',
    speed: 2.4,
    scale: 0.95,
    primaryColor: 0x72efdd,
    secondaryColor: 0xe0fbfc,
    accentColor: 0x4ea8de,
    amphibious: true,
  },
  {
    id: 'pirate_crab',
    nameFa: 'خرچنگ غول‌پیکر خلیج استخوان',
    category: 'strange',
    archetype: 'crab',
    habitatFa: 'خلیج جمجمه و استخوان',
    homeBiome: 'shipwreck',
    speed: 1.85,
    scale: 1.45,
    primaryColor: 0xb8292f,
    secondaryColor: 0xffc83d,
    accentColor: 0x1b2432,
    amphibious: true,
    huntable: true,
    meatYield: 2,
    huntDuration: 0.85,
  },
  {
    id: 'masked_stalker',
    nameFa: 'کمین‌گر نقاب‌دار جزیره',
    category: 'strange',
    archetype: 'stalker',
    habitatFa: 'سراسر جزیره (پنهان در روز و شب)',
    homeBiome: 'center',
    speed: 3.35,
    scale: 1.08,
    primaryColor: 0x264e2c,
    secondaryColor: 0x6b4226,
    accentColor: 0xffb703,
    huntable: true,
    meatYield: 2,
    huntDuration: 0.9,
    requiresSpear: false,
  },
];

export function getSpeciesMaxHp(speciesId: string): number {
  if (speciesId === 'pirate_crab' || speciesId === 'masked_stalker') {
    return 5;
  }
  if (speciesId === 'black_panther' || speciesId === 'night_wolf') {
    return 4;
  }
  if (
    speciesId === 'hyena' ||
    speciesId === 'scorpion' ||
    speciesId === 'venomous_snake' ||
    speciesId === 'night_viper' ||
    speciesId === 'boar' ||
    speciesId === 'giant_owl' ||
    speciesId === 'vampire_bat'
  ) {
    return 3;
  }
  if (speciesId === 'jungle_cobra' || speciesId === 'iguana' || speciesId === 'deer') {
    return 2;
  }
  return 1;
}

export function getFlyingTargetY(
  spec: AnimalSpeciesSpec,
  groundY: number,
  phase: number,
  attackState: 'idle' | 'windup' | 'strike' = 'idle',
  attackTimer = 0
): number {
  if (spec.id === 'butterfly') {
    return Math.max(0.8, groundY) + 1.55 + Math.sin(phase * 1.45) * 0.34;
  }
  // Smooth thermal altitude wave (gentle climbs & long soaring glides)
  const thermalWave = Math.sin(phase * 0.42) * 0.85 + Math.cos(phase * 0.19) * 0.45;
  const cruiseHeight =
    spec.id === 'ember_phoenix'
      ? Math.max(4.0, groundY) + 7.2 + thermalWave
      : Math.max(2.2, groundY) + 6.3 + thermalWave * 0.85;

  if (attackState === 'windup') {
    const t = Math.max(0, Math.min(1, 1 - attackTimer / 0.35));
    const swoopY = Math.max(0.8, groundY) + 1.35;
    return cruiseHeight + (swoopY - cruiseHeight) * t;
  }
  if (attackState === 'strike') {
    return Math.max(0.8, groundY) + 1.15;
  }
  return cruiseHeight;
}

export interface AnimalActorState {
  id: string;
  speciesId: string;
  category: AnimalCategory;
  x: number;
  y: number;
  z: number;
  homeX: number;
  homeZ: number;
  roamRadius: number;
  vx: number;
  vz: number;
  yaw: number;
  phase: number;
  decisionTimer: number;
  sleeping: boolean;
  hidden: boolean;
  visible: boolean;
  koTimer: number;
  respawnTimer: number;
  stunTimer: number;
  attackState: 'idle' | 'windup' | 'strike';
  attackTimer: number;
  attackCooldown: number;
  attackTargetX: number;
  attackTargetZ: number;
  enraged?: boolean;
  pauseTimer?: number;
  turnBank?: number;
  flyPitch?: number;
  emergeAlpha?: number;
  stealthHidden?: boolean;
  hp?: number;
  maxHp?: number;
}

export interface PredatorStrikeEvent {
  actorId: string;
  speciesId: string;
  x: number;
  z: number;
  damage: number;
  knockbackX: number;
  knockbackZ: number;
  knockbackForce: number;
  venomSec?: number;
}

export interface WildlifeState {
  actors: AnimalActorState[];
  discoveredSpecies: string[];
  ambushCooldown: number;
}

export interface WildlifeStepResult {
  discoveredNew: string[];
  predatorNearby: boolean;
  ambushEnergyLoss: number;
  predatorStrikes: PredatorStrikeEvent[];
}

export function createWildlifeState(world: IslandWorldData, seed: string): WildlifeState {
  const rng = createSeededRandom(`${seed}-wildlife-32`);
  const actors: AnimalActorState[] = [];
  const { RUINS, VOLCANO, MUSHROOM, SHIPWRECK, SPRING } = CONFIG.ISLAND;

  const pickLandPointNear = (
    cx: number,
    cz: number,
    rMin: number,
    rMax: number,
    minY = 1.0,
    maxY = 5.5
  ): { x: number; y: number; z: number } => {
    for (let i = 0; i < 40; i += 1) {
      const a = rng() * Math.PI * 2;
      const r = rMin + rng() * (rMax - rMin);
      const tx = cx + Math.cos(a) * r;
      const tz = cz + Math.sin(a) * r;
      const hy = groundHeightAt(tx, tz, world);
      if (hy >= minY && hy <= maxY) {
        return { x: tx, y: hy, z: tz };
      }
    }
    const fy = groundHeightAt(cx, cz, world);
    return { x: cx, y: fy, z: cz };
  };

  const pickBeachPoint = (): { x: number; y: number; z: number } => {
    for (let i = 0; i < 60; i += 1) {
      const a = rng() * Math.PI * 2;
      const rFrac = 0.72 + rng() * 0.2;
      const tx = Math.cos(a) * CONFIG.WORLD.ISLAND_RX * rFrac;
      const tz = Math.sin(a) * CONFIG.WORLD.ISLAND_RZ * rFrac;
      const hy = groundHeightAt(tx, tz, world);
      if (hy >= 0.08 && hy <= 1.15) {
        return { x: tx, y: hy, z: tz };
      }
    }
    return { x: 0, y: 0.4, z: 68 };
  };

  const pickOceanPoint = (): { x: number; y: number; z: number } => {
    for (let i = 0; i < 60; i += 1) {
      const a = rng() * Math.PI * 2;
      const rFrac = 0.98 + rng() * 0.14;
      const tx = Math.cos(a) * CONFIG.WORLD.ISLAND_RX * rFrac;
      const tz = Math.sin(a) * CONFIG.WORLD.ISLAND_RZ * rFrac;
      const hy = groundHeightAt(tx, tz, world);
      if (hy <= -0.55 && hy >= -2.3) {
        return { x: tx, y: 0.02, z: tz };
      }
    }
    return { x: 0, y: 0.02, z: 86 };
  };

  for (const spec of ANIMAL_SPECIES) {
    // Spawn 2 instances for most common species, 3 for beach crabs/fish, 6 for all-island masked stalkers
    const count =
      spec.id === 'masked_stalker'
        ? 6
        : spec.id === 'red_crab' || spec.id === 'coral_fish' || spec.id === 'rabbit'
          ? 3
          : spec.category === 'strange'
            ? 2
            : 2;

    for (let copy = 0; copy < count; copy += 1) {
      let pt = { x: 0, y: 1.9, z: 0 };
      let roamRadius = 11;

      if (spec.id === 'masked_stalker') {
        roamRadius = 15.5;
        if (copy === 0) {
          pt = pickLandPointNear(26, 12, 4.5, 11.5, 1.1, 4.5);
        } else if (copy === 1) {
          pt = pickLandPointNear(RUINS.CX, RUINS.CZ, 4.5, 12.5, 1.8, 4.6);
        } else if (copy === 2) {
          pt = pickLandPointNear(VOLCANO.CX, VOLCANO.CZ, 7.5, 16.0, 2.0, 6.2);
        } else if (copy === 3) {
          pt = pickLandPointNear(MUSHROOM.CX, MUSHROOM.CZ, 4.0, 13.5, 1.1, 3.8);
        } else if (copy === 4) {
          pt = pickLandPointNear(SHIPWRECK.HULL_CX, SHIPWRECK.HULL_CZ, 5.5, 13.5, 0.4, 2.8);
        } else {
          pt = pickLandPointNear(SPRING.CX, SPRING.CZ, 5.5, 12.5, 0.9, 3.6);
        }
      } else if (spec.homeBiome === 'beach') {
        pt = pickBeachPoint();
        roamRadius = 7.5;
      } else if (spec.homeBiome === 'ocean') {
        pt = pickOceanPoint();
        roamRadius = 9.0;
      } else if (spec.homeBiome === 'volcano') {
        pt = pickLandPointNear(VOLCANO.CX, VOLCANO.CZ, 6.2, 13.5, 2.2, 7.2);
        roamRadius = 8.5;
      } else if (spec.homeBiome === 'mushroom') {
        pt = pickLandPointNear(MUSHROOM.CX, MUSHROOM.CZ, 3.0, 12.0, 1.1, 3.6);
        roamRadius = 9.0;
      } else if (spec.homeBiome === 'ruins') {
        pt = pickLandPointNear(RUINS.CX, RUINS.CZ, 3.2, 10.5, 2.2, 4.2);
        roamRadius = 8.0;
      } else if (spec.homeBiome === 'spring') {
        pt = pickLandPointNear(SPRING.CX, SPRING.CZ, 4.5, 9.5, 0.8, 3.2);
        roamRadius = 7.5;
      } else if (spec.homeBiome === 'shipwreck') {
        pt = pickLandPointNear(SHIPWRECK.HULL_CX, SHIPWRECK.HULL_CZ, 3.2, 9.5, 0.1, 1.8);
        roamRadius = 7.5;
      } else {
        pt = pickLandPointNear(0, 2, 8.5, 42, 1.1, 4.5);
        roamRadius = 12.5;
      }

      const yaw = rng() * Math.PI * 2;
      const maxHp = getSpeciesMaxHp(spec.id);
      actors.push({
        id: `${spec.id}-${copy}`,
        speciesId: spec.id,
        category: spec.category,
        x: pt.x,
        y: spec.flying
          ? getFlyingTargetY(spec, pt.y, copy * 1.7)
          : spec.aquatic
            ? 0.02
            : pt.y,
        z: pt.z,
        homeX: pt.x,
        homeZ: pt.z,
        roamRadius,
        vx: Math.cos(yaw) * spec.speed * 0.4,
        vz: Math.sin(yaw) * spec.speed * 0.4,
        yaw,
        phase: rng() * Math.PI * 2,
        decisionTimer: rng() * 3.0,
        sleeping: false,
        hidden: false,
        visible: true,
        koTimer: 0,
        respawnTimer: 0,
        stunTimer: 0,
        attackState: 'idle',
        attackTimer: 0,
        attackCooldown: 0,
        attackTargetX: pt.x,
        attackTargetZ: pt.z,
        enraged: false,
        pauseTimer: 0,
        turnBank: 0,
        flyPitch: 0,
        emergeAlpha: spec.category === 'night_predator' ? 0 : spec.id === 'masked_stalker' ? 0.55 : 1,
        stealthHidden: spec.id === 'masked_stalker',
        hp: maxHp,
        maxHp,
      });
    }
  }

  return {
    actors,
    discoveredSpecies: [],
    ambushCooldown: 0,
  };
}

const SPECIES_BY_ID = new Map<string, AnimalSpeciesSpec>(ANIMAL_SPECIES.map((s) => [s.id, s]));

export function getAnimalSpecies(speciesId: string): AnimalSpeciesSpec | undefined {
  return SPECIES_BY_ID.get(speciesId);
}

export function isHostilePredatorActor(actor: AnimalActorState): boolean {
  return (
    actor.category === 'night_predator' ||
    actor.speciesId === 'masked_stalker' ||
    actor.speciesId === 'venomous_snake' ||
    actor.speciesId === 'jungle_cobra' ||
    actor.speciesId === 'pirate_crab' ||
    Boolean(actor.enraged) ||
    actor.attackState !== 'idle'
  );
}

export function markAnimalHunted(actor: AnimalActorState): void {
  actor.koTimer = 0.55;
  actor.respawnTimer = CONFIG.SURVIVAL.RESPAWN_HUNT_SEC;
  actor.vx = 0;
  actor.vz = 0;
  actor.sleeping = false;
  actor.hidden = false;
  actor.visible = true;
  actor.attackState = 'idle';
  actor.attackTimer = 0;
  actor.enraged = false;
  actor.hp = 0;
}

function isActorPositionValidForHabitat(
  spec: AnimalSpeciesSpec,
  x: number,
  z: number,
  world: IslandWorldData
): boolean {
  const h = groundHeightAt(x, z, world);
  if (spec.aquatic) {
    return h <= -0.4;
  }
  if (spec.flying) {
    const islandDist = Math.hypot(
      x / CONFIG.WORLD.ISLAND_RX,
      z / CONFIG.WORLD.ISLAND_RZ
    );
    return islandDist <= 1.06;
  }
  if (spec.homeBiome === 'beach') {
    return h >= -0.15 && h <= 1.35;
  }
  if (!spec.amphibious) {
    return h >= 0.1;
  }
  return true;
}

export function damageAnimalActor(
  actor: AnimalActorState,
  damage: number,
  fromX: number,
  fromZ: number,
  world?: IslandWorldData
): { defeated: boolean; hp: number; maxHp: number; knockedX: number; knockedZ: number } {
  const maxHp = actor.maxHp ?? getSpeciesMaxHp(actor.speciesId);
  actor.maxHp = maxHp;
  const currentHp = actor.hp ?? maxHp;
  const nextHp = Math.max(0, currentHp - Math.max(1, damage));
  actor.hp = nextHp;

  const dx = actor.x - fromX;
  const dz = actor.z - fromZ;
  const dist = Math.max(0.05, Math.hypot(dx, dz));
  const nx = dx / dist;
  const nz = dz / dist;

  if (nextHp <= 0) {
    markAnimalHunted(actor);
    return { defeated: true, hp: 0, maxHp, knockedX: nx, knockedZ: nz };
  }

  // Interrupt active lunge windup & stagger predator backwards within valid terrain
  actor.attackState = 'idle';
  actor.attackTimer = 0;
  actor.attackCooldown = Math.max(actor.attackCooldown, 1.15);
  actor.stunTimer = Math.max(actor.stunTimer, 0.72);
  actor.enraged = true;
  const spec = SPECIES_BY_ID.get(actor.speciesId);
  if (world && spec) {
    const candFullX = actor.x + nx * 1.05;
    const candFullZ = actor.z + nz * 1.05;
    if (isActorPositionValidForHabitat(spec, candFullX, candFullZ, world)) {
      actor.x = candFullX;
      actor.z = candFullZ;
    } else {
      const candHalfX = actor.x + nx * 0.45;
      const candHalfZ = actor.z + nz * 0.45;
      if (isActorPositionValidForHabitat(spec, candHalfX, candHalfZ, world)) {
        actor.x = candHalfX;
        actor.z = candHalfZ;
      }
    }
  } else {
    actor.x += nx * 1.05;
    actor.z += nz * 1.05;
  }
  actor.vx = nx * 2.2;
  actor.vz = nz * 2.2;
  return { defeated: false, hp: nextHp, maxHp, knockedX: nx, knockedZ: nz };
}

export function enrageAnimal(actor: AnimalActorState): void {
  actor.enraged = true;
}

export function stepWildlifeSystem(
  state: WildlifeState,
  dt: number,
  isNight: boolean,
  playerX: number,
  playerZ: number,
  nearCampfire: boolean,
  fireLevel: number,
  hasFireSpear: boolean,
  world: IslandWorldData,
  activeHuntActorId: string | null = null,
  torchActive = false,
  timeOfDay?: number,
  phase?: DayPhase,
  bloodMoonActive = false
): WildlifeStepResult {
  if (dt <= 0) {
    return { discoveredNew: [], predatorNearby: false, ambushEnergyLoss: 0, predatorStrikes: [] };
  }

  if (state.ambushCooldown > 0) {
    state.ambushCooldown = Math.max(0, state.ambushCooldown - dt);
  }

  const discoveredNew: string[] = [];
  const predatorStrikes: PredatorStrikeEvent[] = [];
  let predatorNearby = false;
  let ambushEnergyLoss = 0;
  const camp = CONFIG.ISLAND.CAMPFIRE;
  const fireLit = fireLevel > 0;
  const wardRadius = fireLit ? CONFIG.ISLAND.CAMPFIRE.AURA_RADIUS + (fireLevel - 1) * 2.2 : 0;

  const { DAWN_START, DAY_START, DUSK_START, NIGHT_START } = CONFIG.DAY_NIGHT;
  const hasClock = typeof timeOfDay === 'number';
  const normTime = hasClock ? ((timeOfDay % 1) + 1) % 1 : 0;
  const effPhase: DayPhase = hasClock
    ? phase ??
      (normTime >= NIGHT_START || normTime < DAWN_START
        ? 'night'
        : normTime < DAY_START
          ? 'dawn'
          : normTime < DUSK_START
            ? 'day'
            : 'dusk')
    : isNight
      ? 'night'
      : 'day';
  const duskProg = hasClock
    ? Math.max(0, Math.min(1, (normTime - DUSK_START) / Math.max(0.01, NIGHT_START - DUSK_START)))
    : 0;
  const dawnProg = hasClock
    ? Math.max(0, Math.min(1, (normTime - DAWN_START) / Math.max(0.01, DAY_START - DAWN_START)))
    : 0;

  for (let actorIdx = 0; actorIdx < state.actors.length; actorIdx += 1) {
    const actor = state.actors[actorIdx];
    const spec = SPECIES_BY_ID.get(actor.speciesId);
    if (!spec) continue;
    const actorStagger = ((actorIdx * 0.6180339887) % 1) * 0.82;

    if (actor.stunTimer > 0) {
      actor.stunTimer = Math.max(0, actor.stunTimer - dt);
    }
    if (actor.attackCooldown > 0) {
      actor.attackCooldown = Math.max(0, actor.attackCooldown - dt);
    }

    // 0. Hunted KO topple & respawn lifecycle
    if (actor.koTimer > 0) {
      actor.koTimer = Math.max(0, actor.koTimer - dt);
      actor.visible = actor.koTimer > 0;
      actor.hidden = !actor.visible;
      actor.vx = 0;
      actor.vz = 0;
      actor.attackState = 'idle';
      continue;
    }
    if (actor.respawnTimer > 0) {
      actor.respawnTimer = Math.max(0, actor.respawnTimer - dt);
      if (actor.respawnTimer <= 0) {
        actor.x = actor.homeX;
        actor.z = actor.homeZ;
        const hy = groundHeightAt(actor.homeX, actor.homeZ, world);
        actor.y = spec.flying
          ? getFlyingTargetY(spec, hy, actor.phase)
          : spec.aquatic
            ? 0.02
            : hy;
        actor.hidden = false;
        actor.visible = true;
        actor.stealthHidden = spec.id === 'masked_stalker';
        actor.emergeAlpha = spec.id === 'masked_stalker' ? 0.55 : 1;
        actor.attackState = 'idle';
        actor.attackTimer = 0;
        actor.enraged = false;
        const maxHp = actor.maxHp ?? getSpeciesMaxHp(actor.speciesId);
        actor.maxHp = maxHp;
        actor.hp = maxHp;
        continue;
      } else {
        actor.visible = false;
        actor.hidden = true;
        continue;
      }
    }

    // 1. Gradual Dusk / Dawn / Night Activity Rules
    if (actor.category === 'day') {
      const canHideAtNight = Boolean(spec.flying || spec.id === 'squirrel' || spec.id === 'rabbit');
      if (!hasClock) {
        if (isNight) {
          actor.sleeping = true;
          actor.hidden = canHideAtNight;
          actor.visible = !actor.hidden;
          actor.emergeAlpha = actor.visible ? 1 : 0;
          actor.vx = 0;
          actor.vz = 0;
          continue;
        }
        actor.sleeping = false;
        actor.hidden = false;
        actor.visible = true;
        actor.emergeAlpha = 1;
      } else if (effPhase === 'night' || (effPhase === 'dusk' && duskProg >= 0.32 + actorStagger * 0.64)) {
        actor.sleeping = true;
        if (canHideAtNight) {
          actor.emergeAlpha = Math.max(0, (actor.emergeAlpha ?? 1) - dt * 0.72);
          actor.hidden = actor.emergeAlpha <= 0.04;
          actor.visible = !actor.hidden;
        } else {
          actor.emergeAlpha = 1;
          actor.hidden = false;
          actor.visible = true;
        }
        actor.vx = 0;
        actor.vz = 0;
        continue;
      } else if (effPhase === 'dawn' && dawnProg < actorStagger * 0.72) {
        actor.sleeping = true;
        actor.hidden = canHideAtNight && (actor.emergeAlpha ?? 0) <= 0.04;
        actor.visible = !actor.hidden;
        actor.vx = 0;
        actor.vz = 0;
        continue;
      } else {
        actor.sleeping = false;
        actor.hidden = false;
        actor.visible = true;
        actor.emergeAlpha = Math.min(1, (actor.emergeAlpha ?? 1) + dt * 0.85);
      }
    } else if (actor.category === 'night_predator') {
      if (bloodMoonActive) {
        actor.sleeping = false;
        actor.hidden = false;
        actor.visible = true;
        actor.emergeAlpha = Math.min(1, (actor.emergeAlpha ?? 0.3) + dt * 1.4);
      } else if (!hasClock) {
        if (!isNight) {
          actor.sleeping = true;
          actor.hidden = true;
          actor.visible = false;
          actor.emergeAlpha = 0;
          actor.vx = 0;
          actor.vz = 0;
          continue;
        }
        actor.sleeping = false;
        actor.hidden = false;
        actor.visible = true;
        actor.emergeAlpha = 1;
      } else if (effPhase === 'day') {
        actor.sleeping = true;
        actor.hidden = true;
        actor.visible = false;
        actor.emergeAlpha = 0;
        actor.vx = 0;
        actor.vz = 0;
        continue;
      } else if (effPhase === 'dusk') {
        if (duskProg < actorStagger) {
          actor.sleeping = true;
          actor.hidden = true;
          actor.visible = false;
          actor.emergeAlpha = 0;
          actor.vx = 0;
          actor.vz = 0;
          continue;
        }
        actor.emergeAlpha = Math.min(1, (actor.emergeAlpha ?? 0) + dt * 0.42);
        actor.sleeping = false;
        actor.hidden = false;
        actor.visible = true;
      } else if (effPhase === 'dawn') {
        if (dawnProg >= actorStagger * 0.78) {
          actor.emergeAlpha = Math.max(0, (actor.emergeAlpha ?? 1) - dt * 0.52);
          if (actor.emergeAlpha <= 0.04) {
            actor.sleeping = true;
            actor.hidden = true;
            actor.visible = false;
            actor.emergeAlpha = 0;
            actor.vx = 0;
            actor.vz = 0;
            continue;
          }
        }
        actor.sleeping = false;
        actor.hidden = false;
        actor.visible = true;
      } else {
        // Night: finish smooth emergence if any lingered near end of dusk
        actor.emergeAlpha = Math.min(1, (actor.emergeAlpha ?? 0) + dt * 1.1);
        actor.sleeping = false;
        actor.hidden = false;
        actor.visible = true;
      }
    } else {
      actor.sleeping = false;
      actor.hidden = false;
      actor.visible = true;
      actor.emergeAlpha = 1;
    }

    // 2. Species Discovery when explorer comes within 10.5m
    const distToPlayer = Math.hypot(playerX - actor.x, playerZ - actor.z);
    if (distToPlayer <= 10.5 && !state.discoveredSpecies.includes(actor.speciesId)) {
      state.discoveredSpecies.push(actor.speciesId);
      discoveredNew.push(actor.speciesId);
    }

    const isMaskedStalker = actor.speciesId === 'masked_stalker';
    if (isMaskedStalker) {
      const revealRadius = bloodMoonActive ? 15.5 : 9.5;
      const revealed = Boolean(actor.enraged) || actor.attackState !== 'idle' || distToPlayer <= revealRadius;
      if (revealed) {
        actor.stealthHidden = false;
        actor.emergeAlpha = Math.min(1, (actor.emergeAlpha ?? 0.55) + dt * 3.8);
      } else if (distToPlayer > revealRadius + 3.0) {
        actor.stealthHidden = true;
        actor.emergeAlpha = Math.max(0.48, (actor.emergeAlpha ?? 0.55) - dt * 1.4);
      }
    }

    const speedMag = Math.hypot(actor.vx, actor.vz);
    actor.decisionTimer -= dt;
    actor.phase += dt * (1.8 + speedMag * 1.9);

    if (actor.stunTimer > 0) {
      actor.vx = 0;
      actor.vz = 0;
      actor.attackState = 'idle';
      actor.attackTimer = 0;
      actor.turnBank = 0;
      continue;
    }

    const protectedByCamp = nearCampfire && fireLit;
    const isVenomousSnake = actor.speciesId === 'venomous_snake';
    const isCobra = actor.speciesId === 'jungle_cobra';
    const isEmergingPredator =
      actor.category === 'night_predator' && (actor.emergeAlpha ?? 1) < 0.9 && !actor.enraged;
    const isAggressiveHostile =
      (actor.category === 'night_predator' && !isEmergingPredator) ||
      (isMaskedStalker && !torchActive && (Boolean(actor.enraged) || ((distToPlayer <= (bloodMoonActive ? 17.5 : 12.5)) && !protectedByCamp))) ||
      (isVenomousSnake && !torchActive && (Boolean(actor.enraged) || (distToPlayer < 5.8 && !protectedByCamp))) ||
      (isCobra && !torchActive && (Boolean(actor.enraged) || (distToPlayer < 4.2 && !protectedByCamp))) ||
      (actor.speciesId === 'pirate_crab' && !torchActive && (Boolean(actor.enraged) || (distToPlayer < 6.2 && !protectedByCamp))) ||
      (actor.speciesId === 'boar' && !torchActive && (Boolean(actor.enraged) || (distToPlayer < 3.8 && !protectedByCamp)));

    // Smooth locomotion target velocity (keeps movement natural instead of instant snapping)
    let desiredVx = actor.vx;
    let desiredVz = actor.vz;
    let velBlendRate = spec.flying ? 3.2 : 6.8;

    // Handle active melee windup -> strike sequence (predator stops, telegraphs, then lunges & physically knocks back!)
    if (actor.attackState === 'windup') {
      actor.attackTimer -= dt;
      desiredVx = 0;
      desiredVz = 0;
      velBlendRate = 16.0;
      actor.yaw = Math.atan2(actor.attackTargetX - actor.x, actor.attackTargetZ - actor.z);
      if (actor.attackTimer <= 0) {
        actor.attackState = 'strike';
        actor.attackTimer = 0.26;
        const lungeAng = Math.atan2(playerZ - actor.z, playerX - actor.x);
        actor.attackTargetX = playerX;
        actor.attackTargetZ = playerZ;
        actor.vx = Math.cos(lungeAng) * spec.speed * 1.92;
        actor.vz = Math.sin(lungeAng) * spec.speed * 1.92;
        desiredVx = actor.vx;
        desiredVz = actor.vz;
        actor.attackCooldown = 1.55;
        if (distToPlayer <= 2.75) {
          const strikeDamage =
            actor.speciesId === 'black_panther' || actor.speciesId === 'pirate_crab'
              ? 22
              : actor.speciesId === 'night_wolf' || actor.speciesId === 'hyena' || isMaskedStalker
                ? 18
                : actor.speciesId === 'scorpion'
                  ? 17
                  : isVenomousSnake || isCobra
                    ? 14
                    : 16;
          const venomSec = isVenomousSnake
            ? 8.5
            : isCobra || actor.speciesId === 'night_viper'
              ? 4.5
              : actor.speciesId === 'scorpion'
                ? 5.0
                : undefined;
          const kDist = Math.max(0.05, distToPlayer);
          const knockbackX = (playerX - actor.x) / kDist;
          const knockbackZ = (playerZ - actor.z) / kDist;
          const knockbackForce =
            actor.speciesId === 'black_panther' ||
            actor.speciesId === 'pirate_crab' ||
            actor.speciesId === 'night_wolf'
              ? 10.2
              : isMaskedStalker || actor.speciesId === 'boar'
                ? 9.0
                : 6.8;
          ambushEnergyLoss += strikeDamage;
          state.ambushCooldown = 1.05;
          predatorStrikes.push({
            actorId: actor.id,
            speciesId: actor.speciesId,
            x: playerX,
            z: playerZ,
            damage: strikeDamage,
            knockbackX,
            knockbackZ,
            knockbackForce,
            venomSec,
          });
        }
      }
    } else if (actor.attackState === 'strike') {
      actor.attackTimer -= dt;
      desiredVx = actor.vx * 0.85;
      desiredVz = actor.vz * 0.85;
      velBlendRate = 5.0;
      if (actor.attackTimer <= 0) {
        actor.attackState = 'idle';
        actor.attackTimer = 0;
        desiredVx = 0;
        desiredVz = 0;
      }
    } else if (actor.id === activeHuntActorId) {
      // Prey braces/slows slightly while actively locked in combat/hunt
      desiredVx = actor.vx * 0.25;
      desiredVz = actor.vz * 0.25;
      velBlendRate = 10.0;
    } else if (isAggressiveHostile) {
      const distToCamp = Math.hypot(actor.x - camp.CX, actor.z - camp.CZ);
      const playerSafe =
        ((actor.category === 'night_predator' || isMaskedStalker) &&
          (protectedByCamp || (hasFireSpear && nearCampfire))) ||
        torchActive;
      if ((actor.category === 'night_predator' || isMaskedStalker) && fireLit && distToCamp < wardRadius + 1.8) {
        // Lit campfire scares ambushers & predators away from camp!
        const awayAngle = Math.atan2(actor.z - camp.CZ, actor.x - camp.CX);
        desiredVx = Math.cos(awayAngle) * spec.speed;
        desiredVz = Math.sin(awayAngle) * spec.speed;
      } else if (distToPlayer < 21.0 && !playerSafe) {
        predatorNearby = true;
        if (distToPlayer <= 2.05 && actor.attackCooldown <= 0) {
          // Stop in front of player and telegraph visible attack!
          actor.attackState = 'windup';
          actor.attackTimer = isMaskedStalker ? 0.42 : 0.35;
          actor.attackTargetX = playerX;
          actor.attackTargetZ = playerZ;
          desiredVx = 0;
          desiredVz = 0;
          velBlendRate = 18.0;
          actor.yaw = Math.atan2(playerX - actor.x, playerZ - actor.z);
        } else if (distToPlayer <= 2.05) {
          // Hold menacing stance while cooldown ticks
          desiredVx = 0;
          desiredVz = 0;
          velBlendRate = 12.0;
          actor.yaw = Math.atan2(playerX - actor.x, playerZ - actor.z);
        } else {
          const chaseAngle = Math.atan2(playerZ - actor.z, playerX - actor.x);
          const chaseMult = bloodMoonActive ? 1.22 : 1.05;
          desiredVx = Math.cos(chaseAngle) * spec.speed * chaseMult;
          desiredVz = Math.sin(chaseAngle) * spec.speed * chaseMult;
          velBlendRate = 8.5;
        }
      } else if (actor.decisionTimer <= 0) {
        actor.enraged = false;
        actor.decisionTimer = 1.6 + Math.abs(Math.sin(actor.phase)) * 2.2;
        const toHome = Math.atan2(actor.homeZ - actor.z, actor.homeX - actor.x);
        const wobble = (Math.sin(actor.phase * 1.7) - 0.5) * 2.4;
        const distHome = Math.hypot(actor.x - actor.homeX, actor.z - actor.homeZ);
        const angle = distHome > actor.roamRadius ? toHome : toHome + wobble;
        const roamPace = isMaskedStalker && actor.stealthHidden ? 0.36 : 0.65;
        desiredVx = Math.cos(angle) * spec.speed * roamPace;
        desiredVz = Math.sin(angle) * spec.speed * roamPace;
      }
    } else if (spec.flying) {
      // Smooth continuous figure-8 / elliptical thermal soaring (no jerky zig-zags!)
      const orbitDir = actorIdx % 2 === 0 ? 1 : -1;
      const dxHome = actor.x - actor.homeX;
      const dzHome = actor.z - actor.homeZ;
      const distHome = Math.max(0.25, Math.hypot(dxHome, dzHome));
      const desiredOrbitR = spec.id === 'butterfly' ? 3.6 : actor.roamRadius * 1.25;
      const radialAngle = Math.atan2(dzHome, dxHome);
      const tangentAngle = radialAngle + orbitDir * (Math.PI * 0.5);
      const radialPull = Math.max(-0.85, Math.min(0.85, ((distHome - desiredOrbitR) / desiredOrbitR) * 0.65));
      const waveMeander = Math.sin(actor.phase * 0.26 + actorIdx * 1.3) * 0.34;
      let flightAngle = tangentAngle + orbitDir * radialPull + waveMeander;

      // Smoothly bank back inland long before reaching outer airspace border
      const islandFrac = Math.hypot(actor.x / CONFIG.WORLD.ISLAND_RX, actor.z / CONFIG.WORLD.ISLAND_RZ);
      if (islandFrac > 0.88) {
        const inwardAngle = Math.atan2(-actor.z, -actor.x);
        let aDiff = inwardAngle - flightAngle;
        while (aDiff > Math.PI) aDiff -= Math.PI * 2;
        while (aDiff < -Math.PI) aDiff += Math.PI * 2;
        flightAngle += aDiff * Math.min(1, (islandFrac - 0.88) * 5.0);
      }
      const flySpeed =
        spec.speed *
        (spec.id === 'butterfly'
          ? 0.82 + Math.sin(actor.phase * 0.7) * 0.16
          : 0.96 + Math.sin(actor.phase * 0.38 + actorIdx) * 0.22);
      desiredVx = Math.cos(flightAngle) * flySpeed;
      desiredVz = Math.sin(flightAngle) * flySpeed;
      velBlendRate = spec.id === 'butterfly' ? 4.8 : 2.9;
    } else if (
      (actor.speciesId === 'rabbit' || actor.speciesId === 'deer' || actor.speciesId === 'squirrel') &&
      distToPlayer < 4.2 &&
      distToPlayer > 1.2
    ) {
      // Timid prey gracefully bounds away if explorer sprints up close
      const fleeAngle = Math.atan2(actor.z - playerZ, actor.x - playerX);
      desiredVx = Math.cos(fleeAngle) * spec.speed * 1.05;
      desiredVz = Math.sin(fleeAngle) * spec.speed * 1.05;
      velBlendRate = 9.0;
      actor.pauseTimer = 0;
      actor.decisionTimer = 0.7;
    } else if ((actor.pauseTimer ?? 0) > 0) {
      actor.pauseTimer = Math.max(0, (actor.pauseTimer ?? 0) - dt);
      desiredVx = 0;
      desiredVz = 0;
      velBlendRate = 5.5;
    } else if (actor.decisionTimer <= 0) {
      const pauseRoll = Math.abs(Math.sin(actor.phase * 3.17));
      if (!spec.aquatic && pauseRoll > 0.72) {
        actor.pauseTimer = 1.0 + pauseRoll * 1.2;
        actor.decisionTimer = actor.pauseTimer + 0.5;
        desiredVx = 0;
        desiredVz = 0;
      } else {
        actor.decisionTimer = 1.4 + Math.abs(Math.cos(actor.phase)) * 2.6;
        const distHome = Math.hypot(actor.x - actor.homeX, actor.z - actor.homeZ);
        const angle =
          distHome > actor.roamRadius
            ? Math.atan2(actor.homeZ - actor.z, actor.homeX - actor.x)
            : actor.yaw + Math.sin(actor.phase * 2.3) * 1.75;
        const roamScale = spec.aquatic ? 0.85 : 0.7;
        desiredVx = Math.cos(angle) * spec.speed * roamScale;
        desiredVz = Math.sin(angle) * spec.speed * roamScale;
      }
    }

    const blend = 1 - Math.exp(-velBlendRate * dt);
    actor.vx += (desiredVx - actor.vx) * blend;
    actor.vz += (desiredVz - actor.vz) * blend;

    const nextX = actor.x + actor.vx * dt;
    const nextZ = actor.z + actor.vz * dt;
    const nextH = groundHeightAt(nextX, nextZ, world);

    // Enforce habitat bounds strictly!
    const validMove = isActorPositionValidForHabitat(spec, nextX, nextZ, world);

    if (validMove) {
      actor.x = nextX;
      actor.z = nextZ;
      if (spec.flying) {
        const prevY = actor.y;
        const targetFlyY = getFlyingTargetY(
          spec,
          nextH,
          actor.phase,
          actor.attackState,
          actor.attackTimer
        );
        actor.y += (targetFlyY - actor.y) * Math.min(1, dt * 3.8);
        const vyRate = (actor.y - prevY) / Math.max(0.01, dt * Math.max(0.8, speedMag));
        const targetPitch = Math.max(-0.48, Math.min(0.48, -vyRate * 0.75));
        actor.flyPitch = (actor.flyPitch ?? 0) + (targetPitch - (actor.flyPitch ?? 0)) * Math.min(1, dt * 6.5);
      } else {
        actor.y = spec.aquatic ? 0.02 : nextH;
        actor.flyPitch = 0;
      }
    } else if (!isActorPositionValidForHabitat(spec, actor.x, actor.z, world)) {
      const hdx = actor.homeX - actor.x;
      const hdz = actor.homeZ - actor.z;
      const hDist = Math.max(0.05, Math.hypot(hdx, hdz));
      actor.vx = (hdx / hDist) * Math.max(1.2, spec.speed);
      actor.vz = (hdz / hDist) * Math.max(1.2, spec.speed);
      actor.x += actor.vx * dt;
      actor.z += actor.vz * dt;
      actor.decisionTimer = 0.25;
    } else {
      actor.vx = -actor.vx;
      actor.vz = -actor.vz;
      actor.decisionTimer = 0.25;
    }

    if (Math.hypot(actor.vx, actor.vz) > 0.06) {
      const targetYaw = Math.atan2(actor.vx, actor.vz);
      let diff = targetYaw - actor.yaw;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      const turnRate = spec.flying ? 4.8 : spec.aquatic ? 7.5 : 9.0;
      actor.yaw += diff * Math.min(1, dt * turnRate);
      const targetBank = spec.flying
        ? Math.max(-0.62, Math.min(0.62, diff * 1.35))
        : Math.max(-0.45, Math.min(0.45, diff * 0.65));
      actor.turnBank = (actor.turnBank ?? 0) + (targetBank - (actor.turnBank ?? 0)) * Math.min(1, dt * 6.5);
    } else {
      actor.turnBank = (actor.turnBank ?? 0) * Math.max(0, 1 - dt * 8);
    }
  }

  return {
    discoveredNew,
    predatorNearby,
    ambushEnergyLoss,
    predatorStrikes,
  };
}
