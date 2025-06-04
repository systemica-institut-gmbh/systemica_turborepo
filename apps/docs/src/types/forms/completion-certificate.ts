export interface PracticalActivityData {
    cooperationPartner?: string; // KooperationspartnerderPT
    scope?: string; // UmfangPT
    startDate?: Date | null; // StartdatumPT
    endDate?: Date | null; // EnddatumPT
}

export interface CompletionCertificateFormData {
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

    [key: string]: any;
} 