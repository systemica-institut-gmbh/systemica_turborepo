export interface Supervisee {
    _id?: string;
    firstName: string;
    lastName: string;
    streetAndHouseNumber: string;
    postalCode: string;
    city: string;
    country: string;
    email: string;
    costBearer: string;
}

export interface SuperviseeFormData {
    supervisees: Supervisee[];
}

export interface DeleteData {
    index: number;
    id?: string;
} 