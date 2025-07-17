export interface SelfDeclarationFormData {
    // Personal Information (needed for display)
    firstName?: string;
    lastName?: string;

    // Self Declaration specific fields
    cipher?: string; // Patient cipher/code
    patientCode?: string;
    missingDocument?: string;
    justification?: string;
} 