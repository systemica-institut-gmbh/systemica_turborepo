export interface Supervision {
    userId: string;
    clientId: string;
    date: string;
    duration: number;
    status: 'pending' | 'completed' | 'cancelled';
    notes?: string;
    createdAt: string;
    updatedAt: string;
}

export interface SupervisionItem {
    date: string;
    setting: string;
    value: number;
    total: number;
    firstName?: string;
    lastName?: string;
    superviseeId?: string;
}

export interface ApiSupervisee {
    _id: string;
    firstName: string;
    lastName: string;
    email: string;
}

export interface ApiInvoiceItem {
    _id: string;
    date: string;
    setting: string;
    value: number;
    total: number;
    superviseeId: {
        _id: string;
        firstName: string;
        lastName: string;
    };
    userId: string;
}

export interface TransformedUser {
    setting: string;
    date: string;
    total: number;
    value: number;
    superviseeId: {
        _id: string;
        firstName: string;
        lastName: string;
    };
}

// Component Props Types
export interface SupervisionsHeaderProps {
    onSubmit: () => void;
    error?: boolean;
}

export interface SupervisionErrorItem extends SupervisionItem {
    totalError: boolean;
    isDuplicate?: boolean;
}

export interface SupervisionTableProps {
    finalData: SupervisionItem[][];
    setFinalData: React.Dispatch<React.SetStateAction<SupervisionItem[][]>>;
    error: boolean;
    setError: React.Dispatch<React.SetStateAction<boolean>>;
} 