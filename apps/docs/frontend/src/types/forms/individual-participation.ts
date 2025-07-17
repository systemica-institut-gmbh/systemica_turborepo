import { SelectOption, CommonFormFields } from "./common";

export interface IndividualParticipationFormData extends CommonFormFields, Record<string, unknown> {
    individualParticipation: ProcessedIndividualParticipationData[];
}

// Activity type options for individual participation
export const activityTypeOptions: SelectOption[] = [
    { value: "Theorie", label: "Theorie" },
    { value: "Selbsterfahrung", label: "Selbsterfahrung" },
    { value: "Supervision", label: "Supervision" },
    { value: "Intervision", label: "Intervision" },
    { value: "Quartalstreffen", label: "Quartalstreffen" },
    { value: "Besprechung", label: "Besprechung" },
    { value: "Kasuistik", label: "Kasuistik" },
    { value: "Weiterbildungsgespräch", label: "Weiterbildungsgespräch" },
];

export interface ProcessedIndividualParticipationData {
    eventTitle: string;
    startDate: string | null;
    endDate: string | null;
    teachingUnits: string;
    type: string | null;
    points: string;
    videoId: string;
    acknowledgeNumber: string;
    supervisor: string;
}