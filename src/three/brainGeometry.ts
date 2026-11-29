export interface BrainPointCloudData {
  count: number;
  targetPositions: Float32Array;
  scatterPositions: Float32Array;
  regions: Float32Array;
  seeds: Float32Array;
  sizes: Float32Array;
  colorWeights: Float32Array;
}

export interface BrainGenerationOptions {
  seed?: number;
  brainCount?: number;
  ringPointCount?: number;
}

export function seededRandom(seed: number): () => number {
  let state = seed >>> 0;
  if (state === 0) state = 0x6d2b79f5;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function clamp(v: number, min: number, max: number): number {
  return v < min ? min : v > max ? max : v;
}

/**
 * Computes normalized assembly progress [0..1] for the inward particle convergence.
 */
export function computeAssemblyProgress(
  elapsedSec: number,
  durationSec: number,
  reducedMotion: boolean
): number {
  if (reducedMotion || durationSec <= 0) return 1;
  const t = clamp(elapsedSec / durationSec, 0, 1);
  // Smooth quintic-out curve for crisp, weighted deceleration into the brain contour
  const inv = 1 - t;
  return 1 - inv * inv * inv * inv * inv;
}

/**
 * Computes radial pulse wave intensity [0..1] at a given 3D distance from click origin.
 */
export function computePulseIntensity(
  distanceFromOrigin: number,
  pulseAgeSec: number,
  pulseSpeed = 3.2,
  pulseWidth = 0.65
): number {
  if (pulseAgeSec < 0 || pulseAgeSec > 2.2 || pulseWidth <= 0) return 0;
  const waveRadius = pulseAgeSec * pulseSpeed;
  const delta = Math.abs(distanceFromOrigin - waveRadius);
  if (delta >= pulseWidth) return 0;
  const band = 1 - delta / pulseWidth;
  const smoothBand = band * band * (3 - 2 * band);
  const fade = Math.max(0, 1 - pulseAgeSec / 2.2);
  return smoothBand * fade;
}

function generateEdgeScatterPosition(rand: () => number): [number, number, number] {
  // Choose one of the 4 outer viewport flanks so particles stream inward from all sides
  const side = Math.floor(rand() * 4);
  const spreadAlongEdge = (rand() - 0.5) * 18.0;
  const depth = (rand() - 0.5) * 6.5;
  const radiusBoost = 6.8 + rand() * 5.2;

  if (side === 0) {
    // Left flank
    return [-radiusBoost, spreadAlongEdge * 0.62, depth];
  }
  if (side === 1) {
    // Right flank
    return [radiusBoost, spreadAlongEdge * 0.62, depth];
  }
  if (side === 2) {
    // Top flank
    return [spreadAlongEdge, 5.2 + rand() * 3.8, depth];
  }
  // Bottom flank
  return [spreadAlongEdge, -(5.0 + rand() * 3.8), depth];
}

/**
 * Generates an anatomical 3D volumetric brain point cloud paired with 3 tilted
 * luminous orbital filament rings (inspired by the wireframe's rotating 3D ring)
 * and outer scatter positions for inward assembly animations.
 *
 * Regions:
 * 0 = Cerebral cortex (folded gyri/sulci surface)
 * 1 = Inner subcortical neural network
 * 2 = Cerebellum & brainstem
 * 3 = 3D orbital light filament rings
 */
export function generateBrainPointCloud(
  options: BrainGenerationOptions = {}
): BrainPointCloudData {
  const seed = options.seed ?? 20250122; // Inception 2025 date seed
  const brainCount = options.brainCount ?? 2200;
  const ringPointCount = options.ringPointCount ?? 420;
  const totalCount = brainCount + ringPointCount;

  const rand = seededRandom(seed);

  const targetPositions = new Float32Array(totalCount * 3);
  const scatterPositions = new Float32Array(totalCount * 3);
  const regions = new Float32Array(totalCount);
  const seeds = new Float32Array(totalCount);
  const sizes = new Float32Array(totalCount);
  const colorWeights = new Float32Array(totalCount);

  const cerebellumCutoff = Math.floor(brainCount * 0.82);
  const brainstemCutoff = Math.floor(brainCount * 0.94);

  for (let i = 0; i < totalCount; i++) {
    const i3 = i * 3;
    seeds[i] = rand();
    colorWeights[i] = rand();

    const [sx, sy, sz] = generateEdgeScatterPosition(rand);
    scatterPositions[i3] = sx;
    scatterPositions[i3 + 1] = sy;
    scatterPositions[i3 + 2] = sz;

    if (i < cerebellumCutoff) {
      // Cerebral hemispheres (left and right)
      const isRight = i % 2 === 0 ? 1 : -1;
      const u = rand();
      const v = rand();
      const theta = u * Math.PI * 2;
      const phi = Math.acos(2 * v - 1);

      let nx = Math.sin(phi) * Math.cos(theta);
      const ny = Math.cos(phi);
      const nz = Math.sin(phi) * Math.sin(theta);

      // Push unit sphere samples cleanly into the chosen hemisphere
      nx = Math.abs(nx) * isRight;

      // Radial shell: 74% dense cortex surface, 26% subcortical neural volume
      const isCore = rand() < 0.26;
      const shellR = isCore ? 0.32 + Math.pow(rand(), 0.7) * 0.54 : 0.86 + rand() * 0.14;

      // Anatomical brain proportions: elongated Z, sculpted dome Y, tapered frontal pole
      const frontalTaper = nz > 0 ? 1.0 - 0.18 * nz : 1.0 - 0.06 * Math.abs(nz);
      const flatBase = ny < -0.25 ? 0.72 : 1.0;

      // Cortical gyri & sulci folding
      const fold =
        Math.sin(nx * 9.5 + nz * 7.2) * 0.042 +
        Math.cos(ny * 11.4 - nx * 8.1) * 0.036 +
        Math.sin(nz * 13.0 + ny * 9.3) * 0.024;

      const r = shellR + (isCore ? fold * 0.35 : fold);

      let x = nx * r * 0.96 * frontalTaper;
      let y = ny * r * 0.84 * flatBase + 0.14;
      let z = nz * r * 1.24;

      // Temporal lobe lateral-inferior bulge
      const temporalMask =
        Math.exp(-Math.pow((ny + 0.28) / 0.34, 2)) *
        Math.exp(-Math.pow((nz - 0.06) / 0.45, 2));
      x += isRight * temporalMask * 0.14 * shellR;
      y -= temporalMask * 0.1 * shellR;

      // Longitudinal fissure gap between left & right hemispheres
      const dorsalFactor = clamp((ny + 0.35) / 1.35, 0, 1);
      const fissureOffset = (isCore ? 0.025 : 0.058) + dorsalFactor * 0.032;
      x += isRight * fissureOffset;

      targetPositions[i3] = x;
      targetPositions[i3 + 1] = y;
      targetPositions[i3 + 2] = z;

      regions[i] = isCore ? 1.0 : 0.0;
      sizes[i] = isCore ? 0.75 + rand() * 0.5 : 0.85 + rand() * 0.65;
    } else if (i < brainstemCutoff) {
      // Cerebellum (bilateral posterior-inferior lobes with horizontal folia)
      const isRight = i % 2 === 0 ? 1 : -1;
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(2 * rand() - 1);
      const shellR = 0.68 + rand() * 0.32;

      const nx = Math.sin(phi) * Math.cos(theta);
      const ny = Math.cos(phi);
      const nz = Math.sin(phi) * Math.sin(theta);

      const folia = Math.sin(ny * 26.0) * 0.018;
      const r = shellR + folia;

      const x = nx * r * 0.32 + isRight * 0.28;
      const y = ny * r * 0.26 - 0.42;
      const z = nz * r * 0.34 - 0.56;

      targetPositions[i3] = x;
      targetPositions[i3 + 1] = y;
      targetPositions[i3 + 2] = z;

      regions[i] = 2.0;
      sizes[i] = 0.72 + rand() * 0.48;
    } else if (i < brainCount) {
      // Brainstem / central neural stalk
      const t = rand(); // 0 top to 1 bottom
      const angle = rand() * Math.PI * 2;
      const rad = (0.14 - t * 0.05) * (0.55 + rand() * 0.45);
      const x = Math.cos(angle) * rad;
      const y = -0.22 - t * 0.54;
      const z = -0.18 - t * 0.12 + Math.sin(angle) * rad;

      targetPositions[i3] = x;
      targetPositions[i3 + 1] = y;
      targetPositions[i3 + 2] = z;

      regions[i] = 2.0;
      sizes[i] = 0.68 + rand() * 0.45;
    } else {
      // 3D orbital light filament rings (delicate tilted glowing node streams)
      const ringIdx = (i - brainCount) % 3;
      const ringConfigs = [
        { radius: 1.62, tiltX: 0.42, tiltZ: -0.28, yOffset: 0.04 },
        { radius: 1.80, tiltX: -0.52, tiltZ: 0.36, yOffset: -0.02 },
        { radius: 1.96, tiltX: 0.18, tiltZ: 0.58, yOffset: 0.0 },
      ];
      const cfg = ringConfigs[ringIdx];
      const angle = ((i - brainCount) / ringPointCount) * Math.PI * 2 * 3 + rand() * 0.08;
      const jitterR = (rand() - 0.5) * 0.035;
      const r = cfg.radius + jitterR;

      // Start on horizontal XZ circle
      const px = Math.cos(angle) * r;
      const py = (rand() - 0.5) * 0.02;
      const pz = Math.sin(angle) * r;

      // Rotate around X then Z
      const cosX = Math.cos(cfg.tiltX);
      const sinX = Math.sin(cfg.tiltX);
      const y1 = py * cosX - pz * sinX;
      const z1 = py * sinX + pz * cosX;

      const cosZ = Math.cos(cfg.tiltZ);
      const sinZ = Math.sin(cfg.tiltZ);
      const x2 = px * cosZ - y1 * sinZ;
      const y2 = px * sinZ + y1 * cosZ + cfg.yOffset;

      targetPositions[i3] = x2;
      targetPositions[i3 + 1] = y2;
      targetPositions[i3 + 2] = z1;

      regions[i] = 3.0;
      sizes[i] = 0.62 + rand() * 0.52;
    }
  }

  return {
    count: totalCount,
    targetPositions,
    scatterPositions,
    regions,
    seeds,
    sizes,
    colorWeights,
  };
}
