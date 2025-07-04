import { z } from "@blueprint/shared/config/validation/zodConfig";

export const authCredentialsSchema = z.object({
    email: z.string().email("Ungültige E-Mail"),
    password: z.string({ required_error: "Passwort ist erforderlich" }).nonempty("Passwort ist erforderlich"),
});

export type AuthCredentialsSchema = z.infer<typeof authCredentialsSchema>;

export const forgotPasswordSchema = z.object({
    email: z.string().email("Ungültige E-Mail"),
});

export type ForgotPasswordSchema = z.infer<typeof forgotPasswordSchema>;

export const changePasswordSchema = z.object({
    token: z.string({ required_error: "Token ist erforderlich" }),
    password: z.string({ required_error: "Passwort ist erforderlich" }).nonempty("Passwort ist erforderlich"),
});

export type ChangePasswordSchema = z.infer<typeof changePasswordSchema>;

export const changeStatusSchema = z.object({
    status: z.number({ required_error: "Status is required" }).int().min(0).max(3),
});

export type ChangeStatusSchema = z.infer<typeof changeStatusSchema>;

export const accountSettingsSchema = z.object({
    email: z.string().email("Ungültige E-Mail").optional(),
    password: z.string().min(8, "Passwort muss mindestens 8 Zeichen lang sein").optional(),
    salutation: z.string().optional(),
    title: z.string().optional(),
    firstName: z.string().optional(),
    lastName: z.string().optional(),
    streetAndHouseNumber: z.string().optional(),
    postalCode: z.string().optional(),
    city: z.string().optional(),
    country: z.string().optional(),
    phone: z.string().optional(),
    jobTitle: z.string().optional(),
    taxNumber: z.string().optional(),
    bankName: z.string().optional(),
    bic: z.string().optional(),
    iban: z.string().optional(),
    invoiceEmail: z.string().optional(),
    priceForSingle: z.number().optional(),
    priceForGroup: z.number().optional(),
    standardSalesTax: z.string().optional(),
});

export type AccountSettingsSchema = z.infer<typeof accountSettingsSchema>;