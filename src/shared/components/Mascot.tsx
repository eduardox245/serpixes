import { Byte, type ByteState } from './Byte';

export type MascotMood =
  | 'idle'
  | 'greeting'
  | 'thinking'
  | 'celebrating'
  | 'encouraging'
  | 'sleeping'
  | 'pointing'
  | 'magnifying'
  | 'happy'
  | ByteState;

interface MascotProps {
  mood?: MascotMood;
  size?: number;
  className?: string;
  /** Enables eye pupil tracking toward the pointer/finger (ideal for welcome & summary). */
  followCursor?: boolean;
  interactive?: boolean;
}

const LEGACY_TO_BYTE_STATE: Record<string, ByteState> = {
  idle: 'neutral',
  greeting: 'saludo',
  thinking: 'pensando',
  celebrating: 'acierto_grande',
  encouraging: 'animo',
  sleeping: 'dormido',
  pointing: 'senalando',
  magnifying: 'leyendo',
  happy: 'acierto',
};

export function Mascot({
  mood = 'idle',
  size = 64,
  className = '',
  followCursor = false,
  interactive = true,
}: MascotProps) {
  const mappedState: ByteState =
    LEGACY_TO_BYTE_STATE[mood] ?? (mood as ByteState);

  return (
    <Byte
      state={mappedState}
      size={size}
      className={className}
      followCursor={followCursor}
      interactive={interactive}
    />
  );
}
