import { OvernightCostsData, ProcessedOvernightCostsData } from "./overnight-cost";
import { ProcessedTaxiData, TaxiData } from "./taxi";

// Travel expense related interfaces
export interface MealAllowanceData {
    mealDate: string; // verpflegungdatum
    breakfast: boolean | null; // Frühstück
    lunch: boolean | null; // Mittagessen
    dinner: boolean | null; // Abendessen
}

export interface ProcessedMealAllowanceData {
    date: string;
    breakfast: boolean;
    dinner: boolean;
    lunch: boolean;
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

export interface TravelExpenseData {
    mealAllowance?: MealAllowanceData[]; // Verpflegungsmehraufwand
    companyVehicle?: CompanyVehicleData[]; // Firmenfahrzeug
    privateVehicle?: PrivateVehicleData[]; // Privatfahrzeug
    taxi?: TaxiData[];
    overnightCosts?: OvernightCostsData[]; // Übernachtungskosten
    travelIncidentalCosts?: TravelIncidentalCostsData[]; // Reisenebenkosten
}

export interface TravelExpenseStepData {
    companyVehicle?: CompanyVehicleData[];
    privateCar?: PrivateVehicleData[];
    taxi?: TaxiData[];
    travelIncidentalCosts?: TravelIncidentalCostsData[];
    overnightCosts?: OvernightCostsData[];
}

export interface MealAllowanceFormData {
    mealAllowance: MealAllowanceData[];
    [key: string]: any;
}

export interface MealAllowanceRowData {
    mealDate?: string; // verpflegungdatum
    breakfast?: boolean | null; // Frühstück
    lunch?: boolean | null; // Mittagessen
    dinner?: boolean | null; // Abendessen
}

export interface ProcessedTravelExpenseData {
    companyVehicle?: ProcessedCompanyVehicleData[];
    privateCar?: PrivateVehicleData[]; // No files in private vehicle data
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