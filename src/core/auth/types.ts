export interface AuthUser {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
  provider: 'google';
  emailVerified: boolean;
}

export type AuthErrorCode =
  | 'offline'
  | 'cancelled'
  | 'not_configured'
  | 'popup_blocked'
  | 'requires_recent_login'
  | 'desktop_disabled'
  | 'unknown';

export class AuthServiceError extends Error {
  readonly code: AuthErrorCode;

  constructor(code: AuthErrorCode, message: string) {
    super(message);
    this.name = 'AuthServiceError';
    this.code = code;
  }
}

export interface ProgressSnapshotSummary {
  xp: number;
  streakDays: number;
  completedLessonsCount: number;
  gems: number;
}

export type AccountMergeChoice = 'keep_local' | 'use_cloud' | 'merge';

export interface AuthService {
  isConfigured(): boolean;
  getCurrentUser(): AuthUser | null;
  signInWithGoogle(): Promise<AuthUser>;
  signOut(): Promise<void>;
  onAuthStateChanged(callback: (user: AuthUser | null) => void): () => void;
  deleteAccount(): Promise<void>;
}
