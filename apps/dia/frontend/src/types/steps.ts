import type { ResourceStep } from './resource';
import type { BiographicalTimelineStep } from './biographical-timeline';
import type { SocialNetworkStep } from './social-network';
import type { SporlAnalysisStep } from './sporl-analysis';
import type { SystemAnalysisStep } from './system-analysis';
import type { UserData } from './index';

export interface StepDataPayload {
    stepData: {
        step1?: ResourceStep;
        step2?: SocialNetworkStep;
        step3?: BiographicalTimelineStep;
        step4?: SporlAnalysisStep;
        step5?: SystemAnalysisStep;
        step?: number;
        stepName?: string;
    };
    userData: UserData;
} 