// CONSOLIDATED: All travel expense types in one file
import { Dayjs } from "dayjs";

// Travel expense related interfaces
export interface MealAllowanceData {
    mealDate: string; // verpflegungdatum
    breakfast: boolean | null; // Frühstück
    lunch: boolean | null; // Mittagessen
    dinner: boolean | null; // Abendessen
}

export interface CompanyVehicleData {
    fuelReceipt?: File | null; // tankbeleg
    amount?: string; // betrag
}

export interface PrivateVehicleData {
    date?: Date | null; // Datum
    startLocation?: string; // startOrt
    endLocation?: string; // endOrt
    mileage?: string; // kilometerstand - renamed from kilometerage for consistency
    driven?: string; // gefahren - kept for backward compatibility
    pricePerKm?: string; // preis - kept for backward compatibility
}

export interface TravelIncidentalCostsData {
    type?: string; // art
    costs?: string; // kosten
    receipts?: File | null; // belege
}

// MOVED FROM taxi.ts - Taxi data interface
export interface TaxiData {
    type?: string; // art
    date?: Date | null; // datum
    startLocation?: string; // startOrt
    endLocation?: string; // endOrt
    receipts?: File | null; // belege
    amount?: string; // betrag
}

// MOVED FROM overnight-cost.ts - Overnight costs data interface
export interface OvernightCostsData {
    checkIn?: Date | null; // check-in date
    checkOut?: Date | null; // check-out date  
    costs?: string; // kosten
    meals?: string; // davon Verpflegung
    receipts?: File | null; // belege
}

// =============================================================================
// FORM DATA INTERFACES - Centralized from components
// =============================================================================

// Company Car Form Data (from companyVehicle.tsx)
export interface CompanyVehicleFormData extends Record<string, unknown> {
    companyVehicle: CompanyVehicleData[];
    licensePlate?: string;
    reimbursementType?: string;
    travelType?: string;
}

// OPTIMIZED: Row data interfaces for forms (using Dayjs for date pickers)
export interface CompanyVehicleRowData {
    fuelReceipt?: File | null; // tankbeleg
    amount?: string; // betrag
}

export interface PrivateVehicleRowData {
    date?: Dayjs | null;
    startLocation?: string;
    endLocation?: string;
    mileage?: string;
}

export interface TravelIncidentalCostsRowData {
    type?: string; // art
    costs?: string; // kosten
    receipts?: File | null; // belege
}

export interface MealAllowanceRowData {
    mealDate?: string; // verpflegungdatum
    breakfast?: boolean | null; // Frühstück
    lunch?: boolean | null; // Mittagessen
    dinner?: boolean | null; // Abendessen
}

// MOVED FROM taxi.ts - Taxi row data interface
export interface TaxiRowData {
    type?: string; // art
    date?: Dayjs | null; // datum
    startLocation?: string; // startOrt
    endLocation?: string; // endOrt
    receipts?: File | null; // belege
    amount?: string; // betrag
}

// MOVED FROM overnight-cost.ts - Overnight costs row data interface
export interface OvernightCostsRowData {
    checkIn?: Dayjs | null;
    checkOut?: Dayjs | null;
    costs?: string;
    meals?: string;
    receipts?: File | null;
}

// OPTIMIZED: Form data interfaces with common travel expense configuration
export interface CompanyVehicleFormData extends Record<string, unknown> {
    companyVehicle: CompanyVehicleData[];
    licensePlate?: string;
    reimbursementType?: string;
    travelType?: string;
}

// Private Car Form Data (from privateVehicle.tsx)
export interface PrivateVehicleFormData extends Record<string, unknown> {
    privateVehicle: PrivateVehicleData[];
    licensePlate?: string;
    reimbursementType?: string;
    travelType?: string;
}

// Travel Incidental Costs Form Data (from travelIncidentalCosts.tsx)
export interface TravelIncidentalCostsFormData extends Record<string, unknown> {
    travelIncidentalCosts: TravelIncidentalCostsData[];
    reimbursementType?: string;
    travelType?: string;
}

// MOVED FROM taxi.ts - Taxi form data interface
export interface TaxiFormData {
    taxi: TaxiData[];
    reimbursementType?: string;
    travelType?: string;
}

// MOVED FROM overnight-cost.ts - Overnight costs form data interface
export interface OvernightCostsFormData extends Record<string, unknown> {
    overnightCosts: OvernightCostsData[];
    reimbursementType: "Tatsächliche Kosten" | "Pauschale" | "";
    travelType?: string;
    overnightAllowance?: string;
}

