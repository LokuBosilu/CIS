import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeAssemblyProgress,
  computePulseIntensity,
  generateBrainPointCloud,
  seededRandom,
} from './brainGeometry';

test('seededRandom produces deterministic values in [0, 1)', () => {
  const a = seededRandom(12345);
  const b = seededRandom(12345);
  for (let i = 0; i < 20; i++) {
    const va = a();
    const vb = b();
    assert.equal(va, vb);
    assert.ok(va >= 0 && va < 1);
  }
});

test('generateBrainPointCloud produces expected counts, fissure split, and bounded coordinates', () => {
  const data = generateBrainPointCloud({
    seed: 2025,
    brainCount: 1800,
    ringPointCount: 300,
  });

  assert.equal(data.count, 2100);
  assert.equal(data.targetPositions.length, 2100 * 3);
  assert.equal(data.scatterPositions.length, 2100 * 3);

  let leftHemisphere = 0;
  let rightHemisphere = 0;
  let ringPoints = 0;
  let leftScatter = 0;
  let rightScatter = 0;
  let topScatter = 0;
  let bottomScatter = 0;

  for (let i = 0; i < data.count; i++) {
    const x = data.targetPositions[i * 3];
    const y = data.targetPositions[i * 3 + 1];
    const z = data.targetPositions[i * 3 + 2];
    const region = data.regions[i];

    assert.ok(Number.isFinite(x) && Number.isFinite(y) && Number.isFinite(z));
    assert.ok(Math.hypot(x, y, z) < 2.5, `Target point ${i} out of bounds`);

    if (region === 0) {
      // Cortex points stay outside longitudinal fissure center
      assert.ok(Math.abs(x) >= 0.04, `Cortex point ${i} violated fissure gap: x=${x}`);
      if (x < 0) leftHemisphere++;
      else rightHemisphere++;
    } else if (region === 3) {
      ringPoints++;
      const radius = Math.hypot(x, y, z);
      assert.ok(radius >= 1.5 && radius <= 2.1, `Ring point ${i} radius unexpected: ${radius}`);
    }

    const sx = data.scatterPositions[i * 3];
    const sy = data.scatterPositions[i * 3 + 1];
    if (sx < -5) leftScatter++;
    if (sx > 5) rightScatter++;
    if (sy > 4.5) topScatter++;
    if (sy < -4.5) bottomScatter++;
  }

  assert.equal(ringPoints, 300);
  assert.ok(leftHemisphere > 400 && rightHemisphere > 400);
  assert.ok(leftScatter > 200 && rightScatter > 200 && topScatter > 200 && bottomScatter > 200);
});

test('computeAssemblyProgress is monotonic, clamped, and honors reducedMotion', () => {
  assert.equal(computeAssemblyProgress(0, 2.2, true), 1);
  assert.equal(computeAssemblyProgress(-1, 2.2, false), 0);
  assert.equal(computeAssemblyProgress(0, 2.2, false), 0);
  const mid = computeAssemblyProgress(1.1, 2.2, false);
  assert.ok(mid > 0.5 && mid < 1);
  assert.equal(computeAssemblyProgress(3.0, 2.2, false), 1);
});

test('computePulseIntensity peaks at wavefront and decays cleanly', () => {
  const atWavefront = computePulseIntensity(1.6, 0.5, 3.2, 0.65);
  const farAway = computePulseIntensity(4.5, 0.5, 3.2, 0.65);
  const expired = computePulseIntensity(1.6, 2.5, 3.2, 0.65);

  assert.ok(atWavefront > 0.5);
  assert.equal(farAway, 0);
  assert.equal(expired, 0);
});
