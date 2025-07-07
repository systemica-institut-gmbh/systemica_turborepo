export interface BiographicalTimelineItem {
    keyword: string;      // German: Stichwort
    yearOfLife: string;   // German: Lebensjahr
    valence: string;      // German: Valenz
    intensity: string;    // German: Intensität
    description: string;  // German: Beschreibung
}

export interface BiographicalTimelineStep {
    data: BiographicalTimelineItem[];
    stepName: string;     // German: Biographische Lebenslinie
} 