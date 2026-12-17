export type SubscriptionPlan = 'free' | 'vip';

export type EntitlementFeature =
  | 'unlimited_hearts'
  | 'premium_courses'
  | 'no_ads'
  | 'certificates';

export interface EntitlementState {
  plan: SubscriptionPlan;
  unlimitedHearts: boolean;
  premiumCourses: boolean;
  noAds: boolean;
  certificates: boolean;
}

export interface EntitlementsService {
  getState(): EntitlementState;
  hasFeature(feature: EntitlementFeature): boolean;
  canAccessCourse(courseId: string, isPremiumCourse?: boolean): boolean;
  shouldConsumeHeart(isPracticeMode: boolean): boolean;
}

/**
 * Current implementation: all features unlocked for personal use and beta testing.
 * Swap this provider for RevenueCat / Google Play Billing when monetization is enabled.
 */
class AllUnlockedEntitlementsService implements EntitlementsService {
  getState(): EntitlementState {
    return {
      plan: 'vip',
      unlimitedHearts: true,
      premiumCourses: true,
      noAds: true,
      certificates: true,
    };
  }

  hasFeature(_feature: EntitlementFeature): boolean {
    return true;
  }

  canAccessCourse(_courseId: string, _isPremiumCourse = false): boolean {
    return true;
  }

  shouldConsumeHeart(_isPracticeMode: boolean): boolean {
    return false;
  }
}

export const entitlements: EntitlementsService = new AllUnlockedEntitlementsService();
