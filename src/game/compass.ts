import { CONFIG } from './config';

export type CompassPinMode =
  | 'auto'
  | 'camp'
  | 'boat'
  | 'shipwreck'
  | 'ruins'
  | 'volcano'
  | 'mushroom'
  | 'spring'
  | 'fishing';

export type CompassLandmarkId = Exclude<CompassPinMode, 'auto'>;

export const COMPASS_PIN_CYCLE: CompassPinMode[] = [
  'auto',
  'camp',
  'boat',
  'shipwreck',
  'ruins',
  'volcano',
  'mushroom',
  'spring',
  'fishing',
];

export interface CompassTargetOption {
  id: CompassLandmarkId;
  labelFa: string;
  labelEn: string;
  bearingDeg: number;
  distanceM: number;
  colorHex: string;
}

export interface CompassThreatIndicator {
  bearingDeg: number;
  distanceM: number;
  labelFa: string;
  isStalker: boolean;
}

export interface CompassSnapshot {
  headingDeg: number;
  cardinalFa: string;
  cardinalEn: string;
  pinMode: CompassPinMode;
  activeTarget: CompassTargetOption;
  targets: CompassTargetOption[];
  threat: CompassThreatIndicator | null;
}

export interface CompassComputeInput {
  playerX: number;
  playerZ: number;
  playerYaw: number;
  pinMode?: CompassPinMode;
  boatX?: number;
  boatZ?: number;
  fishingX?: number;
  fishingZ?: number;
  isNight?: boolean;
  nearCampfire?: boolean;
  energy?: number;
  fireLevel?: number;
  playerLevel?: number;
  boatBuilt?: boolean;
  bonesFound?: number;
  bonesTotal?: number;
  templeRelicClaimed?: boolean;
  threatActor?: {
    x: number;
    z: number;
    distanceM: number;
    labelFa: string;
    isStalker: boolean;
  } | null;
}

const CARDINAL_LABELS_FA = [
  'شمال',
  'شمال‌شرق',
  'شرق',
  'جنوب‌شرق',
  'جنوب',
  'جنوب‌غرب',
  'غرب',
  'شمال‌غرب',
] as const;

const CARDINAL_LABELS_EN = ['North', 'NE', 'East', 'SE', 'South', 'SW', 'West', 'NW'] as const;

export function normalizeDeg(deg: number): number {
  const m = deg % 360;
  return m < 0 ? m + 360 : m;
}

/**
 * Bearing clockwise from World North (-Z = 0°), East (+X = 90°), South (+Z = 180°), West (-X = 270°).
 */
export function computeBearingDeg(fromX: number, fromZ: number, toX: number, toZ: number): number {
  const dx = toX - fromX;
  const dz = toZ - fromZ;
  if (dx * dx + dz * dz < 1e-8) return 0;
  return normalizeDeg((Math.atan2(dx, -dz) * 180) / Math.PI);
}

/**
 * Player yaw in ThreeScene uses Math.atan2(moveX, moveZ) so facing vector is (sin(yaw), cos(yaw)).
 */
export function computeHeadingDeg(playerYaw: number): number {
  return computeBearingDeg(0, 0, Math.sin(playerYaw), Math.cos(playerYaw));
}

export function getCardinalDirectionFa(headingDeg: number): string {
  const idx = Math.round(normalizeDeg(headingDeg) / 45) % 8;
  return CARDINAL_LABELS_FA[idx];
}

export function getCardinalDirectionEn(headingDeg: number): string {
  const idx = Math.round(normalizeDeg(headingDeg) / 45) % 8;
  return CARDINAL_LABELS_EN[idx];
}

export function cycleCompassPinMode(current: CompassPinMode): CompassPinMode {
  const idx = COMPASS_PIN_CYCLE.indexOf(current);
  if (idx === -1) return 'auto';
  return COMPASS_PIN_CYCLE[(idx + 1) % COMPASS_PIN_CYCLE.length];
}

