import type { ResourceStep } from './resource';
import type { BiographicalStep } from './biographischeLebenslinie';
import type { SocialNetworkStep } from './sozialeNetzwerk';
import type { SporlAnalysisStep } from './sporlAnalyse';
import type { SystemAnalysisStep } from './systemAnalyse';
import type { UserData } from './index';

export interface StepDataPayload {
    stepData: {
        step1?: ResourceStep;
        step2?: SocialNetworkStep;
        step3?: BiographicalStep;
        step4?: SporlAnalysisStep;
        step5?: SystemAnalysisStep;
        step?: number;
        stepName?: string;
    };
    userData: UserData;
} 