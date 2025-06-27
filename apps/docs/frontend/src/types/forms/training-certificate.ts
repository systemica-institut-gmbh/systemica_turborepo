import { CommonFormFields } from './common';

export interface TrainingCertificateFormData extends CommonFormFields {
    startDate?: Date; // Startdatum
    endDate?: Date; // Enddatum
}