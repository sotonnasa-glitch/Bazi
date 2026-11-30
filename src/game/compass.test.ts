import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeBearingDeg,
  computeCompassSnapshot,
  computeHeadingDeg,
  cycleCompassPinMode,
  getCardinalDirectionEn,
  getCardinalDirectionFa,
} from './compass';
import { CONFIG } from './config';

test('computeBearingDeg maps world axes accurately to compass degrees', () => {
  assert.equal(computeBearingDeg(0, 0, 0, -10), 0); // North (-Z)
  assert.equal(computeBearingDeg(0, 0, 10, 0), 90); // East (+X)
  assert.equal(computeBearingDeg(0, 0, 0, 10), 180); // South (+Z)
  assert.equal(computeBearingDeg(0, 0, -10, 0), 270); // West (-X)
});

test('computeHeadingDeg and cardinal labels match ThreeScene playerYaw convention', () => {
  const northHeading = computeHeadingDeg(Math.PI);
  assert.equal(Math.round(northHeading), 0);
  assert.equal(getCardinalDirectionFa(northHeading), 'شمال');
  assert.equal(getCardinalDirectionEn(northHeading), 'North');

  const eastHeading = computeHeadingDeg(Math.PI / 2);
  assert.equal(Math.round(eastHeading), 90);
  assert.equal(getCardinalDirectionFa(eastHeading), 'شرق');
  assert.equal(getCardinalDirectionEn(eastHeading), 'East');

  const southHeading = computeHeadingDeg(0);
  assert.equal(Math.round(southHeading), 180);
  assert.equal(getCardinalDirectionFa(southHeading), 'جنوب');
  assert.equal(getCardinalDirectionEn(southHeading), 'South');

  const westHeading = computeHeadingDeg(-Math.PI / 2);
  assert.equal(Math.round(westHeading), 270);
  assert.equal(getCardinalDirectionFa(westHeading), 'غرب');
  assert.equal(getCardinalDirectionEn(westHeading), 'West');
});

test('cycleCompassPinMode steps cleanly across all destinations and wraps back to auto', () => {
  let mode = cycleCompassPinMode('auto');
  assert.equal(mode, 'camp');
  const seen = new Set<string>(['auto', mode]);
  for (let i = 0; i < 12; i += 1) {
    mode = cycleCompassPinMode(mode);
    seen.add(mode);
  }
  assert.ok(seen.has('boat'));
  assert.ok(seen.has('volcano'));
  assert.ok(seen.has('shipwreck'));
});

test('computeCompassSnapshot auto-prioritizes camp at night, temple when bones complete, and boat when ready', () => {
  const nightFar = computeCompassSnapshot({
    playerX: -35,
    playerZ: 20,
    playerYaw: 0,
    isNight: true,
    nearCampfire: false,
  });
  assert.equal(nightFar.activeTarget.id, 'camp');
  assert.ok(nightFar.activeTarget.distanceM > 30);

  const templeReady = computeCompassSnapshot({
    playerX: CONFIG.WORLD.SPAWN_X,
    playerZ: CONFIG.WORLD.SPAWN_Z,
    playerYaw: Math.PI,
    bonesFound: 4,
    bonesTotal: 4,
    templeRelicClaimed: false,
  });
  assert.equal(templeReady.activeTarget.id, 'shipwreck');

  const boatReady = computeCompassSnapshot({
    playerX: -20,
    playerZ: -10,
    playerYaw: Math.PI,
    boatBuilt: true,
    playerLevel: CONFIG.SURVIVAL.VICTORY_MIN_LEVEL,
    bonesFound: 4,
    templeRelicClaimed: false,
  });
  assert.equal(boatReady.activeTarget.id, 'boat');
});

test('computeCompassSnapshot provides Persian target labels, English cardinal info, and no threat/danger alerts', () => {
  const snap = computeCompassSnapshot({
    playerX: 0,
    playerZ: 0,
    playerYaw: Math.PI,
    pinMode: 'volcano',
    threatActor: {
      x: 15,
      z: 0,
      distanceM: 15,
      labelFa: 'آدم‌شکار نقاب‌دار',
      isStalker: true,
    },
  });
  assert.equal(snap.activeTarget.id, 'volcano');
  assert.equal(snap.activeTarget.labelFa, 'قله آتشفشان');
  assert.equal(snap.activeTarget.labelEn, 'Volcano');
  assert.equal(snap.cardinalFa, 'شمال');
  assert.equal(snap.cardinalEn, 'North');
  assert.equal(snap.threat, null);
});