export function computeCompassSnapshot(input: CompassComputeInput): CompassSnapshot {
  const pinMode: CompassPinMode = input.pinMode ?? 'auto';
  const headingDeg = Math.round(computeHeadingDeg(input.playerYaw));
  const cardinalFa = getCardinalDirectionFa(headingDeg);
  const cardinalEn = getCardinalDirectionEn(headingDeg);

  const rawSites: Array<{
    id: CompassLandmarkId;
    labelFa: string;
    labelEn: string;
    x: number;
    z: number;
    colorHex: string;
  }> = [
    {
      id: 'camp',
      labelFa: 'کمپ آتش',
      labelEn: 'Camp',
      x: CONFIG.ISLAND.CAMPFIRE.CX,
      z: CONFIG.ISLAND.CAMPFIRE.CZ,
      colorHex: '#ff922b',
    },
    {
      id: 'boat',
      labelFa: 'کشتی نجات',
      labelEn: 'Boat',
      x: input.boatX ?? 6.2,
      z: input.boatZ ?? 7.2,
      colorHex: '#38bdf8',
    },
    {
      id: 'shipwreck',
      labelFa: 'معبد مدفون',
      labelEn: 'Temple',
      x: CONFIG.ISLAND.SHIPWRECK.CX,
      z: CONFIG.ISLAND.SHIPWRECK.CZ,
      colorHex: '#facc15',
    },
    {
      id: 'ruins',
      labelFa: 'خرابه‌های باستانی',
      labelEn: 'Ruins',
      x: CONFIG.ISLAND.RUINS.CX,
      z: CONFIG.ISLAND.RUINS.CZ,
      colorHex: '#fbbf24',
    },
    {
      id: 'volcano',
      labelFa: 'قله آتشفشان',
      labelEn: 'Volcano',
      x: CONFIG.ISLAND.VOLCANO.CX,
      z: CONFIG.ISLAND.VOLCANO.CZ,
      colorHex: '#f97316',
    },
    {
      id: 'mushroom',
      labelFa: 'جنگل قارچ‌ها',
      labelEn: 'Forest',
      x: CONFIG.ISLAND.MUSHROOM.CX,
      z: CONFIG.ISLAND.MUSHROOM.CZ,
      colorHex: '#c084fc',
    },
    {
      id: 'spring',
      labelFa: 'چشمه بلورین',
      labelEn: 'Spring',
      x: CONFIG.ISLAND.SPRING.CX,
      z: CONFIG.ISLAND.SPRING.CZ,
      colorHex: '#2dd4bf',
    },
    {
      id: 'fishing',
      labelFa: 'خلیج صید',
      labelEn: 'Bay',
      x: input.fishingX ?? 2.5,
      z: input.fishingZ ?? 52,
      colorHex: '#60a5fa',
    },
  ];

  const targets: CompassTargetOption[] = rawSites.map((site) => {
    const distanceM = Math.round(Math.hypot(site.x - input.playerX, site.z - input.playerZ));
    const bearingDeg = Math.round(computeBearingDeg(input.playerX, input.playerZ, site.x, site.z));
    return {
      id: site.id,
      labelFa: site.labelFa,
      labelEn: site.labelEn,
      bearingDeg,
      distanceM,
      colorHex: site.colorHex,
    };
  });

  const byId = new Map<CompassLandmarkId, CompassTargetOption>();
  for (const t of targets) byId.set(t.id, t);

  let chosenId: CompassLandmarkId;
  if (pinMode !== 'auto') {
    chosenId = pinMode;
  } else {
    const campDist = byId.get('camp')?.distanceM ?? 0;
    const canSail =
      Boolean(input.boatBuilt) && (input.playerLevel ?? 1) >= CONFIG.SURVIVAL.VICTORY_MIN_LEVEL;
    const bonesReady =
      (input.bonesFound ?? 0) >= Math.max(1, input.bonesTotal ?? 4) && !input.templeRelicClaimed;

    if (canSail) {
      chosenId = 'boat';
    } else if (
      ((input.energy ?? 100) < 28 || (Boolean(input.isNight) && !input.nearCampfire)) &&
      campDist > 7
    ) {
      chosenId = 'camp';
    } else if (bonesReady) {
      chosenId = 'shipwreck';
    } else if ((input.fireLevel ?? 0) >= 5) {
      chosenId = 'boat';
    } else if (campDist > 26) {
      chosenId = 'camp';
    } else {
      chosenId = 'fishing';
    }
  }

  const activeTarget = byId.get(chosenId) ?? targets[0];

  return {
    headingDeg,
    cardinalFa,
    cardinalEn,
    pinMode,
    activeTarget,
    targets,
    threat: null,
  };
}
