export interface CancellationFeeInvoiceData {
    therapistFirstName?: string; // TherapistFirstName
    therapistLastName?: string; // TherapistLastName
    type?: string; // Type
    cancellationTreatmentDate?: Date | null; // CancellationTreatmentDate
    title?: string; // Title
    clientFirstName?: string; // ClientFirstName
    clientLastName?: string; // ClientLastName
    streetAndHouseNumber?: string; // StreetAndHouseNumber
    postalCode?: string; // PostalCode
    city?: string; // City
    email?: string; // Email
    amount?: number | null; // Amount
    vatAmount?: string; // VatAmount
    invoiceAmount?: number | null; // InvoiceAmount
    biller?: string; // Biller
}
