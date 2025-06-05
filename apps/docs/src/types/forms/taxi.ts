import { Dayjs } from "dayjs";

export interface TaxiData {
    type?: string; // art
    date?: Date | null; // datum
    startLocation?: string; // startOrt
    endLocation?: string; // endOrt
    receipts?: File | null; // belege
    amount?: string; // betrag
}

export interface TaxiFormData {
    taxi: TaxiData[];
    [key: string]: any;
}

export interface TaxiRowData {
    type?: string; // art
    date?: Dayjs | null; // datum
    startLocation?: string; // startOrt
    endLocation?: string; // endOrt
    receipts?: File | null; // belege
    amount?: string; // betrag
}

export interface ProcessedTaxiData {
    type?: string;
    date?: Date | null;
    startLocation?: string;
    endLocation?: string;
    receipts?: string; // File converted to filename string
    amount?: string;
}