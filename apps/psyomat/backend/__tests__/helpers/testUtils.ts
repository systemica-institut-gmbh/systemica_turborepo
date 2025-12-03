/**
 * Test data constants
 */
export const TEST_EMAIL = "test@example.com";
export const TEST_TOKEN_KEY = "test-static-token-for-testing";

/**
 * Creates a test contact
 */
export async function createTestContact(ContactSchema: any, overrides: any = {}) {
    return await ContactSchema.create({
        salutation: "Herr",
        title: "Dr.",
        firstName: "Max",
        lastName: "Mustermann",
        email: TEST_EMAIL,
        message: "Test message",
        ...overrides,
    });
}

/**
 * Creates test form data
 */
export async function createTestFormData(FormDataSchema: any, overrides: any = {}) {
    // Get the next serial number
    const maxSerialNumber = await FormDataSchema.findOne().sort({ serialNumber: -1 });
    const serialNumber = maxSerialNumber && maxSerialNumber.serialNumber ? maxSerialNumber.serialNumber + 1 : 1;

    return await FormDataSchema.create({
        serialNumber,
        resultData: [
            {
                DATETIME: new Date().toISOString(),
                section: "start",
                data: {},
            },
            {
                section: "therapieform",
                data: { question1: "answer1" },
            },
            {
                section: "abschluss",
                data: { EMAIL: TEST_EMAIL },
            },
        ],
        ...overrides,
    });
}

/**
 * Sample form data for testing
 */
export const sampleFormData = {
    resultData: [
        {
            section: "therapieform",
            data: {
                TF_1: "stimme ich voll und ganz zu",
                TF_2: "stimme ich eher zu",
                TF_3: "neutral",
            },
        },
        {
            section: "hexaco",
            data: {
                HH_1: "stimme ich voll und ganz zu",
                EM_1: "stimme ich eher zu",
                EX_1: "neutral",
                AG_1: "stimme ich eher nicht zu",
                CO_1: "stimme ich nicht zu",
                OE_1: "stimme ich voll und ganz zu",
            },
        },
        {
            section: "wuerfelaufgabe",
            data: {
                WUERFEL: "2",
            },
        },
        {
            section: "abschluss",
            data: {
                EMAIL: TEST_EMAIL,
            },
        },
    ],
};

/**
 * Sample contact data for testing
 */
export const sampleContactData = {
    salutation: "2",
    title: "Dr.",
    firstName: "Max",
    lastName: "Mustermann",
    email: TEST_EMAIL,
    message: "Test contact message",
};
