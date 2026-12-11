const midiToFrequency = (note: number): number => 440 * 2 ** ((note - 69) / 12);

const CHORDS: readonly (readonly number[])[] = [
  [45, 57, 60, 64, 67],
  [41, 57, 60, 64, 69],
  [48, 55, 59, 64, 67],
  [43, 55, 59, 62, 66],
];

const BELL_NOTES: readonly number[] = [69, 72, 74, 76, 79, 81, 84];
const CHORD_SECONDS = 9;
const MASTER_LEVEL = 0.6;

type AudioContextConstructor = typeof AudioContext;

function resolveAudioContext(): AudioContextConstructor | null {
  const globalScope = window as typeof window & { webkitAudioContext?: AudioContextConstructor };
  return window.AudioContext ?? globalScope.webkitAudioContext ?? null;
}

export const isAmbientMusicSupported = (): boolean => resolveAudioContext() !== null;

/** Pad armónico lento con campanillas ocasionales, sintetizado: no requiere archivos de audio. */
export class AmbientMusic {
  private context: AudioContext | null = null;
  private master: GainNode | null = null;
  private echoInput: GainNode | null = null;
  private chordIndex = 0;
  private chordTimer: number | null = null;
  private bellTimer: number | null = null;
  private suspendTimer: number | null = null;

  async start(): Promise<void> {
    const Constructor = resolveAudioContext();
    if (!Constructor) throw new Error("Web Audio no disponible");

    if (!this.context) this.buildGraph(new Constructor());
    const context = this.context as AudioContext;
    const master = this.master as GainNode;

    if (this.suspendTimer !== null) window.clearTimeout(this.suspendTimer);
    await context.resume();

    master.gain.cancelScheduledValues(context.currentTime);
    master.gain.setTargetAtTime(MASTER_LEVEL, context.currentTime, 1.2);

    this.playChord();
    this.scheduleBell();
  }

  stop(): void {
    const context = this.context;
    if (!context || !this.master) return;

    this.clearTimers();
    this.master.gain.cancelScheduledValues(context.currentTime);
    this.master.gain.setTargetAtTime(0, context.currentTime, 0.5);
    this.suspendTimer = window.setTimeout(() => void context.suspend(), 2500);
  }

  dispose(): void {
    this.clearTimers();
    if (this.suspendTimer !== null) window.clearTimeout(this.suspendTimer);
    void this.context?.close();
    this.context = null;
  }

  private buildGraph(context: AudioContext): void {
    const master = context.createGain();
    master.gain.value = 0;
    master.connect(context.destination);

    const echoInput = context.createGain();
    const delay = context.createDelay(2);
    delay.delayTime.value = 0.62;
    const feedback = context.createGain();
    feedback.gain.value = 0.42;
    const tone = context.createBiquadFilter();
    tone.type = "lowpass";
    tone.frequency.value = 2400;

    echoInput.connect(delay);
    delay.connect(tone);
    tone.connect(feedback);
    feedback.connect(delay);
    tone.connect(master);

    this.context = context;
    this.master = master;
    this.echoInput = echoInput;
  }

  private clearTimers(): void {
    if (this.chordTimer !== null) window.clearTimeout(this.chordTimer);
    if (this.bellTimer !== null) window.clearTimeout(this.bellTimer);
    this.chordTimer = null;
    this.bellTimer = null;
  }

  private playChord(): void {
    const context = this.context;
    const master = this.master;
    if (!context || !master) return;

    const chord = CHORDS[this.chordIndex % CHORDS.length];
    this.chordIndex += 1;
    const now = context.currentTime;
    const duration = CHORD_SECONDS + 4;

    const filter = context.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 900;
    const envelope = context.createGain();
    const level = 0.11 / chord.length;
    envelope.gain.setValueAtTime(0.0001, now);
    envelope.gain.linearRampToValueAtTime(level, now + 3.5);
    envelope.gain.setValueAtTime(level, now + CHORD_SECONDS - 0.5);
    envelope.gain.linearRampToValueAtTime(0.0001, now + duration);
    filter.connect(envelope);
    envelope.connect(master);

    chord.forEach((note, noteIndex) => {
      [-6, 6].forEach((detune) => {
        const oscillator = context.createOscillator();
        oscillator.type = noteIndex === 0 ? "sine" : "triangle";
        oscillator.frequency.value = midiToFrequency(note);
        oscillator.detune.value = detune;
        oscillator.connect(filter);
        oscillator.start(now);
        oscillator.stop(now + duration + 0.2);
      });
    });

    this.chordTimer = window.setTimeout(() => this.playChord(), CHORD_SECONDS * 1000);
  }

  private scheduleBell(): void {
    const delayMs = 2800 + Math.random() * 4200;
    this.bellTimer = window.setTimeout(() => {
      this.playBell();
      this.scheduleBell();
    }, delayMs);
  }

  private playBell(): void {
    const context = this.context;
    const echoInput = this.echoInput;
    const master = this.master;
    if (!context || !echoInput || !master) return;

    const note = BELL_NOTES[Math.floor(Math.random() * BELL_NOTES.length)];
    const now = context.currentTime;
    const oscillator = context.createOscillator();
    oscillator.type = "sine";
    oscillator.frequency.value = midiToFrequency(note);
    const envelope = context.createGain();
    envelope.gain.setValueAtTime(0.0001, now);
    envelope.gain.exponentialRampToValueAtTime(0.05, now + 0.03);
    envelope.gain.exponentialRampToValueAtTime(0.0001, now + 4);

    oscillator.connect(envelope);
    envelope.connect(master);
    envelope.connect(echoInput);
    oscillator.start(now);
    oscillator.stop(now + 4.2);
  }
}
