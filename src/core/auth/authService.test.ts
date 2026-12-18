import { beforeEach, describe, expect, it, vi } from 'vitest';
import { AuthServiceError, authService, mapAuthErrorToSpanish } from './index';
import { useAuthStore } from '@/core/store/useAuthStore';
import { useProgressStore } from '@/core/store/useProgressStore';

describe('AuthService & useAuthStore (Etapa 1)', () => {
  beforeEach(() => {
    useAuthStore.setState({
      user: null,
      status: 'unauthenticated',
      error: null,
      linkedUid: null,
      pendingMerge: null,
    });
    useProgressStore.setState({
      xp: 0,
      gems: 10,
      streakDays: 0,
      completedLessons: {},
    });
    vi.restoreAllMocks();
  });

  it('maps common Firebase and network errors into friendly Spanish messages', () => {
    expect(mapAuthErrorToSpanish({ code: 'auth/network-request-failed' }).code).toBe('offline');
    expect(mapAuthErrorToSpanish({ code: 'auth/popup-closed-by-user' }).code).toBe('cancelled');
    expect(mapAuthErrorToSpanish({ code: 'auth/popup-blocked' }).code).toBe('popup_blocked');
    expect(mapAuthErrorToSpanish({ code: 'auth/requires-recent-login' }).code).toBe(
      'requires_recent_login'
    );
    expect(mapAuthErrorToSpanish(new Error('Google Sign-In Developer Error code 10')).code).toBe(
      'not_configured'
    );
  });

  it('prompts to keep local progress when signing in for the first time with existing XP', async () => {
    useProgressStore.setState({ xp: 120, streakDays: 3, gems: 40 });
    vi.spyOn(authService, 'signInWithGoogle').mockResolvedValue({
      uid: 'uid-google-1',
      email: 'papa@ejemplo.com',
      displayName: 'Carlos',
      photoURL: null,
      provider: 'google',
      emailVerified: true,
    });

    const signedIn = await useAuthStore.getState().signInWithGoogle();
    expect(signedIn?.uid).toBe('uid-google-1');

    const state = useAuthStore.getState();
    expect(state.pendingMerge).not.toBeNull();
    expect(state.pendingMerge?.localSummary.xp).toBe(120);
    expect(state.pendingMerge?.cloudSummary).toBeNull();

    useAuthStore.getState().resolvePendingMerge('keep_local');
    expect(useAuthStore.getState().pendingMerge).toBeNull();
    expect(useAuthStore.getState().linkedUid).toBe('uid-google-1');
  });

  it('preserves local progress intact after signing out of Google', async () => {
    useProgressStore.setState({ xp: 250, streakDays: 5 });
    useAuthStore.setState({
      user: {
        uid: 'uid-google-2',
        email: 'ana@ejemplo.com',
        displayName: 'Ana',
        photoURL: null,
        provider: 'google',
        emailVerified: true,
      },
      status: 'authenticated',
    });
    vi.spyOn(authService, 'signOut').mockResolvedValue();

    await useAuthStore.getState().signOut();

    expect(useAuthStore.getState().user).toBeNull();
    expect(useAuthStore.getState().status).toBe('unauthenticated');
    expect(useProgressStore.getState().xp).toBe(250);
    expect(useProgressStore.getState().streakDays).toBe(5);
  });

  it('handles unconfigured Firebase gracefully without crashing offline mode', async () => {
    vi.spyOn(authService, 'signInWithGoogle').mockRejectedValue(
      new AuthServiceError('not_configured', 'Falta configurar Firebase.')
    );

    const res = await useAuthStore.getState().signInWithGoogle();
    expect(res).toBeNull();
    expect(useAuthStore.getState().error).toContain('Firebase');
  });
});
