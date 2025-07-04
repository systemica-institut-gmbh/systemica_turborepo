import { z } from "@blueprint/shared/config/validation/zodConfig";

export const supervisionAppointmentSchema = z.object({
    superviseeId: z.string({ required_error: "Supervisee ist erforderlich" }).nonempty("Supervisee ist erforderlich"),
    date: z.string({ required_error: "Datum ist erforderlich" }).nonempty("Datum ist erforderlich"),
    setting: z.string({ required_error: "Setting ist erforderlich" }).nonempty("Setting ist erforderlich"),
    value: z.string({ required_error: "Wert ist erforderlich" }).nonempty("Wert ist erforderlich"),
});

export const saveSupervisionAppointmentsSchema = z.array(supervisionAppointmentSchema).min(1, "Mindestens ein Termin ist erforderlich");

export type SaveSupervisionAppointmentsSchema = z.infer<typeof saveSupervisionAppointmentsSchema>; 