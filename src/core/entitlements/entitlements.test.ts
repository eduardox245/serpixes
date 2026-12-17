import { describe, expect, it } from 'vitest';
import { entitlements } from './index';

describe('entitlements service', () => {
  it('exposes all-unlocked state for personal/beta phase with clear monetization hooks', () => {
    const state = entitlements.getState();
    expect(state.plan).toBe('vip');
    expect(state.unlimitedHearts).toBe(true);
    expect(state.premiumCourses).toBe(true);
    expect(state.noAds).toBe(true);
    expect(state.certificates).toBe(true);
    expect(entitlements.canAccessCourse('python', true)).toBe(true);
    expect(entitlements.shouldConsumeHeart(false)).toBe(false);
  });
});
