import { useEffect, useRef } from 'react';
import { ByteBrain, type BrainSnapshot } from './ByteBrain';
import type {
  AttentionPoint,
  ByteAccessory,
  ByteBodyPose,
  ByteFaceExpression,
  ByteIdleBehavior,
} from './types';

const LOGICAL_SIZE = 220;
const NUM_SEGMENTS = 16;
const SCARF_NODES = 5;

interface Vec2 {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

interface SpringScalar {
  value: number;
  vel: number;
}

function stepSpring(s: SpringScalar, target: number, stiffness: number, damping: number, dt: number) {
  const force = (target - s.value) * stiffness;
  s.vel = (s.vel + force * dt) * Math.exp(-damping * dt);
  s.value += s.vel * dt;
}

function getSegmentRadius(index: number, bloat = 1): number {
  const t = index / (NUM_SEGMENTS - 1);
  let base: number;
  if (t < 0.14) base = 21 + t * 28;
  else if (t < 0.58) base = 25 - (t - 0.14) * 9;
  else base = Math.max(4.5, 21 * Math.pow(1 - (t - 0.58) / 0.44, 1.15));
  return base * bloat;
}

export interface ByteRigCanvasProps {
  bodyPose: ByteBodyPose;
  faceExpression: ByteFaceExpression;
  accessories: ByteAccessory[];
  attentionTarget: AttentionPoint | null;
  dragOffset?: { x: number; y: number } | null;
  isDarkTheme?: boolean;
  timeScale: number;
  paused: boolean;
  stepFrameToken: number;
  idleTrigger?: { behavior: ByteIdleBehavior; nonce: number } | null;
  reducedMotion: boolean;
  size: number;
  onFps?: (fps: number) => void;
  onIdleChange?: (behavior: ByteIdleBehavior) => void;
}

export function ByteRigCanvas({
  bodyPose,
  faceExpression,
  accessories,
  attentionTarget,
  dragOffset = null,
  isDarkTheme = false,
  timeScale,
  paused,
  stepFrameToken,
  idleTrigger,
  reducedMotion,
  size,
  onFps,
  onIdleChange,
}: ByteRigCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const brainRef = useRef<ByteBrain | null>(null);
  if (!brainRef.current) {
    brainRef.current = new ByteBrain();
  }

  const propsRef = useRef({
    bodyPose,
    faceExpression,
    accessories,
    attentionTarget,
    dragOffset,
    isDarkTheme,
    timeScale,
    paused,
    reducedMotion,
    size,
    onFps,
    onIdleChange,
  });
  propsRef.current = {
    bodyPose,
    faceExpression,
    accessories,
    attentionTarget,
    dragOffset,
    isDarkTheme,
    timeScale,
    paused,
    reducedMotion,
    size,
    onFps,
    onIdleChange,
  };

  useEffect(() => {
    brainRef.current?.setBasePose(bodyPose);
  }, [bodyPose]);

  useEffect(() => {
    brainRef.current?.setFaceOverride(faceExpression);
  }, [faceExpression]);

  useEffect(() => {
    if (idleTrigger) {
      brainRef.current?.triggerIdleBehavior(idleTrigger.behavior);
    }
  }, [idleTrigger]);

  const rigRef = useRef<{
    segments: Vec2[];
    scarf: Vec2[];
    headX: SpringScalar;
    headY: SpringScalar;
    headRot: SpringScalar;
    squashY: SpringScalar;
    bodyBloat: SpringScalar;
    crestAngle: SpringScalar;
    gazeX: SpringScalar;
    gazeY: SpringScalar;
    pupilScale: SpringScalar;
    browLeftTilt: SpringScalar;
    browRightTilt: SpringScalar;
    browLift: SpringScalar;
    blush: SpringScalar;
    time: number;
    lastIdleReported: ByteIdleBehavior;
    lastStepToken: number;
  } | null>(null);

  if (!rigRef.current) {
    const segments: Vec2[] = [];
    for (let i = 0; i < NUM_SEGMENTS; i++) {
      const t = i / (NUM_SEGMENTS - 1);
      segments.push({
        x: 110 + Math.sin(t * Math.PI * 1.4) * 34,
        y: 86 + t * 88,
        vx: 0,
        vy: 0,
      });
    }
    const scarf: Vec2[] = [];
    for (let i = 0; i < SCARF_NODES; i++) {
      scarf.push({ x: 126 + i * 7, y: 114 + i * 8, vx: 0, vy: 0 });
    }
    rigRef.current = {
      segments,
      scarf,
      headX: { value: 110, vel: 0 },
      headY: { value: 84, vel: 0 },
      headRot: { value: 0, vel: 0 },
      squashY: { value: 1, vel: 0 },
      bodyBloat: { value: 1, vel: 0 },
      crestAngle: { value: 0, vel: 0 },
      gazeX: { value: 0, vel: 0 },
      gazeY: { value: 0, vel: 0 },
      pupilScale: { value: 1, vel: 0 },
      browLeftTilt: { value: 0, vel: 0 },
      browRightTilt: { value: 0, vel: 0 },
      browLift: { value: 0, vel: 0 },
      blush: { value: 0.45, vel: 0 },
      time: 0,
      lastIdleReported: 'breathe',
      lastStepToken: stepFrameToken,
    };
  }

  const pendingManualStepRef = useRef(false);
  useEffect(() => {
    if (rigRef.current && stepFrameToken !== rigRef.current.lastStepToken) {
      rigRef.current.lastStepToken = stepFrameToken;
      pendingManualStepRef.current = true;
    }
  }, [stepFrameToken]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let ctx: CanvasRenderingContext2D | null = null;
    try {
      ctx = canvas.getContext('2d');
    } catch {
      return;
    }
    if (!ctx) return;

    let rafId = 0;
    let lastNow = performance.now();
    let fpsFrames = 0;
    let fpsWindowStart = lastNow;
    let isVisible = typeof document === 'undefined' ? true : document.visibilityState === 'visible';

    const onVisibilityChange = () => {
      isVisible = document.visibilityState === 'visible';
      lastNow = performance.now();
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    const simulateAndDraw = (rawDt: number) => {
      const p = propsRef.current;
      const rig = rigRef.current!;
      const brain = brainRef.current!;

      const dt = p.reducedMotion ? 0 : Math.min(0.05, rawDt) * Math.max(0.05, p.timeScale);
      rig.time += dt;

      const snap: BrainSnapshot = brain.step(dt);
      if (snap.idleBehavior !== rig.lastIdleReported) {
        rig.lastIdleReported = snap.idleBehavior;
        p.onIdleChange?.(snap.idleBehavior);
      }

      const t = rig.time;
      const pe = snap.poseElapsed;

      let targetHeadX = 110;
      let targetHeadY = 82;
      let targetHeadRot = 0;
      let targetSquashY = 1 + Math.sin(t * 2.4) * 0.025;
      let targetBloat = 1;
      let targetGazeX = p.attentionTarget ? p.attentionTarget.x : 0;
      let targetGazeY = p.attentionTarget ? p.attentionTarget.y : 0;
      let targetPupilScale = 1;
      let targetBrowL = 0;
      let targetBrowR = 0;
      let targetBrowLift = 0;
      let targetBlush = 0.42;

      switch (snap.pose) {
        case 'saludo': {
          const w = Math.sin(t * 6.2);
          targetHeadX = 110 + w * 9;
          targetHeadY = 76 - Math.abs(w) * 7;
          targetHeadRot = w * 0.16;
          targetSquashY = 1.04 + Math.abs(w) * 0.05;
          targetBrowLift = -3;
          targetBlush = 0.62;
          break;
        }
        case 'reencuentro': {
          const hop = Math.abs(Math.sin(t * 7.5));
          targetHeadX = 110 + Math.sin(t * 5) * 12;
          targetHeadY = 74 - hop * 20;
          targetHeadRot = Math.sin(t * 7.5) * 0.18;
          targetSquashY = 0.94 + hop * 0.2;
          targetPupilScale = 1.24;
          targetBrowLift = -4;
          targetBlush = 0.78;
          break;
        }
        case 'acierto': {
          const c = pe % 1.45;
          if (c < 0.18) {
            targetHeadY = 98;
            targetSquashY = 0.8;
          } else if (c < 0.62) {
            const k = Math.sin(((c - 0.18) / 0.44) * Math.PI);
            targetHeadY = 82 - k * 32;
            targetHeadRot = Math.sin(c * 14) * 0.16;
            targetSquashY = 1 + k * 0.24;
          } else {
            targetHeadY = 78 + Math.sin((c - 0.62) * 9) * 4;
          }
          targetPupilScale = 1.18;
          targetBrowLift = -4.5;
          targetBlush = 0.78;
          break;
        }
        case 'acierto_combo':
        case 'completa_unidad':
        case 'doble_toque': {
          // Anticipation crouch -> high spinning leap -> bounce settle
          const c = pe % 1.6;
          if (c < 0.22) {
            targetHeadY = 100;
            targetSquashY = 0.8;
          } else if (c < 0.82) {
            const k = Math.sin(((c - 0.22) / 0.6) * Math.PI);
            targetHeadY = 82 - k * 34;
            targetHeadRot = ((c - 0.22) / 0.6) * Math.PI * 2;
            targetSquashY = 1 + k * 0.22;
          } else {
            const settle = Math.sin((c - 0.82) * 14) * Math.exp(-(c - 0.82) * 4);
            targetHeadY = 84 + settle * 8;
            targetSquashY = 1 - settle * 0.1;
          }
          targetPupilScale = 1.2;
          targetBrowLift = -4;
          targetBlush = 0.75;
          break;
        }
        case 'acierto_perfecto':
        case 'aplaudir_cola':
        case 'meta_diaria': {
          const beat = Math.sin(t * 9);
          targetHeadX = 110 + beat * 11;
          targetHeadY = 76 - Math.abs(beat) * 10;
          targetHeadRot = beat * 0.18;
          targetSquashY = 0.96 + Math.abs(beat) * 0.12;
          targetBlush = 0.72;
          break;
        }
        case 'error':
        case 'racha_rota': {
          if (pe < 0.95) {
            const shake = Math.sin(pe * 32) * Math.exp(-pe * 3.2) * 12;
            targetHeadX = 110 + shake;
            targetHeadY = 100;
            targetHeadRot = -0.14;
            targetSquashY = 0.8;
            targetBrowL = 0.34;
            targetBrowR = -0.34;
            targetBrowLift = 2;
            targetGazeY = 0.28;
            targetBlush = 0.32;
          } else {
            targetHeadY = 82 + Math.sin(t * 2.8) * 3;
            targetHeadRot = 0.08;
            targetSquashY = 1.05;
            targetBrowLift = -2;
            targetBlush = 0.62;
          }
          break;
        }
        case 'error_repetido': {
          // Approaches warmly with soft encouraging nod
          targetHeadY = 78 + Math.sin(t * 3.2) * 4;
          targetHeadRot = Math.sin(t * 2.2) * 0.08;
          targetSquashY = 1.09;
          targetBloat = 1.08;
          targetPupilScale = 1.2;
          targetBrowLift = -2.5;
          targetBlush = 0.7;
          break;
        }
        case 'pensando': {
          targetHeadX = 104;
          targetHeadY = 84 + Math.sin(t * 1.8) * 2;
          targetHeadRot = -0.18 + Math.sin(t * 1.4) * 0.03;
          targetGazeX = 0.55;
          targetGazeY = -0.65;
          targetBrowL = 0.08;
          targetBrowR = -0.18;
          targetBrowLift = -2;
          break;
        }
        case 'idea': {
          const pop = Math.min(1, pe * 4);
          targetHeadY = 82 - Math.sin(pop * Math.PI * 0.5) * 16;
          targetSquashY = 1 + Math.sin(pop * Math.PI) * 0.18;
          targetPupilScale = 1.24;
          targetBrowLift = -5;
          targetBlush = 0.65;
          break;
        }
        case 'confusion': {
          targetHeadRot = 0.28 + Math.sin(t * 2.4) * 0.06;
          targetHeadX = 114;
          targetBrowL = -0.22;
          targetBrowR = 0.16;
          targetGazeX = -0.3;
          targetGazeY = -0.2;
          break;
        }
        case 'sorpresa': {
          targetHeadX = 102;
          targetHeadY = 72;
          targetHeadRot = -0.14;
          targetSquashY = 1.15;
          targetPupilScale = 1.32;
          targetBrowLift = -6;
          break;
        }
        case 'orgullo':
        case 'logro_nuevo': {
          targetHeadY = 70 + Math.sin(t * 2.6) * 2;
          targetHeadRot = -0.06;
          targetSquashY = 1.08;
          targetBloat = 1.1;
          targetBrowLift = -3;
          targetBlush = 0.6;
          break;
        }
        case 'risa': {
          targetHeadY = 82 + Math.sin(t * 18) * 5;
          targetHeadRot = Math.sin(t * 9) * 0.12;
          targetSquashY = 1 + Math.sin(t * 18) * 0.09;
          targetBlush = 0.8;
          break;
        }
        case 'tristeza_leve': {
          targetHeadY = 104 + Math.sin(t * 1.4) * 2;
          targetHeadRot = -0.1;
          targetSquashY = 0.9;
          targetGazeY = 0.5;
          targetBrowL = -0.24;
          targetBrowR = 0.24;
          targetBlush = 0.15;
          break;
        }
        case 'dormido':
        case 'inactivo_duerme': {
          targetHeadX = 104;
          targetHeadY = 122 + Math.sin(t * 1.15) * 3.5;
          targetHeadRot = -0.14;
          targetSquashY = 0.92 + Math.sin(t * 1.15) * 0.04;
          targetBlush = 0.3;
          break;
        }
        case 'bostezo': {
          const y = Math.sin(Math.min(1, (pe % 2.4) / 2.0) * Math.PI);
          targetHeadY = 82 - y * 8;
          targetSquashY = 1 + y * 0.14;
          targetHeadRot = -y * 0.12;
          break;
        }
        case 'senalando': {
          targetHeadX = 116;
          targetHeadY = 80 + Math.sin(t * 3) * 2;
          targetHeadRot = 0.1;
          targetGazeX = 0.85;
          targetGazeY = -0.1;
          targetBrowLift = -2;
          break;
        }
        case 'leyendo_lupa':
        case 'linterna_codigo': {
          targetHeadX = 112 + Math.sin(t * 2.1) * 6;
          targetHeadY = 84 + Math.cos(t * 2.1) * 3;
          targetHeadRot = 0.08;
          targetGazeX = 0.65;
          targetGazeY = 0.15;
          targetBrowL = 0.08;
          targetBrowR = -0.08;
          break;
        }
        case 'cartel_pista':
        case 'contar_cola': {
          targetHeadX = 96;
          targetHeadY = 82 + Math.sin(t * 3.2) * 3;
          targetHeadRot = 0.06;
          targetGazeX = 0.45;
          targetBrowLift = -2;
          break;
        }
        case 'escribir_aire': {
          targetHeadX = 104 + Math.cos(t * 4) * 5;
          targetHeadY = 80 + Math.sin(t * 4) * 4;
          targetGazeX = 0.6;
          targetGazeY = -0.2;
          break;
        }
        case 'inflarse':
        case 'mantener_presionado': {
          const puff = 1.24 + Math.sin(t * 6) * 0.06;
          targetBloat = puff;
          targetSquashY = 1.14;
          targetHeadY = 74;
          targetBlush = 0.8;
          break;
        }
        case 'encogerse': {
          targetBloat = 0.72;
          targetSquashY = 0.78;
          targetHeadY = 108;
          break;
        }
        case 'empujar_bloque': {
          const push = Math.sin(t * 4.5);
          targetHeadX = 92 + push * 14;
          targetHeadY = 92;
          targetHeadRot = 0.18;
          targetSquashY = 0.92;
          targetGazeX = 0.8;
          break;
        }
        case 'asomarse_pista':
        case 'recordatorio': {
          targetHeadX = 64 + Math.sin(t * 3.5) * 8;
          targetHeadY = 82;
          targetHeadRot = 0.2;
          targetGazeX = 0.8;
          targetBrowLift = -3;
          break;
        }
        case 'pierde_corazon': {
          const sh = Math.sin(pe * 34) * Math.exp(-pe * 2.6) * 11;
          targetHeadX = 110 + sh;
          targetHeadY = 94;
          targetSquashY = 0.88;
          targetBrowL = -0.28;
          targetBrowR = 0.28;
          break;
        }
        case 'gana_corazon':
        case 'gana_gemas':
        case 'abre_cofre': {
          targetHeadY = 76 - Math.abs(Math.sin(t * 5)) * 10;
          targetSquashY = 1.06;
          targetPupilScale = 1.2;
          targetBlush = 0.7;
          break;
        }
        case 'racha_aumenta':
        case 'sube_nivel': {
          targetHeadY = 72 - Math.abs(Math.sin(t * 5.2)) * 14;
          targetSquashY = 1.12;
          targetBloat = 1.08;
          targetBrowLift = -4;
          targetBlush = 0.75;
          break;
        }
        case 'racha_riesgo': {
          targetHeadX = 102;
          targetHeadY = 88 + Math.sin(t * 6) * 2;
          targetGazeX = 0.75;
          targetGazeY = -0.3;
          targetBrowL = -0.22;
          targetBrowR = 0.22;
          break;
        }
        case 'tocado': {
          // 6 playful variations!
          const v = snap.tapVariation;
          if (v === 0) {
            targetHeadY = 74 + Math.sin(t * 20) * 6;
            targetSquashY = 1.1;
          } else if (v === 1) {
            targetHeadRot = Math.sin(t * 14) * 0.26;
            targetHeadY = 78;
          } else if (v === 2) {
            targetHeadY = 66;
            targetSquashY = 1.18;
            targetPupilScale = 1.3;
          } else if (v === 3) {
            targetHeadX = 110 + Math.sin(t * 22) * 10;
            targetSquashY = 0.9;
          } else if (v === 4) {
            targetBloat = 1.18;
            targetHeadY = 76;
          } else {
            targetHeadRot = -0.22;
            targetHeadY = 80 - Math.abs(Math.sin(t * 10)) * 14;
          }
          targetBlush = 0.82;
          break;
        }
        case 'arrastrar': {
          const dx = p.dragOffset ? Math.max(-55, Math.min(55, p.dragOffset.x)) : Math.sin(t * 3) * 32;
          const dy = p.dragOffset ? Math.max(-42, Math.min(36, p.dragOffset.y)) : Math.cos(t * 2.5) * 16;
          targetHeadX = 110 + dx;
          targetHeadY = 82 + dy;
          targetHeadRot = dx * 0.005;
          targetSquashY = 1.12;
          targetGazeX = dx / 55;
          targetGazeY = dy / 42;
          break;
        }
        case 'cambio_tema': {
          targetHeadY = p.isDarkTheme ? 92 : 76;
          targetHeadRot = p.isDarkTheme ? -0.1 : 0.08;
          targetBrowLift = p.isDarkTheme ? 1 : -3;
          break;
        }
        case 'neutral':
        default: {
          const ie = snap.idleElapsed;
          if (snap.idleBehavior === 'look_around') {
            const look = Math.sin(ie * 2.3);
            targetGazeX = look * 0.85;
            targetGazeY = -0.15 + Math.cos(ie * 1.8) * 0.25;
            targetHeadRot = look * 0.1;
            targetHeadX = 110 + look * 5;
          } else if (snap.idleBehavior === 'scratch_head') {
            targetHeadRot = -0.16;
            targetHeadX = 104;
            targetHeadY = 84 + Math.sin(ie * 10) * 2;
          } else if (snap.idleBehavior === 'yawn') {
            const y = Math.sin(Math.min(1, ie / 2.2) * Math.PI);
            targetHeadY = 82 - y * 6;
            targetSquashY = 1 + y * 0.12;
            targetHeadRot = -y * 0.1;
          } else if (snap.idleBehavior === 'play_tail') {
            targetGazeX = 0.7;
            targetGazeY = 0.45;
            targetHeadRot = 0.12;
            targetHeadY = 86 + Math.sin(ie * 5) * 3;
          } else if (snap.idleBehavior === 'coil_settle') {
            targetHeadY = 92 + Math.sin(ie * 2) * 2;
            targetSquashY = 0.94;
          } else if (snap.idleBehavior === 'hum_bob') {
            targetHeadY = 80 + Math.sin(ie * 6.5) * 5;
            targetHeadRot = Math.sin(ie * 3.25) * 0.12;
          } else if (snap.idleBehavior === 'stretch') {
            const s = Math.sin(Math.min(1, ie / 2.0) * Math.PI);
            targetHeadY = 82 - s * 16;
            targetSquashY = 1 + s * 0.16;
          } else if (snap.idleBehavior === 'watch_fly' && snap.flyTarget) {
            targetGazeX = snap.flyTarget.x;
            targetGazeY = snap.flyTarget.y;
            targetHeadX = 110 + snap.flyTarget.x * 10;
            targetHeadY = 82 + snap.flyTarget.y * 8;
            targetHeadRot = snap.flyTarget.x * 0.14;
            targetPupilScale = 0.92;
          } else {
            targetHeadX = 110 + targetGazeX * 7;
            targetHeadY = 82 + Math.sin(t * 2.2) * 2.5 + targetGazeY * 4;
            targetHeadRot = targetGazeX * 0.08;
          }
          break;
        }
      }

      const stepDt = dt > 0 ? dt : 0.016;
      stepSpring(rig.headX, targetHeadX, 135, 12, stepDt);
      stepSpring(rig.headY, targetHeadY, 135, 12, stepDt);
      stepSpring(rig.headRot, targetHeadRot, 140, 12, stepDt);
      stepSpring(rig.squashY, targetSquashY, 180, 13, stepDt);
      stepSpring(rig.bodyBloat, targetBloat, 110, 11, stepDt);
      // Secondary overlap: crest lags both head rotation AND head velocity
      const crestTarget = -rig.headRot.value * 0.65 - rig.headX.vel * 0.0024 + rig.headY.vel * 0.0014;
      stepSpring(rig.crestAngle, crestTarget, 110, 7.2, stepDt);
      stepSpring(rig.gazeX, targetGazeX, 150, 14, stepDt);
      stepSpring(rig.gazeY, targetGazeY, 150, 14, stepDt);
      stepSpring(rig.pupilScale, targetPupilScale, 120, 12, stepDt);
      stepSpring(rig.browLeftTilt, targetBrowL, 140, 14, stepDt);
      stepSpring(rig.browRightTilt, targetBrowR, 140, 14, stepDt);
      stepSpring(rig.browLift, targetBrowLift, 140, 14, stepDt);
      stepSpring(rig.blush, targetBlush, 90, 10, stepDt);

      // Update 16-segment procedural follow-the-leader body chain
      const segs = rig.segments;
      segs[0].x = rig.headX.value;
      segs[0].y = rig.headY.value + 16;

      for (let i = 1; i < NUM_SEGMENTS; i++) {
        const frac = i / (NUM_SEGMENTS - 1);
        const prev = segs[i - 1];
        const seg = segs[i];
        let desiredX: number;
        let desiredY: number;

        if (snap.pose === 'dormido' || snap.pose === 'inactivo_duerme') {
          const ang = frac * Math.PI * 1.9 + 0.3;
          desiredX = 110 + Math.cos(ang) * (40 - frac * 14);
          desiredY = 152 + Math.sin(ang) * 18;
        } else if (snap.pose === 'senalando' && i >= 10) {
          const tailT = (i - 9) / (NUM_SEGMENTS - 10);
          desiredX = 128 + tailT * 66;
          desiredY = 152 - tailT * 42 + Math.sin(t * 5 + i) * 2;
        } else if ((snap.pose === 'saludo' || snap.pose === 'reencuentro' || snap.pose === 'aplaudir_cola') && i >= 10) {
          const tailT = (i - 9) / (NUM_SEGMENTS - 10);
          const speed = snap.pose === 'aplaudir_cola' ? 14 : 8;
          desiredX = 136 + tailT * 42 + Math.sin(t * speed - tailT * 2) * 12 * tailT;
          desiredY = 152 - tailT * 66;
        } else if (snap.pose === 'escribir_aire' && i >= 10) {
          const tailT = (i - 9) / (NUM_SEGMENTS - 10);
          desiredX = 138 + tailT * 36 + Math.cos(t * 6) * 14 * tailT;
          desiredY = 148 - tailT * 58 + Math.sin(t * 12) * 8 * tailT;
        } else if (snap.pose === 'neutral' && snap.idleBehavior === 'scratch_head' && i >= 9) {
          const tailT = (i - 8) / (NUM_SEGMENTS - 9);
          desiredX = 148 - tailT * 20 + Math.sin(t * 14) * 4 * tailT;
          desiredY = 148 - tailT * 88;
        } else {
          const sway =
            snap.idleBehavior === 'play_tail' || snap.pose === 'acierto_perfecto'
              ? Math.sin(t * 8.5 - frac * 3) * 18 * frac
              : Math.sin(t * 2.6 - frac * 2.5) * 6 * frac;
          if (frac < 0.35) {
            desiredX = rig.headX.value - Math.sin(frac * Math.PI * 1.6) * 22;
            desiredY = rig.headY.value + 16 + frac * 155;
          } else {
            const c = (frac - 0.35) / 0.65;
            desiredX = 110 + Math.sin(c * Math.PI * 1.45 - 0.8) * 52 + sway;
            desiredY = 142 + Math.cos(c * Math.PI * 1.1) * 16 + Math.min(20, c * 18) - Math.max(0, c - 0.72) * 48;
          }
        }

        const stiffness = 62 - frac * 22;
        const damping = 9.5;
        seg.vx = (seg.vx + (desiredX - seg.x) * stiffness * stepDt) * Math.exp(-damping * stepDt);
        seg.vy = (seg.vy + (desiredY - seg.y) * stiffness * stepDt) * Math.exp(-damping * stepDt);
        seg.x += seg.vx * stepDt;
        seg.y += seg.vy * stepDt;

        const dx = seg.x - prev.x;
        const dy = seg.y - prev.y;
        const dist = Math.hypot(dx, dy) || 0.001;
        const restLen = 10.5 - frac * 2.5;
        if (dist > restLen * 1.35 || dist < restLen * 0.65) {
          const pull = (dist - restLen) * 0.45;
          seg.x -= (dx / dist) * pull;
          seg.y -= (dy / dist) * pull;
        }
      }

      // Update 5-node trailing orange scarf physics chain
      const scarf = rig.scarf;
      scarf[0].x = rig.headX.value + 18;
      scarf[0].y = rig.headY.value + 29;
      for (let i = 1; i < SCARF_NODES; i++) {
        const prev = scarf[i - 1];
        const node = scarf[i];
        const wind =
          snap.pose === 'sube_nivel' || snap.pose === 'completa_unidad' || snap.pose === 'racha_aumenta'
            ? 24
            : 7;
        const flutter = Math.sin(t * 6.2 - i * 0.9) * wind;
        node.vx = (node.vx + (flutter - rig.headX.vel * 0.14) * stepDt) * Math.exp(-6.8 * stepDt);
        node.vy = (node.vy + (135 - rig.headY.vel * 0.1) * stepDt) * Math.exp(-6.8 * stepDt);
        node.x += node.vx * stepDt;
        node.y += node.vy * stepDt;

        const dx = node.x - prev.x;
        const dy = node.y - prev.y;
        const dist = Math.hypot(dx, dy) || 0.001;
        node.x = prev.x + (dx / dist) * 8;
        node.y = prev.y + (dy / dist) * 8;
      }

      // ===== RENDER CANVAS 2D =====
      const dpr = typeof window !== 'undefined' ? Math.min(2, window.devicePixelRatio || 1) : 1;
      const targetPx = Math.round(p.size * dpr);
      if (canvas.width !== targetPx || canvas.height !== targetPx) {
        canvas.width = targetPx;
        canvas.height = targetPx;
      }

      ctx!.save();
      ctx!.setTransform(dpr * (p.size / LOGICAL_SIZE), 0, 0, dpr * (p.size / LOGICAL_SIZE), 0, 0);
      ctx!.clearRect(0, 0, LOGICAL_SIZE, LOGICAL_SIZE);

      // 0. Back ambient effects (flames, level-up aura)
      drawBackAmbient(ctx!, snap, t);

      // 1. Dynamic ground shadow
      const elevation = Math.max(0, 84 - rig.headY.value);
      const shadowScale = Math.max(0.5, (1 - elevation * 0.011) * rig.bodyBloat.value);
      ctx!.save();
      ctx!.fillStyle = 'rgba(18, 21, 42, 0.22)';
      ctx!.beginPath();
      ctx!.ellipse(110, 188, 62 * shadowScale, 11 * shadowScale, 0, 0, Math.PI * 2);
      ctx!.fill();
      ctx!.restore();

      // 2. Optional Cape accessory behind body
      if (p.accessories.includes('cape')) {
        ctx!.save();
        ctx!.fillStyle = '#7C63FF';
        ctx!.strokeStyle = '#4632A8';
        ctx!.lineWidth = 3.5;
        ctx!.beginPath();
        ctx!.moveTo(rig.headX.value - 22, rig.headY.value + 24);
        ctx!.quadraticCurveTo(
          rig.headX.value - 66,
          rig.headY.value + 72,
          rig.headX.value - 54 + Math.sin(t * 4) * 5,
          168
        );
        ctx!.quadraticCurveTo(rig.headX.value, 178, rig.headX.value + 44, 162);
        ctx!.lineTo(rig.headX.value + 22, rig.headY.value + 24);
        ctx!.closePath();
        ctx!.fill();
        ctx!.stroke();
        ctx!.restore();
      }

      // 3. Smooth Single-Spline Variable-Thickness Procedural Body Ribbon
      drawProceduralBody(ctx!, segs, rig.bodyBloat.value);

      // 4. Trailing Orange Scarf
      drawScarf(ctx!, rig.headX.value, rig.headY.value, scarf);

      // 5. Layered Head + Crest + Face + Accessories (with squash-and-stretch)
      const scaleY = rig.squashY.value;
      const scaleX = (1 / Math.sqrt(Math.max(0.72, scaleY))) * (0.5 + 0.5 * rig.bodyBloat.value);

      ctx!.save();
      ctx!.translate(rig.headX.value, rig.headY.value);
      ctx!.rotate(rig.headRot.value);
      ctx!.scale(scaleX, scaleY);

      drawCrest(ctx!, rig.crestAngle.value);

      const headGrad = ctx!.createLinearGradient(0, -34, 0, 34);
      headGrad.addColorStop(0, '#4EE7A6');
      headGrad.addColorStop(0.55, '#3DDC97');
      headGrad.addColorStop(1, '#25B37A');

      ctx!.fillStyle = headGrad;
      ctx!.strokeStyle = '#146E4A';
      ctx!.lineWidth = 4;
      roundRectPath(ctx!, -46, -32, 92, 64, 31);
      ctx!.fill();
      ctx!.stroke();

      ctx!.strokeStyle = 'rgba(255,255,255,0.42)';
      ctx!.lineWidth = 3.5;
      ctx!.lineCap = 'round';
      ctx!.beginPath();
      ctx!.moveTo(-22, -23);
      ctx!.quadraticCurveTo(0, -27, 22, -23);
      ctx!.stroke();

      ctx!.fillStyle = `rgba(255, 122, 144, ${rig.blush.value.toFixed(2)})`;
      ctx!.beginPath();
      ctx!.ellipse(-31, 9, 7.5, 4.5, 0, 0, Math.PI * 2);
      ctx!.ellipse(31, 9, 7.5, 4.5, 0, 0, Math.PI * 2);
      ctx!.fill();

      drawEyes(
        ctx!,
        rig.gazeX.value,
        rig.gazeY.value,
        rig.pupilScale.value,
        snap.blinkAmount,
        snap.face,
        snap.pose,
        t
      );
      drawEyebrows(ctx!, rig.browLeftTilt.value, rig.browRightTilt.value, rig.browLift.value);
      const cheekyTongue =
        snap.pose === 'acierto' || (snap.pose === 'tocado' && (snap.tapVariation === 1 || snap.tapVariation === 5))
          ? Math.max(snap.tongueOut, 0.85)
          : snap.tongueOut;
      drawMouth(ctx!, snap.face, cheekyTongue);

      // Accessories + theme-change props (sunglasses in light / nightcap in dark)
      if (p.accessories.includes('glasses') || (snap.pose === 'cambio_tema' && !p.isDarkTheme)) {
        drawGlasses(ctx!, snap.pose === 'cambio_tema' && !p.isDarkTheme);
      }
      if (p.accessories.includes('headphones')) drawHeadphones(ctx!);
      if (p.accessories.includes('hat')) drawHat(ctx!);
      if (snap.pose === 'cambio_tema' && p.isDarkTheme) drawNightcap(ctx!);

      ctx!.restore();

      // 6. Front Semantic Props & Particles for all 45+ animations
      drawFrontProps(ctx!, snap, t, rig.headX.value, rig.headY.value);

      ctx!.restore();
    };

    const tick = (now: number) => {
      rafId = window.requestAnimationFrame(tick);
      if (!isVisible) return;

      const rawDt = (now - lastNow) / 1000;
      lastNow = now;

      const p = propsRef.current;
      if (p.paused) {
        if (pendingManualStepRef.current) {
          pendingManualStepRef.current = false;
          simulateAndDraw(1 / 60);
        } else {
          simulateAndDraw(0);
        }
      } else {
        simulateAndDraw(rawDt);
      }

      fpsFrames += 1;
      if (now - fpsWindowStart >= 350) {
        const fps = Math.round((fpsFrames * 1000) / (now - fpsWindowStart));
        p.onFps?.(Math.min(60, fps));
        fpsFrames = 0;
        fpsWindowStart = now;
      }
    };

    simulateAndDraw(0.016);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      width={size}
      height={size}
      style={{ width: size, height: size, display: 'block' }}
      className="select-none"
    />
  );
}

// =========================================================================
// Procedural Drawing Helpers
// =========================================================================

function roundRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawBackAmbient(ctx: CanvasRenderingContext2D, snap: BrainSnapshot, t: number) {
  if (snap.pose === 'racha_aumenta') {
    const pulse = 1 + Math.sin(t * 7) * 0.08;
    ctx.save();
    ctx.translate(110, 130);
    ctx.scale(pulse, pulse);
    ctx.fillStyle = 'rgba(255, 138, 36, 0.34)';
    ctx.beginPath();
    ctx.moveTo(-64, 42);
    ctx.quadraticCurveTo(-76, -10, -28, -56);
    ctx.quadraticCurveTo(0, -104, 28, -56);
    ctx.quadraticCurveTo(76, -10, 64, 42);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 201, 60, 0.45)';
    ctx.beginPath();
    ctx.moveTo(-42, 42);
    ctx.quadraticCurveTo(-48, 2, 0, -68);
    ctx.quadraticCurveTo(48, 2, 42, 42);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  } else if (snap.pose === 'sube_nivel' || snap.pose === 'completa_unidad') {
    const r = 74 + Math.sin(t * 5) * 8;
    ctx.save();
    ctx.fillStyle = 'rgba(255, 201, 60, 0.22)';
    ctx.beginPath();
    ctx.arc(110, 108, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

function drawProceduralBody(ctx: CanvasRenderingContext2D, segs: Vec2[], bloat: number) {
  const leftPts: { x: number; y: number }[] = [];
  const rightPts: { x: number; y: number }[] = [];
  const bellyLeft: { x: number; y: number }[] = [];
  const bellyRight: { x: number; y: number }[] = [];

  for (let i = 0; i < segs.length; i++) {
    const prev = segs[Math.max(0, i - 1)];
    const next = segs[Math.min(segs.length - 1, i + 1)];
    const tx = next.x - prev.x;
    const ty = next.y - prev.y;
    const len = Math.hypot(tx, ty) || 1;
    const nx = -ty / len;
    const ny = tx / len;
    const r = getSegmentRadius(i, bloat);

    leftPts.push({ x: segs[i].x + nx * r, y: segs[i].y + ny * r });
    rightPts.push({ x: segs[i].x - nx * r, y: segs[i].y - ny * r });

    if (i >= 2 && i <= segs.length - 4) {
      const br = r * 0.52;
      bellyLeft.push({ x: segs[i].x + nx * (br * 0.35), y: segs[i].y + ny * (br * 0.35) + 4 });
      bellyRight.push({ x: segs[i].x - nx * br, y: segs[i].y - ny * br + 4 });
    }
  }

  const bodyGrad = ctx.createLinearGradient(50, 90, 170, 185);
  bodyGrad.addColorStop(0, '#3DDC97');
  bodyGrad.addColorStop(0.6, '#2CC986');
  bodyGrad.addColorStop(1, '#25B37A');

  ctx.save();
  ctx.beginPath();
  ctx.moveTo(leftPts[0].x, leftPts[0].y);
  for (let i = 1; i < leftPts.length - 1; i++) {
    const mx = (leftPts[i].x + leftPts[i + 1].x) / 2;
    const my = (leftPts[i].y + leftPts[i + 1].y) / 2;
    ctx.quadraticCurveTo(leftPts[i].x, leftPts[i].y, mx, my);
  }
  const tail = segs[segs.length - 1];
  ctx.quadraticCurveTo(
    leftPts[leftPts.length - 1].x,
    leftPts[leftPts.length - 1].y,
    tail.x,
    tail.y + 1
  );
  for (let i = rightPts.length - 1; i > 0; i--) {
    const mx = (rightPts[i].x + rightPts[i - 1].x) / 2;
    const my = (rightPts[i].y + rightPts[i - 1].y) / 2;
    ctx.quadraticCurveTo(rightPts[i].x, rightPts[i].y, mx, my);
  }
  ctx.closePath();

  ctx.fillStyle = bodyGrad;
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#146E4A';
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  ctx.stroke();

  if (bellyLeft.length > 2) {
    ctx.save();
    ctx.clip();
    ctx.beginPath();
    ctx.moveTo(bellyLeft[0].x, bellyLeft[0].y);
    for (let i = 1; i < bellyLeft.length; i++) ctx.lineTo(bellyLeft[i].x, bellyLeft[i].y);
    for (let i = bellyRight.length - 1; i >= 0; i--) ctx.lineTo(bellyRight[i].x, bellyRight[i].y);
    ctx.closePath();
    ctx.fillStyle = '#FFF3D6';
    ctx.fill();

    ctx.strokeStyle = '#E5CFA0';
    ctx.lineWidth = 2;
    for (let i = 1; i < bellyLeft.length - 1; i += 2) {
      ctx.beginPath();
      ctx.moveTo(bellyLeft[i].x, bellyLeft[i].y);
      ctx.lineTo(bellyRight[i].x, bellyRight[i].y);
      ctx.stroke();
    }

    ctx.strokeStyle = 'rgba(20, 110, 74, 0.26)';
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    for (let i = 3; i < segs.length - 3; i += 2) {
      ctx.beginPath();
      ctx.arc(segs[i].x, segs[i].y - 5, 5, 0.2 * Math.PI, 0.8 * Math.PI);
      ctx.stroke();
    }
    ctx.restore();
  }
  ctx.restore();
}

function drawScarf(ctx: CanvasRenderingContext2D, headX: number, headY: number, scarf: Vec2[]) {
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(scarf[0].x, scarf[0].y);
  for (let i = 1; i < scarf.length - 1; i++) {
    const mx = (scarf[i].x + scarf[i + 1].x) / 2;
    const my = (scarf[i].y + scarf[i + 1].y) / 2;
    ctx.quadraticCurveTo(scarf[i].x, scarf[i].y, mx, my);
  }
  const end = scarf[scarf.length - 1];
  ctx.lineTo(end.x, end.y);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.strokeStyle = '#8F4200';
  ctx.lineWidth = 17;
  ctx.stroke();
  ctx.strokeStyle = '#E06D08';
  ctx.lineWidth = 11.5;
  ctx.stroke();

  ctx.fillStyle = '#FF8A24';
  ctx.strokeStyle = '#8F4200';
  ctx.lineWidth = 3.5;
  roundRectPath(ctx, headX - 31, headY + 23, 62, 15, 7.5);
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = 'rgba(255, 201, 60, 0.78)';
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.moveTo(headX - 20, headY + 30.5);
  ctx.lineTo(headX + 20, headY + 30.5);
  ctx.stroke();
  ctx.restore();
}

function drawCrest(ctx: CanvasRenderingContext2D, angle: number) {
  ctx.save();
  ctx.translate(0, -32);
  ctx.rotate(angle);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  const drawLeft = () => {
    ctx.beginPath();
    ctx.moveTo(-10, 2);
    ctx.bezierCurveTo(-10, -8, -16, -11, -21, -11);
    ctx.bezierCurveTo(-16, -11, -10, -14, -10, -22);
    ctx.stroke();
  };
  const drawRight = () => {
    ctx.beginPath();
    ctx.moveTo(10, 2);
    ctx.bezierCurveTo(10, -8, 16, -11, 21, -11);
    ctx.bezierCurveTo(16, -11, 10, -14, 10, -22);
    ctx.stroke();
  };

  ctx.strokeStyle = '#4632A8';
  ctx.lineWidth = 9.5;
  drawLeft();
  drawRight();

  ctx.strokeStyle = '#7C63FF';
  ctx.lineWidth = 5;
  drawLeft();
  drawRight();

  ctx.fillStyle = '#FF8A24';
  ctx.strokeStyle = '#8F4200';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.arc(0, -11, 4.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawEyes(
  ctx: CanvasRenderingContext2D,
  gazeX: number,
  gazeY: number,
  pupilScale: number,
  blinkAmount: number,
  face: Exclude<ByteFaceExpression, 'auto'>,
  pose: ByteBodyPose,
  t: number
) {
  const eyePositions = [-19, 19];
  const isHappyArc = face === 'laugh';
  const isClosed = face === 'sleep' || blinkAmount > 0.82;
  const isStarry =
    pose === 'acierto_combo' ||
    pose === 'completa_unidad' ||
    pose === 'sube_nivel' ||
    pose === 'acierto_perfecto' ||
    pose === 'doble_toque';
  const isTeary =
    pose === 'pierde_corazon' ||
    pose === 'tristeza_leve' ||
    pose === 'racha_rota';
  const isWinkingRight =
    pose === 'acierto' || (pose === 'tocado' && Math.floor(t * 2) % 2 === 0);

  for (let idx = 0; idx < eyePositions.length; idx++) {
    const ex = eyePositions[idx];
    ctx.save();
    ctx.translate(ex, -3);

    if (isClosed) {
      ctx.strokeStyle = '#12152A';
      ctx.lineWidth = 4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-10, 0);
      ctx.quadraticCurveTo(0, 6, 10, 0);
      ctx.stroke();
      ctx.restore();
      continue;
    }

    if (isHappyArc || (isWinkingRight && idx === 1)) {
      ctx.strokeStyle = '#12152A';
      ctx.lineWidth = 4.2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-10, 2);
      ctx.quadraticCurveTo(0, -8, 10, 2);
      ctx.stroke();
      ctx.restore();
      continue;
    }

    const eyeRadius = isTeary ? 13.5 : 12.5;
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#146E4A';
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.arc(0, 0, eyeRadius, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.save();
    ctx.beginPath();
    ctx.arc(0, 0, eyeRadius - 1.3, 0, Math.PI * 2);
    ctx.clip();

    const px = gazeX * 4.2;
    const py = gazeY * 3.6;
    const pScale = isTeary ? pupilScale * 1.15 : pupilScale;

    ctx.fillStyle = '#23336B';
    ctx.beginPath();
    ctx.arc(px, py, 7.6 * pScale, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#12152A';
    ctx.beginPath();
    ctx.arc(px, py, 5.2 * pScale, 0, Math.PI * 2);
    ctx.fill();

    if (isStarry) {
      // Sparkling 4-point star catchlight inside ecstatic eyes
      const pulse = 1 + Math.sin(t * 10 + idx) * 0.14;
      ctx.save();
      ctx.translate(px - 1.5, py - 1.5);
      ctx.scale(pulse, pulse);
      ctx.fillStyle = '#FFF9C4';
      ctx.beginPath();
      for (let s = 0; s < 8; s++) {
        const ang = (s * Math.PI) / 4;
        const rad = s % 2 === 0 ? 5.2 : 1.9;
        const sx = Math.cos(ang) * rad;
        const sy = Math.sin(ang) * rad;
        if (s === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    } else {
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(px - 2.6, py - 2.8, isTeary ? 3.2 : 2.6, 0, Math.PI * 2);
      ctx.arc(px + 2.4, py + 2.4, isTeary ? 1.5 : 1.1, 0, Math.PI * 2);
      ctx.fill();
    }

    if (isTeary) {
      // Shimmering glossy cyan tear pool at the bottom of the eyes
      const wave = Math.sin(t * 7 + idx) * 0.9;
      ctx.fillStyle = 'rgba(56, 189, 248, 0.72)';
      ctx.beginPath();
      ctx.ellipse(0, 10 + wave * 0.5, 13, 5.5, 0, Math.PI, Math.PI * 2);
      ctx.lineTo(13, 15);
      ctx.lineTo(-13, 15);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = 'rgba(224, 242, 254, 0.85)';
      ctx.beginPath();
      ctx.ellipse(-3, 9.5 + wave * 0.4, 4.5, 1.5, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    const upperCover = Math.max(blinkAmount, face === 'yawn' ? 0.52 : 0);
    if (upperCover > 0.04) {
      ctx.fillStyle = '#3DDC97';
      ctx.fillRect(-14, -14, 28, upperCover * 26);
      ctx.strokeStyle = '#146E4A';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(-13, -14 + upperCover * 26);
      ctx.lineTo(13, -14 + upperCover * 26);
      ctx.stroke();
    }

    if (face === 'open_smile' || face === 'yawn') {
      ctx.fillStyle = '#3DDC97';
      ctx.beginPath();
      ctx.ellipse(0, 13, 13, 5, 0, Math.PI, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
    ctx.restore();
  }
}

function drawEyebrows(
  ctx: CanvasRenderingContext2D,
  leftTilt: number,
  rightTilt: number,
  lift: number
) {
  const drawOne = (cx: number, tilt: number) => {
    ctx.save();
    ctx.translate(cx, -19 + lift);
    ctx.rotate(tilt);
    ctx.strokeStyle = '#146E4A';
    ctx.lineWidth = 3.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-8, 1);
    ctx.quadraticCurveTo(0, -3, 8, 1);
    ctx.stroke();
    ctx.restore();
  };
  drawOne(-19, leftTilt);
  drawOne(19, rightTilt);
}

function drawMouth(
  ctx: CanvasRenderingContext2D,
  face: Exclude<ByteFaceExpression, 'auto'>,
  tongueOut: number
) {
  ctx.save();
  ctx.translate(0, 14);
  ctx.strokeStyle = '#12152A';
  ctx.fillStyle = '#12152A';
  ctx.lineWidth = 3.6;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  if (face === 'laugh' || face === 'open_smile') {
    const depth = face === 'laugh' ? 12 : 9;
    ctx.beginPath();
    ctx.moveTo(-12, -1);
    ctx.quadraticCurveTo(0, depth, 12, -1);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FF6B8B';
    ctx.beginPath();
    ctx.ellipse(0, depth * 0.45, 5.5, 2.8, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (face === 'o') {
    ctx.beginPath();
    ctx.arc(0, 2, 5.2, 0, Math.PI * 2);
    ctx.fill();
  } else if (face === 'yawn') {
    ctx.beginPath();
    ctx.ellipse(0, 3, 7, 9.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FF6B8B';
    ctx.beginPath();
    ctx.ellipse(0, 8, 4.5, 3, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (face === 'sad') {
    ctx.beginPath();
    ctx.moveTo(-9, 5);
    ctx.quadraticCurveTo(0, -3, 9, 5);
    ctx.stroke();
  } else if (face === 'grimace') {
    ctx.beginPath();
    ctx.moveTo(-10, 2);
    ctx.bezierCurveTo(-4, -2, 4, 6, 10, 1);
    ctx.stroke();
  } else if (face === 'focused') {
    ctx.beginPath();
    ctx.moveTo(-7, 2);
    ctx.quadraticCurveTo(0, 0, 8, 2);
    ctx.stroke();
  } else if (face === 'sleep') {
    ctx.beginPath();
    ctx.ellipse(0, 2, 4, 3, 0, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.beginPath();
    ctx.moveTo(-11, -1);
    ctx.quadraticCurveTo(0, 8.5, 11, -1);
    ctx.stroke();
  }

  if (tongueOut > 0.08 && face !== 'sleep' && face !== 'sad') {
    const len = 10 * tongueOut;
    ctx.strokeStyle = '#FF5A7E';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(0, 3);
    ctx.lineTo(0, 3 + len);
    ctx.moveTo(0, 3 + len);
    ctx.lineTo(-3.2, 5 + len);
    ctx.moveTo(0, 3 + len);
    ctx.lineTo(3.2, 5 + len);
    ctx.stroke();
  }
  ctx.restore();
}

function drawGlasses(ctx: CanvasRenderingContext2D, darkLenses = false) {
  ctx.save();
  ctx.strokeStyle = '#18214A';
  ctx.fillStyle = darkLenses ? 'rgba(18, 21, 42, 0.85)' : 'rgba(61, 139, 255, 0.22)';
  ctx.lineWidth = 3.2;
  roundRectPath(ctx, -35, -14, 30, 22, 8);
  ctx.fill();
  ctx.stroke();
  roundRectPath(ctx, 5, -14, 30, 22, 8);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-5, -4);
  ctx.lineTo(5, -4);
  ctx.stroke();
  ctx.restore();
}

function drawHeadphones(ctx: CanvasRenderingContext2D) {
  ctx.save();
  ctx.strokeStyle = '#3D8BFF';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(0, -4, 47, Math.PI * 1.08, Math.PI * 1.92);
  ctx.stroke();

  ctx.fillStyle = '#FF8A24';
  ctx.strokeStyle = '#8F4200';
  ctx.lineWidth = 3;
  roundRectPath(ctx, -53, -12, 13, 24, 6);
  ctx.fill();
  ctx.stroke();
  roundRectPath(ctx, 40, -12, 13, 24, 6);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawHat(ctx: CanvasRenderingContext2D) {
  ctx.save();
  ctx.translate(0, -33);
  ctx.fillStyle = '#6A4FE8';
  ctx.strokeStyle = '#2D1D7A';
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.arc(0, 2, 27, Math.PI, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#FF8A24';
  roundRectPath(ctx, -34, -2, 68, 9, 4.5);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawNightcap(ctx: CanvasRenderingContext2D) {
  ctx.save();
  ctx.translate(0, -31);
  ctx.fillStyle = '#7C63FF';
  ctx.strokeStyle = '#2D1D7A';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-28, 2);
  ctx.quadraticCurveTo(0, -34, 34, -14);
  ctx.lineTo(24, 4);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#FFC93C';
  ctx.beginPath();
  ctx.arc(36, -14, 6.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawFrontProps(
  ctx: CanvasRenderingContext2D,
  snap: BrainSnapshot,
  t: number,
  headX: number,
  headY: number
) {
  ctx.save();
  switch (snap.pose) {
    case 'pensando': {
      ctx.fillStyle = '#7C63FF';
      ctx.beginPath();
      ctx.arc(headX + 46, headY - 30, 4.5, 0, Math.PI * 2);
      ctx.fill();
      roundRectPath(ctx, headX + 48, headY - 62, 42, 24, 12);
      ctx.fill();
      for (let i = 0; i < 3; i++) {
        const bob = Math.sin(t * 5 - i * 0.9) * 2.5;
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(headX + 60 + i * 9, headY - 50 + bob, 2.6, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }
    case 'idea': {
      const glow = 0.8 + Math.sin(t * 8) * 0.2;
      ctx.fillStyle = `rgba(255, 201, 60, ${0.35 * glow})`;
      ctx.beginPath();
      ctx.arc(headX + 54, headY - 42, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFC93C';
      ctx.strokeStyle = '#B85500';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(headX + 54, headY - 44, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#626C9C';
      ctx.fillRect(headX + 49, headY - 33, 10, 6);
      break;
    }
    case 'confusion': {
      ctx.fillStyle = '#7C63FF';
      ctx.font = '800 30px sans-serif';
      ctx.fillText('?', headX + 48, headY - 26 + Math.sin(t * 4) * 4);
      break;
    }
    case 'dormido':
    case 'inactivo_duerme': {
      const floatY = Math.sin(t * 2) * 5;
      ctx.fillStyle = '#7C63FF';
      ctx.font = '800 18px sans-serif';
      ctx.fillText('z', headX + 44, headY - 24 + floatY);
      ctx.font = '800 24px sans-serif';
      ctx.fillText('Z', headX + 58, headY - 40 - floatY * 0.6);
      break;
    }
    case 'leyendo_lupa': {
      ctx.strokeStyle = '#7C63FF';
      ctx.fillStyle = 'rgba(61, 139, 255, 0.22)';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(headX + 26, headY - 2, 18, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = '#4632A8';
      ctx.lineWidth = 6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(headX + 39, headY + 11);
      ctx.lineTo(headX + 54, headY + 26);
      ctx.stroke();
      break;
    }
    case 'linterna_codigo': {
      ctx.fillStyle = 'rgba(255, 201, 60, 0.34)';
      ctx.beginPath();
      ctx.moveTo(headX + 46, headY + 6);
      ctx.lineTo(headX + 104, headY - 24);
      ctx.lineTo(headX + 104, headY + 34);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#3D8BFF';
      ctx.strokeStyle = '#18214A';
      ctx.lineWidth = 2.5;
      roundRectPath(ctx, headX + 30, headY - 2, 22, 14, 5);
      ctx.fill();
      ctx.stroke();
      break;
    }
    case 'cartel_pista': {
      ctx.fillStyle = '#FFF2CC';
      ctx.strokeStyle = '#F2A600';
      ctx.lineWidth = 3;
      roundRectPath(ctx, headX + 46, headY - 30, 52, 34, 10);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#2A1B00';
      ctx.font = '800 11px sans-serif';
      ctx.fillText('PISTA', headX + 55, headY - 9);
      break;
    }
    case 'contar_cola': {
      const step = (Math.floor(t * 1.6) % 3) + 1;
      ctx.fillStyle = '#FF8A24';
      ctx.strokeStyle = '#8F4200';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(headX + 62, headY - 24, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#2A1500';
      ctx.font = '800 18px sans-serif';
      ctx.fillText(String(step), headX + 57, headY - 18);
      break;
    }
    case 'empujar_bloque': {
      const pushX = headX + 50 + Math.sin(t * 4.5) * 6;
      ctx.fillStyle = '#3D8BFF';
      ctx.strokeStyle = '#184CA8';
      ctx.lineWidth = 3;
      roundRectPath(ctx, pushX, 118, 36, 36, 8);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '800 14px monospace';
      ctx.fillText('{ }', pushX + 7, 141);
      break;
    }
    case 'pierde_corazon': {
      const spread = Math.min(20, snap.poseElapsed * 26);
      ctx.fillStyle = '#FF5A6E';
      ctx.beginPath();
      ctx.arc(headX + 52 - spread * 0.4, headY - 28 + spread * 0.4, 7, 0, Math.PI * 2);
      ctx.arc(headX + 64 + spread * 0.5, headY - 24 + spread * 0.6, 6, 0, Math.PI * 2);
      ctx.arc(headX + 58, headY - 16 + spread * 0.9, 4, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'gana_corazon': {
      const rise = (t * 28) % 24;
      ctx.fillStyle = '#FF5A6E';
      ctx.beginPath();
      ctx.arc(headX + 52, headY - 22 - rise, 7, 0, Math.PI * 2);
      ctx.arc(headX + 62, headY - 22 - rise, 7, 0, Math.PI * 2);
      ctx.moveTo(headX + 45.5, headY - 19 - rise);
      ctx.lineTo(headX + 57, headY - 7 - rise);
      ctx.lineTo(headX + 68.5, headY - 19 - rise);
      ctx.fill();
      break;
    }
    case 'racha_riesgo': {
      // Ticking clock
      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = '#E8434F';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.arc(headX + 58, headY - 26, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = '#18214A';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(headX + 58, headY - 26);
      ctx.lineTo(headX + 58 + Math.cos(t * 6) * 10, headY - 26 + Math.sin(t * 6) * 10);
      ctx.stroke();
      break;
    }
    case 'abre_cofre': {
      ctx.fillStyle = '#F2A600';
      ctx.strokeStyle = '#8F4200';
      ctx.lineWidth = 3;
      roundRectPath(ctx, 148, 140, 44, 30, 7);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FFC93C';
      for (let i = 0; i < 4; i++) {
        const y = 132 - ((t * 36 + i * 12) % 34);
        ctx.beginPath();
        ctx.arc(156 + i * 9, y, 3.5, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }
    case 'gana_gemas': {
      const colors = ['#FFC93C', '#3D8BFF', '#7C63FF'];
      for (let i = 0; i < 3; i++) {
        const y = 52 + Math.sin(t * 5 + i * 1.4) * 12;
        const x = 154 + i * 16;
        ctx.fillStyle = colors[i];
        ctx.beginPath();
        ctx.moveTo(x, y - 9);
        ctx.lineTo(x + 7, y);
        ctx.lineTo(x, y + 9);
        ctx.lineTo(x - 7, y);
        ctx.closePath();
        ctx.fill();
      }
      break;
    }
    case 'logro_nuevo':
    case 'meta_diaria': {
      ctx.fillStyle = '#FFC93C';
      ctx.strokeStyle = '#B85500';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(headX + 58, headY - 20, 15, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FFF3D6';
      ctx.beginPath();
      ctx.arc(headX + 58, headY - 20, 7, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'recordatorio': {
      const r = 10 + ((t * 32) % 24);
      ctx.strokeStyle = `rgba(61, 139, 255, ${(1 - (r - 10) / 24).toFixed(2)})`;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(166, 98, r, 0, Math.PI * 2);
      ctx.stroke();
      break;
    }
    case 'error': {
      // Comic steam puff during initial frustration recoil
      if (snap.poseElapsed < 0.95) {
        const rise = snap.poseElapsed * 24;
        const alpha = Math.max(0, 1 - snap.poseElapsed / 0.95);
        ctx.fillStyle = `rgba(180, 190, 210, ${(0.85 * alpha).toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(headX + 6, headY - 48 - rise, 7, 0, Math.PI * 2);
        ctx.arc(headX + 14, headY - 54 - rise, 9, 0, Math.PI * 2);
        ctx.arc(headX + 2, headY - 58 - rise, 6, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }
    case 'error_repetido':
    case 'reencuentro':
    case 'tocado': {
      // Playful floating hearts around Byte
      const heartOffsets = [
        { dx: -44, dy: -36, s: 0.9, ph: 0 },
        { dx: 46, dy: -42, s: 1.05, ph: 1.4 },
        { dx: 18, dy: -56, s: 0.72, ph: 2.6 },
      ];
      for (const h of heartOffsets) {
        const floatY = Math.sin(t * 4.2 + h.ph) * 6;
        ctx.save();
        ctx.translate(headX + h.dx, headY + h.dy + floatY);
        ctx.scale(h.s, h.s);
        ctx.fillStyle = '#FF5E62';
        ctx.beginPath();
        ctx.moveTo(0, 5);
        ctx.bezierCurveTo(-9, -2, -9, -10, -4, -10);
        ctx.bezierCurveTo(-1, -10, 0, -7, 0, -5);
        ctx.bezierCurveTo(0, -7, 1, -10, 4, -10);
        ctx.bezierCurveTo(9, -10, 9, -2, 0, 5);
        ctx.fill();
        ctx.restore();
      }
      break;
    }
    case 'saludo':
    case 'aplaudir_cola': {
      // Dancing musical notes floating beside Byte
      const noteColor = '#3D8BFF';
      for (let i = 0; i < 2; i++) {
        const bob = Math.sin(t * 5 + i * 2.1) * 5;
        const nx = headX + 46 + i * 18;
        const ny = headY - 34 - i * 14 + bob;
        ctx.fillStyle = noteColor;
        ctx.strokeStyle = noteColor;
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.ellipse(nx, ny, 4.5, 3.2, -0.35, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(nx + 3.5, ny);
        ctx.lineTo(nx + 3.5, ny - 14);
        ctx.lineTo(nx + 10, ny - 11);
        ctx.stroke();
      }
      break;
    }
    case 'acierto':
    case 'acierto_combo':
    case 'acierto_perfecto':
    case 'completa_unidad':
    case 'sube_nivel': {
      const colors = ['#FF8A24', '#7C63FF', '#3D8BFF', '#FFC93C', '#34D399'];
      const count = snap.pose === 'completa_unidad' || snap.pose === 'acierto_combo' ? 9 : 6;
      for (let i = 0; i < count; i++) {
        const ang = (i / count) * Math.PI * 2 + t * 2.6;
        const dist = 56 + Math.sin(t * 5.5 + i) * 10;
        const dx = headX + Math.cos(ang) * dist;
        const dy = headY - 8 + Math.sin(ang) * dist * 0.65;
        ctx.save();
        ctx.translate(dx, dy);
        ctx.rotate(t * 3 + i);
        ctx.fillStyle = colors[i % colors.length];
        // Crisp diamond confetti sparkles
        ctx.beginPath();
        ctx.moveTo(0, -5.5);
        ctx.lineTo(4.2, 0);
        ctx.lineTo(0, 5.5);
        ctx.lineTo(-4.2, 0);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
      break;
    }
    default: {
      if (snap.pose === 'neutral' && snap.idleBehavior === 'watch_fly' && snap.flyTarget) {
        const fx = 110 + snap.flyTarget.x * 78;
        const fy = 66 + snap.flyTarget.y * 42;
        ctx.fillStyle = '#18214A';
        ctx.beginPath();
        ctx.arc(fx, fy, 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.75)';
        ctx.beginPath();
        ctx.ellipse(fx - 3, fy - 3, 3.5, 2, -0.4, 0, Math.PI * 2);
        ctx.ellipse(fx + 3, fy - 3, 3.5, 2, 0.4, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }
  }
  ctx.restore();
}
