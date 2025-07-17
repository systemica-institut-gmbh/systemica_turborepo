export interface SocialNetworkItem {
    name: string;               // German: Name
    gender: string;             // German: Geschlecht
    age: string;               // German: Alter
    contactFrequency: string;   // German: Kontakthäufigkeit
    relationshipDuration: string; // German: Beziehungsdauer
    relationshipQuality: string;  // German: Beziehungsqualität
    relationshipType: string;     // German: Beziehungsart
}

export interface ExtendedSocialNetworkItem extends SocialNetworkItem {
    question1?: string;
    question2?: string;
}

export interface SocialNetworkData {
    positive: SocialNetworkItem[];  // German: Positive Beziehungen
    negative: SocialNetworkItem[];  // German: Negative Beziehungen
    mergedData?: ExtendedSocialNetworkItem[];  // Temporary state for subpages
}

export interface SocialNetworkStep {
    data: SocialNetworkData;
    stepName: string;              // German: Soziales Netzwerk
} 