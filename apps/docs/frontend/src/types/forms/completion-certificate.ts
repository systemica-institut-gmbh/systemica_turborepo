export interface PracticalActivityData {
    cooperationPartnerPT?: string; // KooperationspartnerderPT
    scopePT?: string; // UmfangPT
    startDatePT?: Date | null; // StartdatumPT
    endDatePT?: Date | null; // EnddatumPT
}

// Row data interface for forms (using Dayjs for date handling)
export interface PracticalActivityRowData {
    cooperationPartnerPT?: string;
    scopePT?: string;
    startDatePT?: import("dayjs").Dayjs | null;
    endDatePT?: import("dayjs").Dayjs | null;
}

// Processed practical activity data for PDF generation (dates converted to strings)
export interface ProcessedPracticalActivityData {
    cooperationPartnerPT: string;
    scopePT: string;
    startDatePT: string | null;
    endDatePT: string | null;
}

import { PersonalInformation, CommonFormFields } from './common';

export interface CompletionCertificateFormData extends PersonalInformation, CommonFormFields {
    // Practical Activities
    practicalActivity?: PracticalActivityData[]; // PraktischeTaetigkeit
    practicalActivity2?: PracticalActivityData[]; // PraktischeTaetigkeit2

    // Theoretical Training
    theoreticalTrainingScope?: string; // UmfangTA

    // Practical Training
    treatmentUnitsScope?: string; // UmfangderBehandlungseinheiten
    supervisionUnitsScope?: string; // UmfangderSupervisionseinheiten
    individualSupervisionScope?: string; // UmfangderEinzelsupervisionen
    supervisors?: string; // Supervisorinnen

    // Self-Experience
    selfExperienceScope?: string; // UmfangSelbsterfahrung
    selfExperienceInstructors?: string; // Selbsterfahrungsleiterinnen

    // Free Peak
    freePeakScope?: string; // UmfangFreieSpitze

    // Checkboxes
    trainingCompleted?: boolean;
    gotCredit?: boolean;

    // Credit Fields (shown when gotCredit is true)
    practicalActivityCreditScope?: string; // UmfangPTPraktischeTaetigkeitCredit
    practicalActivityCredit2Scope?: string; // UmfangPTPraktischeTaetigkeitCredit2
    theoreticalTrainingCreditScope?: string; // UmfangTACredit
    treatmentUnitsCreditScope?: string; // UmfangderBehandlungseinheitenCredit
    supervisionUnitsCreditScope?: string; // UmfangderSupervisionseinheitenCredit
    individualSupervisionCreditScope?: string; // UmfangderEinzelsupervisionenCredit
    selfExperienceCreditScope?: string; // UmfangSelbsterfahrungCredit
    freePeakCreditScope?: string; // UmfangFreieSpitzeCredit
} 