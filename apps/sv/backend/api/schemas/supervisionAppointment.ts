import { z } from "zod";

export const supervisionAppointmentSchema = z.object({
    superviseeId: z.string({ message: "Supervisee ist erforderlich" }).min(1, "Supervisee ist erforderlich"),
    date: z.string({ message: "Datum ist erforderlich" }).min(1, "Datum ist erforderlich"),
    setting: z.string({ message: "Setting ist erforderlich" }).min(1, "Setting ist erforderlich"),
    value: z.string({ message: "Wert ist erforderlich" }).min(1, "Wert ist erforderlich"),
});

export const saveSupervisionAppointmentsSchema = z
    .array(supervisionAppointmentSchema)
    .min(1, "Mindestens ein Termin ist erforderlich");

export type SaveSupervisionAppointmentsSchema = z.infer<typeof saveSupervisionAppointmentsSchema>;
