// Step data interfaces for multi-step forms
import { ProcessedPracticalActivityData } from "./completion-certificate";
import { ProcessedIndividualParticipationData } from "./individual-participation";
import { PersonalInformation, CommonFormFields } from "./common";
import {
    MealAllowanceData,
    ProcessedTravelExpenseData,
    TravelExpenseStepData,
    CompanyVehicleData,
    ProcessedCompanyVehicleData,
    TravelIncidentalCostsData,
    ProcessedTravelIncidentalCostsData,
    TaxiData,
    ProcessedTaxiData,
    OvernightCostsData,
    ProcessedOvernightCostsData,
} from "./travel-expense";
import { AdditionalQualificationOption } from "./additional-qualification";

// LEGACY ALIAS: For backward compatibility
export type PersonalInformationData = PersonalInformation;

// Step 2 data interface - combines form data with processed arrays
export interface Step2Data extends PersonalInformationData, TravelExpenseStepData {
    startDate?: string | null;
    endDate?: string | null;
    start?: string | null;
    end?: string | null;
    submissionDate?: string | null;
    mealAllowance?: MealAllowanceData[];
    practicalActivity?: ProcessedPracticalActivityData[];
    practicalActivity2?: ProcessedPracticalActivityData[];
    individualParticipation?: ProcessedIndividualParticipationData[];
}

// Step 4 data interface (for final confirmation)
export interface Step4Data {
    emailAddress?: string | null;
}

// Combined step data for final processing
export interface MergedStepData extends Step2Data, Step4Data, CommonFormFields {
    step1?: number;
    IBAN?: string;
    // Form-specific fields that might be added dynamically
    specialistPsychotherapist?: string;
}

// File processing interfaces
export interface ProcessedFileData {
    file: File;
    fileName: string;
}

export interface FileProcessingResult {
    status: number;
    data: {
        data: string[] | string;
    };
}

// PDF generation data interface - uses processed travel expense data
export interface PdfGenerationData extends PersonalInformationData, ProcessedTravelExpenseData, CommonFormFields {
    step1?: number;
    IBAN?: string;
    startDate?: string | null;
    endDate?: string | null;
    start?: string | null;
    end?: string | null;
    submissionDate?: string | null;
    mealAllowance?: MealAllowanceData[];
    practicalActivity?: ProcessedPracticalActivityData[];
    practicalActivity2?: ProcessedPracticalActivityData[];
    individualParticipation?: ProcessedIndividualParticipationData[];
    emailAddress?: string | null;
    filenames?: string[];
    mergedFileName?: string;
}

// Interface for file upload response
export interface FileUploadResponse {
    status: number;
    data: {
        data: string[] | string;
    };
}

// Interface for PDF generation request - flexible for both raw and processed data
export interface PdfGenerationRequest extends PersonalInformation, CommonFormFields {
    // Core fields from MergedStepData
    step1?: number;
    IBAN?: string;
    emailAddress?: string | null;

    // Date fields
    startDate?: string | null;
    endDate?: string | null;
    start?: string | null;
    end?: string | null;
    submissionDate?: string | null;

    // Form-specific fields
    specialistPsychotherapist?: string;

    // Additional fields for PDF generation
    filenames?: string[];
    mergedFileName?: string;

    // Travel expense data (flexible for both raw and processed)
    mealAllowance?: MealAllowanceData[];
    practicalActivity?: ProcessedPracticalActivityData[];
    practicalActivity2?: ProcessedPracticalActivityData[];
    individualParticipation?: ProcessedIndividualParticipationData[];
    companyVehicle?: (CompanyVehicleData | ProcessedCompanyVehicleData)[];
    taxi?: (TaxiData | ProcessedTaxiData)[];
    overnightCosts?: (OvernightCostsData | ProcessedOvernightCostsData)[];
    travelIncidentalCosts?: (TravelIncidentalCostsData | ProcessedTravelIncidentalCostsData)[];
}

// Interface for PDF generation response
export interface PdfGenerationResponse {
    data: {
        status: number;
        data?: {
            encoded_file: string;
            file_name: string;
        };
    };
}

// Interface for file upload response
export interface FileProcessingResult {
    status: number;
    data: {
        data: string[] | string;
    };
}

// StepAll interface for merged step data used in Step3 preview
export interface StepAllData extends PersonalInformation, CommonFormFields, AdditionalQualificationOption {
    step1?: number;

    // Additional fields
    specialistPsychotherapist?: string; // Fachpsychotherapeut
    cancellationTreatmentDate?: Date | null; // AusfallsBehandlungsdatum

    // Date fields (allowing null for compatibility with step data)
    startDate?: string | null; // Startdatum
    endDate?: string | null; // Enddatum
    start?: string | null; // For travel/time fields
    end?: string | null; // For travel/time fields
    submissionDate?: string | null; // Submission date

    // Email field
    emailAddress?: string | null;

    // Bank account for payments
    IBAN?: string;

    // Form completion flags
    trainingCompleted?: boolean;
    gotCredit?: boolean;
    iAgree?: boolean;

    // Travel expense specific
    travelType?: string;
    increasedMealAllowance?: boolean;
    reimbursementType?: string;

    // Missing fields for compatibility
    type?: string; // For cancellation fee invoice type
    biller?: string; // For cancellation fee invoice biller (Systemica or RotterKollegen)
    amount?: number; // For cancellation fee invoice amount
    vatAmount?: number; // For cancellation fee invoice VAT amount
    invoiceAmount?: number; // For cancellation fee invoice total amount
    individualParticipation?: ProcessedIndividualParticipationData[];

    // Travel expense arrays
    mealAllowance?: MealAllowanceData[];
    practicalActivity?: ProcessedPracticalActivityData[];
    practicalActivity2?: ProcessedPracticalActivityData[];
    companyVehicle?: CompanyVehicleData[];
    taxi?: TaxiData[];
    overnightCosts?: OvernightCostsData[];
    travelIncidentalCosts?: TravelIncidentalCostsData[];
}
