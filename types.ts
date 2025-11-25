export interface Fingering {
  back: boolean; // Thumb hole (Hole 5)
  hole1: boolean;
  hole2: boolean;
  hole3: boolean;
  hole4: boolean;
}

export interface Note {
  id: string; // Internal identifier
  hanja: string;
  hangul: string;
  pitchHz: number; // Approximate frequency for Web Audio
  fingering: Fingering;
  description: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export type ViewMode = 'learn' | 'quiz' | 'tutor';