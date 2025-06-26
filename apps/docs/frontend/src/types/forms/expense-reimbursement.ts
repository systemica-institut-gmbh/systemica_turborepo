export interface ExpenseReimbursementData {
    // Personal Information (needed for display)
    title?: string;
    firstName?: string;
    lastName?: string;
    streetAndHouseNumber?: string;
    postalCode?: string;
    city?: string;
    country?: string;
    phoneNumber?: string; // Telefon

    // Expense Reimbursement specific fields
    iban?: string; // IBAN
    totalAmount?: string; // Gesamtbetrag
    statement?: string; // Angaben
    iAgree?: boolean; // iAgree
} 