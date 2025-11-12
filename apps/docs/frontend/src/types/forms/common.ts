import { AdditionalQualificationFormData } from "./additional-qualification";

// Form step types - specific range of valid steps
export type FormStep = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14;

// Form step handler function type
export type FormStepHandler = (step: FormStep) => void;

// Controlled values interface for form data
export interface ControlledValues extends AdditionalQualificationFormData {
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
    biller: string | null; // Biller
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

// CONSOLIDATED: Personal information used across all forms
export interface PersonalInformation {
    salutation?: string;
    title?: string;
    firstName?: string;
    lastName?: string;
    streetAndHouseNumber?: string;
    postalCode?: string;
    city?: string;
    country?: string;
    birthDate?: string | Date | null;
    birthPlace?: string;
    phoneNumber?: string; // For expense reimbursement
    iban?: string | null; // Bank account IBAN
}

// CONSOLIDATED: Common form fields that appear in multiple certificate types
export interface CommonFormFields {
    address?: string; // Ansprache (greeting)
    subject?: string; // Betreff
    customText?: string; // Wunschtext
    procedure?: string; // Verfahren
}

// Base form data interface with common form fields
export interface BaseFormData {
    isSubmitting?: boolean;
    isDirty?: boolean;
    isValid?: boolean;
}

// Login form interface (from login.tsx)
export interface LoginFormData {
    password: string;
    terms_use: boolean;
}

// Common validation patterns
export interface ValidationResult {
    isValid: boolean;
    message?: string;
}

// File upload result interface (used in multiple components)
export interface FileUploadResult {
    success: boolean;
    fileName?: string;
    error?: string;
}

// Base row data interface for dynamic forms with common fields
export interface BaseRowData {
    id?: string | number;
    isSelected?: boolean;
    isValid?: boolean;
}

// Common error interface for form validation
export interface FormError {
    field: string;
    message: string;
}

// Generic form state interface
export interface FormState {
    isSubmitting: boolean;
    errors: FormError[];
    isDirty: boolean;
    isValid: boolean;
}

// Form context state interface
export interface FormContextState {
    step1?: import("./common").FormStep;
    step2?: import("./form").Step2Data;
    step3?: import("./form").Step2Data;
    step4?: import("./form").Step4Data;
    stepAll?: import("./form").StepAllData;
    controlledValues?: import("./common").ControlledValues;
    uploadedAttachments?: File[];
    individualParticipation?: import("./common").IndividualParticipation[];
    travelExpense?: import("./travel-expense").TravelExpenseData;
    completionCertificate?: import("./completion-certificate").CompletionCertificateFormData;
    examCasesCertificate?: import("./exam-cases-certificate").ExamCasesCertificateFormData;
}

// Form context action types
export type FormActionType =
    | "STEP1"
    | "STEP2"
    | "STEP3"
    | "STEP4"
    | "STEPALL"
    | "CONTROLLED_VALUES"
    | "UPLOADED_ATTACHMENTS"
    | "INDIVIDUAL_PARTICIPATION"
    | "UPDATE_TRAVEL_EXPENSE"
    | "UPDATE_COMPLETION_CERTIFICATE"
    | "UPDATE_EXAM_CASES_CERTIFICATE"
    | "CLEAR_TRAVEL_COSTS"
    | "CLEAR_COMPLETION_CERTIFICATE";

// Form context action interface
export interface FormContextAction {
    type: FormActionType;
    payload?: {
        step1?: import("./common").FormStep;
        step2?: import("./form").Step2Data;
        step3?: import("./form").Step2Data;
        step4?: import("./form").Step4Data;
        stepAll?: import("./form").StepAllData;
        controlledValues?: import("./common").ControlledValues;
        uploadedAttachments?: File[];
        individualParticipation?: import("./common").IndividualParticipation[];
        travelExpense?: import("./travel-expense").TravelExpenseData;
        completionCertificate?: import("./completion-certificate").CompletionCertificateFormData;
        examCasesCertificate?: import("./exam-cases-certificate").ExamCasesCertificateFormData;
    };
}

// Form context interface
export interface FormContextType {
    state: FormContextState | null;
    dispatch: (action: FormContextAction) => void;
}

// Context provider props
export interface FormProviderProps {
    children: React.ReactNode;
}

// =============================================================================
// FORMS PAGE INTERFACES - Centralized from forms/page.tsx
// =============================================================================

// CONSOLIDATED: Main form data interface for forms page
export interface FormsPageData extends PersonalInformation, CommonFormFields {
    // Training Certificate
    startDate?: Date;
    endDate?: Date;

    // Continuing Education Certificate
    specialistPsychotherapist?: string;

    // IBAN (for specific steps)
    iban?: string;

    // Additional fields based on form type
    step?: number;
}

// Type for company car field paths
export type CompanyVehicleField = `companyVehicle.${number}.${"fuelReceipt" | "amount"}`;

// Type for completion certificate field paths
export type CompletionCertificateField =
    | `practicalActivity.${number}.${"cooperationPartnerPT" | "scopePT" | "startDatePT" | "endDatePT"}`
    | `practicalActivity2.${number}.${"cooperationPartnerPT" | "scopePT" | "startDatePT" | "endDatePT"}`;

// Type for meal allowance field paths
export type MealAllowanceField = `mealAllowance.${number}.${"mealDate" | "breakfast" | "lunch" | "dinner"}`;

// Type for overnight costs field paths
export type OvernightCostsField = `overnightCosts.${number}.${"receipts" | "checkIn" | "checkOut" | "costs" | "meals"}`;

// Type for private car field paths
export type PrivateVehicleField = `privateVehicle.${number}.${"date" | "startLocation" | "endLocation" | "mileage"}`;

// Type for taxi field paths
export type TaxiField = `taxi.${number}.${"type" | "date" | "startLocation" | "endLocation" | "receipts" | "amount"}`;

// Base API response structure
export interface ApiResponse<T = any> {
    status?: number;
    message?: string;
    data?: T;
    [key: string]: any;
}
