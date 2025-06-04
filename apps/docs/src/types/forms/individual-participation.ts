import { SelectOption } from "./common";

export interface IndividualParticipationFormData {
    [key: string]: unknown;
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