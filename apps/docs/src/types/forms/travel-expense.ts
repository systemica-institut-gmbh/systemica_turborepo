// Travel expense related interfaces
export interface MealAllowanceData {
    mealDate: string; // verpflegungdatum
    breakfast: boolean | null; // Frühstück
    lunch: boolean | null; // Mittagessen
    dinner: boolean | null; // Abendessen
}

export interface CompanyVehicleData {
    fuelReceipt?: File | null; // tankbeleg
    amount?: string; // betrag
}

export interface PrivateVehicleData {
    date?: Date | null; // Datum
    startLocation?: string; // startOrt
    endLocation?: string; // endOrt
    mileage?: string; // kilometerstand - renamed from kilometerage for consistency
    driven?: string; // gefahren - kept for backward compatibility
    pricePerKm?: string; // preis - kept for backward compatibility
}

export interface TaxiData {
    type?: string; // art
    date?: Date | null; // datum
    startLocation?: string; // startOrt
    endLocation?: string; // endOrt
    receipts?: File | null; // belege
    amount?: string; // betrag
}

export interface OvernightCostsData {
    checkIn?: Date | null; // check-in date
    checkOut?: Date | null; // check-out date  
    costs?: string; // kosten
    meals?: string; // davon Verpflegung
    receipts?: File | null; // belege
}

export interface TravelIncidentalCostsData {
    type?: string; // art
    costs?: string; // kosten
    receipts?: File | null; // belege
}

export interface TravelExpenseData {
    mealAllowance?: MealAllowanceData[]; // Verpflegungsmehraufwand
    companyVehicle?: CompanyVehicleData[]; // Firmenfahrzeug
    privateVehicle?: PrivateVehicleData[]; // Privatfahrzeug
    taxi?: TaxiData[];
    overnightCosts?: OvernightCostsData[]; // Übernachtungskosten
    travelIncidentalCosts?: TravelIncidentalCostsData[]; // Reisenebenkosten
}

export interface MealAllowanceFormData {
    mealAllowance: MealAllowanceData[];
    [key: string]: any;
}

export interface MealAllowanceRowData {
    mealDate?: string; // verpflegungdatum
    breakfast?: boolean | null; // Frühstück
    lunch?: boolean | null; // Mittagessen
    dinner?: boolean | null; // Abendessen
} 