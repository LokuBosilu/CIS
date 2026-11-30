import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import {
  computeAssemblyProgress,
  generateBrainPointCloud,
  seededRandom,
} from '../three/brainGeometry';
import { LensId, SIGNAL_LENSES } from '../data/chapterContent';

interface BrainArtifactCanvasProps {
  lensMode: LensId;
  assemblyActive: boolean;
  replayCount: number;
  pulseCount: number;
  reducedMotion: boolean;
  onPulse?: () => void;
  onAssemblyComplete?: () => void;
}

const VERTEX_SHADER = /* glsl */ `
  attribute vec3 aScatterPos;
  attribute float aRegion;
  attribute float aSeed;
  attribute float aSize;
  attribute float aColorWeight;

  uniform float uTime;
  uniform float uAssembly;
  uniform float uPixelRatio;
  uniform float uLensMode;
  uniform float uReducedMotion;
  uniform vec3 uPointerLocal;
  uniform float uPointerActive;
  uniform vec3 uPulseOrigin;
  uniform float uPulseAge;

  varying float vRegion;
  varying float vColorWeight;
  varying float vDepthAlpha;
  varying float vPulse;
  varying float vHover;
  varying float vActivity;

  void main() {
    vRegion = aRegion;
    vColorWeight = aColorWeight;

    // Staggered inward assembly from all viewport flanks
    float startT = aSeed * 0.36;
    float endT = 0.64 + aSeed * 0.36;
    float localT = smoothstep(startT, endT, uAssembly);
    float scatterFactor = 1.0 - localT;

    vec3 pos = mix(aScatterPos, position, localT);

    // Subtle inward spiral curl during convergence
    if (scatterFactor > 0.001 && uReducedMotion < 0.5) {
      float swirlAngle = scatterFactor * (2.6 + aSeed * 2.2) * (aSeed > 0.5 ? 1.0 : -1.0);
      float c = cos(swirlAngle);
      float s = sin(swirlAngle);
      pos.xz = mat2(c, -s, s, c) * pos.xz;
      pos.y += sin(scatterFactor * 3.14159 + aSeed * 6.28) * 0.38 * scatterFactor;
    }

    // Living computational intelligence signal dynamics
    float activity = 0.0;
    if (uReducedMotion < 0.5) {
      if (uLensMode < 0.5) {
        // Neural: directional synaptic layer wave
        float wave = sin(pos.z * 3.6 - uTime * 2.4 + aSeed * 1.4);
        activity = smoothstep(0.25, 1.0, wave);
        pos += normalize(pos + vec3(0.0001)) * activity * 0.018 * (aRegion < 2.5 ? 1.0 : 0.4);
      } else if (uLensMode < 1.5) {
        // Fuzzy: continuous smooth organic drift
        float drift = sin(uTime * 1.4 + aSeed * 12.56);
        activity = 0.5 + 0.5 * sin(pos.y * 2.8 + uTime * 1.6 + aSeed * 4.0);
        pos.x += sin(uTime * 1.1 + pos.y * 3.0) * 0.022;
        pos.y += drift * 0.02;
      } else {
        // Evolutionary: harmonic swarm cluster oscillation
        float cluster = sin(pos.x * 4.2 + uTime * 2.8) * cos(pos.y * 4.2 - uTime * 2.2);
        activity = smoothstep(0.0, 0.85, cluster);
        pos += normalize(pos + vec3(0.0001)) * cluster * 0.024;
      }
    }
    vActivity = activity;

    // Pointer hover local perturbation, ripple & brightening
    float hoverDist = distance(pos, uPointerLocal);
    float hover = uPointerActive * (1.0 - smoothstep(0.0, 1.1, hoverDist));
    vHover = hover;
    if (hover > 0.001 && uReducedMotion < 0.5) {
      vec3 repelDir = normalize(pos - uPointerLocal + vec3(0.0001, 0.001, 0.0));
      float hoverWave = sin(uTime * 7.2 + aSeed * 12.56) * 0.024;
      pos += repelDir * hover * 0.145 + normalize(pos + vec3(0.0001)) * hoverWave * hover;
    }

    // Click & timed radial pulse wave propagation
    float pulse = 0.0;
    if (uPulseAge >= 0.0 && uPulseAge < 2.2) {
      float waveRadius = uPulseAge * 3.2;
      float delta = abs(distance(pos, uPulseOrigin) - waveRadius);
      float band = 1.0 - smoothstep(0.0, 0.65, delta);
      float fade = max(0.0, 1.0 - uPulseAge / 2.2);
      pulse = band * fade;
      pos += normalize(pos + vec3(0.0001)) * pulse * 0.065;
    }
    vPulse = pulse;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    // Depth attenuation: nearer nodes crisp & bright, back hemisphere gracefully attenuated
    float viewZ = -mvPosition.z;
    vDepthAlpha = clamp(1.18 - (viewZ - 5.2) * 0.22, 0.34, 1.0);

    float ringFactor = aRegion > 2.5 ? 0.8 + uPointerActive * 0.14 : 1.0;
    float basePt = aSize * ringFactor * (1.0 + pulse * 0.56 + hover * 0.85 + activity * 0.18);
    gl_PointSize = clamp(basePt * uPixelRatio * (92.0 / max(1.5, viewZ)), 2.8, 24.0);
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  uniform float uLensMode;

  varying float vRegion;
  varying float vColorWeight;
  varying float vDepthAlpha;
  varying float vPulse;
  varying float vHover;
  varying float vActivity;

  void main() {
    float d = length(gl_PointCoord - vec2(0.5)) * 2.0;
    if (d > 1.0) discard;

    // Tiny blue glow profile: crisp luminous core + soft airy radial falloff
    float core = exp(-d * d * 11.0);
    float halo = exp(-d * d * 3.0) * 0.46;
    float radialMask = smoothstep(1.0, 0.18, d);
    float intensity = (core + halo) * radialMask;

    // Strictly IEEE CIS blue palette
    vec3 deepMarine = vec3(0.012, 0.224, 0.369);   // #03395E
    vec3 oceanCobalt = vec3(0.008, 0.467, 0.741);  // #0277BD
    vec3 brandBlue = vec3(0.000, 0.624, 0.890);    // #009FE3
    vec3 skyGlow = vec3(0.220, 0.741, 0.973);      // #38BDF8
    vec3 iceGlow = vec3(0.490, 0.827, 0.988);      // #7DD3FC

    vec3 baseCol = mix(oceanCobalt, brandBlue, vColorWeight);
    if (vRegion > 0.5 && vRegion < 1.5) {
      // Inner subcortical neural core uses deeper marine blue for structural depth
      baseCol = mix(deepMarine, oceanCobalt, vColorWeight * 0.65);
    } else if (vRegion > 2.5) {
      // Orbital light filament rings use luminous brand & sky blue
      baseCol = mix(brandBlue, skyGlow, 0.45 + 0.4 * vColorWeight);
    }

    // Shift subtlety by active lens
    if (uLensMode > 0.5 && uLensMode < 1.5) {
      baseCol = mix(baseCol, oceanCobalt, 0.28);
    } else if (uLensMode >= 1.5) {
      baseCol = mix(baseCol, deepMarine, 0.22);
    }

    // Core-to-halo gradient and active excitement toward luminous sky/ice blue
    float excite = clamp(vPulse * 1.1 + vHover * 0.95 + vActivity * 0.45, 0.0, 1.0);
    vec3 haloCol = mix(skyGlow, iceGlow, excite);
    vec3 finalCol = mix(haloCol, baseCol, clamp(core * 1.15, 0.0, 1.0));
    finalCol = mix(finalCol, skyGlow, excite * 0.55);

    float regionOpacity = vRegion > 2.5 ? 0.78 : (vRegion > 0.5 && vRegion < 1.5 ? 0.72 : 0.94);
    float alpha = clamp(intensity * vDepthAlpha * regionOpacity + vPulse * 0.24 * radialMask, 0.0, 0.96);

    gl_FragColor = vec4(finalCol, alpha);
  }
`;

