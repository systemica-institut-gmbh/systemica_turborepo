export interface AdditionalQualificationFormData {
    procedure: string;
    additionalQualificationOption: {
        emdr: boolean;
        childAndAdolescentPsychotherapy: boolean;
        groupPsychotherapy: boolean;
        pmrAutogenicTrainingAndHypnosis: boolean;
    };
}

export const procedureOptions = [
    { value: "systemicTherapy", label: "Systemische Therapie" },
    { value: "behaviorTherapy", label: "Verhaltenstherapie" },
    { value: "depthPsychologicalPsychotherapy", label: "Tiefenpsychologische Psychotherapie" },
    { value: "analyticalPsychotherapy", label: "Analytische Psychotherapie" },
];