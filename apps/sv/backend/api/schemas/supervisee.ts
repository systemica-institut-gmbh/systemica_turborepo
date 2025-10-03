import { z } from "zod";

export const superviseeSchema = z.object({
    _id: z.string().optional(),
    firstName: z.string({ message: "Vorname ist erforderlich" }).min(1, "Vorname ist erforderlich"),
    lastName: z.string({ message: "Nachname ist erforderlich" }).min(1, "Nachname ist erforderlich"),
    streetAndHouseNumber: z
        .string({ message: "Straße und Hausnummer sind erforderlich" })
        .min(1, "Straße und Hausnummer sind erforderlich"),
    postalCode: z.string({ message: "PLZ ist erforderlich" }).min(1, "PLZ ist erforderlich"),
    city: z.string({ message: "Ort ist erforderlich" }).min(1, "Ort ist erforderlich"),
    country: z.string({ message: "Land ist erforderlich" }).min(1, "Land ist erforderlich"),
    email: z.string().email("Ungültige E-Mail").optional(),
    costBearer: z.string({ message: "Kostenträger ist erforderlich" }).min(1, "Kostenträger ist erforderlich"),
});

export const saveSuperviseesSchema = z.object({
    supervisees: z.array(superviseeSchema).min(1, "Mindestens ein Supervisand ist erforderlich"),
    deletedIds: z.array(z.string()).optional(),
});

export type SaveSuperviseesSchema = z.infer<typeof saveSuperviseesSchema>;
