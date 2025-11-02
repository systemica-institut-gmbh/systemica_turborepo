import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { SupervisorSchema } from "../../api/models/supervisorModel";
import { Supervisee } from "../../api/models/superviseeModel";
import { SupervisionAppointment } from "../../api/models/supervisionAppointmentModel";

/**
 * Test utilities for SV backend tests
 */

export const TEST_USER_EMAIL = "test@example.com";
export const TEST_USER_PASSWORD = "TestPassword123!";
export const TEST_TOKEN_KEY = process.env.TOKEN_KEY || "test-secret-key";

/**
 * Create a test supervisor user
 */
export async function createTestSupervisor(overrides: any = {}) {
    const hashedPassword = await bcrypt.hash(TEST_USER_PASSWORD, 10);

    const supervisor = await SupervisorSchema.create({
        email: overrides.email || TEST_USER_EMAIL,
        password: hashedPassword,
        salutation: overrides.salutation || "Herr",
        title: overrides.title || "Dr.",
        firstName: overrides.firstName || "Test",
        lastName: overrides.lastName || "Supervisor",
        streetAndHouseNumber: "Teststraße 1",
        postalCode: "12345",
        city: "Berlin",
        country: "Deutschland",
        phone: "+49123456789",
        jobTitle: "Psychotherapeut",
        taxNumber: "12345678",
        bankName: "Test Bank",
        bic: "TESTDE12",
        iban: "DE89370400440532013000",
        invoiceEmail: "invoice@test.com",
        priceForSingle: overrides.priceForSingle || 100,
        priceForGroup: overrides.priceForGroup || 80,
        standardSalesTax: "19",
        isAdmin: overrides.isAdmin || 0,
        isFirst: overrides.isFirst !== undefined ? overrides.isFirst : 0, // Changed to 0
        status: overrides.status !== undefined ? overrides.status : 1,
        ...overrides,
    });

    return supervisor;
}

/**
 * Create a test admin supervisor
 */
export async function createTestAdminSupervisor() {
    return createTestSupervisor({
        email: "admin@example.com",
        isAdmin: 1,
        isFirst: 0,
    });
}

/**
 * Generate JWT token for test user
 */
export function generateTestToken(userId: string): string {
    return jwt.sign(
        {
            user_id: userId,
            email: TEST_USER_EMAIL,
        },
        TEST_TOKEN_KEY,
        { expiresIn: "24h" }
    );
}

/**
 * Create a test supervisee
 */
export async function createTestSupervisee(supervisorId: string, overrides: any = {}) {
    const supervisee = await Supervisee.create({
        supervisorId,
        firstName: overrides.firstName || "Test",
        lastName: overrides.lastName || "Supervisee",
        streetAndHouseNumber: overrides.streetAndHouseNumber || "Supervisee Street 1",
        postalCode: overrides.postalCode || "54321",
        city: overrides.city || "Hamburg",
        country: overrides.country || "Deutschland",
        email: overrides.email || "supervisee@test.com",
        costBearer: overrides.costBearer || "Institut",
        ...overrides,
    });

    return supervisee;
}

/**
 * Create a test supervision appointment
 */
export async function createTestSupervisionAppointment(
    supervisorId: string,
    superviseeId: string,
    overrides: any = {}
) {
    const appointment = await SupervisionAppointment.create({
        supervisorId,
        superviseeId,
        date: overrides.date || new Date(),
        setting: overrides.setting || "Einzel",
        value: overrides.value || "1",
        invoiceCreated: overrides.invoiceCreated !== undefined ? overrides.invoiceCreated : 0,
        ...overrides,
    });

    return appointment;
}

/**
 * Create multiple test supervision appointments
 */
export async function createMultipleTestAppointments(
    supervisorId: string,
    superviseeId: string,
    count: number = 3,
    overrides: any = {}
) {
    const appointments = [];
    for (let i = 0; i < count; i++) {
        const date = new Date();
        date.setDate(date.getDate() + i);

        const appointment = await createTestSupervisionAppointment(supervisorId, superviseeId, {
            date,
            setting: i % 2 === 0 ? "Einzel" : "Gruppe",
            value: String(i + 1),
            ...overrides,
        });
        appointments.push(appointment);
    }
    return appointments;
}

/**
 * Hash password for testing
 */
export async function hashPassword(password: string): Promise<string> {
    return bcrypt.hash(password, 10);
}

/**
 * Compare password for testing
 */
export async function comparePassword(password: string, hash: string): Promise<boolean> {
    return bcrypt.compare(password, hash);
}

/**
 * Clean all test data
 */
export async function cleanAllTestData() {
    await SupervisorSchema.deleteMany({});
    await Supervisee.deleteMany({});
    await SupervisionAppointment.deleteMany({});
}

/**
 * Create a complete test setup with supervisor, supervisee, and appointments
 */
export async function createCompleteTestSetup() {
    const supervisor = await createTestSupervisor();
    const supervisee = await createTestSupervisee(supervisor._id.toString());
    const appointments = await createMultipleTestAppointments(supervisor._id.toString(), supervisee._id.toString(), 3);

    const token = generateTestToken(supervisor._id.toString());

    return {
        supervisor,
        supervisee,
        appointments,
        token,
    };
}
