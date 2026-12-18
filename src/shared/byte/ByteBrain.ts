import type {
  AttentionPoint,
  ByteBodyPose,
  ByteEvent,
  ByteFaceExpression,
  ByteIdleBehavior,
} from './types';

const IDLE_POOL: ByteIdleBehavior[] = [
  'look_around',
  'scratch_head',
  'yawn',
  'play_tail',
  'coil_settle',
  'hum_bob',
  'stretch',
  'watch_fly',
];

export interface BrainSnapshot {
  pose: ByteBodyPose;
  face: Exclude<ByteFaceExpression, 'auto'>;
  idleBehavior: ByteIdleBehavior;
  idleElapsed: number;
  poseElapsed: number;
  blinkAmount: number; // 0 = open, 1 = closed
  tongueOut: number; // 0..1
  flyTarget: AttentionPoint | null;
}

/**
 * ByteBrain — Priority event queue + varied organic idle behavior scheduler.
 * Ensures high-priority reactions interrupt minor ones smoothly and neutral
 * never looks like a stiff repeating loop.
 */
export class ByteBrain {
  private basePose: ByteBodyPose = 'neutral';
  private faceOverride: ByteFaceExpression = 'auto';
  private activeEvent: ByteEvent | null = null;
  private eventRemaining = 0;
  private queue: ByteEvent[] = [];

  private poseElapsed = 0;
  private idleBehavior: ByteIdleBehavior = 'breathe';
  private idleElapsed = 0;
  private nextIdleSwitch = 3.2;
  private lastIdleIndex = -1;

  private blinkTimer = 2.6;
  private blinkProgress = -1; // -1 = idle, 0..1 = blinking
  private pendingDoubleBlink = false;

  private tongueTimer = 0;
  private flyPhase = 0;

  setBasePose(pose: ByteBodyPose) {
    if (this.basePose !== pose) {
      this.basePose = pose;
      if (!this.activeEvent) {
        this.poseElapsed = 0;
      }
      if (pose === 'neutral') {
        this.idleBehavior = 'breathe';
        this.idleElapsed = 0;
        this.nextIdleSwitch = 2.6 + Math.random() * 2.4;
      }
    }
  }

  setFaceOverride(face: ByteFaceExpression) {
    this.faceOverride = face;
  }

  triggerIdleBehavior(behavior: ByteIdleBehavior) {
    this.basePose = 'neutral';
    this.activeEvent = null;
    this.idleBehavior = behavior;
    this.idleElapsed = 0;
    this.nextIdleSwitch = behavior === 'breathe' ? 3.5 : 3.2;
    this.flyPhase = 0;
  }

  enqueue(event: ByteEvent) {
    if (!this.activeEvent || event.priority > this.activeEvent.priority) {
      this.activeEvent = event;
      this.eventRemaining = (event.durationMs ?? 1400) / 1000;
      this.poseElapsed = 0;
      return;
    }
    this.queue.push(event);
    this.queue.sort((a, b) => b.priority - a.priority);
  }

  private resolveFace(pose: ByteBodyPose): Exclude<ByteFaceExpression, 'auto'> {
    if (this.faceOverride !== 'auto') return this.faceOverride;
    if (this.activeEvent?.face && this.activeEvent.face !== 'auto') {
      return this.activeEvent.face;
    }
    switch (pose) {
      case 'saludo':
        return 'open_smile';
      case 'pensando':
        return 'focused';
      case 'acierto':
        return 'laugh';
      case 'error':
        return this.poseElapsed > 0.95 ? 'smile' : 'grimace';
      case 'animo':
        return 'open_smile';
      case 'dormido':
        return 'sleep';
      case 'senalando':
        return 'smile';
      case 'neutral':
      default:
        if (this.idleBehavior === 'yawn') return 'yawn';
        if (this.idleBehavior === 'play_tail' || this.idleBehavior === 'hum_bob') {
          return 'open_smile';
        }
        if (this.idleBehavior === 'watch_fly') return 'o';
        return 'smile';
    }
  }

