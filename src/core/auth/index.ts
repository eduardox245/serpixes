export { firebaseAuthService as authService, mapAuthErrorToSpanish } from './firebaseAuthService';
export {
  getDesktopGoogleClientId,
  getFirebaseEnvConfig,
  isDesktopGoogleAuthEnabled,
  isFirebaseConfigured,
} from './firebaseConfig';
export {
  AuthServiceError,
  type AccountMergeChoice,
  type AuthErrorCode,
  type AuthService,
  type AuthUser,
  type ProgressSnapshotSummary,
} from './types';
