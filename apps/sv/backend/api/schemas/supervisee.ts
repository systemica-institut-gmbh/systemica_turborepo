import { z } from "@blueprint/shared/config/validation/zodConfig";

export const superviseeSchema = z.object({
    _id: z.string().optional(),
    firstName: z.string({ required_error: "Vorname ist erforderlich" }).nonempty("Vorname ist erforderlich"),
    lastName: z.string({ required_error: "Nachname ist erforderlich" }).nonempty("Nachname ist erforderlich"),
    streetAndHouseNumber: z.string({ required_error: "Straße und Hausnummer sind erforderlich" }).nonempty("Straße und Hausnummer sind erforderlich"),
    postalCode: z.string({ required_error: "PLZ ist erforderlich" }).nonempty("PLZ ist erforderlich"),
    city: z.string({ required_error: "Ort ist erforderlich" }).nonempty("Ort ist erforderlich"),
    country: z.string({ required_error: "Land ist erforderlich" }).nonempty("Land ist erforderlich"),
    email: z.string().email("Ungültige E-Mail").optional(),
    costBearer: z.string({ required_error: "Kostenträger ist erforderlich" }).nonempty("Kostenträger ist erforderlich"),
});

export const saveSuperviseesSchema = z.object({
    supervisees: z.array(superviseeSchema).min(1, "Mindestens ein Supervisand ist erforderlich"),
    deletedIds: z.array(z.string()).optional(),
});

export type SaveSuperviseesSchema = z.infer<typeof saveSuperviseesSchema>; 