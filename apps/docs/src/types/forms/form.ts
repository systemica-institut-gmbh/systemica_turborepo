// Step data interfaces for multi-step forms
import { ProcessedPracticalActivityData } from './completion-certificate';
import { ProcessedIndividualParticipationData } from './individual-participation';
import {
    ProcessedMealAllowanceData,
    ProcessedTravelExpenseData,
    TravelExpenseStepData
} from './travel-expense';

export interface PersonalInformationData {
    salutation?: string;
    title?: string;
    firstName?: string;
    lastName?: string;
    streetAndHouseNumber?: string;
    postalCode?: string;
    city?: string;
    country?: string;
    birthDate?: string | null;
    birthPlace?: string;
}

// Step 2 data interface - combines form data with processed arrays
export interface Step2Data extends PersonalInformationData, TravelExpenseStepData {
    startDate?: string | null;
    endDate?: string | null;
    start?: string | null;
    end?: string | null;
    submissionDate?: string | null;
    mealAllowance?: ProcessedMealAllowanceData[];
    practicalActivity?: ProcessedPracticalActivityData[];
    practicalActivity2?: ProcessedPracticalActivityData[];
    individualParticipation?: ProcessedIndividualParticipationData[];
}

// Step 3 data interface (for preview/validation step)
export interface Step3Data {
    [key: string]: unknown; // Using unknown instead of any for better type safety
}

// Step 4 data interface (for final confirmation)
export interface Step4Data {
    emailAddress?: string | null;
}

// Combined step data for final processing
export interface MergedStepData extends Step2Data, Step3Data, Step4Data {
    step1?: number;
    IBAN?: string;
    [key: string]: unknown; // Using unknown instead of any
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
export interface PdfGenerationData extends PersonalInformationData, ProcessedTravelExpenseData {
    step1?: number;
    IBAN?: string;
    startDate?: string | null;
    endDate?: string | null;
    start?: string | null;
    end?: string | null;
    submissionDate?: string | null;
    mealAllowance?: ProcessedMealAllowanceData[];
    practicalActivity?: ProcessedPracticalActivityData[];
    practicalActivity2?: ProcessedPracticalActivityData[];
    individualParticipation?: ProcessedIndividualParticipationData[];
    emailAddress?: string | null;
    filenames?: string[];
    mergedFileName?: string;
    [key: string]: unknown;
}

// Interface for file upload response
export interface FileUploadResponse {
    status: number;
    data: {
        data: string[] | string;
    };
}

// Interface for PDF generation request
export interface PdfGenerationRequest {
    [key: string]: unknown;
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