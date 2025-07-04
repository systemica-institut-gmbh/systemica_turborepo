import { z } from '@blueprint/shared/config/validation/zodConfig';

export const createInvoiceSchema = z.object({
    name: z.string({
        required_error: "Name ist erforderlich",
        invalid_type_error: "Name muss ein String sein"
    }).min(1, "Name darf nicht leer sein")
});

export const downloadZipSchema = z.object({
    id: z.string({
        required_error: "ID ist erforderlich",
        invalid_type_error: "ID muss ein String sein"
    }).min(1, "ID darf nicht leer sein")
});

export const updateInvoiceNameSchema = z.object({
    summaryId: z.string({
        required_error: "Summary ID ist erforderlich",
        invalid_type_error: "Summary ID muss ein String sein"
    }).min(1, "Summary ID darf nicht leer sein"),
    name: z.string({
        required_error: "Name ist erforderlich",
        invalid_type_error: "Name muss ein String sein"
    }).min(1, "Name darf nicht leer sein")
}); 