export const BrainArtifactCanvas: React.FC<BrainArtifactCanvasProps> = ({
  lensMode,
  assemblyActive,
  replayCount,
  pulseCount,
  reducedMotion,
  onPulse,
  onAssemblyComplete,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [contextLost, setContextLost] = useState(false);

  // Store latest props in refs so WebGL scene mounts once and never tears down on UI changes
  const propsRef = useRef({
    lensMode,
    assemblyActive,
    reducedMotion,
    onPulse,
    onAssemblyComplete,
  });
  propsRef.current = {
    lensMode,
    assemblyActive,
    reducedMotion,
    onPulse,
    onAssemblyComplete,
  };

  const triggerReplayRef = useRef<() => void>(() => {});
  const triggerPulseRef = useRef<(origin?: THREE.Vector3) => void>(() => {});

  // React to Replay Assembly button clicks
  const prevReplayRef = useRef(replayCount);
  useEffect(() => {
    if (replayCount !== prevReplayRef.current) {
      prevReplayRef.current = replayCount;
      triggerReplayRef.current();
    }
  }, [replayCount]);

  // React to timed & manual pulse triggers
  const prevPulseRef = useRef(pulseCount);
  useEffect(() => {
    if (pulseCount !== prevPulseRef.current) {
      prevPulseRef.current = pulseCount;
      triggerPulseRef.current();
    }
  }, [pulseCount]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Detect software WebGL (e.g. SwiftShader in headless Chromium) via GPU renderer string
    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement('canvas').getContext('webgl2');
        if (!probe) return true;
        const ext = probe.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
        const gpu = String(probe.getParameter(param));
        probe.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setContextLost(true);
      return;
    }

    const dpr = isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 1.75);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setPixelRatio(dpr);
    renderer.setClearColor(0x000000, 0);

    const canvas = renderer.domElement;
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';
    canvas.style.touchAction = 'none';
    container.appendChild(canvas);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    camera.position.set(0, 0, 7.2);

    // Master group centered inside Zone 3 focal area
    const brainGroup = new THREE.Group();
    scene.add(brainGroup);

    // Build deterministic 3D volumetric brain + 3 orbital light rings
    const cloudData = generateBrainPointCloud({
      seed: 20250122,
      brainCount: 2200,
      ringPointCount: 420,
    });

    const pointsGeometry = new THREE.BufferGeometry();
    pointsGeometry.setAttribute(
      'position',
      new THREE.BufferAttribute(cloudData.targetPositions, 3)
    );
    pointsGeometry.setAttribute(
      'aScatterPos',
      new THREE.BufferAttribute(cloudData.scatterPositions, 3)
    );
    pointsGeometry.setAttribute('aRegion', new THREE.BufferAttribute(cloudData.regions, 1));
    pointsGeometry.setAttribute('aSeed', new THREE.BufferAttribute(cloudData.seeds, 1));
    pointsGeometry.setAttribute('aSize', new THREE.BufferAttribute(cloudData.sizes, 1));
    pointsGeometry.setAttribute(
      'aColorWeight',
      new THREE.BufferAttribute(cloudData.colorWeights, 1)
    );
    pointsGeometry.computeBoundingSphere();

    const uniforms = {
      uTime: { value: 0 },
      uAssembly: { value: propsRef.current.reducedMotion || !propsRef.current.assemblyActive ? 1 : 0 },
      uPixelRatio: { value: dpr },
      uLensMode: { value: SIGNAL_LENSES[propsRef.current.lensMode].shaderMode },
      uReducedMotion: { value: propsRef.current.reducedMotion ? 1.0 : 0.0 },
      uPointerLocal: { value: new THREE.Vector3(0, 0, 0) },
      uPointerActive: { value: 0.0 },
      uPulseOrigin: { value: new THREE.Vector3(0, 0.1, 0.4) },
      uPulseAge: { value: -1.0 },
    };

    const pointsMaterial = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
    });

    const pointsMesh = new THREE.Points(pointsGeometry, pointsMaterial);
    pointsMesh.frustumCulled = false;
    brainGroup.add(pointsMesh);

    // Subtle internal synaptic connection filaments between nearby brain nodes
    const linkPositions: number[] = [];
    const linkRand = seededRandom(1024);
    const maxBrainIdx = 2200;
    let linksBuilt = 0;
    for (let attempt = 0; attempt < 2600 && linksBuilt < 210; attempt++) {
      const a = Math.floor(linkRand() * maxBrainIdx);
      const b = Math.floor(linkRand() * maxBrainIdx);
      if (a === b) continue;
      const ax = cloudData.targetPositions[a * 3];
      const ay = cloudData.targetPositions[a * 3 + 1];
      const az = cloudData.targetPositions[a * 3 + 2];
      const bx = cloudData.targetPositions[b * 3];
      const by = cloudData.targetPositions[b * 3 + 1];
      const bz = cloudData.targetPositions[b * 3 + 2];
      const dist = Math.hypot(ax - bx, ay - by, az - bz);
      if (dist > 0.16 && dist < 0.42) {
        linkPositions.push(ax, ay, az, bx, by, bz);
        linksBuilt++;
      }
    }

    const linesGeometry = new THREE.BufferGeometry();
    linesGeometry.setAttribute(
      'position',
      new THREE.Float32BufferAttribute(linkPositions, 3)
    );
    const linesMaterial = new THREE.LineBasicMaterial({
      color: 0x0277bd,
      transparent: true,
      opacity: 0.11,
      depthWrite: false,
    });
    const synapticLines = new THREE.LineSegments(linesGeometry, linesMaterial);
    brainGroup.add(synapticLines);

    // Subtle radial sky-blue backdrop aura behind the 3D brain
    const auraCanvas = document.createElement('canvas');
    auraCanvas.width = 256;
    auraCanvas.height = 256;
    const auraCtx = auraCanvas.getContext('2d');
    if (auraCtx) {
      const grad = auraCtx.createRadialGradient(128, 128, 8, 128, 128, 126);
      grad.addColorStop(0, 'rgba(125, 211, 252, 0.28)');
      grad.addColorStop(0.45, 'rgba(0, 159, 227, 0.10)');
      grad.addColorStop(1, 'rgba(246, 250, 253, 0.0)');
      auraCtx.fillStyle = grad;
      auraCtx.fillRect(0, 0, 256, 256);
    }
    const auraTexture = new THREE.CanvasTexture(auraCanvas);
    auraTexture.colorSpace = THREE.SRGBColorSpace;
    const auraGeometry = new THREE.PlaneGeometry(4.4, 4.4);
    const auraMaterial = new THREE.MeshBasicMaterial({
      map: auraTexture,
      transparent: true,
      depthWrite: false,
    });
    const auraMesh = new THREE.Mesh(auraGeometry, auraMaterial);
    auraMesh.position.set(0, 0, -1.6);
    brainGroup.add(auraMesh);

    // Invisible interaction sphere proxy for fast, accurate pointer raycasting
    const hitSphereGeo = new THREE.SphereGeometry(1.75, 16, 16);
    const hitSphereMat = new THREE.MeshBasicMaterial({ visible: false });
    const hitSphere = new THREE.Mesh(hitSphereGeo, hitSphereMat);
    brainGroup.add(hitSphere);

    // Pre-allocated math helpers outside render loop (zero GC)
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();
    const _hitLocal = new THREE.Vector3();
    const _planeHit = new THREE.Vector3();
    const _rayPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);

    // Animation & interaction state
    let assemblyTimer = propsRef.current.assemblyActive ? 0 : 10;
    let wasAssemblyDone = !propsRef.current.assemblyActive;
    const assemblyDuration = 2.3;

    let pulseAge = -1.0;
    let isDragging = false;
    let dragDistance = 0;
    let lastPointerX = 0;
    let lastPointerY = 0;

    let baseYaw = 0.52;
    let dragYawOffset = 0;
    let dragPitchOffset = 0.08;
    let targetYawOffset = 0;
    let targetPitchOffset = 0.08;

    let pointerHoverTarget = 0;
    let hoverTiltTargetX = 0;
    let hoverTiltTargetY = 0;
    let hoverTiltX = 0;
    let hoverTiltY = 0;
    let lastHoverRaycast = 0;

    let currentCamZ = 6.9;
    let currentGroupY = 0.70;
    let currentGroupScale = 0.86;

    const pulseAnchors = [
      new THREE.Vector3(0.0, 0.25, 0.65),
      new THREE.Vector3(-0.55, 0.15, 0.1),
      new THREE.Vector3(0.55, 0.15, -0.15),
      new THREE.Vector3(0.0, 0.35, -0.65),
      new THREE.Vector3(0.0, -0.15, 0.0),
    ];
    let anchorIndex = 0;

    const updateViewportLayout = () => {
      const width = container.clientWidth || window.innerWidth;
      const height = container.clientHeight || window.innerHeight;
      camera.aspect = width / Math.max(1, height);
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };

    updateViewportLayout();
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Wire imperative triggers
    triggerReplayRef.current = () => {
      assemblyTimer = 0;
      wasAssemblyDone = false;
      uniforms.uAssembly.value = propsRef.current.reducedMotion ? 1 : 0;
    };

    triggerPulseRef.current = (origin?: THREE.Vector3) => {
      if (origin) {
        uniforms.uPulseOrigin.value.copy(origin);
      } else {
        uniforms.uPulseOrigin.value.copy(pulseAnchors[anchorIndex]);
        anchorIndex = (anchorIndex + 1) % pulseAnchors.length;
      }
      pulseAge = 0.0;
      uniforms.uPulseAge.value = 0.0;
    };

    // Pointer event handlers
    const updateNdc = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      pointerNdc.x = ((clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
      pointerNdc.y = -((clientY - rect.top) / Math.max(1, rect.height)) * 2 + 1;
    };

    const handlePointerDown = (e: PointerEvent) => {
      isDragging = true;
      dragDistance = 0;
      lastPointerX = e.clientX;
      lastPointerY = e.clientY;
      canvas.setPointerCapture?.(e.pointerId);
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (isDragging) {
        const dx = e.clientX - lastPointerX;
        const dy = e.clientY - lastPointerY;
        lastPointerX = e.clientX;
        lastPointerY = e.clientY;
        dragDistance += Math.hypot(dx, dy);

        targetYawOffset += dx * 0.0085;
        targetPitchOffset = THREE.MathUtils.clamp(
          targetPitchOffset + dy * 0.0065,
          -0.75,
          0.75
        );
      }

      // Throttle hover raycasts
      const now = performance.now();
      if (now - lastHoverRaycast < 32) return;
      lastHoverRaycast = now;

      updateNdc(e.clientX, e.clientY);
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObject(hitSphere, false);
      if (hits.length > 0) {
        _hitLocal.copy(hits[0].point);
        brainGroup.worldToLocal(_hitLocal);
        uniforms.uPointerLocal.value.copy(_hitLocal);
        pointerHoverTarget = 1.0;
        hoverTiltTargetY = pointerNdc.x * 0.28;
        hoverTiltTargetX = -pointerNdc.y * 0.2;
      } else {
        _rayPlane.constant = -brainGroup.position.z;
        if (raycaster.ray.intersectPlane(_rayPlane, _planeHit)) {
          brainGroup.worldToLocal(_planeHit);
          if (_planeHit.length() < 2.85) {
            uniforms.uPointerLocal.value.copy(_planeHit);
            pointerHoverTarget = 0.78;
            hoverTiltTargetY = pointerNdc.x * 0.22;
            hoverTiltTargetX = -pointerNdc.y * 0.16;
          } else {
            pointerHoverTarget = 0.0;
            hoverTiltTargetY = 0;
            hoverTiltTargetX = 0;
          }
        } else {
          pointerHoverTarget = 0.0;
          hoverTiltTargetY = 0;
          hoverTiltTargetX = 0;
        }
      }
    };

    const handlePointerUp = (e: PointerEvent) => {
      if (isDragging && dragDistance < 6) {
        updateNdc(e.clientX, e.clientY);
        raycaster.setFromCamera(pointerNdc, camera);
        const hits = raycaster.intersectObject(hitSphere, false);
        if (hits.length > 0) {
          _hitLocal.copy(hits[0].point);
          brainGroup.worldToLocal(_hitLocal);
          triggerPulseRef.current(_hitLocal);
        } else {
          triggerPulseRef.current();
        }
        propsRef.current.onPulse?.();
      }
      isDragging = false;
      canvas.releasePointerCapture?.(e.pointerId);
    };

    const handlePointerLeave = () => {
      isDragging = false;
      pointerHoverTarget = 0.0;
      hoverTiltTargetX = 0;
      hoverTiltTargetY = 0;
    };

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    const handleContextRestored = () => {
      setContextLost(false);
    };

    canvas.addEventListener('pointerdown', handlePointerDown);
    canvas.addEventListener('pointermove', handlePointerMove);
    canvas.addEventListener('pointerup', handlePointerUp);
    canvas.addEventListener('pointerleave', handlePointerLeave);
    canvas.addEventListener('webglcontextlost', handleContextLost);
    canvas.addEventListener('webglcontextrestored', handleContextRestored);
    window.addEventListener('resize', updateViewportLayout);
    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => updateViewportLayout())
        : null;
    resizeObserver?.observe(container);

    // Animation loop with software WebGL pacing
    let frameId = 0;
    let disposed = false;
    let lastTime = performance.now();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (gl && typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) {
            if (sync) gl.deleteSync(sync);
            return;
          }
          const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      } else {
        frameId = window.setTimeout(cb, 80);
      }
    }

    function tick() {
      if (disposed) return;

      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      const {
        lensMode: currentLens,
        assemblyActive: isAssembling,
        reducedMotion: isReduced,
        onAssemblyComplete: notifyAssemblyDone,
      } = propsRef.current;

      uniforms.uTime.value += dt;
      uniforms.uLensMode.value = SIGNAL_LENSES[currentLens].shaderMode;
      uniforms.uReducedMotion.value = isReduced ? 1.0 : 0.0;

      // Smooth pointer hover intensity & magnetic tilt
      uniforms.uPointerActive.value = THREE.MathUtils.damp(
        uniforms.uPointerActive.value,
        pointerHoverTarget,
        8.5,
        dt
      );
      const hoverBlend = uniforms.uPointerActive.value;
      hoverTiltX = THREE.MathUtils.damp(hoverTiltX, hoverTiltTargetX, 6.0, dt);
      hoverTiltY = THREE.MathUtils.damp(hoverTiltY, hoverTiltTargetY, 6.0, dt);

      // Assembly progression
      if (isAssembling && !wasAssemblyDone) {
        assemblyTimer += dt;
        const progress = computeAssemblyProgress(
          assemblyTimer,
          assemblyDuration,
          isReduced
        );
        uniforms.uAssembly.value = progress;
        linesMaterial.opacity =
          (0.11 + hoverBlend * 0.14) * Math.max(0, (progress - 0.55) / 0.45);
        if (progress >= 1.0) {
          wasAssemblyDone = true;
          notifyAssemblyDone?.();
        }
      } else {
        uniforms.uAssembly.value = 1.0;
        linesMaterial.opacity = 0.11 + hoverBlend * 0.14;
      }

      // Pulse wave timer
      if (pulseAge >= 0) {
        pulseAge += dt;
        if (pulseAge > 2.2) {
          pulseAge = -1.0;
        }
        uniforms.uPulseAge.value = pulseAge;
      }

      // Gentle return toward idle self-rotation when released
      if (!isDragging) {
        targetYawOffset = THREE.MathUtils.damp(targetYawOffset, 0, 1.4, dt);
        targetPitchOffset = THREE.MathUtils.damp(targetPitchOffset, 0.08, 1.8, dt);
      }

      dragYawOffset = THREE.MathUtils.damp(dragYawOffset, targetYawOffset, 6.5, dt);
      dragPitchOffset = THREE.MathUtils.damp(dragPitchOffset, targetPitchOffset, 6.5, dt);

      if (!isReduced) {
        baseYaw += dt * (0.24 + hoverBlend * 0.12);
      }

      brainGroup.rotation.y = baseYaw + dragYawOffset + (isReduced ? 0 : hoverTiltY);
      brainGroup.rotation.x =
        dragPitchOffset +
        (isReduced ? 0 : hoverTiltX + Math.sin(uniforms.uTime.value * 0.55) * 0.045);
      brainGroup.rotation.z = isReduced
        ? 0
        : Math.cos(uniforms.uTime.value * 0.42) * 0.035;

      // Permanent orbital view framing centered prominently inside Zone 3
      const w = container?.clientWidth || window.innerWidth;
      const h = container?.clientHeight || window.innerHeight;
      const isCompact = w < 768;
      const isTablet = w >= 768 && w <= 1024;
      const targetCamZ = isCompact ? 7.2 : 6.7;
      const targetY = isCompact
        ? 1.28
        : isTablet
        ? w >= 1024
          ? 0.36
          : 0.62
        : h < 820
        ? 0.56
        : 0.64;
      const baseScale = isCompact
        ? 0.60
        : isTablet
        ? w >= 1024
          ? 0.84
          : 0.78
        : h < 820
        ? 0.88
        : 1.02;
      const targetScale = baseScale * (1.0 + (isReduced ? 0 : hoverBlend * 0.045));

      currentCamZ = THREE.MathUtils.damp(currentCamZ, targetCamZ, 5.0, dt);
      currentGroupY = THREE.MathUtils.damp(currentGroupY, targetY, 5.0, dt);
      currentGroupScale = THREE.MathUtils.damp(currentGroupScale, targetScale, 5.0, dt);

      camera.position.z = currentCamZ;
      brainGroup.position.y = currentGroupY;
      brainGroup.scale.setScalar(currentGroupScale);

      // Keep backdrop aura facing camera smoothly
      auraMesh.quaternion.copy(brainGroup.quaternion).invert();

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    if (isSoftwareGl) {
      // Draw first frame promptly then pace with afterDraw
      frameId = window.setTimeout(tick, 16);
    } else {
      frameId = requestAnimationFrame(tick);
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      canvas.removeEventListener('pointerdown', handlePointerDown);
      canvas.removeEventListener('pointermove', handlePointerMove);
      canvas.removeEventListener('pointerup', handlePointerUp);
      canvas.removeEventListener('pointerleave', handlePointerLeave);
      canvas.removeEventListener('webglcontextlost', handleContextLost);
      canvas.removeEventListener('webglcontextrestored', handleContextRestored);
      window.removeEventListener('resize', updateViewportLayout);
      resizeObserver?.disconnect();

      pointsGeometry.dispose();
      pointsMaterial.dispose();
      linesGeometry.dispose();
      linesMaterial.dispose();
      auraGeometry.dispose();
      auraMaterial.dispose();
      auraTexture.dispose();
      hitSphereGeo.dispose();
      hitSphereMat.dispose();
      renderer.dispose();

      if (canvas.parentElement === container) {
        container.removeChild(canvas);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      data-testid="brain-canvas-container"
      role="img"
      aria-label="Interactive 3D volumetric brain structure built from IEEE CIS blue light nodes. Drag to rotate or click to trigger a signal pulse."
      className="absolute inset-0 z-10 cursor-grab active:cursor-grabbing select-none"
    >
      {contextLost && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-64 h-64 rounded-full border border-dashed border-[#009FE3]/40 bg-[#EBF4FA]/80 flex items-center justify-center text-xs font-medium text-[#1E3A52]">
            3D Artifact Standby
          </div>
        </div>
      )}
    </div>
  );
};
