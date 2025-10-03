import { z } from "zod";

export const createInvoiceSchema = z.object({
    name: z
        .string({ message: "Name ist erforderlich" })
        .min(1, "Name darf nicht leer sein"),
});

export const updateInvoiceNameSchema = z.object({
    summaryId: z
        .string({ message: "Summary ID ist erforderlich" })
        .min(1, "Summary ID darf nicht leer sein"),
    name: z
        .string({ message: "Name ist erforderlich" })
        .min(1, "Name darf nicht leer sein"),
});
