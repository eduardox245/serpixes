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

/** Smooth variable-thickness profile along the 16-segment snake body */
function getSegmentRadius(index: number): number {
  const t = index / (NUM_SEGMENTS - 1);
  if (t < 0.14) return 21 + t * 28; // neck widening into torso
  if (t < 0.58) return 25 - (t - 0.14) * 9; // plump rounded torso
  return Math.max(4.5, 21 * Math.pow(1 - (t - 0.58) / 0.44, 1.15)); // smooth tapered tail
}

export interface ByteRigCanvasProps {
  bodyPose: ByteBodyPose;
  faceExpression: ByteFaceExpression;
  accessories: ByteAccessory[];
  attentionTarget: AttentionPoint | null;
  timeScale: number;
  paused: boolean;
  stepFrameToken: number;
  idleTrigger?: { behavior: ByteIdleBehavior; nonce: number } | null;
  reducedMotion: boolean;
  size: number;
  onFps?: (fps: number) => void;
  onIdleChange?: (behavior: ByteIdleBehavior) => void;
  onTap?: () => void;
}

export function ByteRigCanvas({
  bodyPose,
  faceExpression,
  accessories,
  attentionTarget,
  timeScale,
  paused,
  stepFrameToken,
  idleTrigger,
  reducedMotion,
  size,
  onFps,
  onIdleChange,
  onTap,
}: ByteRigCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const brainRef = useRef<ByteBrain | null>(null);
  if (!brainRef.current) {
    brainRef.current = new ByteBrain();
  }

  // Latest props in refs so the single rAF loop never restarts unnecessarily
  const propsRef = useRef({
    bodyPose,
    faceExpression,
    accessories,
    attentionTarget,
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
    timeScale,
    paused,
    reducedMotion,
    size,
    onFps,
    onIdleChange,
  };

  // Sync pose & face into ByteBrain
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

  // Physics rig state stored in ref for 60 fps zero-GC updates
  const rigRef = useRef<{
    segments: Vec2[];
    scarf: Vec2[];
    headX: SpringScalar;
    headY: SpringScalar;
    headRot: SpringScalar;
    squashY: SpringScalar;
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

  // Trigger one manual frame advance when paused & stepFrameToken changes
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

      // Compute pose targets (with anticipation, arcs, squash & stretch)
      let targetHeadX = 110;
      let targetHeadY = 82;
      let targetHeadRot = 0;
      let targetSquashY = 1 + Math.sin(t * 2.4) * 0.025;
      let targetGazeX = p.attentionTarget ? p.attentionTarget.x : 0;
      let targetGazeY = p.attentionTarget ? p.attentionTarget.y : 0;
      let targetPupilScale = 1;
      let targetBrowL = 0;
      let targetBrowR = 0;
      let targetBrowLift = 0;
      let targetBlush = 0.42;

      switch (snap.pose) {
        case 'saludo': {
          const wave = Math.sin(t * 6.2);
          targetHeadX = 110 + wave * 8;
          targetHeadY = 76 - Math.abs(wave) * 7;
          targetHeadRot = wave * 0.16;
          targetSquashY = 1.04 + Math.abs(wave) * 0.05;
          targetBrowLift = -3;
          targetBlush = 0.62;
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
        case 'acierto': {
          // Choreographed anticipation -> high jump -> squash settle
          const cycle = pe % 1.45;
          if (cycle < 0.22) {
            // Anticipation crouch
            targetHeadY = 96;
            targetSquashY = 0.84;
          } else if (cycle < 0.62) {
            // Spring launch with stretch
            const k = Math.sin(((cycle - 0.22) / 0.4) * Math.PI);
            targetHeadY = 82 - k * 28;
            targetHeadRot = Math.sin(cycle * 14) * 0.12;
            targetSquashY = 1 + k * 0.18;
          } else {
            // Happy settle nod
            targetHeadY = 80 + Math.sin((cycle - 0.62) * 8) * 3;
            targetSquashY = 1.0;
          }
          targetPupilScale = 1.15;
          targetBrowLift = -4;
          targetBlush = 0.7;
          break;
        }
        case 'error': {
          if (pe < 0.85) {
            // Brief recoil & worried brow
            const shake = Math.sin(pe * 28) * Math.exp(-pe * 3.5) * 9;
            targetHeadX = 110 + shake;
            targetHeadY = 96;
            targetHeadRot = -0.1;
            targetSquashY = 0.86;
            targetBrowL = -0.25;
            targetBrowR = 0.25;
            targetGazeY = 0.35;
            targetBlush = 0.2;
          } else {
            // Warm encouraging recovery
            targetHeadY = 84 + Math.sin(t * 2.5) * 2;
            targetHeadRot = 0.06;
            targetSquashY = 1.02;
            targetBrowLift = -1.5;
            targetBlush = 0.5;
          }
          break;
        }
        case 'animo': {
          // Leans warmly toward viewer
          targetHeadY = 78 + Math.sin(t * 3.4) * 4;
          targetHeadRot = Math.sin(t * 2.2) * 0.07;
          targetSquashY = 1.08 + Math.sin(t * 3.4) * 0.03;
          targetPupilScale = 1.18;
          targetBrowLift = -3;
          targetBlush = 0.68;
          break;
        }
        case 'dormido': {
          // Curled low, slow breathing
          targetHeadX = 104;
          targetHeadY = 122 + Math.sin(t * 1.15) * 3.5;
          targetHeadRot = -0.14;
          targetSquashY = 0.92 + Math.sin(t * 1.15) * 0.04;
          targetBlush = 0.3;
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
        case 'neutral':
        default: {
          // Varied organic idle behaviors!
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
            // Calm breathing + subtle cursor attention
            targetHeadX = 110 + targetGazeX * 7;
            targetHeadY = 82 + Math.sin(t * 2.2) * 2.5 + targetGazeY * 4;
            targetHeadRot = targetGazeX * 0.08;
          }
          break;
        }
      }

      // Step springs (high-response, organic overshoot)
      const stepDt = dt > 0 ? dt : 0.016;
      stepSpring(rig.headX, targetHeadX, 130, 12, stepDt);
      stepSpring(rig.headY, targetHeadY, 130, 12, stepDt);
      stepSpring(rig.headRot, targetHeadRot, 140, 12, stepDt);
      stepSpring(rig.squashY, targetSquashY, 180, 13, stepDt);
      // Crest spring lags behind head rotation + vertical acceleration for secondary follow-through
      const crestTarget = -rig.headRot.value * 0.75 - rig.headX.vel * 0.0022;
      stepSpring(rig.crestAngle, crestTarget, 110, 7.5, stepDt);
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

        // Desired organic coil / pose spine curve
        let desiredX: number;
        let desiredY: number;

        if (snap.pose === 'dormido') {
          const ang = frac * Math.PI * 1.9 + 0.3;
          desiredX = 110 + Math.cos(ang) * (40 - frac * 14);
          desiredY = 152 + Math.sin(ang) * 18;
        } else if (snap.pose === 'senalando' && i >= 10) {
          const tailT = (i - 9) / (NUM_SEGMENTS - 10);
          desiredX = 128 + tailT * 66;
          desiredY = 152 - tailT * 42 + Math.sin(t * 5 + i) * 2;
        } else if (snap.pose === 'saludo' && i >= 10) {
          const tailT = (i - 9) / (NUM_SEGMENTS - 10);
          desiredX = 136 + tailT * 42 + Math.sin(t * 8 - tailT * 2) * 10 * tailT;
          desiredY = 152 - tailT * 64;
        } else if (snap.pose === 'neutral' && snap.idleBehavior === 'scratch_head' && i >= 9) {
          const tailT = (i - 8) / (NUM_SEGMENTS - 9);
          desiredX = 148 - tailT * 20 + Math.sin(t * 14) * 4 * tailT;
          desiredY = 148 - tailT * 88;
        } else {
          // Natural graceful S-coil resting on ground with gentle tail sway
          const sway =
            snap.idleBehavior === 'play_tail'
              ? Math.sin(t * 8 - frac * 3) * 18 * frac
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

        // Spring pull toward pose curve + follow-the-leader constraint to parent segment
        const stiffness = 62 - frac * 22;
        const damping = 9.5;
        seg.vx = (seg.vx + (desiredX - seg.x) * stiffness * stepDt) * Math.exp(-damping * stepDt);
        seg.vy = (seg.vy + (desiredY - seg.y) * stiffness * stepDt) * Math.exp(-damping * stepDt);
        seg.x += seg.vx * stepDt;
        seg.y += seg.vy * stepDt;

        // Soft follow-the-leader distance constraint (keeps continuous smooth length)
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
        const flutter = Math.sin(t * 5.5 - i * 0.9) * (snap.pose === 'acierto' ? 18 : 6);
        node.vx = (node.vx + (flutter - rig.headX.vel * 0.12) * stepDt) * Math.exp(-7 * stepDt);
        node.vy = (node.vy + 140 * stepDt) * Math.exp(-7 * stepDt);
        node.x += node.vx * stepDt;
        node.y += node.vy * stepDt;

        const dx = node.x - prev.x;
        const dy = node.y - prev.y;
        const dist = Math.hypot(dx, dy) || 0.001;
        const linkLen = 8;
        node.x = prev.x + (dx / dist) * linkLen;
        node.y = prev.y + (dy / dist) * linkLen;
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

      // 1. Dynamic ground shadow (scales inversely with jump elevation)
      const elevation = Math.max(0, 84 - rig.headY.value);
      const shadowScale = Math.max(0.55, 1 - elevation * 0.011);
      ctx!.save();
      ctx!.fillStyle = 'rgba(18, 21, 42, 0.22)';
      ctx!.beginPath();
      ctx!.ellipse(110, 188, 62 * shadowScale, 11 * shadowScale, 0, 0, Math.PI * 2);
      ctx!.fill();
      ctx!.restore();

      // 2. Optional Cape accessory (rendered behind body)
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
      drawProceduralBody(ctx!, segs);

      // 4. Trailing Orange Scarf (chain + collar)
      drawScarf(ctx!, rig.headX.value, rig.headY.value, scarf);

      // 5. Layered Head + Crest + Face + Head Accessories (with squash-and-stretch!)
      const scaleY = rig.squashY.value;
      const scaleX = 1 / Math.sqrt(Math.max(0.75, scaleY));

      ctx!.save();
      ctx!.translate(rig.headX.value, rig.headY.value);
      ctx!.rotate(rig.headRot.value);
      ctx!.scale(scaleX, scaleY);

      // Violet { } crest with independent angular spring
      drawCrest(ctx!, rig.crestAngle.value);

      // Head base with soft volume gradient & uniform dark outline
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

      // Single clean top highlight
      ctx!.strokeStyle = 'rgba(255,255,255,0.42)';
      ctx!.lineWidth = 3.5;
      ctx!.lineCap = 'round';
      ctx!.beginPath();
      ctx!.moveTo(-22, -23);
      ctx!.quadraticCurveTo(0, -27, 22, -23);
      ctx!.stroke();

      // Cheek blush
      ctx!.fillStyle = `rgba(255, 122, 144, ${rig.blush.value.toFixed(2)})`;
      ctx!.beginPath();
      ctx!.ellipse(-31, 9, 7.5, 4.5, 0, 0, Math.PI * 2);
      ctx!.ellipse(31, 9, 7.5, 4.5, 0, 0, Math.PI * 2);
      ctx!.fill();

      // Expressive layered eyes (iris, dilating pupil, sparkles, upper/lower eyelids)
      drawEyes(
        ctx!,
        rig.gazeX.value,
        rig.gazeY.value,
        rig.pupilScale.value,
        snap.blinkAmount,
        snap.face
      );

      // Independent eyebrows
      drawEyebrows(ctx!, rig.browLeftTilt.value, rig.browRightTilt.value, rig.browLift.value);

      // Morphable mouth + playful bifid tongue
      drawMouth(ctx!, snap.face, snap.tongueOut);

      // Head accessories (glasses, headphones, hat)
      if (p.accessories.includes('glasses')) drawGlasses(ctx!);
      if (p.accessories.includes('headphones')) drawHeadphones(ctx!);
      if (p.accessories.includes('hat')) drawHat(ctx!);

      ctx!.restore();

      // 6. State Props (thought bubble, Zzz, sparkles, imaginary fly)
      drawStateProps(ctx!, snap, t, rig.headX.value, rig.headY.value);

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
          // Redraw current pose smoothly when paused (e.g., accessories/theme toggle)
          simulateAndDraw(0);
        }
      } else {
        simulateAndDraw(rawDt);
      }

      // Rolling FPS counter
      fpsFrames += 1;
      if (now - fpsWindowStart >= 350) {
        const fps = Math.round((fpsFrames * 1000) / (now - fpsWindowStart));
        p.onFps?.(Math.min(60, fps));
        fpsFrames = 0;
        fpsWindowStart = now;
      }
    };

    // Draw initial frame synchronously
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
      onClick={onTap}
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

function drawProceduralBody(ctx: CanvasRenderingContext2D, segs: Vec2[]) {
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
    const r = getSegmentRadius(i);

    leftPts.push({ x: segs[i].x + nx * r, y: segs[i].y + ny * r });
    rightPts.push({ x: segs[i].x - nx * r, y: segs[i].y - ny * r });

    // Cream belly along inner/lower side of the curve
    if (i >= 2 && i <= segs.length - 4) {
      const br = r * 0.52;
      bellyLeft.push({ x: segs[i].x + nx * (br * 0.35), y: segs[i].y + ny * (br * 0.35) + 4 });
      bellyRight.push({ x: segs[i].x - nx * br, y: segs[i].y - ny * br + 4 });
    }
  }

  // Build single smooth closed ribbon contour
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
  const tailR = getSegmentRadius(segs.length - 1);
  ctx.quadraticCurveTo(
    leftPts[leftPts.length - 1].x,
    leftPts[leftPts.length - 1].y,
    tail.x,
    tail.y + tailR * 0.2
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

  // Cream belly ribbon clipped inside body
  if (bellyLeft.length > 2) {
    ctx.save();
    ctx.clip();
    ctx.beginPath();
    ctx.moveTo(bellyLeft[0].x, bellyLeft[0].y);
    for (let i = 1; i < bellyLeft.length; i++) {
      ctx.lineTo(bellyLeft[i].x, bellyLeft[i].y);
    }
    for (let i = bellyRight.length - 1; i >= 0; i--) {
      ctx.lineTo(bellyRight[i].x, bellyRight[i].y);
    }
    ctx.closePath();
    ctx.fillStyle = '#FFF3D6';
    ctx.fill();

    // Subtle ventral stripes on cream belly
    ctx.strokeStyle = '#E5CFA0';
    ctx.lineWidth = 2;
    for (let i = 1; i < bellyLeft.length - 1; i += 2) {
      ctx.beginPath();
      ctx.moveTo(bellyLeft[i].x, bellyLeft[i].y);
      ctx.lineTo(bellyRight[i].x, bellyRight[i].y);
      ctx.stroke();
    }

    // Subtle dorsal scale markings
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
  // Trailing scarf ribbon from physics chain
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

  // Collar around neck
  ctx.fillStyle = '#FF8A24';
  ctx.strokeStyle = '#8F4200';
  ctx.lineWidth = 3.5;
  roundRectPath(ctx, headX - 31, headY + 23, 62, 15, 7.5);
  ctx.fill();
  ctx.stroke();

  // Warm yellow stripe detail on scarf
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

  // Left `{`
  const drawLeft = () => {
    ctx.beginPath();
    ctx.moveTo(-10, 2);
    ctx.bezierCurveTo(-10, -8, -16, -11, -21, -11);
    ctx.bezierCurveTo(-16, -11, -10, -14, -10, -22);
    ctx.stroke();
  };
  // Right `}`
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

  // Center spark dot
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
  face: Exclude<ByteFaceExpression, 'auto'>
) {
  const eyePositions = [-19, 19];
  const isHappyArc = face === 'laugh';
  const isClosed = face === 'sleep' || blinkAmount > 0.82;

  for (const ex of eyePositions) {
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

    if (isHappyArc) {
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

    // Sclera
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#146E4A';
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.arc(0, 0, 12.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Clip iris & pupil inside eye
    ctx.save();
    ctx.beginPath();
    ctx.arc(0, 0, 11.2, 0, Math.PI * 2);
    ctx.clip();

    const px = gazeX * 4.2;
    const py = gazeY * 3.6;

    // Iris
    ctx.fillStyle = '#23336B';
    ctx.beginPath();
    ctx.arc(px, py, 7.6 * pupilScale, 0, Math.PI * 2);
    ctx.fill();

    // Pupil
    ctx.fillStyle = '#12152A';
    ctx.beginPath();
    ctx.arc(px, py, 5.2 * pupilScale, 0, Math.PI * 2);
    ctx.fill();

    // Dual specular sparkles
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(px - 2.6, py - 2.8, 2.6, 0, Math.PI * 2);
    ctx.arc(px + 2.4, py + 2.4, 1.1, 0, Math.PI * 2);
    ctx.fill();

    // Upper eyelid during blink or yawn squint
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

    // Lower eyelid smile push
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
    // Cute inner tongue highlight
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
    // Warm friendly smile
    ctx.beginPath();
    ctx.moveTo(-11, -1);
    ctx.quadraticCurveTo(0, 8.5, 11, -1);
    ctx.stroke();
  }

  // Playful bifid tongue flicking out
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

function drawGlasses(ctx: CanvasRenderingContext2D) {
  ctx.save();
  ctx.strokeStyle = '#18214A';
  ctx.fillStyle = 'rgba(61, 139, 255, 0.22)';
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
  // Cap crown
  ctx.beginPath();
  ctx.arc(0, 2, 27, Math.PI, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // Brim
  ctx.fillStyle = '#FF8A24';
  roundRectPath(ctx, -34, -2, 68, 9, 4.5);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawStateProps(
  ctx: CanvasRenderingContext2D,
  snap: BrainSnapshot,
  t: number,
  headX: number,
  headY: number
) {
  ctx.save();
  if (snap.pose === 'pensando') {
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
  } else if (snap.pose === 'dormido') {
    const floatY = Math.sin(t * 2) * 5;
    ctx.fillStyle = '#7C63FF';
    ctx.font = '800 18px sans-serif';
    ctx.fillText('z', headX + 44, headY - 24 + floatY);
    ctx.font = '800 24px sans-serif';
    ctx.fillText('Z', headX + 58, headY - 40 - floatY * 0.6);
  } else if (snap.pose === 'acierto') {
    const colors = ['#FF8A24', '#7C63FF', '#3D8BFF', '#FFC93C', '#34D399'];
    for (let i = 0; i < 5; i++) {
      const ang = (i / 5) * Math.PI * 2 + t * 2.2;
      const dist = 54 + Math.sin(t * 5 + i) * 8;
      ctx.fillStyle = colors[i];
      ctx.beginPath();
      ctx.arc(headX + Math.cos(ang) * dist, headY - 8 + Math.sin(ang) * dist * 0.6, 4.2, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (snap.pose === 'neutral' && snap.idleBehavior === 'watch_fly' && snap.flyTarget) {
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
  ctx.restore();
}
