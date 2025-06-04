// Form step types - specific range of valid steps
export type FormStep = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14;

// Form step handler function type
export type FormStepHandler = (step: FormStep) => void;

// Controlled values interface for form data
export interface ControlledValues {
    startDate: Date | null; // Startdatum
    endDate: Date | null; // Enddatum
    salutation: string | null; // Anrede
    emailAddress: string | null; // Emailadresse
    specialistPsychotherapist: string | null; // Fachpsychotherapeut
    birthDate: Date | null; // Geburtsdatum
    address: string | null; // Ansprache
    type: string | null; // Art
    cancellationTreatmentDate: Date | null; // AusfallsBehandlungsdatum
    iban: string | null; // iban
    iAgree: boolean; // iagree / agree (agreement checkbox)
    start: Date | null; // Beginn
    end: Date | null; // Ende
    reimbursementType: string | null; // Erstattungsart
    travelType: string | null; // Reisetyp (travel type - "Inland" | "Ausland")
    trainingCompleted: boolean; // trainingCompleted
    gotCredit: boolean; // gotCredit
    submissionDate: Date | null; // Abgabedatum
    increasedMealAllowance: boolean; // ErhoehterVerpflegungsaufwand (increased meal allowance)
    procedure: string | null; // Verfahren
    additionalQualificationOption: {
        emdr: boolean; // EMDR
        childAndAdolescentPsychotherapy: boolean; // Kinder_und_Jugendlichenpsychotherapie
        groupPsychotherapy: boolean; // Psychotherapie_in_Gruppen
        pmrAutogenicTrainingAndHypnosis: boolean; // PMR_AT_und_Hypnose
    };
}

// Individual participation data interface
export interface IndividualParticipation {
    eventTitle: string; // Veranstaltungstitel
    startDate: Date | null; // Startdatum
    endDate: Date | null; // Enddatum
    teachingUnits: string; // UE
    type: string | null; // Art
    points: string; // Punkte
    videoId: string; // VID
    acknowledgeNumber: string; // AKNR
    supervisor: string; // Betreuerin
}

// Step1 component props interface
export interface Step1Props {
    setActiveStep: React.Dispatch<React.SetStateAction<number>>;
}

// Shared interfaces used across multiple form components
export interface SelectOption {
    value: string;
    label: string;
}

// Common address/greeting options used in multiple forms
export const addressOptions: SelectOption[] = [
    { value: "Hallo", label: "Hallo" },
    { value: "Liebe/ Lieber", label: "Liebe/ Lieber" },
    { value: "Sehr geehrte/ Sehr geehrter", label: "Sehr geehrte/ Sehr geehrter" },
]; 