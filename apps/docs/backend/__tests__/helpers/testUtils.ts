import jwt from "jsonwebtoken";

/**
 * Test data constants
 */
export const TEST_EMAIL = "test@example.com";
export const TEST_INVOICE_NUMBER = "AH30092501";

/**
 * Creates a JWT token for testing
 */
export function createTestToken(userId: string = "test-user-id", email: string = TEST_EMAIL): string {
    const tokenKey = process.env.TOKEN_KEY || "test-secret-key";
    return jwt.sign({ userId, email }, tokenKey, { expiresIn: "24h" });
}

/**
 * Creates a test approval document
 */
export async function createTestApproval(ApprovalSchema: any, overrides: any = {}) {
    return await ApprovalSchema.create({
        file_name: "test_document.pdf",
        allData: {
            step1: 1,
            email: TEST_EMAIL,
            ...overrides.allData,
        },
        status: "0",
        ...overrides,
    });
}

/**
 * Creates test cancellation fee invoice
 */
export async function createTestCancellationFee(CancellationFeeInvoiceSchema: any, invoiceNumber?: string) {
    return await CancellationFeeInvoiceSchema.create({
        invoiceNumber: invoiceNumber || TEST_INVOICE_NUMBER,
    });
}

/**
 * Creates test expense reimbursement
 */
export async function createTestExpenseReimbursement(ExpenseReimbursementInvoiceSchema: any, invoiceNumber?: string) {
    return await ExpenseReimbursementInvoiceSchema.create({
        invoiceNumber: invoiceNumber || TEST_INVOICE_NUMBER,
    });
}

/**
 * Creates test travel expense
 */
export async function createTestTravelExpense(TravelExpenseSchema: any, invoiceNumber?: string) {
    return await TravelExpenseSchema.create({
        invoiceNumber: invoiceNumber || TEST_INVOICE_NUMBER,
    });
}

/**
 * Sample request body for training certificate (step 1)
 */
export const sampleTrainingCertificateData = {
    step1: 1,
    anrede: "Herr",
    vorname: "Max",
    nachname: "Mustermann",
    geburtsdatum: "01.01.1990",
    email: TEST_EMAIL,
    strasseMitHausnummer: "Teststraße 1",
    plz: "12345",
    ort: "Berlin",
};

/**
 * Sample request body for cancellation fee invoice (step 6)
 */
export const sampleCancellationFeeData = {
    step1: 6,
    email: TEST_EMAIL,
    anrede: "Herr",
    titel: "Dr.",
    vorname: "Max",
    nachname: "Mustermann",
    strasse: "Teststraße",
    hausnummer: "1",
    plz: "12345",
    ort: "Berlin",
    land: "Deutschland",
    patientenAnrede: "Frau",
    patientenVorname: "Maria",
    patientenNachname: "Musterfrau",
    patientenGeburtsdatum: "15.05.1985",
    terminart: "Probatorik",
    date: "2024-01-15",
};

/**
 * Sample request body for expense reimbursement (step 7)
 */
export const sampleExpenseReimbursementData = {
    step1: 7,
    email: TEST_EMAIL,
    anrede: "Herr",
    titel: "Dr.",
    vorname: "Max",
    nachname: "Mustermann",
    strasse: "Teststraße",
    hausnummer: "1",
    plz: "12345",
    ort: "Berlin",
    expenses: [
        {
            description: "Kopien",
            amount: "10.50",
        },
    ],
};

/**
 * Sample request body for travel expense (step 8)
 */
export const sampleTravelExpenseData = {
    step1: 8,
    email: TEST_EMAIL,
    anrede: "Herr",
    titel: "Dr.",
    vorname: "Max",
    nachname: "Mustermann",
    strasse: "Teststraße",
    hausnummer: "1",
    plz: "12345",
    ort: "Berlin",
    travels: [
        {
            date: "2024-01-15",
            destination: "Hamburg",
            distance: "300",
            rate: "0.30",
        },
    ],
};
