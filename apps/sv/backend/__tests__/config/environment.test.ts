import { describe, it, expect } from "vitest";
import dotenv from "dotenv";
import path from "path";
import fs from "fs";
import nodemailer from "nodemailer";

describe("Environment Configuration", () => {
    const nodeEnv = process.env.NODE_ENV || "development";
    const envFileName = `.env.${nodeEnv}`;
    const envFilePath = path.resolve(__dirname, `../../${envFileName}`);

    describe("Email Credentials Validation", () => {
        it(`should have ${envFileName} file`, () => {
            const exists = fs.existsSync(envFilePath);
            expect(exists).toBe(true);
        });

        it("should have all required email configuration variables", () => {
            const envConfig = dotenv.config({ path: envFilePath });
            const parsed = envConfig.parsed || {};

            const emailVars = ["EMAIL_HOST", "EMAIL_PORT", "EMAIL_USER", "EMAIL_PASSWORD", "EMAIL_FROM"];

            emailVars.forEach((varName) => {
                expect(parsed[varName]).toBeDefined();
                expect(parsed[varName]).not.toBe("");
            });
        });

        it("should be able to create email transporter with credentials", async () => {
            const envConfig = dotenv.config({ path: envFilePath });
            const parsed = envConfig.parsed || {};

            if (!parsed.EMAIL_HOST || !parsed.EMAIL_PORT || !parsed.EMAIL_USER || !parsed.EMAIL_PASSWORD) {
                console.warn("⚠️  Email credentials not fully configured, skipping transporter test");
                return;
            }

            const transporter = nodemailer.createTransport({
                host: parsed.EMAIL_HOST,
                port: parseInt(parsed.EMAIL_PORT, 10),
                secure: parseInt(parsed.EMAIL_PORT, 10) === 465,
                auth: {
                    user: parsed.EMAIL_USER,
                    pass: parsed.EMAIL_PASSWORD,
                },
            });

            // Verify transporter can be created
            expect(transporter).toBeDefined();

            // Note: We don't verify() here as it makes a network call to the SMTP server
            // and would fail in CI/CD without network access
        });
    });

    describe("Encryption and Signing Keys Validation", () => {
        it("should have ENCRYPTION_KEY set", () => {
            const envConfig = dotenv.config({ path: envFilePath });
            const encryptionKey = envConfig.parsed?.ENCRYPTION_KEY;

            expect(encryptionKey).toBeDefined();
            expect(encryptionKey).not.toBe("");
        });

        it("should have SIGNING_KEY set", () => {
            const envConfig = dotenv.config({ path: envFilePath });
            const signingKey = envConfig.parsed?.SIGNING_KEY;

            expect(signingKey).toBeDefined();
            expect(signingKey).not.toBe("");
        });
    });

    describe("Admin Credentials Validation", () => {
        it("should have ADMIN_EMAIL set", () => {
            const envConfig = dotenv.config({ path: envFilePath });
            const adminEmail = envConfig.parsed?.ADMIN_EMAIL;

            expect(adminEmail).toBeDefined();
            expect(adminEmail).not.toBe("");
        });

        it("should have ADMIN_PASSWORD set", () => {
            const envConfig = dotenv.config({ path: envFilePath });
            const adminPassword = envConfig.parsed?.ADMIN_PASSWORD;

            expect(adminPassword).toBeDefined();
            expect(adminPassword).not.toBe("");
        });
    });
});