  step(dt: number): BrainSnapshot {
    this.poseElapsed += dt;

    // 1. Advance priority event queue
    if (this.activeEvent) {
      this.eventRemaining -= dt;
      if (this.eventRemaining <= 0) {
        this.activeEvent = this.queue.shift() ?? null;
        this.eventRemaining = this.activeEvent
          ? (this.activeEvent.durationMs ?? 1400) / 1000
          : 0;
        this.poseElapsed = 0;
      }
    }

    const activePose = this.activeEvent?.pose ?? this.basePose;

    // 2. Varied organic idle scheduler when neutral
    if (activePose === 'neutral') {
      this.idleElapsed += dt;
      if (this.idleBehavior === 'watch_fly') {
        this.flyPhase += dt;
      }
      if (this.idleElapsed >= this.nextIdleSwitch) {
        this.idleElapsed = 0;
        if (this.idleBehavior !== 'breathe') {
          // Return briefly to calm breathing between quirks
          this.idleBehavior = 'breathe';
          this.nextIdleSwitch = 2.4 + Math.random() * 2.2;
        } else {
          let nextIdx = Math.floor(Math.random() * IDLE_POOL.length);
          if (nextIdx === this.lastIdleIndex) {
            nextIdx = (nextIdx + 1) % IDLE_POOL.length;
          }
          this.lastIdleIndex = nextIdx;
          this.idleBehavior = IDLE_POOL[nextIdx];
          this.nextIdleSwitch = 2.6 + Math.random() * 1.6;
          this.flyPhase = 0;
        }
      }
    } else {
      this.idleBehavior = 'breathe';
      this.idleElapsed = 0;
    }

    // 3. Natural blink with occasional double-blink
    let blinkAmount = 0;
    if (activePose !== 'dormido') {
      if (this.blinkProgress >= 0) {
        this.blinkProgress += dt * 7.2; // ~140ms blink
        if (this.blinkProgress >= 1) {
          this.blinkProgress = -1;
          if (this.pendingDoubleBlink) {
            this.pendingDoubleBlink = false;
            this.blinkTimer = 0.14;
          } else {
            this.blinkTimer = 2.8 + Math.random() * 3.0;
          }
        } else {
          blinkAmount = Math.sin(this.blinkProgress * Math.PI);
        }
      } else {
        this.blinkTimer -= dt;
        if (this.blinkTimer <= 0) {
          this.blinkProgress = 0;
          this.pendingDoubleBlink = Math.random() < 0.22;
        }
      }
    } else {
      blinkAmount = 1;
    }

    // 4. Playful bifid tongue flicks
    this.tongueTimer += dt;
    let tongueOut = 0;
    const face = this.resolveFace(activePose);
    if (
      activePose === 'saludo' ||
      activePose === 'acierto' ||
      this.idleBehavior === 'play_tail' ||
      face === 'laugh'
    ) {
      const cycle = this.tongueTimer % 2.4;
      if (cycle > 0.45 && cycle < 0.95) {
        tongueOut = Math.sin(((cycle - 0.45) / 0.5) * Math.PI);
      }
    }

    // 5. Imaginary buzzing fly target for watch_fly idle
    const flyTarget: AttentionPoint | null =
      activePose === 'neutral' && this.idleBehavior === 'watch_fly'
        ? {
            x: Math.sin(this.flyPhase * 3.1) * 0.85,
            y: -0.35 + Math.cos(this.flyPhase * 5.2) * 0.35,
          }
        : null;

    return {
      pose: activePose,
      face,
      idleBehavior: this.idleBehavior,
      idleElapsed: this.idleElapsed,
      poseElapsed: this.poseElapsed,
      blinkAmount,
      tongueOut,
      flyTarget,
    };
  }
}
