import { PersonalInformation } from "./common";

export interface ExpenseReimbursementData extends PersonalInformation {
    // Expense Reimbursement specific fields
    iban?: string; // IBAN
    totalAmount?: string; // Gesamtbetrag
    statement?: string; // Angaben
    iAgree?: boolean; // iAgree
    files?: File[]; // Uploaded files
}
