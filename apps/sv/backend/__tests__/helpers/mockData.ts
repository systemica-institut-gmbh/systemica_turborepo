/**
 * Mock data for SV backend tests
 */

export const mockSupervisorData = {
    email: "supervisor@test.com",
    password: "TestPassword123!",
    salutation: "Herr",
    title: "Dr.",
    firstName: "Max",
    lastName: "Mustermann",
    streetAndHouseNumber: "Musterstraße 1",
    postalCode: "12345",
    city: "Berlin",
    country: "Deutschland",
    phone: "+491234567890",
    jobTitle: "Psychotherapeut",
    taxNumber: "12/345/67890",
    bankName: "Sparkasse Berlin",
    bic: "BELADEBE",
    iban: "DE89370400440532013000",
    invoiceEmail: "rechnung@test.com",
    priceForSingle: 100,
    priceForGroup: 80,
    standardSalesTax: "19",
};

export const mockSuperviseeData = {
    firstName: "Anna",
    lastName: "Schmidt",
    streetAndHouseNumber: "Hauptstraße 10",
    postalCode: "54321",
    city: "Hamburg",
    country: "Deutschland",
    email: "anna.schmidt@test.com",
    costBearer: "Institut",
};

export const mockSupervisionAppointmentData = {
    date: new Date().toISOString(),
    setting: "Einzel",
    value: "1",
};

export const mockMultipleSupervisees = [
    {
        firstName: "Anna",
        lastName: "Schmidt",
        streetAndHouseNumber: "Hauptstraße 10",
        postalCode: "54321",
        city: "Hamburg",
        country: "Deutschland",
        email: "anna.schmidt@test.com",
        costBearer: "Institut",
    },
    {
        firstName: "Peter",
        lastName: "Müller",
        streetAndHouseNumber: "Bahnhofstraße 5",
        postalCode: "67890",
        city: "München",
        country: "Deutschland",
        email: "peter.mueller@test.com",
        costBearer: "Selbstzahler",
    },
];

export const mockMultipleAppointments = [
    {
        date: "2024-01-15",
        setting: "Einzel",
        value: "1",
    },
    {
        date: "2024-01-22",
        setting: "Gruppe",
        value: "2",
    },
    {
        date: "2024-01-29",
        setting: "Einzel",
        value: "1",
    },
];

export const mockAccountSettingsUpdate = {
    firstName: "Updated",
    lastName: "Name",
    phone: "+49987654321",
    priceForSingle: 120,
    priceForGroup: 90,
};

export const mockInvalidEmail = "invalid-email";
export const mockInvalidPassword = "123"; // Too short
export const mockValidEmail = "valid@test.com";
export const mockValidPassword = "ValidPassword123!";