// Form Info Data (from formInfo.tsx)
export interface FormInfoData {
    start: Dayjs | null; // Beginn
    end: Dayjs | null; // Ende
    travelType: "Inland" | "Ausland" | ""; // Reisetyp
    increasedMealAllowance: boolean; // ErhoehterVerpflegungsaufwand
    multiplier: string; // Multiplikator
    mealAllowance24h: string; // Verpflegungsmeh24h
    mealAllowance8h: string; // Verpflegungsmeh8h
    overnightAllowance: string; // Übernachtungspauschale
    destinations: string; // Reiseziele
    purpose: string; // Anlass
}

// Travel Expense Main Form Data (from index.tsx)
export interface TravelExpenseMainFormData {
    iAgree: boolean; // iagree
    iban?: string;
    reimbursementType?: string;
}

// CONSOLIDATED: Main travel expense data interface (replaces TravelExpenseData and TravelExpenseStepData)
export interface TravelExpenseData {
    mealAllowance?: MealAllowanceData[]; // Verpflegungsmehraufwand
    companyVehicle?: CompanyVehicleData[]; // Firmenfahrzeug
    privateVehicle?: PrivateVehicleData[]; // Privatfahrzeug (consistent naming)
    taxi?: TaxiData[];
    overnightCosts?: OvernightCostsData[]; // Übernachtungskosten
    travelIncidentalCosts?: TravelIncidentalCostsData[]; // Reisenebenkosten
}

// LEGACY ALIAS: For backward compatibility
export type TravelExpenseStepData = TravelExpenseData;

export interface MealAllowanceFormData {
    mealAllowance: MealAllowanceData[];
    increasedMealAllowance?: boolean;
    multiplier?: string;
    mealAllowance24h?: string;
    mealAllowance8h?: string;
}

// CONSOLIDATED: Processed travel expense data (files converted to strings)
export interface ProcessedTravelExpenseData {
    mealAllowance?: MealAllowanceData[]; // No files in meal allowance
    companyVehicle?: ProcessedCompanyVehicleData[];
    privateVehicle?: PrivateVehicleData[]; // No files in private vehicle data (consistent naming)
    taxi?: ProcessedTaxiData[];
    travelIncidentalCosts?: ProcessedTravelIncidentalCostsData[];
    overnightCosts?: ProcessedOvernightCostsData[];
}

export interface ProcessedCompanyVehicleData {
    fuelReceipt?: string; // File converted to filename string
    amount?: string;
}

export interface ProcessedTravelIncidentalCostsData {
    type?: string;
    costs?: string;
    receipts?: string; // File converted to filename string
}

// MOVED FROM taxi.ts - Processed taxi data interface
export interface ProcessedTaxiData {
    type?: string;
    date?: Date | null;
    startLocation?: string;
    endLocation?: string;
    receipts?: string; // File converted to filename string
    amount?: string;
}

// MOVED FROM overnight-cost.ts - Processed overnight costs data interface
export interface ProcessedOvernightCostsData {
    checkIn?: Date | null;
    checkOut?: Date | null;
    costs?: string;
    meals?: string;
    receipts?: string; // File converted to filename string
}

export interface TravelExpenseFileProcessingData {
    companyVehicle: ProcessedTravelFileData[];
    taxi: ProcessedTravelFileData[];
    accommodationCosts: ProcessedTravelFileData[];
    travelIncidentalCosts: ProcessedTravelFileData[];
}

// Helper interfaces for file processing in travel expenses
export interface ProcessedTravelFileData {
    file: File;
    fileName: string;
}

export interface TravelExpenseFormData {
    title?: string;
    firstName?: string;
    lastName?: string;
    iban?: string;
    increasedMealAllowance?: string;
    multiplier?: string;
    travelType?: string;
    start?: string;
    end?: string;
    purpose?: string;
    destinations?: string;
    mealAllowance24h?: string;
    mealAllowance8h?: string;
    overnightAllowance?: string;
    licensePlate?: string;
    reimbursementType?: string;
    // German field names to match actual data structure
    companyVehicle?: Array<{
        amount?: string;
        fuelReceipt?: { name?: string };
    }>;
    privateVehicle?: Array<{
        date?: string;
        startLocation?: string;
        endLocation?: string;
        mileage?: number;
    }>;
    taxi?: Array<{
        amount?: string;
        type?: string;
        receipts?: { name?: string };
        date?: string;
        startLocation?: string;
        endLocation?: string;
    }>;
    mealAllowance?: Array<{
        mealDate?: string;
        breakfast?: boolean;
        lunch?: boolean;
        dinner?: boolean;
    }>;
    accommodationCosts?: Array<{
        checkIn?: string;
        checkOut?: string;
        costs?: string;
        meals?: string;
        receipts?: { name?: string };
    }>;
    travelIncidentalCosts?: Array<{
        type?: string;
        costs?: string;
        receipts?: { name?: string };
    }>;
}