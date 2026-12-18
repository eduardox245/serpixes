import type { ProFeatureId } from '@/config/proConfig';
import {
  hasPro,
  isEntitlementProActive,
  useEntitlementStore,
} from '@/core/store/useEntitlementStore';

export type SubscriptionPlan = 'free' | 'pro';
export type EntitlementFeature = ProFeatureId;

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
  hasPro(feature: EntitlementFeature): boolean;
  canAccessCourse(courseId: string, isPremiumCourse?: boolean): boolean;
  shouldConsumeHeart(isPracticeMode: boolean): boolean;
}

class SerpixesEntitlementsService implements EntitlementsService {
  getState(): EntitlementState {
    const proActive = isEntitlementProActive(useEntitlementStore.getState());
    return {
      plan: proActive ? 'pro' : 'free',
      unlimitedHearts: hasPro('unlimited_hearts'),
      premiumCourses: hasPro('pro_courses'),
      noAds: true, // Serpixes never shows ads on any plan
      certificates: hasPro('certificates'),
    };
  }

  hasFeature(feature: EntitlementFeature): boolean {
    return hasPro(feature);
  }

  hasPro(feature: EntitlementFeature): boolean {
    return hasPro(feature);
  }

  canAccessCourse(_courseId: string, isPremiumCourse = false): boolean {
    if (!isPremiumCourse) return true;
    return hasPro('pro_courses');
  }

  shouldConsumeHeart(isPracticeMode: boolean): boolean {
    if (isPracticeMode) return false;
    return !hasPro('unlimited_hearts');
  }
}

export { hasPro, isEntitlementProActive, useEntitlementStore };
export const entitlements: EntitlementsService = new SerpixesEntitlementsService();
