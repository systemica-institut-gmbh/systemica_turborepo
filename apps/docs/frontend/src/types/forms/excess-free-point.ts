export interface ExcessFreePointFormData {
    // Personal Information (needed for display)
    firstName?: string;
    lastName?: string;

    // Excess Free Point specific fields
    details?: string;
    iAgree?: boolean;
    files?: File[];
}
