import { SelectOption } from "./common";

export interface ContinuingEducationCertificateFormData {
    address?: string; // Ansprache
    specialistPsychotherapist?: string; // Fachpsychotherapeut
    startDate?: Date; // Startdatum
    endDate?: Date; // Enddatum
}

// Options for specialist psychotherapist
export const specialistOptions: SelectOption[] = [
    { value: "Erwachsene", label: "Erwachsene" },
    { value: "Kinder und Jugendliche", label: "Kinder und Jugendliche" },
    { value: "Neuropsychologische Psychotherapie", label: "Neuropsychologische Psychotherapie" },
];