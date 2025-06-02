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
    iAgree: boolean; // iagree
    start: Date | null; // Beginn
    end: Date | null; // Ende
    reimbursementType: string | null; // Erstattungsart
    travelType: string | null; // Reisetyp
    trainingCompleted: boolean; // trainingCompleted
    gotCredit: boolean; // gotCredit
    submissionDate: Date | null; // Abgabedatum
    increasedMealAllowance: boolean; // ErhoehterVerpflegungsaufwand
    procedure: string | null; // Verfahren
    additionalQualificationOption: { // zusatzqualifizierOption
        emdr: boolean; // EMDR
        childAndAdolescentPsychotherapy: boolean; // Kinder_und_Jugendlichenpsychotherapie
        groupPsychotherapy: boolean; // Psychotherapie_in_Gruppen
        pmrAutogenicTrainingAndHypnosis: boolean; // PMR_AT_und_Hypnose
    };
}

// Individual participation data interface
export interface IndividualParticipation { // IndividuelleTeilnahme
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

// Form context state interface
export interface FormState {
    step1?: FormStep;
    controlledValues?: ControlledValues;
    uploadedAttachments?: File[]; // uploadedAnlagen
    individualParticipation?: IndividualParticipation[]; // individuelleTeilnhme
}

// Form context action types
export type FormActionType =
    | 'STEP1'
    | 'CONTROLLED_VALUES'
    | 'UPLOADED_ATTACHMENTS' // UPLOADED_ANLAGEN
    | 'INDIVIDUAL_PARTICIPATION'; // INDIVIDUELLE_TEILNAHME

// Form context action interface
export interface FormAction {
    type: FormActionType;
    payload: {
        step1?: FormStep;
        controlledValues?: ControlledValues;
        uploadedAttachments?: File[]; // uploadedAnlagen
        individualParticipation?: IndividualParticipation[]; // individuelleTeilnhme
    };
}

// Form context interface
export interface FormContextType {
    state: FormState | null;
    dispatch: (action: FormAction) => void;
}

// Step1 component props interface
export interface Step1Props {
    setActiveStep: React.Dispatch<React.SetStateAction<number>>;
}