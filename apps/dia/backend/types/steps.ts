export interface StepData {
    stepName: string;
    step: number;
    step1?: { data: string };
    step2?: { data: string };
    step3?: { data: string };
    step4?: { data: string };
    step5?: { data: string };
}

export interface UserData {
    email: string;
    password: string;
    patientCode: string;
    passwordAcknowledged: boolean;
    privacyConsent: boolean;
}

export interface RequestBody {
    stepData?: StepData;
    userData?: UserData;
}

export interface GraphDataItem {
    relationshipQuality: string;
    name: string;
    gender: string;
    age: string;
    contactFrequency: string;
    relationshipType: string;
    relationshipDuration: string;
    positive: boolean;
    question1: string;
    question2: string;
}

export interface Step3DataItem {
    keyword: string;
    yearOfLife: string;
    valence: string;
    intensity: string;
    description: string;
}

export interface ExtractedValue {
    index: number;
    intensity: number;
    lifespan: number;
}


export interface Step1ArrayItem {
    value: string;
}

export interface Step1DataItem {
    resource: string;
    otherArray: Step1ArrayItem[];
}

export interface Step1Data {
    [key: string]: Step1DataItem;
}