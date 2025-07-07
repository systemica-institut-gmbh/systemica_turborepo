export interface SporlAnalysisData {
    situation1: string;    // Was ist passiert?
    situation2: string;    // Wer war alles beteiligt?
    situation3: string;    // Wie häufig passiert das?
    problem1: string;      // Warum ist es problematisch?
    problem2: string;      // Welche Ideen haben Sie?
    problem3: string;      // Wer definiert es als Problem?
    orientation1: string;  // Was haben Sie gefühlt?
    orientation2: string;  // Wie haben Sie reagiert?
    orientation3: string;  // Was haben Sie gedacht?
    solution1: string;     // Kurzfristige Auswirkungen
    solution2: string;     // Langfristige Auswirkungen
    solution3: string;     // Was hindert Sie?
    solution4: string;     // Ideale Lösung
    solution5: string;     // Was haben Sie versucht?
}

export interface SporlAnalysisStep {
    data: SporlAnalysisData;
    stepName: string;     // German: SPORL-Analyse
} 