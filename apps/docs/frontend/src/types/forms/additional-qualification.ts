export interface AdditionalQualificationOption {
    additionalQualificationOption?: {
        emdr?: boolean;
        childAndAdolescentPsychotherapy?: boolean;
        groupPsychotherapy?: boolean;
        pmrAutogenicTrainingAndHypnosis?: boolean;
    };
}
export interface AdditionalQualificationFormData extends AdditionalQualificationOption {
    procedure?: string | null;
}

export const procedureOptions = [
    { value: "systemicTherapy", label: "Systemische Therapie" },
    { value: "behaviorTherapy", label: "Verhaltenstherapie" },
    { value: "depthPsychologicalPsychotherapy", label: "Tiefenpsychologische Psychotherapie" },
    { value: "analyticalPsychotherapy", label: "Analytische Psychotherapie" },
];