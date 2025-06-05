import { Dayjs } from "dayjs";

export interface OvernightCostsFormData {
    overnightCosts: OvernightCostsData[];
    reimbursementType: "Tatsächliche Kosten" | "Pauschale" | "";
    [key: string]: any;
}

export interface OvernightCostsRowData {
    checkIn?: Dayjs | null;
    checkOut?: Dayjs | null;
    costs?: string;
    meals?: string;
    receipts?: File | null;
}

export interface OvernightCostsData {
    checkIn?: Date | null; // check-in date
    checkOut?: Date | null; // check-out date  
    costs?: string; // kosten
    meals?: string; // davon Verpflegung
    receipts?: File | null; // belege
}

export interface ProcessedOvernightCostsData {
    checkIn?: Date | null;
    checkOut?: Date | null;
    costs?: string;
    meals?: string;
    receipts?: string; // File converted to filename string
}