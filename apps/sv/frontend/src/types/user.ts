export interface UserData {
    [key: string]: any;
    _id?: string;
    status?: number;
    email?: string;
    newPassword?: string;
    confirmPassword?: string;
    salutation?: string;
    title?: string;
    firstName?: string;
    lastName?: string;
    streetAndHouseNumber?: string;
    postalCode?: string;
    city?: string;
    country?: string;
    phone?: string;
    jobTitle?: string;
    taxNumber?: string;
    bankName?: string;
    bic?: string;
    iban?: string;
    invoiceEmail?: string;
    priceForSingle?: number;
    priceForGroup?: number;
    standardSalesTax?: string;
    token?: string;
    isAdmin?: number;
    isFirst?: number;
}

export interface AccountSettingsFormData extends UserData {
    password?: string;
} 